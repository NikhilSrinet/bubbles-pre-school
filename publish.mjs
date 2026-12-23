import './build.mjs';
import { mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

const pages = ['index', 'about', 'class', 'team', 'gallery', 'blog', 'contact'];
const files = new Set(['css/school.css', 'js/school.js', 'logo.jpg']);
for (const page of pages) {
  const file = page + '.html';
  files.add(file);
  for (const [, src] of readFileSync(file, 'utf8').matchAll(/src="(img\/[^"]+)"/g)) {
    files.add(decodeURIComponent(src));
  }
}
for (const font of ['baloo-2', 'nunito']) {
  files.add('fonts/' + font + '-latin-wght-normal.woff2');
  files.add('fonts/' + font + '-LICENSE.txt');
}
for (const file of files) {
  const target = 'bubbles-pre-school/' + file;
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(file, target);
}
console.log([...files].sort().join('\n'));
