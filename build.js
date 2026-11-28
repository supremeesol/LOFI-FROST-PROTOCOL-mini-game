// Copies the site into dist/ and fills in the absolute URL used by share previews (og:image needs one).
const fs=require('fs'),path=require('path');
const url=(process.env.SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'')).replace(/\/$/,'');
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
for(const f of ['index.html','manifest.webmanifest','sw.js','icon-192.png','icon-512.png','apple-touch-icon.png','og-image.jpg']){
  let b=fs.readFileSync(f);
  if(f==='index.html')b=Buffer.from(b.toString('utf8').split('__SITE_URL__').join(url));
  fs.writeFileSync(path.join('dist',f),b);
}
console.log('built dist/ with SITE_URL =',url||'(relative)');
