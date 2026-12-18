const navy='#295b80',orange='#ad592b';
const tag=(x,y,t,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+t+'</text>';
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="4" stroke="white" stroke-width="1.4" fill="'+c+'"/>';
const line=(pts,c,w=3)=>'<polyline points="'+pts.map(pt=>pt.join(',')).join(' ')+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const X=n=>54+405*n, Y=v=>216-194*v;
function grid(yt,xt,percent=false){
 return yt.map(v=>line([[54,Y(v/yt.at(-1))],[459,Y(v/yt.at(-1))]],'#d7e1e8',1)+tag(45,Y(v/yt.at(-1))+5,v+(percent?'%':''),'end')).join('')+xt.map(([pos,t])=>tag(X(pos),241,t)).join('');
}
const corpus=[100,200,500,1000,2000,5000,10224],runs=[[26,35,46,53,61,65,66],[28,34,43,51,57,63,66],[26,31,43,51,57,62,66]];
const log=n=>Math.log(n/100)/Math.log(102.24);
const points=series=>series.map((v,i)=>[X(log(corpus[i])),Y(v/70)]);
const averages=points(corpus.map((_,i)=>runs.reduce((s,r)=>s+r[i],0)/3));
$('#growth').innerHTML=grid([0,20,40,60,70],corpus.map(n=>[log(n),n.toLocaleString('en-US')]))+runs.map(r=>line(points(r),'#aabfce',1.6)).join('')+line(averages,navy)+averages.map(([x,y],i)=>'<g><title>'+corpus[i]+' instructions · '+((216-y)/194*70).toFixed(1)+' specifications</title>'+dot(x,y,navy)+'</g>').join('')+tag(457,17,66);
const sum=arr=>arr.reduce((a,b)=>a+b,0),pct=n=>(100*n).toFixed(1)+'%';
const matched=Array.from({length:67},(_,n)=>{
 const tasks=requirements.map(t=>t.filter(rank=>rank<=n).length);
 const steps=sets.map((_,k)=>sum(frequencies.slice(0,n).map(r=>r[k+1])));
 return {tasks,steps,task:sum(tasks)/167,transition:sum(steps)/649}
});
const series=k=>matched.map((r,i)=>[X(i/66),Y(r[k])]);
const background=grid([0,25,50,75,100],[0,10,20,30,40,50,60,66].map(n=>[n/66,n]),true)+line(series('transition'),orange)+line(series('task'),navy);
const slider=$('#rank'),matrix=$('#matrix');
matrix.innerHTML=['RoboUniverse-10K',...sets].map((name,j)=>'<div class="band"><span>'+name+'</span><div class="cells">'+frequencies.map((r,i)=>'<button tabindex="-1" data-rank="'+(i+1)+'" title="'+name+' · '+candidates[i].num+' '+candidates[i].name+' · '+r[j]+' occurrences" style="background:'+(r[j]?'rgba(32,84,122,'+(.26+.74*Math.log1p(r[j])/Math.log1p(j?80:7395))+')':'#edf1f5')+'"></button>').join('')+'</div><span class="fraction"></span></div>').join('');
matrix.onclick=e=>{if(e.target.dataset.rank){slider.value=e.target.dataset.rank;updateCoverage()}};
function updateCoverage(){
 const n=Number(slider.value),r=matched[n],x=X(n/66);
 $('#amount').textContent=n;
 const candidate=candidates[n-1],skill=inventory.find(s=>s.paper===candidate.num);
 const link=$('#seeSkill');
 link.textContent=skill?'View skill '+skill.num+' · '+skill.name+' →':candidate.name+' · Candidate only';
 if(skill)link.href='#footage';
 else link.removeAttribute('href');
 $('#taskTotal').textContent=pct(r.task);$('#stepTotal').textContent=pct(r.transition);
 $('#readout').textContent=sum(r.tasks)+' / 167 tasks · '+sum(r.steps)+' / 649 transitions';
 $('#curve').innerHTML=background+line([[x,22],[x,216]],'#7890a2',1.4)+dot(x,Y(r.task),navy)+dot(x,Y(r.transition),orange);
 all('.fraction').forEach((el,i)=>el.textContent=i?r.tasks[i-1]+' / '+requirements[i-1].length:pct(sum(frequencies.slice(0,n).map(v=>v[0]))/26528));
 matrix.style.setProperty('--cut',n/66*100+'%');
}
slider.oninput=updateCoverage;
$('#curve').onclick=e=>{const p=e.currentTarget.getBoundingClientRect();slider.value=Math.round(((e.clientX-p.left)/p.width*490-54)*66/405);updateCoverage()};
updateCoverage();

const modelDialog=$('#assetDialog'),moreObjects=$('#expandAssets');
const categories=['Training assets','Tools & props','Tiny objects','Utensils','Bowls & boxes','Furniture','Kitchen','Office','Fixtures & cases','Equipment','Held-out shapes','Design studies'];
const order=[0, 331, 248, 323, 3, 272, 326, 320, 262, 254, 341, 325, 70, 102, 80, 5, 265, 286, 246, 271, 280, 258, 16, 88, 2, 101, 4, 21, 107, 12, 15, 44, 50, 32, 7, 41, 47, 111, 34, 23, 29, 46, 38, 17, 58, 51, 135, 125, 159, 177, 129, 100, 117, 147, 166, 176, 200, 174, 205, 226, 233, 130, 242, 164];
const bins=categories.slice(1,-2).map(c=>objects.map((o,i)=>i).filter(i=>!order.includes(i)&&objects[i][0]===c));
while(bins.some(b=>b.length))for(const b of bins)if(b.length)order.push(b.shift());
let chosen=[],cursor=0;
function inspect(j){
 cursor=(j+chosen.length)%chosen.length;
 const i=chosen[cursor],[type,src,name,size,label]=objects[i];
 $('#joint').hidden=!!size;
 $('#dimensions').hidden=!size;
 $('#dimensions').textContent=type==='Tools & props'?'Panda + XHand · source model':size?'Dimensions · '+size:'';
 $('#related p').textContent=label||'Training clip';
 $('#objectName').textContent=name?name:type==='Design studies'?'Design study · illustrative variant':type+' · 3D model';
 $('#related').hidden=!src;
 modelDialog.classList.toggle('withFilm',!!src);
 if(!modelDialog.open)modelDialog.showModal();
 sync();trainingSync();
 practice.pause();dropFilm(practice);
 if(src){film(practice,'media/'+src+'.mp4');still(practice,'media/'+src+'.jpg','poster');practice.play().catch(()=>{})}
 $('#model').style.backgroundImage='url('+$('#objects img[data-image="media/asset'+i+'.webp"]')?.src+')';
 if(window.displayAsset){window.displayAsset(i);$('#model').style.backgroundImage='none'}
 else if(!$('#viewerCode')){
  const script=document.createElement('script');script.id='viewerCode';script.src='viewer.js';
  script.onload=()=>{if(window.displayAsset)inspect(cursor);else modelDialog.classList.add('static')};
  document.head.append(script);
 }
}
modelDialog.onclose=()=>{practice.pause();dropFilm(practice);sync();trainingSync()};
$('#prior').onclick=()=>inspect(cursor-1);$('#following').onclick=()=>inspect(cursor+1);
$('#exitModel').onclick=()=>modelDialog.close();
for(const panel of [modelDialog,dialog])panel.addEventListener('click',e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()});
tabs('#types',categories,i=>{
 chosen=i?objects.map((_,k)=>k).filter(k=>objects[k][0]===categories[i]):order;
 const notes={
  'Tiny objects':'Blocks, pegs and balls at seven sizes from 6 to 22 mm. The thumbnails are scaled to fit.',
  'Held-out shapes':'These 20 shapes were reserved for validation. Select a model to see its dimensions.',
  'Design studies':'Illustrative variations in shape and color, excluded from experiments.'
 };
 $('#assetInfo').textContent=notes[categories[i]]||chosen.length+' models · Select a model to inspect it in 3D.';
 $('#study').textContent='The film icon marks models with a recorded clip.';
 const pageSize=mobile.matches?12:18;
 function drawObjects(limit){
  const full=limit>=chosen.length;
  $('#objects').replaceChildren(...chosen.slice(0,limit).map((idx,j)=>{
   const b=document.createElement('button');
   b.setAttribute('aria-label','Explore '+(objects[idx][2]||objects[idx][0]+' model '+(j+1)));
   b.innerHTML='<img loading="lazy" data-image="media/asset'+idx+'.webp" alt="">'+(objects[idx][1]?icon('film'):'')+(objects[idx][0]==='Tiny objects'?'<span>'+objects[idx][2]+'</span>':'');
   setupMedia(b);b.onclick=()=>inspect(j);return b;
  }));
  moreObjects.hidden=chosen.length<=pageSize;
  moreObjects.textContent=full?'Show fewer':'Show more';
  moreObjects.onclick=()=>{drawObjects(full?pageSize:limit+pageSize);if(full)$('#skills').scrollIntoView()};
 }
 drawObjects(pageSize);
});
let running=!stopped;
const wall=$('#videos');
function trainingSync(){
 const active=running&&!document.hidden&&!dialog.open&&!modelDialog.open;
 const visible=all('#videos video').filter(v=>{const r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});
 for(const v of all('#videos video')){
  if(active&&visible.slice(0,mobile.matches?4:6).includes(v)){
   if(!v.src)film(v,v.dataset.src);
   v.muted=true;v.play().catch(()=>{});
  }else v.pause();
 }
 $('#motionTraining').textContent=running?'Pause previews':'Play previews';
}
const observer=new IntersectionObserver(trainingSync);
const activityIndex=new Map(trainingLibrary.map(a=>[a.id,a]));
const roles={S:'Single hand',B:'Cooperative bimanual',H:'Handover',A:'Stabilizer and actuator'};
for(const clip of sourceReplays)activityIndex.set(clip.id,clip);
const training=inventory.map(s=>({
 ...s,activities:s.clips.map(id=>activityIndex.get(id)||byId[id]),title:s.num+' · '+s.name
}));
const archive=$('#archive');
trainingLibrary.forEach((item,i)=>archive.add(new Option(item.title,i)));
archive.onchange=()=>{
 if(archive.value!=='')watch(trainingLibrary,Number(archive.value));
 archive.value='';
};
const jump=$('#skillJump'),typeFilter=$('#matchType'),moreSkills=$('#moreClips');
jump.add(new Option('Find a skill by number or name',''));
training.forEach(s=>jump.add(new Option(s.title,s.num)));
function renderSkills(expanded=false){
 const selected=training.filter(s=>typeFilter.value==='all'||s.scope===typeFilter.value);
 const visible=expanded?selected:selected.slice(0,12);
 observer.disconnect();
 all('#videos video').forEach(v=>v.pause());
 wall.replaceChildren(...visible.map((s,index)=>{
  const b=document.createElement('button'),m=s.activities[0];
  b.dataset.kind=m.kind||'benchmark';
  b.dataset.skill=s.num;

  b.innerHTML='<span class="shot"><video muted playsinline loop preload="none" data-image="media/'+m.id+'.jpg" data-src="media/'+m.id+'.mp4"></video><span class="sid">'+s.num+'</span><span class="badge">'+icon('play')+'</span></span><b>'+s.name+'</b><small>'+s.match+' · '+m.title+'</small>';
  setupMedia(b);b.onclick=()=>watch(selected,index);
  observer.observe(b);
  return b;
 }));
 $('#clipSummary').textContent='Showing '+visible.length+' of '+selected.length+' skills';
 moreSkills.hidden=selected.length<=12;
 moreSkills.textContent=expanded?'Show fewer':'Show all '+selected.length+' skills';
 moreSkills.onclick=()=>{renderSkills(!expanded);if(expanded)$('#footage').scrollIntoView()};
 trainingSync();
}
jump.onchange=()=>{if(jump.value)watch(training,Number(jump.value)-1);jump.value=''};
typeFilter.onchange=()=>renderSkills();
$('#seeSkill').onclick=e=>{
 e.preventDefault();
 const i=training.findIndex(s=>Number(s.paper)===Number(slider.value));
 if(i>=0)watch(training,i);
};
renderSkills();
$('#motionTraining').onclick=()=>{running=!running;trainingSync()};
document.addEventListener('visibilitychange',trainingSync);
new MutationObserver(trainingSync).observe(dialog,{attributes:true,attributeFilter:['open']});
