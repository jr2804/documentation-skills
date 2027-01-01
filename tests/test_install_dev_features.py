"""Tests for the dev-feature installer script under .config/mise/scripts/."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path
from types import ModuleType

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / ".config" / "mise" / "scripts" / "install_dev_features.py"


def load_module() -> ModuleType:
    spec = importlib.util.spec_from_file_location("install_dev_features", SCRIPT)
    assert spec is not None
    assert spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


@pytest.mark.parametrize(
    ("agent", "relative", "content"),
    [
        ("claude-code", ".mcp.json", '{"mcpServers": {"grepai": {}}}'),
        ("codex", ".codex/config.toml", '[mcp_servers.grepai]\ncommand = "x"\n'),
        ("opencode", "opencode.jsonc", '{"mcp": {"grepai": {}}}'),
        ("opencode", "opencode.json", '{"mcp": {"grepai": {}}}'),
        ("pi", ".pi/mcp.json", '{"grepai": {}}'),
        ("cursor", ".cursor/mcp.json", '{"grepai": {}}'),
        ("vscode", ".vscode/mcp.json", '{"grepai": {}}'),
        ("gemini-cli", ".gemini/settings.json", '{"grepai": {}}'),
        ("amp", ".amp/settings.json", '{"grepai": {}}'),
        ("kiro-cli", ".kiro/settings/mcp.json", '{"grepai": {}}'),
        ("junie", ".junie/mcp/mcp.json", '{"grepai": {}}'),
        ("kilo-code", "kilo.json", '{"grepai": {}}'),
    ],
)
def test_present_mcp_names_reads_agent_config(tmp_path: Path, agent: str, relative: str, content: str) -> None:
    path = tmp_path / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")

    assert "grepai" in load_module().present_mcp_names(agent, tmp_path)


def test_present_mcp_names_handles_toml_quoted_and_missing(tmp_path: Path) -> None:
    module = load_module()
    assert module.present_mcp_names("claude-code", tmp_path) == set()
    assert module.present_mcp_names("no-such-agent", tmp_path) is None

    path = tmp_path / ".codex" / "config.toml"
    path.parent.mkdir(parents=True)
    path.write_text('[mcp_servers."quoted-name"]\ncommand = "x"\n', encoding="utf-8")

    assert "quoted-name" in module.present_mcp_names("codex", tmp_path)


def test_add_mcp_command_prefers_local_binary(monkeypatch: pytest.MonkeyPatch) -> None:
    module = load_module()
    monkeypatch.setattr(module.shutil, "which", lambda name: "/usr/bin/add-mcp")
    assert module.add_mcp_command("remove", "x").argv == ("add-mcp", "remove", "x")

    monkeypatch.setattr(module.shutil, "which", lambda name: None)
    assert module.add_mcp_command("remove", "x").argv == ("bun", "x", "add-mcp", "remove", "x")


def test_add_mcp_servers_removes_only_present_and_installed(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    module = load_module()
    monkeypatch.chdir(tmp_path)
    (tmp_path / ".mcp.json").write_text('{"mcpServers": {"present": {}}}', encoding="utf-8")
    features = [
        module.DevFeature(category="codebase", tool="pypi:installed", mcp_name="present", enabled=False),
        module.DevFeature(category="codebase", tool="pypi:absent", mcp_name="absent", enabled=False),
        module.DevFeature(
            category="dev",
            tool="pypi:enabled",
            tool_value="latest",
            mcp_command="serve",
            mcp_name="enabled-server",
            enabled=True,
        ),
    ]
    monkeypatch.setattr(module, "_features", lambda: features)
    monkeypatch.setattr(module.shutil, "which", lambda name: "/usr/bin/add-mcp")

    calls: list[tuple[str, ...]] = []

    def fake_run(self: module.Command) -> bool:
        calls.append(self.argv)
        return True

    def fake_output(self: module.Command) -> str:
        calls.append(self.argv)
        return "pypi:installed 1.0.0\n"

    monkeypatch.setattr(module.Command, "run", fake_run)
    monkeypatch.setattr(module.Command, "output", fake_output)

    assert module.add_mcp_servers("claude-code", mise_env="local") == 0
    assert calls == [
        ("mise", "ls", "--installed"),
        ("mise", "uninstall", "--all", "pypi:installed"),
        ("add-mcp", "remove", "present", "-a", "claude-code", "-y"),
        ("mise", "use", "pypi:enabled@latest", "--env", "local"),
        ("add-mcp", "serve", "-y", "-a", "claude-code", "-n", "enabled-server"),
    ]


def test_add_mcp_servers_unknown_agent_keeps_removal(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    module = load_module()
    monkeypatch.chdir(tmp_path)
    monkeypatch.setattr(
        module,
        "_features",
        lambda: [module.DevFeature(category="codebase", tool="pypi:installed", mcp_name="absent", enabled=False)],
    )
    monkeypatch.setattr(module.shutil, "which", lambda name: None)

    calls: list[tuple[str, ...]] = []

    def fake_run(self: module.Command) -> bool:
        calls.append(self.argv)
        return True

    def fake_output(self: module.Command) -> str:
        calls.append(self.argv)
        return ""

    monkeypatch.setattr(module.Command, "run", fake_run)
    monkeypatch.setattr(module.Command, "output", fake_output)

    assert module.add_mcp_servers("custom-agent", mise_env="local") == 0
    assert calls == [
        ("mise", "ls", "--installed"),
        ("bun", "x", "add-mcp", "remove", "absent", "-a", "custom-agent", "-y"),
    ]
