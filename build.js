// Build a static distribution and fill the absolute URL used by share previews.
const fs = require('fs');
const path = require('path');

const siteUrl = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
  : '')).replace(/\/$/, '');
const output = 'dist';
const assets = [
  'index.html',
  'manifest.webmanifest',
  'sw.js',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'og-image.jpg',
  'frost-menu.css',
  'frost-menu.js',
  'frost-desktop-v4.jpg',
  'frost-portrait-v4.jpg',
  'art/arcade.jpg',
  'art/holiday.jpg',
  'art/billboard-arcade.jpg',
  'art/billboard-holiday.jpg',
];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, 'art'), { recursive: true });
for (const file of assets) {
  const contents = fs.readFileSync(file);
  fs.writeFileSync(path.join(output, file), file === 'index.html'
    ? contents.toString('utf8').split('__SITE_URL__').join(siteUrl)
    : contents);
}

if (fs.existsSync('voice')) {
  fs.mkdirSync(path.join(output, 'voice'), { recursive: true });
  for (const file of fs.readdirSync('voice')) {
    if (!/\.(txt|md)$/i.test(file)) {
      fs.copyFileSync(path.join('voice', file), path.join(output, 'voice', file));
    }
  }
}
console.log('built dist/ with SITE_URL =', siteUrl || '(relative)');
