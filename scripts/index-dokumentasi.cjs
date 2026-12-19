const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const folder = path.join(root, 'assets', 'dokumentasi');
const inventory = { bake: [], space: [] };
const types = { photo: /^jpe?g$|^png$|^webp$|^avif$|^gif$/i, video: /^mp4$|^webm$|^m4v$/i };

for (const file of fs.readdirSync(folder, { withFileTypes: true })) {
  if (!file.isFile()) continue;
  const match = /^(photo|video)-([BS])-(\d+)\.([a-z0-9]+)$/i.exec(file.name);
  if (!match) continue;
  const [, prefix, code, digits, extension] = match;
  const type = prefix.toLowerCase();
  if (!types[type].test(extension)) continue;
  const brand = code.toUpperCase() === 'B' ? 'bake' : 'space';
  inventory[brand].push({ type, number: Number(digits), file: file.name });
}
for (const [brand, files] of Object.entries(inventory)) {
  files.sort((a, b) => a.type.localeCompare(b.type) || a.number - b.number || a.file.localeCompare(b.file));
  const label = brand === 'bake' ? 'Bake In Time (B)' : 'Space & Time Cube (S)';
  console.log(`${label}: ${files.length} file`);
}
fs.writeFileSync(path.join(root, 'dokumentasi-data.js'), 'const documentationItems = ' + JSON.stringify(inventory, null, 2) + ';\n');
