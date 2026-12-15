const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const sets=['Dex-LIBERO-90','RoboCasa GR-1','DexJoCo-XHand','Dex-RoboDojo'];
const movies=[
{drawer:'Open the drawer and put the bowl inside',coffee:'Place the moka pot on the stove',door:'Open the microwave',soup:'Pack a soup can',bowls:'Stack and move the bowls',mug:'Place the red mug',book:'File a book',shelf:'Move a book to the shelf'},
{cup:'Put away a cup',milk:'Load the microwave',can:'Stow a can in the drawer',bottle:'Close the cabinet after storing a bottle',tomato:'Move a tomato to the basket',pepper:'Place a pepper in the pan',eggplant:'Move an eggplant to the pot',croissant:'Plate a croissant'},
{hanoi:'Tower of Hanoi',photo:'Take a photograph',oven:'Cook in the microwave',peg:'Insert the peg',tablet:'Unlock the tablet',glasses:'Fold and store the glasses',mouse:'Move and click the mouse',basket:'Pack and lift the basket'},
{music:'Play the xylophone',stack:'Stack the blocks',pour:'Pour balls into a vase',coin:'Deposit a coin',tubes:'Insert the tubes',push:'Push the T-shaped block',align:'Align the blocks',sort:'Solve the equation'}];
const byId={},groups=movies.map((group,i)=>Object.entries(group).map(([id,title])=>byId[id]={id,title,set:sets[i]}));
const list=Array.from({length:8},(_,i)=>groups.map(g=>g[i])).flat();
const featured=[['music','hanoi','cup'],['door','photo','pour'],['oven','mug','coin'],['can','peg','tubes']].map(ids=>ids.map(id=>byId[id]));
const dialog=$('dialog'),player=$('#player'),practice=$('#practice'),reel=$('#reel'),mobile=matchMedia('(max-width:650px)');
let queue=[],at=0,stopped=matchMedia('(prefers-reduced-motion:reduce)').matches;
function watch(items,index){
 queue=items;at=(index+items.length)%items.length;
 const {id,title,set}=items[at];
 $('#caption').textContent=title;$('#bench').textContent=set;
 player.poster='media/'+id+'.jpg';player.src='media/'+id+'.mp4';
 if(!dialog.open)dialog.showModal();
 practice.pause();sync();player.play().catch(()=>{});
}
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{player.pause();player.removeAttribute('src');player.load();sync()};
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().top>e.clientY)dialog.close()};
$('#prev').onclick=()=>watch(queue,at-1);
$('#next').onclick=()=>watch(queue,at+1);
dialog.onkeydown=e=>{if(e.target!==player&&['ArrowRight','ArrowLeft'].includes(e.key))watch(queue,at+(e.key==='ArrowRight'?1:-1))};
function card(item,items,live=false){
 const b=document.createElement('button'),src='media/'+item.id;
 b.className='clip';
 b.innerHTML='<span class="shot">'+(live?'<video loop muted playsinline preload="none" poster="'+src+'.jpg" src="'+src+'.mp4"></video>':'<img loading="lazy" alt="" src="'+src+'.jpg">')+'<span class="badge">'+icon(live?'expand':'play')+'</span></span><b>'+item.title+'</b><small>'+item.set+'</small>';
 b.onclick=()=>watch(items,items.indexOf(item));
 return b;
}
function tabs(id,labels,fn){
 const buttons=labels.map((label,i)=>{
  const b=document.createElement('button');b.textContent=label;
  if(!label)b.setAttribute('aria-label','Preview set '+(i+1));
  b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)};
  $(id).append(b);return b;
 });
 buttons[0].click();
}
function sync(){
 const box=reel.getBoundingClientRect();
 const play=!stopped&&!dialog.open&&!$("#assetDialog").open&&!document.hidden&&box.bottom>0&&box.top<innerHeight;
 for(const v of all('#reel video')){
  if(play&&v.offsetWidth){v.muted=true;v.playbackRate=1.35;v.play().catch(()=>{})}else v.pause();
 }
 $('#motion').innerHTML=icon(stopped?'play':'pause');
 $('#motion').setAttribute('aria-label',stopped?'Play previews':'Pause previews');
}
function setup(){
 $('#dots').replaceChildren();
 const pages=mobile.matches?featured.flat().slice(0,8).map(x=>[x]):featured;
 tabs('#dots',pages.map(()=>''),i=>{reel.replaceChildren(...pages[i].map(m=>card(m,featured.flat(),true)));sync()});
}
setup();mobile.onchange=setup;
$('#motion').onclick=()=>{stopped=!stopped;sync()};
new IntersectionObserver(sync).observe(reel);
document.addEventListener('visibilitychange',sync);
const more=$('#more');
tabs('#filters',['All',...sets],i=>{
 const q=i?groups[i-1]:list;
 more.hidden=i!==0;
 function render(expanded){
  $('#gallery').replaceChildren(...q.slice(0,expanded?32:8).map(x=>card(x,q)));
  more.textContent=expanded?'Show fewer videos':'Show more';
  more.onclick=()=>{render(!expanded);if(expanded)$('#simulation').scrollIntoView()};
 }
 render(false);
});
for(const label of ['Object pickup','Drawer opening','Drawer closing','Hinge opening','Hinge closing']){
 const slot=document.createElement('div');slot.className='slot';
 slot.innerHTML='<div class="placeholder">'+icon('film')+'Video coming soon</div>'+label;
 $('#slots').append(slot);
}
const copy=$('#copy');
copy.onclick=async()=>{
 try{await navigator.clipboard.writeText($('#bib').textContent);copy.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents($('#bib'));getSelection().removeAllRanges();getSelection().addRange(range);copy.textContent=document.execCommand('copy')?'Copied':'Text selected'}
 setTimeout(()=>copy.textContent='Copy BibTeX',2000);
};
const menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
$('nav').onclick=()=>menu.setAttribute('aria-expanded',false);
const links=all('nav a');
function active(){
 const current=scrollY+innerHeight>=document.documentElement.scrollHeight-2?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<125).at(-1);
 links.forEach(a=>a.classList.toggle('active',a===current));
}
active();addEventListener('scroll',active,{passive:true});
