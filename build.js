// Copies the site into dist/, fills in the absolute URL used by share previews (og:image needs one),
// and converts the game's JavaScript so older Smart TV browsers (Samsung Tizen 5+, LG webOS 5+, Chromium 63+) can run it.
// Set NO_COMPAT=1 to skip the conversion (the game then needs a modern browser, roughly Chrome 80+).
const fs=require('fs'),path=require('path');
const url=(process.env.SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'')).replace(/\/$/,'');
const TARGET='chrome63';

// Tiny shims for newer built-ins that some TV browsers lack. Safe no-ops on modern browsers.
const POLYFILLS=`<script>(function(){var A=Array.prototype,S=String.prototype;
if(!A.at)Object.defineProperty(A,'at',{value:function(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return this[n]},configurable:true,writable:true});
if(!A.flat)Object.defineProperty(A,'flat',{value:function(d){d=d===undefined?1:d;return d<1?A.slice.call(this):A.reduce.call(this,function(a,v){return a.concat(Array.isArray(v)&&d>1?v.flat(d-1):v)},[])},configurable:true,writable:true});
if(!Object.fromEntries)Object.fromEntries=function(it){var o={};for(var e of it)o[e[0]]=e[1];return o};
if(!S.replaceAll)Object.defineProperty(S,'replaceAll',{value:function(a,b){return typeof a==='string'?this.split(a).join(b):this.replace(a,b)},configurable:true,writable:true});
if(typeof globalThis==='undefined')window.globalThis=window;
if(!window.queueMicrotask)window.queueMicrotask=function(f){Promise.resolve().then(f)};
})();</script>`;

function compat(html){
  let esbuild=null;
  try{esbuild=require('esbuild')}catch(_){}
  if(process.env.NO_COMPAT==='1'||!esbuild){
    console.warn(process.env.NO_COMPAT==='1'?'NO_COMPAT=1: skipping TV compatibility conversion':'esbuild not installed (run "npm install"): skipping TV compatibility conversion');
    return html;
  }
  const t0=Date.now();
  // 1) the embedded Three.js bundle (base64 inside the main script)
  html=html.replace(/atob\('([A-Za-z0-9+\/=]{200000,})'\)/,(m,b64)=>{
    const src=Buffer.from(b64,'base64').toString('utf8');
    const out=esbuild.transformSync(src,{loader:'js',format:'esm',target:TARGET,legalComments:'none'}).code;
    return "atob('"+Buffer.from(out,'utf8').toString('base64')+"')";
  });
  // 2) the game script: wrapped in an async function so top-level await works on old engines
  html=html.replace(/<script type="module">([\s\S]*?)<\/script>/,(m,code)=>{
    const out=esbuild.transformSync('(async()=>{\n'+code+'\n})();',{loader:'js',target:TARGET,legalComments:'none'}).code;
    return POLYFILLS+'<script type="module">'+out.replace(/<\/script/gi,'<\\/script')+'</script>';
  });
  console.log('converted JS for '+TARGET+' in '+(Date.now()-t0)+' ms');
  return html;
}

fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
for(const f of ['index.html','manifest.webmanifest','sw.js','icon-192.png','icon-512.png','apple-touch-icon.png','og-image.jpg']){
  let b=fs.readFileSync(f);
  if(f==='index.html')b=Buffer.from(compat(b.toString('utf8').split('__SITE_URL__').join(url)));
  fs.writeFileSync(path.join('dist',f),b);
}
// copy the voice/ folder (Commander clips) if present
if(fs.existsSync('voice')){fs.mkdirSync('dist/voice',{recursive:true});for(const f of fs.readdirSync('voice'))if(!/\.(txt|md)$/i.test(f))fs.copyFileSync(path.join('voice',f),path.join('dist/voice',f));}
console.log('built dist/ with SITE_URL =',url||'(relative)');
