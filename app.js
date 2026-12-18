const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const sets=['Dex-LIBERO-90','RoboCasa GR-1','DexJoCo-XHand','Dex-RoboDojo'];
const movies=[
{drawer:'Open the drawer and put the bowl inside',coffee:'Place the moka pot on the stove',door:'Open the microwave',soup:'Pack a soup can',bowls:'Stack and move the bowls',mug:'Place the red mug',book:'File a book',shelf:'Move a book to the shelf'},
{cup:'Put away a cup',milk:'Load the microwave',can:'Stow a can in the drawer',bottle:'Close the cabinet after storing a bottle',tomato:'Move a tomato to the basket',pepper:'Place a pepper in the pan',eggplant:'Move an eggplant to the pot',croissant:'Plate a croissant'},
{hanoi:'Tower of Hanoi',photo:'Take a photograph',oven:'Cook in the microwave',peg:'Insert the peg',tablet:'Unlock the tablet',glasses:'Fold and store the glasses',mouse:'Move and click the mouse',basket:'Pack and lift the basket'},
{}];
const byId={};
const groups=movies.map((group,i)=>Object.entries(group).map(([id,title])=>byId[id]={id,title,set:sets[i]}));
const priority=['play_Xylophone','pour_balls_into_vase','play_stacking_toy','stack_bowls','deposit_coin','insert_tubes','align_blocks','stack_blocks'];
groups[3]=[...new Set([...priority,...Object.keys(dojo)])].map(key=>{
 const task=dojo[key];
 return byId[key]={...task,set:sets[3]};
});
const list=groups[3].flatMap((_,i)=>[groups[3][i],groups[2][i],groups[1][i],groups[0][i]].filter(Boolean));
const featured=[
 ['play_Xylophone','hanoi','pour_balls_into_vase'],
 ['photo','play_stacking_toy','peg'],
 ['stack_bowls','tablet','insert_tubes'],
 ['cup','oven','drawer']
].map(ids=>ids.map(id=>byId[id]));
const dialog=$('dialog'),player=$('#player'),practice=$('#practice'),reel=$('#reel'),mobile=matchMedia('(max-width:650px)');
let queue=[],at=0,stopped=matchMedia('(prefers-reduced-motion:reduce)').matches;
function watch(items,index,activity=0){
 queue=items;at=(index+items.length)%items.length;
 const skill=items[at];
 const skillLink=$('#skillSource');
 skillLink.hidden=!["01", "02", "03", "04", "06", "07", "08", "10", "13", "14", "15", "17", "18", "19", "20", "21", "22", "30", "36", "38", "54", "56", "58", "66"].includes(skill.num);
 if(!skillLink.hidden)skillLink.href='code.html#'+skill.num;
 if(skill.runs){
  const task=Object.keys(dojo).find(key=>dojo[key].id===skill.id);
  $('#taskSource').href='code.html#'+task;
 }
 const detail=$('#skillDetail');
 detail.hidden=!skill.activities;
 const item=skill.activities?skill.activities[activity]:skill;
 const {id,set,runs,attempts,instruction,source,code}=item;
 const title=skill.title;
 if(skill.activities){
  const pick=$('#activity');
  $('#matchLabel').textContent=skill.match+' · '+roles[skill.role]+' — ';
  $('#skillNote').textContent=skill.note;
  detail.classList.toggle('related',skill.related);
  pick.replaceChildren(...skill.activities.map((a,i)=>new Option(a.title,i)));
  pick.selectedIndex=activity;
  pick.onchange=()=>watch(items,at,pick.selectedIndex);
 }
 $('#caption').textContent=title;
 $('#bench').textContent=set;
 dialog.classList.toggle('hasCode',!!runs);
 $('#program').hidden=!runs;
 $('#trials').hidden=!runs&&!attempts;
 $('#trials label').textContent=attempts?'Recording':'Successful trial';
 const select=$('#trial');
 still(player,'media/'+id+'.jpg','poster');
 if(runs){
  $('#instruction').textContent=instruction;
  $('#source').textContent=source;
  $('#code').textContent=code;
  select.replaceChildren(...runs.map(r=>new Option('Trial '+r.trial,r.id)));
  select.onchange=()=>{
   const run=runs[select.selectedIndex];
   $('#steps').textContent=run.steps.toLocaleString('en-US')+' steps';
   film(player,'media/'+run.id+'.mp4');
   player.play().catch(()=>{});
  };
  select.onchange();
 }else if(attempts){
  select.replaceChildren(...attempts.map(([key,ok],i)=>new Option((i+1)+' · '+(ok?'Success':'Unsuccessful'),key)));
  select.onchange=()=>{
   $('#steps').textContent=attempts.length+' recording'+(attempts.length===1?'':'s');
   film(player,'media/'+select.value+'.mp4');
   player.play().catch(()=>{});
  };
  select.onchange();
 }else film(player,'media/'+id+'.mp4');
 dialog.scrollTop=0;
 if(!dialog.open)dialog.showModal();
 practice.pause();sync();player.play().catch(()=>{});
}
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{player.pause();dropFilm(player);player.load();sync()};
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().top>e.clientY)dialog.close()};
$('#prev').onclick=()=>watch(queue,at-1);
$('#next').onclick=()=>watch(queue,at+1);
dialog.onkeydown=e=>{if(!e.target.matches('video,select,pre')&&['ArrowRight','ArrowLeft'].includes(e.key))watch(queue,at+(e.key==='ArrowRight'?1:-1))};
function card(item,items,live=false){
 const b=document.createElement('button'),src='media/'+item.id;
 b.className='clip';
 b.dataset.set=sets.indexOf(item.set);
 b.innerHTML='<span class="shot">'+(live?'<video loop muted playsinline preload="none" data-image="'+src+'.jpg" data-film="'+src+'.mp4"></video>':'<img loading="lazy" alt="" data-image="'+src+'.jpg">')+'<span class="badge">'+icon(live?'expand':'play')+'</span></span><b>'+item.title+'</b><small>'+item.set+(!live&&item.runs?' · '+item.runs.length+' trials · Code':'')+'</small>';
 setupMedia(b);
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
  if(play&&v.offsetWidth){v.muted=true;v.playbackRate=1.5;v.play().catch(()=>{})}else v.pause();
 }
 $('#motion').innerHTML=icon(stopped?'play':'pause');
 $('#motion').setAttribute('aria-label',stopped?'Play previews':'Pause previews');
}
function setup(){
 $('#dots').replaceChildren();
 const pages=mobile.matches?featured.flat().map(x=>[x]):featured;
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
 $('#galleryInfo').textContent=i===4?'20 of 42 tasks had at least one success. Explore all 197 successful trials and their policy excerpts.':i===3?'The five bimanual tasks use a left and a right XHand.':i===0?'Dex-RoboDojo includes all 197 successes from the December 17 evaluation.':'';
 function render(expanded){
  const clips=i||expanded?q:q.slice(0,8);
  $('#gallery').replaceChildren(...clips.map(x=>card(x,q)));
  more.textContent=expanded?'Show fewer videos':'Show all '+q.length+' tasks';
  more.onclick=()=>{render(!expanded);if(expanded)$('#simulation').scrollIntoView()};
 }
 render(false);
});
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
