// Proper rotations only. Signed 1-based indices specify each new axis.
const axisChoices=[[1,2,3],[1,-2,-3],[-3,2,1],[3,2,-1],[1,-3,2],[1,3,-2]]
function orientationReport(parts,bounds,angle,bed){
 const limit=Math.sin(angle*Math.PI/180)
 const rows=axisChoices.map(axes=>{
  const dims=axes.map(k=>bounds.mx[Math.abs(k)-1]-bounds.mn[Math.abs(k)-1])
  return {axes,dims,contact:0,risk:0,fit:dims.every((x,i)=>x<=bed[i]+1e-5)}
 })
 for(const {a,nostl} of parts){
  if(nostl)continue
  for(let i=0;i<a.length;i+=9){
   const x=a[i+3]-a[i],y=a[i+4]-a[i+1],z=a[i+5]-a[i+2]
   const u=a[i+6]-a[i],v=a[i+7]-a[i+1],w=a[i+8]-a[i+2]
   const n=[y*w-z*v,z*u-x*w,x*v-y*u],len=Math.hypot(...n)
   if(!len)continue
   for(const r of rows){
    const k=r.axes[2],j=Math.abs(k)-1,base=k>0?bounds.mn[j]:bounds.mx[j]
    if(Math.max(Math.abs(a[i+j]-base),Math.abs(a[i+j+3]-base),Math.abs(a[i+j+6]-base))<.0001)r.contact+=len/2
    else if(-Math.sign(k)*n[j]>len*limit+1e-9)r.risk+=len/2
   }
  }
 }
 return rows.sort((a,b)=>Number(b.fit)-Number(a.fit)||a.risk-b.risk||b.contact-a.contact)
}
function turnParts(parts,axes,bounds){
 return parts.map(part=>{
  const a=new Float32Array(part.a.length)
  for(let i=0;i<a.length;i+=3)for(let j=0;j<3;j++){
   const k=axes[j],idx=Math.abs(k)-1
   a[i+j]=k>0?part.a[i+idx]-bounds.mn[idx]:bounds.mx[idx]-part.a[i+idx]
  }
  return {...part,a}
 })
}
;(()=>{
 const panel=document.createElement('details'),cs=lang==='cs'
 panel.className='cost';panel.id='orientation'
 panel.innerHTML='<summary>'+(cs?'Orientace tisku · 6 poloh':'Print orientation · 6 sides')+'</summary><p>'+(cs?'Porovnej plochu převisů nad zvoleným úhlem od svislice a kontakt s podložkou. Osa se znaménkem míří nahoru.':'Compare overhang area beyond the angle from vertical and bed contact. Signed axis points up.')+'</p><label><output>45°</output><input type="range" min="15" max="80" step="5" value="45" style="width:100%"></label>'
 const list=document.createElement('div'),tip=document.createElement('p')
 tip.textContent=cs?'Odhad podle normál stěn. U sestav se otáčejí všechny díly společně. Ověř v sliceru podpěry, stabilitu a kontakt každého dílu.':'Face normal estimate. The assembly rotates as a whole. Check supports, stability and individual contacts in your slicer.'
 panel.append(list,tip);$('placement').after(panel)
 const slider=panel.querySelector('input')
 function run(){
  if(!panel.open)return
  list.replaceChildren()
  if(!ready)return
  const source=last,bed=['px','py','pz'].map(k=>+$(k).value)
  const rows=orientationReport(last.P,bb,+slider.value,bed)
  const peak=Math.max(1,...rows.map(r=>r.risk))
  rows.forEach(r=>{
   const row=document.createElement('article'),label=document.createElement('strong'),meta=document.createElement('small')
   const axis=r.axes[2],name=(axis<0?'-':'+')+'XYZ'[Math.abs(axis)-1]
   label.textContent=(r.fit?'':'⚠ ')+name+' ↑   '+r.dims.map(v=>+v.toFixed(2)).join(' × ')+' mm'
   meta.textContent=(cs?'Převis ':'Overhang ')+r.risk.toFixed(1)+' mm² · '+(cs?'kontakt ':'contact ')+r.contact.toFixed(1)+' mm²'
   const bar=document.createElement('div')
   bar.style.width=100*r.risk/peak+'%'
   row.append(label,meta,bar)
   btn(row,'orient'+(axis<0?'M':'P')+name[1],'↓ STL',()=>{
    if(ready&&source===last&&r.fit)window.plateJob('stl',{name:mode+'-up'+name,P:turnParts(last.P,r.axes,bb)})
   }).disabled=!r.fit
   list.append(row)
  })
 }
 slider.oninput=()=>panel.querySelector('output').textContent=slider.value+'°'
 slider.onchange=panel.ontoggle=run
 const prev=measure;measure=function(){prev();run()}
})()
