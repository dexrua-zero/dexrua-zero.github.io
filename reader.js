const byId=id=>document.getElementById(id);
const choices=sources.skills.map(s=>({
 key:'skill-'+s.id,paper:s.paper_id,title:s.id+' · '+s.name,
 detail:s.condition||'The archived controller implements the corresponding source motion.',
 files:s.implementations.map(k=>[k+' · '+sources.bundles[k].name,sources.bundles[k].entry])
}));
const entry=byId('entry'),list=byId('files'),pre=byId('listing');
function read(){
 const current=choices.find(x=>x.key===location.hash.slice(1)||x.paper===location.hash.slice(1))||choices[0];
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
   return span;
  }));
  pre.scrollTop=0;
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
