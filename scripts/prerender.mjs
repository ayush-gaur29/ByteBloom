import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const ROUTES = [
  '/',
  '/services',
  '/work',
  '/about',
  '/process',
  '/contact',
  '/privacy-policy',
];

const template = fs.readFileSync(templatePath, 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);

for (const route of ROUTES) {
  const appHtml = render(route);
  const html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  const outPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf-8');
  console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outPath)}`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
