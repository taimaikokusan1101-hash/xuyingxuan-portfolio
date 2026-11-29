const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const outputRoot = path.join(projectRoot, 'dist');
const publicRoot = path.join(projectRoot, 'public');
const ignoredNames = new Set(['.git', '.codex', '.agents', '.netlify', 'node_modules', 'dist', '.DS_Store']);
const siteDirectories = new Set(['assets', 'collection', 'projects']);

function shouldCopy(sourcePath) {
  const relativePath = path.relative(projectRoot, sourcePath);
  if (!relativePath) return true;
  return !relativePath.split(path.sep).some((part) => ignoredNames.has(part));
}

// The source assets stay untouched. Only the generated dist directory is refreshed.
fs.rmSync(outputRoot, { recursive: true, force: true });
fs.mkdirSync(outputRoot, { recursive: true });

for (const entry of fs.readdirSync(projectRoot)) {
  // Only publish website files; work/ may contain private deployment metadata.
  if (!siteDirectories.has(entry) && !/\.(html|css|js)$/.test(entry) && !['_headers', '_redirects', 'robots.txt', 'sitemap.xml'].includes(entry)) continue;
  const sourcePath = path.join(projectRoot, entry);
  const outputPath = path.join(outputRoot, entry);
  fs.cpSync(sourcePath, outputPath, { recursive: true, filter: shouldCopy });
}

// Files in public/ are authored at their final URL path, matching common static-site conventions.
if (fs.existsSync(publicRoot)) {
  for (const entry of fs.readdirSync(publicRoot)) {
    fs.cpSync(path.join(publicRoot, entry), path.join(outputRoot, entry), { recursive: true, filter: shouldCopy });
  }
}

console.log(`Static site built at ${outputRoot}`);
