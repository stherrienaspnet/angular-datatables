const fs = require('node:fs');
const path = require('node:path');

fs.copyFileSync('LICENSE', path.join('dist', 'lib', 'LICENSE'));
fs.writeFileSync(path.join('dist', 'lib', 'schematics', 'package.json'), '{"type":"commonjs"}\n');

for (const file of [
  'lib/schematics/src/collection.json',
  'lib/schematics/src/ng-add/schema.json'
]) {
  const destination = path.join('dist', file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(file, destination);
}
