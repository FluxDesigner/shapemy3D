// Allocate disjoint rectangles, never split a mechanical group.
function layoutBatch(entries,count,X,Y,Z,pad,gap){
 const W=X-2*pad,H=Y-2*pad
 let jobs=[],plates=[]
 if(W<=0||H<=0)throw Error('XYZ')
 for(const [id,P] of Object.entries(entries)){
  const shape=footprint(P),t=fitAngle(shape,X,Y,Z,pad)
  if(!t.ok)throw Error('#'+id+' · '+t.w.toFixed(1)+' × '+t.d.toFixed(1)+' × '+t.h.toFixed(1)+' mm')
  const variants=[t,{...t,w:t.d,d:t.w,c:-t.s,s:t.c,dx:X/2+Y/2-t.dy,dy:Y/2-X/2+t.dx,deg:t.deg+90}]
  for(let copy=1;copy<=count;copy++)jobs.push({id,P,shape,variants,copy,area:t.w*t.d})
 }
 jobs.sort((a,b)=>b.area-a.area)
 for(const j of jobs){
  let best
  for(let index=0;index<=plates.length;index++){
   if(index===plates.length)plates.push({free:[{x:pad,y:pad,w:W,d:H}],items:[]})
   const plate=plates[index]
   for(const r of plate.free)for(const t of j.variants){
    if(t.w>r.w+1e-5||t.d>r.d+1e-5)continue
    let score=Math.min(r.w-t.w,r.d-t.d)
    if(!best||best.score>score)best={plate,r,t,score}
   }
   if(best)break
  }
  if(!best)throw Error('XYZ')
  const {plate,r,t}=best
  plate.free.splice(plate.free.indexOf(r),1)
  let right=r.w-t.w-gap,above=r.d-t.d-gap
  if(right>0)plate.free.push({x:r.x+t.w+gap,y:r.y,w:right,d:right>above?r.d:t.d})
  if(above>0)plate.free.push({x:r.x,y:r.y+t.d+gap,w:right>above?t.w:r.w,d:above})
  plate.items.push({...j,x:r.x,y:r.y,t:{...t,dx:t.dx+r.x+t.w/2-X/2,dy:t.dy+r.y+t.d/2-Y/2}})
 }
 return plates
}
;(()=>{
 const cz=lang==='cs', panel=document.createElement('details')
 panel.id='batch'
 panel.innerHTML='<summary>'+(cz?'Sériový tisk':'Batch printing')+'</summary><div class="xyz"><label>'+(cz?'Sad':'Sets')+'<input type="number" id="copies" min="1" max="50" value="4"></label><label>'+(cz?'Mezera':'Gap')+' mm<input type="number" id="spacing" min="1" max="25" step=".5" value="4"></label></div><output></output><div class="pages"></div><canvas width="500" height="360"></canvas><small></small>'
 $('placement').before(panel)
 let output=panel.querySelector('output'),pages=panel.querySelector('.pages'),cv=panel.querySelector('canvas'),info=panel.querySelector('small')
 let plates=[],active=0,source
 function items(i){return plates[i].items.flatMap(j=>onPlate(j.P,j.t))}
 const one=btn(panel,'onePlate','↓ STL',()=>{if(ready&&source===last)window.plateJob('stl',{P:items(active),name:mode+'-plate-'+(active+1)})})
 const all=btn(panel,'allPlates','↓ ZIP',()=>{
  if(ready&&source===last)window.plateJob('zip',{parts:Object.fromEntries(plates.map((p,i)=>[String(i+1).padStart(2,'0'),items(i)])),name:mode+'-plates'})
 })
 function render(i){
  active=i
  Array.from(pages.children).forEach((el,k)=>el.classList.toggle('active',i===k))
  const X=+$('px').value,Y=+$('py').value,scale=Math.min(472/X,332/Y)
  const c=cv.getContext('2d')
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,500,360)
  c.translate(250,180);c.scale(scale,-scale);c.translate(-X/2,-Y/2)
  c.lineWidth=2/scale;c.strokeStyle='#7798cd';c.strokeRect(0,0,X,Y)
  for(const j of plates[i].items){
   const t=j.t
   c.fillStyle=['#2965e5','#008f83','#ae5624','#7d55d8'][(+j.id||0)%4]
   c.beginPath()
   for(let [x,y] of j.shape.hull)c.lineTo(t.c*x-t.s*y+t.dx,t.s*x+t.c*y+t.dy)
   c.closePath();c.fill()
   c.save();c.translate(j.x+t.w/2,j.y+t.d/2);c.scale(1,-1)
   c.font='bold '+Math.min(23/scale,t.w/4,t.d*.6)+'px system-ui';c.fillStyle='white';c.textAlign='center';c.textBaseline='middle'
   c.fillText(j.id==='all'?j.copy:j.id+'·'+j.copy,0,0);c.restore()
  }
  one.textContent='↓ STL · '+(cz?'podložka ':'plate ')+(i+1)
  info.textContent=cz?'Popisek = díl · sada. Obrysy jsou orientační.':'Part · set. Approximate outlines.'
 }
 function plan(){
  source=null;pages.replaceChildren();one.disabled=all.disabled=true;cv.hidden=true;info.textContent='';output.textContent='—'
  if(!panel.open||!ready)return
  const n=Math.max(1,Math.min(50,Math.round(+$('copies').value))),g=Math.max(1,Math.min(25,+$('spacing').value))
  $('copies').value=n;$('spacing').value=g
  try{
   const entries=['box','drw','jar','fit','car','pair'].includes(mode)?groups(last.P):{all:last.P}
   if(n*stats.n>1500000||n*Object.keys(entries).length>300)throw Error(cz?'Sniž počet sad':'Reduce sets')
   plates=layoutBatch(entries,n,+$('px').value,+$('py').value,+$('pz').value,+$('margin').value,g)
   source=last
   output.textContent=(cz?'Podložky: ':'Plates: ')+plates.length+' · '+(n*Object.keys(entries).length)+(cz?' skupin':' groups')+' · ≈ '+(n*stats.vol*+$('mat').value*+$('fill').value/100).toFixed(1)+' g'
   plates.forEach((p,i)=>btn(pages,'plate'+i,String(i+1),()=>render(i)))
   all.textContent='↓ ZIP · '+plates.length+' × STL'
   cv.hidden=false;one.disabled=all.disabled=false;render(0)
  }catch(e){output.textContent='⚠ '+e.message}
 }
 panel.onchange=plan;panel.ontoggle=plan;$('margin').addEventListener('change',plan)
 const prev=measure
 measure=function(){prev();plan()}
 const old=update
 update=function(fit){old(fit);if(!ready)plan()}
 const mobileButton=btn(bar,'batchOpen',cz?'Série':'Batch',()=>{
  panelSide(true);panel.open=true;panel.scrollIntoView({block:'start'})
 })
 $('redo').after(mobileButton)
})()
