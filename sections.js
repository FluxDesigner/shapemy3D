// Intersect every triangle with a horizontal plane, using a half-open edge rule.
function cutSegments(parts,z){
 const lines=[]
 for(const {a} of parts)for(let i=0;i<a.length;i+=9){
  let ends=[]
  for(let k=0;k<3;k++){
   let p=i+3*k,q=i+3*((k+1)%3)
   if((a[p+2]>z)===(a[q+2]>z))continue
   const f=(z-a[p+2])/(a[q+2]-a[p+2])
   ends.push([a[p]+(a[q]-a[p])*f,a[p+1]+(a[q+1]-a[p+1])*f])
  }
  if(ends.length===2&&Math.hypot(ends[0][0]-ends[1][0],ends[0][1]-ends[1][1])>1e-6)lines.push(ends)
 }
 return lines
}
;(()=>{
 const panel=document.createElement('details')
 panel.className='cost'
 panel.innerHTML='<summary>'+(lang==='cs'?'Průřez modelu':'Cross section')+'</summary><label>Z mm <input type="number" step="any" id="zmm"></label><input id="scrub" type="range" min="0" max="1000" value="500" style="width:100%"><canvas width="500" height="355" style="width:100%"></canvas><output></output>'
 $('placement').after(panel)
 let lines=[],ref
 const cv=panel.querySelector('canvas'),out=panel.querySelector('output')
 let picks=[],baseImage
 const ruler=document.createElement('p')
 ruler.id='ruler';ruler.setAttribute('aria-live','polite');cv.after(ruler)
 cv.style.cursor='crosshair'
 function resetRuler(){
  picks=[]
  baseImage=cv.getContext('2d').getImageData(0,0,500,355)
  ruler.textContent=lang==='cs'?'Klepni na dvě hrany pro změření vzdálenosti.':'Tap two edges to measure distance.'
 }
 cv.onclick=e=>{
  if(!ready||ref!==last||!lines.length)return
  const rect=cv.getBoundingClientRect(),ctx=cv.getContext('2d'),m=ctx.getTransform()
  const p=new DOMPoint((e.clientX-rect.left)*500/rect.width,(e.clientY-rect.top)*355/rect.height).matrixTransform(m.inverse())
  let best=Infinity,hit
  for(const [[x,y],[u,v]] of lines){
   const dx=u-x,dy=v-y,t=Math.min(1,Math.max(0,((p.x-x)*dx+(p.y-y)*dy)/(dx*dx+dy*dy)))
   const q=[x+t*dx,y+t*dy],dist=Math.hypot(q[0]-p.x,q[1]-p.y)
   if(dist<best){best=dist;hit=q}
  }
  if(picks.length===2)picks=[]
  picks.push(hit)
  ctx.putImageData(baseImage,0,0)
  ctx.save();ctx.fillStyle=ctx.strokeStyle='#ed6a28';ctx.lineWidth=2/m.a
  for(const q of picks){ctx.beginPath();ctx.arc(...q,5/m.a,0,Math.PI*2);ctx.fill()}
  if(picks.length===1)ruler.textContent=lang==='cs'?'Vyber druhý bod.':'Pick second point.'
  else{
   const [a,b]=picks,x=Math.abs(a[0]-b[0]),y=Math.abs(a[1]-b[1])
   ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()
   ruler.textContent=Math.hypot(x,y).toFixed(2)+' mm · ΔX '+x.toFixed(2)+' · ΔY '+y.toFixed(2)
  }
  ctx.restore()
 }
 const send=btn(panel,'cutSVG','↓ SVG · XY',()=>{
  if(!ready||ref!==last||!lines.length)return
  let [w,d]=stats.dims
  const path=lines.map(([a,b])=>'M'+(a[0]-bb.mn[0])+','+(bb.mx[1]-a[1])+'L'+(b[0]-bb.mn[0])+','+(bb.mx[1]-b[1])).join('')
  save(mode+'-Z'+$('zmm').value,'svg','<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+d+'mm" viewBox="0 0 '+w+' '+d+'"><path stroke="#155af1" fill="none" stroke-width=".08" d="'+path+'"/></svg>')
 })
 function refresh(direct=false){
  if(!ready||!panel.open)return
  ref=last
  const [w,d,h]=stats.dims,low=bb.mn[2]
  let z=direct?Math.max(low,Math.min(bb.mx[2],+$('zmm').value)):low+h*$('scrub').value/1000
  $('zmm').value=+z.toFixed(5);$('scrub').value=(z-low)*1000/h
  if($('sectionZ')){$('sectionZ').value=(z-low)*100/h;$('sectionZ').dispatchEvent(new Event('input'))}
  lines=cutSegments(last.P,z)
  let c=cv.getContext('2d'),s=Math.min(470/w,330/d)
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,500,355)
  c.translate(250,177);c.scale(s,-s);c.translate(-tgt.x,-tgt.y)
  c.lineWidth=2/s;c.strokeStyle='#4484ff';c.beginPath()
  let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity
  for(const [a,q] of lines){
   l=Math.min(l,a[0],q[0]);r=Math.max(r,a[0],q[0]);b=Math.min(b,a[1],q[1]);t=Math.max(t,a[1],q[1])
   c.moveTo(...a);c.lineTo(...q)
  }
  c.stroke();send.disabled=!lines.length
  resetRuler()
  out.textContent=lines.length?(r-l).toFixed(2)+' × '+(t-b).toFixed(2)+' mm · '+lines.length+' seg.':'∅'
 }
 panel.ontoggle=()=>{
 if(panel.open)refresh()
 else if($('sectionZ')){$('sectionZ').value=100;$('sectionZ').dispatchEvent(new Event('input'))}
 }
 $('zmm').onchange=()=>refresh(true)
 $('scrub').oninput=()=>refresh()
 const prev=measure;measure=function(){prev();refresh()}
})()
