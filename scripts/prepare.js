// Copie web/index.html vers app/ et remplace les bibliothèques en ligne par des copies locales (app hors ligne).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const three = path.dirname(require.resolve('three/package.json'));
const out = path.join(root, 'app');
fs.mkdirSync(path.join(out, 'vendor'), { recursive: true });

const files = {
  'three.min.js': 'build/three.min.js',
  'CopyShader.js': 'examples/js/shaders/CopyShader.js',
  'LuminosityHighPassShader.js': 'examples/js/shaders/LuminosityHighPassShader.js',
  'EffectComposer.js': 'examples/js/postprocessing/EffectComposer.js',
  'RenderPass.js': 'examples/js/postprocessing/RenderPass.js',
  'ShaderPass.js': 'examples/js/postprocessing/ShaderPass.js',
  'UnrealBloomPass.js': 'examples/js/postprocessing/UnrealBloomPass.js',
};
for (const [name, src] of Object.entries(files)) fs.copyFileSync(path.join(three, src), path.join(out, 'vendor', name));

let html = fs.readFileSync(path.join(root, 'web', 'index.html'), 'utf8');
html = html
  .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'vendor/three.min.js')
  .replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@0\.128\.0\/examples\/js\/(?:shaders|postprocessing)\/(\w+\.js)/g, 'vendor/$1');
if (/cdn\.jsdelivr|cdnjs/.test(html)) throw new Error('Une bibliothèque en ligne reste dans index.html');
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.cpSync(path.join(root, 'web', 'voices'), path.join(out, 'voices'), { recursive: true });
for (const name of ['ultimate.css','ultimate.js','academy.js']) fs.copyFileSync(path.join(root,'web',name),path.join(out,name));
console.log('app/ prêt');
