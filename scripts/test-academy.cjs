const assert=require('node:assert/strict');
require('../web/academy.js');
const p=LumiAcademy.piano().flatMap(c=>c.lessons),g=LumiAcademy.guitar().flatMap(c=>c.ls);
assert.equal(p.length,720);assert.equal(g.length,612);
assert.equal(new Set([...p,...g].map(l=>l.id)).size,p.length+g.length);
for(const l of p){assert(l.bpm>0);for(const token of l.seq.split(' ')){const [notes,d]=token.split('/');assert(+d>0);for(const n of notes.split('+'))assert.match(n,/^[A-G]#?[2-6]$/)}}
for(const l of g){let end=0;for(const e of l.ev){assert(e.t>=end);assert(e.d>0);end=e.t+e.d;for(const [s,f] of e.n){assert(Number.isInteger(s)&&s>=1&&s<=6);assert(Number.isInteger(f)&&f>=0&&f<=22)}}}
console.log('Validated',p.length,g.length,'exercise structures');

const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
for(const name of ['academy.js','ultimate.js'])new vm.Script(fs.readFileSync(path.join(__dirname,'../web',name),'utf8'),{filename:name});
const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');for(const name of ['academy.js','ultimate.js','ultimate.css'])assert(html.includes(name));
console.log('Ultimate module syntax and integration references verified');
