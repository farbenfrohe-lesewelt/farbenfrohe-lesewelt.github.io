'use strict';
const cards=[...document.querySelectorAll('.topic')], phaseButtons=[...document.querySelectorAll('.phase')], query=document.getElementById('query'), count=document.getElementById('result-count'), empty=document.getElementById('empty');
let selected='all', expanded=false;
const more=document.getElementById('more');
const names={all:'Eure nächsten Schritte',preg:'Vorbereitung auf das Baby',new:'Ruhig zusammen ankommen',crawl:'Ein krabbelkindgerechtes Zuhause',toddler:'Alltag mit Kind und Katze'};
const normalize=s=>s.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').trim();
function filter(){
  const terms=normalize(query.value).split(/\s+/).filter(Boolean);
  let visible=0;
  const compact=selected==='all'&&!terms.length&&!expanded;
  cards.forEach(c=>{const matchPhase=selected==='all'||c.dataset.phase.split(' ').includes(selected);const text=normalize(c.textContent+' '+c.dataset.keywords);const matchSearch=terms.every(t=>text.includes(t));const matching=matchPhase&&matchSearch;if(matching)visible++;c.hidden=!matching||(compact&&visible>6)});
  count.textContent=compact&&visible>6?'6 von '+visible+' Themen':visible===1?'1 Thema':visible+' Themen';more.hidden=!compact||visible<=6;empty.hidden=visible!==0;document.getElementById('results-title').textContent=names[selected];
  phaseButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.phase===selected)));
}
phaseButtons.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.phase===selected?'all':b.dataset.phase;query.value='';expanded=false;filter()}));
query.addEventListener('input',filter);
function reset(){selected='all';query.value='';expanded=true;filter();}document.getElementById('reset').addEventListener('click',reset);document.getElementById('empty-reset').addEventListener('click',reset);more.addEventListener('click',()=>{expanded=true;filter()});filter();
const samples=[{n:12,label:'Quickstart'},{n:14,label:'Problem-Finder'},{n:58,label:'Alltagshilfe'}];
let at=0;const tabs=[...document.querySelectorAll('[data-page]')],page=document.getElementById('page-image'),prev=document.getElementById('prev'),next=document.getElementById('next'),dialog=document.getElementById('page-dialog');
function show(i){if(i<0||i>=samples.length)return;at=i;let item=samples[i];page.src='/assets/verlag/seite-'+item.n+'-gross.webp';page.alt='Buchseite '+item.n+', '+item.label;document.getElementById('page-status').textContent='Seite '+item.n+' · '+(i+1)+' von '+samples.length;prev.disabled=i===0;next.disabled=i===samples.length-1;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
tabs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));prev.addEventListener('click',()=>show(at-1));next.addEventListener('click',()=>show(at+1));
document.getElementById('zoom').addEventListener('click',()=>{const image=document.getElementById('zoom-image');image.src=page.src;image.alt=page.alt;document.getElementById('zoom-title').textContent='Buchseite '+samples[at].n+' · '+samples[at].label;dialog.showModal()});
document.getElementById('close-zoom').addEventListener('click',()=>dialog.close());
