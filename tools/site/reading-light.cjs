const fs = require('node:fs');
const path = require('node:path');

// Remove the retired pointer glow. Keep this export for existing build callers.
function applyReadingLight(root) {
  const pages = [];
  function visit(directory) {
    for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const file = path.join(directory, entry.name);
      const relative = path.relative(root, file).split(path.sep).join('/');
      if (relative === 'digest/mail' || relative === 'CV4job/index.html') continue;
      if (entry.isDirectory()) { visit(file); continue; }
      if (!entry.isFile() || !/\.html?$/i.test(entry.name)) continue;
      const original = fs.readFileSync(file, 'utf8');
      if (!/<\/head>/i.test(original) || !/<body\b/i.test(original)) continue;
      let html = original.replace(/^[ \t]*<!-- reading-light:start -->[\s\S]*?<!-- reading-light:end -->\r?\n?/gm, '');
      // Upgrade earlier digest pages which included the same assets directly.
      html = html.replace(/^[ \t]*<link\b[^>]*href=["']\/digest\/assets\/reading-light\.css(?:\?[^"']*)?["'][^>]*>\r?\n?/gm, '')
        .replace(/^[ \t]*<script\b[^>]*src=["']\/digest\/assets\/reading-light\.js(?:\?[^"']*)?["'][^>]*><\/script>\r?\n?/gm, '');
      if (html !== original) fs.writeFileSync(file, html);
      pages.push(relative);
    }
  }
  visit(root);
  return pages;
}

if (require.main === module) {
  const pages = applyReadingLight(path.resolve(__dirname, '../..'));
  console.log('Removed legacy soft lighting from ' + pages.length + ' website pages.');
}
module.exports = {applyReadingLight};
