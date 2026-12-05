import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const groups = ['cowboy', 'readers', 'pickleball', 'friction'];
const missing = [];
for (const group of groups) for (let i=1; i<=7; i++) {
  const paths = [
    `public/assets/products/${group}/${i}.png`,
    `public/assets/scenes/${group}/male-${i}.webp`,
    `public/assets/scenes/${group}/female-${i}.webp`
  ];
  for (const path of paths) if (!existsSync(resolve(root, path))) missing.push(path);
}
console.log(`Assets present: ${84 - missing.length} / 84`);
if (missing.length) {
  console.error('Missing image assets:\n' + missing.join('\n'));
  process.exitCode = 1;
}
