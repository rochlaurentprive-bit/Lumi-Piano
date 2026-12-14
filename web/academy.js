/* Original, deterministic practice curriculum. No external assets. */
(function(root){
const names=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const note=m=>names[m%12]+(Math.floor(m/12)-1);
const p=[
['Coordination','Coordination',[0,2,4,2,1,3,4,0],[0,2,4,5,7]],
['Gammes majeures','Major scales',[0,1,2,3,4,5,6,7,6,5,4,3,2,1,0],[0,2,4,5,7,9,11,12]],
['Gammes mineures','Minor scales',[0,1,2,3,4,5,6,7,6,5,4,3,2,1,0],[0,2,3,5,7,8,10,12]],
['Arpèges majeurs','Major arpeggios',[0,1,2,3,2,1,0],[0,4,7,12]],
['Arpèges mineurs','Minor arpeggios',[0,1,2,3,2,1,0],[0,3,7,12]],
['Pentatonique','Pentatonic',[0,2,1,3,2,4,3,0],[0,2,4,7,9]],
['Blues','Blues',[0,1,2,3,4,5,4,2,1,0],[0,3,5,6,7,10]],
['Intervalles','Intervals',[0,2,0,3,0,4,0,5],[0,2,4,5,7,9]],
['Syncopes','Syncopation',[0,1,2,1,3,2,4,0],[0,2,4,7,9]],
['Accords majeurs','Major chords',[0,1,2,1,0],[0,4,7]],
['Accords mineurs','Minor chords',[0,1,2,1,0],[0,3,7]],
['Basse alternée','Alternating bass',[0,1,0,2,0,1,0,2],[0,7,12]],
['Jazz septièmes','Jazz sevenths',[0,1,2,3,2,1,0],[0,4,7,10]],
['Motifs mélodiques','Melodic patterns',[0,1,3,2,4,3,1,0],[0,2,4,5,7]],
['Indépendance','Hand independence',[0,1,2,3,4,3,2,1],[0,2,4,5,7]]];
const g=[
['Chromatique','Chromatic',[0,1,2,3,2,1,0]],
['Permutation','Finger permutations',[0,2,1,3,1,2,0]],
['Médiator alterné','Alternate picking',[0,2,3,2,0,3,2,0]],
['Pentatonique mineure','Minor pentatonic',[0,3,5,7,5,3,0]],
['Pentatonique majeure','Major pentatonic',[0,2,4,7,4,2,0]],
['Blues','Blues',[0,3,5,6,7,6,5,3,0]],
['Legato','Legato',[0,2,3,2,0]],
['Slides','Slides',[0,2,5,2,0]],
['Palm mute','Palm mute',[0,0,3,0,5,0,3,0]],
['Riffs','Riffs',[0,0,3,5,3,0,5,3]],
['Intervalles','Intervals',[0,2,0,4,0,5,0,7]],
['Sauts de corde','String skipping',[0,2,3,2,0,3,2,0]],
['Power chords','Power chords',[0,3,5,3,0]],
['Double stops','Double stops',[0,2,3,2,0]],
['Rythmes pointés','Dotted rhythms',[0,2,3,2,0]],
['Endurance','Endurance',[0,1,2,3,0,1,2,3]],
['Phrasé','Phrasing',[0,3,5,3,0,2,0]]];
function piano(){return p.map(([fr,en,pattern,scale],i)=>({n:fr+' · Ultimate',en:en+' · Ultimate',c:'#8ce5ff',lessons:Array.from({length:48},(_,j)=>{const k=j%12,v=Math.floor(j/12),r=60+k,lv=v+1;const seq=pattern.map((x,z)=>{let m=r+scale[x],ns=i===9||i===10?[r,r+scale[1],r+scale[2]].map((a,k)=>a+(k<x?12:0)):i===14?[r-12,m]:[i===11?m-12:m];return ns.map(note).join('+')+'/'+(i===8?(z%2?1.5:.5):v===0?1:v===1?.5:v===2?(z%2?.5:1.5):.5)}).join(' ');return {id:'u-p-'+i+'-'+j,type:'song',t:fr+' · '+names[k]+' · '+(v+1),s:'Ultimate / '+en,bpm:55+v*15,lv,intro:'Joue lentement et régulièrement. / Play slowly and evenly.',seq,mode:v>=2?'rhythm':undefined,en:[en+' · '+names[k]+' · '+(v+1),'Ultimate','Play slowly and evenly.']}})}))}
function guitar(){return g.map(([fr,en,pattern],i)=>({n:fr+' · Ultimate',en:en+' · Ultimate',c:'#ff9f91',why:'Précision et régularité / Accuracy and timing',lv:1,ls:Array.from({length:36},(_,j)=>{const s=6-j%6,v=Math.floor(j/12),pos=1+Math.floor(j/6)%2*4;let t=0;const ev=pattern.map((f,z)=>{const st=i===12?Math.max(2,s):i===11?(z%2?Math.max(1,s-2):s):i===13?Math.max(2,s):s;const d=i===14?(z%2?.5:1.5):v===0?1:.5;const n=i===12?[[st,pos+f],[st-1,pos+f+2]]:i===13?[[st,pos+f],[st-1,pos+f]]:[[st,pos+f]];const e={t,d,n,x:i===6?(z===0?'':f>pattern[z-1]?'h':'p'):i===7?(z===0?'':'s'):i===8?'pm':''};t+=d;return e});return{id:'u-g-'+i+'-'+j,t:fr+' · '+s+'/'+pos+' · '+(v+1),s:en,bpm:55+v*20,lv:v+1,ev,tip:'Garde la main détendue. / Keep your hand relaxed.',mode:v===2?'rhythm':undefined}})}))}
root.LumiAcademy={piano,guitar};
})(typeof globalThis==='object'?globalThis:this);
