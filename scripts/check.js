'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function checkDirectory(directory, browser = false) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) checkDirectory(filename, browser);
    else if (entry.name.endsWith('.js')) {
      const nodeArguments = browser ? ['--input-type=module', '--check'] : ['--check', filename];
      const result = spawnSync(process.execPath, nodeArguments, { input: browser ? fs.readFileSync(filename) : undefined, encoding: 'utf8' });
      if (result.status !== 0) {
        process.stderr.write(result.stderr || `Cannot check ${filename}\n`);
        process.exit(1);
      }
    }
  }
}

for (const directory of ['lib', 'routes', 'scripts', 'tests']) checkDirectory(directory);
checkDirectory('public/js', true);
const result = spawnSync(process.execPath, ['--check', 'server.js'], { stdio: 'inherit' });
if (result.status !== 0) process.exit(1);
console.log('All server and browser JavaScript syntax checks passed.');
