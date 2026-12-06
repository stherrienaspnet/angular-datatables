const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();

if (process.argv[2] === '--schematics') {
  fs.rmSync(path.join(root, 'dist/lib/schematics'), { recursive: true, force: true });
  process.exit(0);
}

const rules = [
  ['lib', file => /^index\.(d\.ts|js|js\.map|metadata\.json)$/.test(file)],
  ['demo', file => /\.(d\.ts|js|map|metadata\.json)$/.test(file)],
  ['schematics', file => /\.(d\.ts|js|map)$/.test(file)]
];

function cleanDirectory(directory, matches) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      cleanDirectory(entryPath, matches);
    } else if (matches(entry.name)) {
      fs.rmSync(entryPath);
    }
  }
}

for (const [directory, matches] of rules) {
  const directoryPath = path.join(root, directory);
  if (fs.existsSync(directoryPath)) {
    cleanDirectory(directoryPath, matches);
  }
}
