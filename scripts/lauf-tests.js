'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const testsRoot = path.join(__dirname, '..', 'tests');

function collectTests(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...collectTests(fullPath));
    else if (entry.isFile() && entry.name.endsWith('.test.js')) files.push(fullPath);
  }
  return files;
}

const testFiles = collectTests(testsRoot);
if (testFiles.length === 0) {
  console.error('Keine Testdateien unter tests/ gefunden.');
  process.exitCode = 1;
} else {
  const relativeFiles = testFiles.map(file => path.relative(process.cwd(), file));
  const result = spawnSync(process.execPath, ['--test', ...relativeFiles], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
}
