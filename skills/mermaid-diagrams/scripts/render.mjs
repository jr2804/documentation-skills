#!/usr/bin/env node

/**
 * Standalone Mermaid diagram renderer using beautiful-mermaid.
 * Supports SVG, PNG (via @resvg/resvg-js), and terminal ASCII/Unicode output.
 */

import { execSync } from 'child_process';
import { dirname, join, extname } from 'path';
import { fileURLToPath } from 'url';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const skillRoot = join(__dirname, '..');

async function ensureDependency(pkgName) {
  try {
    return await import(pkgName);
  } catch {
    console.error(`[mermaid-diagrams] Installing ${pkgName}...`);
    try {
      execSync(`bun add ${pkgName} || npm install ${pkgName} --no-fund --no-audit`, {
        cwd: skillRoot,
        stdio: ['pipe', 'pipe', 'inherit'],
        timeout: 120000,
      });
    } catch (err) {
      console.error(`[mermaid-diagrams] Failed to install ${pkgName}: ${err.message}`);
      process.exit(1);
    }
    return await import(pkgName);
  }
}

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    input: null,
    output: null,
    format: 'svg',
    theme: 'zinc-light',
    bg: null,
    fg: null,
    font: 'Inter, system-ui, sans-serif',
    transparent: false,
    useAscii: false,
    stripDirectives: false,
    width: 1200,
    padding: 40,
    nodeSpacing: 24,
    layerSpacing: 40,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--input' || arg === '-i') opts.input = args[++i];
    else if (arg === '--output' || arg === '-o') opts.output = args[++i];
    else if (arg === '--format' || arg === '-f') opts.format = args[++i].toLowerCase();
    else if (arg === '--theme' || arg === '-t') opts.theme = args[++i];
    else if (arg === '--bg') opts.bg = args[++i];
    else if (arg === '--fg') opts.fg = args[++i];
    else if (arg === '--font') opts.font = args[++i];
    else if (arg === '--width' || arg === '-w') opts.width = parseInt(args[++i], 10);
    else if (arg === '--padding') opts.padding = parseInt(args[++i], 10);
    else if (arg === '--node-spacing') opts.nodeSpacing = parseInt(args[++i], 10);
    else if (arg === '--layer-spacing') opts.layerSpacing = parseInt(args[++i], 10);
    else if (arg === '--transparent') opts.transparent = true;
    else if (arg === '--use-ascii') opts.useAscii = true;
    else if (arg === '--strip-directives' || arg === '--embed' || arg === '-e') opts.stripDirectives = true;
    else if (arg === '--help' || arg === '-h') {
      printUsage();
      process.exit(0);
    }
  }

  return opts;
}

function printUsage() {
  console.log(`Usage: render.mjs [options]

Options:
  --input, -i <path>        Input .mmd file (reads stdin if omitted)
  --output, -o <path>       Output file path (prints stdout for ascii if omitted)
  --format, -f <format>     svg | png | ascii (default: svg)
  --theme, -t <theme>       Theme name (e.g. tokyo-night, github-dark, zinc-light)
  --embed, -e               Validate/render stripped of in-diagram %%{init}%% directives (docs embedding simulation)
  --strip-directives        Alias for --embed
  --transparent             Transparent background
  --width, -w <px>          PNG output width (default: 1200)
  --use-ascii               Use plain 7-bit ASCII instead of Unicode box-drawing
  --font <family>           Font family for SVG (default: Inter)
  --help, -h                Show this help message
`);
}

/**
 * Normalizes multi-line %%{init: ...}%% directives into a single line or strips them,
 * allowing beautiful-mermaid parser to accurately recognize diagram headers.
 */
function normalizeDirectives(source, strip = false) {
  if (strip) {
    return source.replace(/%%\{[\s\S]*?\}%%/g, '').trim();
  }
  return source.replace(/%%\{([\s\S]*?)\}%%/g, (match, body) => {
    const collapsed = body.replace(/\s+/g, ' ').trim();
    return `%%{${collapsed}}%%`;
  });
}

async function main() {
  const opts = parseArgs();
  let code = '';

  if (opts.input && existsSync(opts.input)) {
    code = readFileSync(opts.input, 'utf8');
  } else if (!process.stdin.isTTY) {
    code = readFileSync(0, 'utf8');
  } else {
    console.error('Error: No input provided. Specify --input <file.mmd> or pipe code.');
    process.exit(1);
  }

  code = normalizeDirectives(code, opts.stripDirectives);

  const bm = await ensureDependency('beautiful-mermaid');
  const { renderMermaidSVG, renderMermaidASCII, THEMES } = bm;

  const themeConfig = THEMES && THEMES[opts.theme] ? THEMES[opts.theme] : {};
  const baseOptions = {
    ...themeConfig,
    ...(opts.bg && { bg: opts.bg }),
    ...(opts.fg && { fg: opts.fg }),
    font: opts.font,
    transparent: opts.transparent,
    padding: opts.padding,
    nodeSpacing: opts.nodeSpacing,
    layerSpacing: opts.layerSpacing,
  };

  if (opts.format === 'ascii') {
    const ascii = renderMermaidASCII(code, {
      useAscii: opts.useAscii,
    });
    if (opts.output) {
      writeFileSync(opts.output, ascii, 'utf8');
      console.error(`Rendered ASCII: ${opts.output}`);
    } else {
      process.stdout.write(ascii + '\n');
    }
    return;
  }

  const svg = renderMermaidSVG(code, baseOptions);

  if (opts.format === 'svg') {
    const outPath = opts.output || (opts.input ? opts.input.replace(/\.mmd$/i, '') + '.svg' : 'diagram.svg');
    writeFileSync(outPath, svg, 'utf8');
    console.error(`Rendered SVG: ${outPath}`);
    return;
  }

  if (opts.format === 'png') {
    const resvgModule = await ensureDependency('@resvg/resvg-js');
    const { Resvg } = resvgModule;
    const resvg = new Resvg(svg, {
      fitTo: { mode: 'width', value: opts.width },
    });
    const pngData = resvg.render();
    const pngBuffer = pngData.asPng();
    const outPath = opts.output || (opts.input ? opts.input.replace(/\.mmd$/i, '') + '.png' : 'diagram.png');
    writeFileSync(outPath, pngBuffer);
    console.error(`Rendered PNG: ${outPath} (${opts.width}px wide)`);
    return;
  }

  console.error(`Unknown format: ${opts.format}`);
  process.exit(1);
}

main().catch(err => {
  console.error(`Execution error: ${err.message}`);
  process.exit(1);
});
