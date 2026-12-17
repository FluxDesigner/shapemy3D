// Rectangular frame, open through Z. The bottom bevel reduces first-layer bias.
function gaugeFrame(w,d,h){
 const a=[]
 const ring=(i,z)=>[[i,i,z],[w-i,i,z],[w-i,d-i,z],[i,d-i,z]]
 const rings=[ring(.4,0),ring(0,.4),ring(0,h),ring(2,h),ring(2,0)]
 rings.forEach((r,j)=>{
  const s=rings[(j+1)%rings.length]
  for(let i=0;i<4;i++){
   const k=(i+1)%4
   a.push(...r[i],...r[k],...s[k],...r[i],...s[k],...s[i])
  }
 })
 return [{k:0,a}]
}
;(()=>{
 const cs=lang==='cs',panel=$('corrections')
 const info=document.createElement('p')
 info.textContent=cs?'Rámeček podle návrhu XYZ · stěna 2 mm. Tiskni bez změny měřítka a natočení. Měř nad zkosením.':'XYZ target frame · 2 mm walls. Keep orientation and scale. Measure above the bevel.'
 panel.append(info)
 btn(panel,'gauge',cs?'↓ Kalibrační rámeček STL':'↓ Calibration frame STL',()=>{
  const dims=['X','Y','Z'].map(k=>Number($('ref'+k).value))
  if(!dims.every((v,i)=>v>=[10,10,3][i]&&v<=Math.min(500,+$(['px','py','pz'][i]).value))){
   info.textContent=cs?'Minimum 10 × 10 × 3 mm. Maximum podle tiskárny, nejvýše 500 mm.':'Min 10 × 10 × 3 mm. Max build volume, up to 500 mm.'
   return
  }
  info.textContent='XYZ · '+dims.join(' × ')+' mm'
  save('XYZ-'+dims.join('x'),'stl',stl(gaugeFrame(...dims)))
 })
})()
