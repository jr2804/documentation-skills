#!/usr/bin/env node

/**
 * Batch render directories of Mermaid (.mmd) diagrams in parallel.
 */

import { readdirSync, statSync, mkdirSync, existsSync } from 'fs';
import { join, resolve, extname, basename } from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const renderScript = join(__dirname, 'render.mjs');

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    inputDir: '.',
    outputDir: './rendered',
    format: 'svg',
    theme: 'zinc-light',
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--input-dir' || arg === '-i') opts.inputDir = args[++i];
    else if (arg === '--output-dir' || arg === '-o') opts.outputDir = args[++i];
    else if (arg === '--format' || arg === '-f') opts.format = args[++i];
    else if (arg === '--theme' || arg === '-t') opts.theme = args[++i];
  }
  return opts;
}

function findMmdFiles(dir) {
  const results = [];
  const entries = readdirSync(dir);
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...findMmdFiles(fullPath));
    } else if (extname(entry).toLowerCase() === '.mmd') {
      results.push(fullPath);
    }
  }
  return results;
}

function main() {
  const opts = parseArgs();
  const inputResolved = resolve(opts.inputDir);
  const outputResolved = resolve(opts.outputDir);

  if (!existsSync(inputResolved)) {
    console.error(`Input directory not found: ${inputResolved}`);
    process.exit(1);
  }

  mkdirSync(outputResolved, { recursive: true });
  const files = findMmdFiles(inputResolved);

  if (files.length === 0) {
    console.log(`No .mmd files found in ${inputResolved}`);
    return;
  }

  console.log(`Batch rendering ${files.length} diagrams to ${opts.format.toUpperCase()} (${opts.theme})...`);

  for (const file of files) {
    const name = basename(file, extname(file));
    const ext = opts.format === 'ascii' ? '.txt' : `.${opts.format}`;
    const outFile = join(outputResolved, `${name}${ext}`);

    try {
      execFileSync(process.execPath, [
        renderScript,
        '--input', file,
        '--output', outFile,
        '--format', opts.format,
        '--theme', opts.theme,
      ], { stdio: 'inherit' });
    } catch (err) {
      console.error(`Failed to render ${file}: ${err.message}`);
    }
  }

  console.log('Batch rendering complete.');
}

main();
