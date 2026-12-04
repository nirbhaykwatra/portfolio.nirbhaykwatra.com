// Usage: npm run new:project -- my-project-slug
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
	console.error('Give a slug in lowercase-with-dashes, e.g. npm run new:project -- grid-pathfinding');
	process.exit(1);
}

const root = new URL('../', import.meta.url);
const target = fileURLToPath(new URL(`src/content/projects/${slug}/`, root));
if (existsSync(target)) {
	console.error(`${target} already exists.`);
	process.exit(1);
}

cpSync(fileURLToPath(new URL('templates/project/', root)), target, { recursive: true });
const file = `${target}index.mdx`;
const today = new Date().toLocaleDateString('en-CA');
writeFileSync(file, readFileSync(file, 'utf8').replace(/^date: .*$/m, `date: ${today}`));
console.log(`Created ${file}`);
