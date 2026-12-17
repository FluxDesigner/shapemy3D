// Planar rotation only. Use the convex hull of all projected vertices.
function footprint(P){
 const points=new Map()
 let minZ=Infinity,maxZ=-Infinity
 for(const {a} of P)for(let i=0;i<a.length;i+=3){
  let x=a[i],y=a[i+1],z=a[i+2]
  minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)
  const key=x+','+y
  if(!points.has(key))points.set(key,[x,y])
 }
 const sorted=[...points.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1])
 function half(rows){
  const out=[]
  for(const p of rows){
   while(out.length>1){
    const a=out[out.length-2],b=out[out.length-1]
    if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break
    out.pop()
   }
   out.push(p)
  }
  out.pop();return out
 }
 return {hull:half(sorted).concat(half(sorted.reverse())),minZ,h:maxZ-minZ}
}
function fitAngle({hull,minZ,h},X,Y,Z,pad){
 let best
 for(let deg=0;deg<180;deg++){
  const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
  for(const [x,y] of hull){
   const u=c*x-s*y,v=s*x+c*y
   x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)
  }
  const w=x1-x0,d=y1-y0,gap=Math.min((X-w)/2,(Y-d)/2)
  if(!best||gap>best.gap+.00001)best={deg,c,s,w,d,h,gap,dx:(X-x0-x1)/2,dy:(Y-y0-y1)/2,minZ,ok:gap>=pad-.00001&&h<=Z+.00001}
  if(!deg&&best.ok)break
 }
 return best
}
function onPlate(P,t){
 return P.map(p=>({k:p.k,a:mv(p.a,(x,y,z)=>[x*t.c-y*t.s+t.dx,x*t.s+y*t.c+t.dy,z-t.minZ])}))
}
;(()=>{
 const area=document.createElement('details')
 area.id='placement'
 const cz=lang==='cs'
 area.innerHTML='<summary>'+(cz?'Umístění na podložce':'Bed layout')+'</summary><label>'+(cz?'Rezerva od okraje (mm)':'Margin (mm)')+' <input id="margin" type="number" min="0" max="40" step=".5"></label><select id="piece" aria-label="Part"></select><canvas width="460" height="300"></canvas><output></output>'
 $('result').after(area)
 const input=$('margin'),choice=$('piece'),cv=area.querySelector('canvas'),out=area.querySelector('output')
 input.value=read('margin',3)
 let cached,parts,t,entries,key
 const download=btn(area,'plateSTL',cz?'↓ STL v této poloze':'↓ Positioned STL',()=>{
  if(ready&&t?.ok)save(mode+'-'+choice.value+'-'+t.deg+'deg','stl',stl(onPlate(parts,t)))
 })
 function paint(){
  download.disabled=true
  if(!ready||!area.open)return
  const pad=Math.min(40,Math.max(0,+input.value)),[x,y,z]=['px','py','pz'].map(k=>+$(k).value)
  if(last!==cached){
   const old=choice.value
   cached=last;key=null;entries={all:last.P}
   if(['drw','jar','box','fit','car','pair'].includes(mode))Object.assign(entries,groups(last.P))
   choice.replaceChildren(new Option(cz?'Celá sestava':'All parts','all'))
   for(const k in entries)if(k!=='all')choice.add(new Option('ZIP · '+k,k))
   if(old in entries)choice.value=old
   choice.hidden=choice.options.length===1
  }
  if(key!==choice.value){key=choice.value;parts=entries[key];area.shape=footprint(parts)}
  t=fitAngle(area.shape,x,y,z,pad)
  const ctx=cv.getContext('2d'),scale=Math.min(424/Math.max(x,t.w),262/Math.max(y,t.d))
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,460,300)
  ctx.translate(230,150);ctx.scale(scale,-scale);ctx.translate(-x/2,-y/2)
  ctx.strokeStyle='#7794be';ctx.lineWidth=2/scale;ctx.strokeRect(0,0,x,y)
  ctx.setLineDash([6/scale,5/scale]);ctx.strokeRect(pad,pad,x-2*pad,y-2*pad);ctx.setLineDash([])
  ctx.fillStyle=t.ok?'#2266fa66':'#f25a4166';ctx.strokeStyle=t.ok?'#387aff':'#f25a41'
  ctx.beginPath()
  for(let [a,b] of area.shape.hull)ctx.lineTo(a*t.c-b*t.s+t.dx,a*t.s+b*t.c+t.dy)
  ctx.closePath();ctx.fill();ctx.stroke()
  out.textContent=(t.ok?'✓ ':'⚠ ')+t.deg+'° · '+[t.w,t.d,t.h].map(n=>+n.toFixed(2)).join(' × ')+' mm · '+(t.ok?(cz?'okraj ':'margin ')+t.gap.toFixed(1)+' mm':(cz?'Nevyhovuje':'No fit'))
  download.disabled=!t.ok
 }
 area.ontoggle=paint;choice.onchange=paint;input.onchange=()=>{input.value=Math.max(0,Math.min(40,+input.value));write('margin',+input.value);paint()}
 const prev=measure
 measure=function(){prev();paint()}
})()
;(()=>{
 const mobileBar=document.querySelector('.mobile')
 const short=btn(mobileBar,'quickPlate','▱',()=>{
   panelSide(true)
   const area=$('placement')
   area.open=true
   area.scrollIntoView({block:'start'})
 })
 const updateBadge=()=>{
 const bed=['px','py','pz'].map(k=>+$(k).value)
 const size=stats.dims.every((x,i)=>x<=bed[i]+1e-5)
 short.textContent=(size?'✓ ':'⚠ ')+$('machine').value
 short.title=lang==='cs'?'Umístění na podložce':'Bed layout'
 short.dataset.fits=String(size)
 }
 const prev=measure
 measure=function(){prev();updateBadge()}
 if(ready)updateBadge()
 for(let id of ['outputs','params'])$(id).addEventListener('click',()=>{
  if(matchMedia('(max-width:899px)').matches)mobileBar.scrollIntoView({block:'nearest'})
 })
})()
