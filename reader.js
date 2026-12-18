const byId=id=>document.getElementById(id);
const choices=[
 ...sources.skills.filter(s=>s.implementations.length).map(s=>({
  key:s.id,title:s.id+' · '+s.name,detail:s.condition||'Source motion matched to the paper specification.',
  files:s.implementations.map(k=>[k+' · '+sources.bundles[k].name,sources.bundles[k].entry])
 })),
 ...Object.entries(sources.tasks).map(([key,t])=>({
  key,title:'RoboDojo · '+t.name,detail:'Trial '+t.trial+' · The highlighted line starts the excerpt shown with the replay.',
  files:[[t.entry.split('/').pop(),t.entry]],line:t.line
 }))
];
const entry=byId('entry'),list=byId('files'),pre=byId('listing');
function read(){
 const current=choices.find(x=>x.key===location.hash.slice(1))||choices[0];
 byId('heading').textContent=current.title;
 byId('scope').textContent=current.detail;
 for(const a of list.children)a.toggleAttribute('aria-current',a.hash==='#'+current.key);
 entry.replaceChildren(...current.files.map(([name,path])=>new Option(name,path)));
 entry.onchange=()=>{
  byId('path').textContent=entry.value;
  pre.replaceChildren(...sources.code[entry.value].split('\n').map((line,i)=>{
   const span=document.createElement('span');
   span.textContent=line||' ';
   span.dataset.line=i+1;
   if(i+1===current.line)span.className='focus';
   return span;
  }));
  pre.scrollTop=Math.max(0,((current.line||1)-4)*parseFloat(getComputedStyle(pre).lineHeight));
  pre.scrollLeft=0;
 };
 entry.onchange();
}
for(const c of choices){
 const a=document.createElement('a');
 a.textContent=c.title;
 a.href='#'+c.key;
 list.append(a);
}
byId('filter').oninput=e=>{
 const term=e.target.value.trim().toLowerCase();
 for(const a of list.children)a.hidden=!(a.textContent+' '+a.hash).toLowerCase().includes(term);
};
window.addEventListener('hashchange',read);
read();
const active=list.querySelector('[aria-current]');
if(active)list.scrollTop=active.offsetTop-list.offsetTop;
