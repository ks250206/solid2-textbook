import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const base = '/solid2-textbook/';
const files = readdirSync('dist', { recursive: true }).filter(p => p.endsWith('.html'));
const missing = new Set();
for (const name of files) {
  const html = readFileSync(join('dist', name), 'utf8');
  for (const [, value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (!value.startsWith('/') || value.startsWith('//')) continue;
    if (!value.startsWith(base) && value !== base.slice(0, -1)) { missing.add(name + ': ' + value); continue; }
    const filename = join('dist', decodeURI(value.split(/[?#]/)[0].slice(base.length)));
    if (!existsSync(filename) || (statSync(filename).isDirectory() && !existsSync(join(filename, 'index.html')))) {
      missing.add(name + ': ' + value);
    }
  }
}
if (missing.size) throw new Error([...missing].join('\n'));
console.log(files.length + ' HTML files checked for local links and assets.');
