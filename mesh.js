if(location.search.startsWith('?mesh')){
 let original=null
 lab('mesh','STL Studio',[['Měřítko / scale (%)',100,1,500,.1],['X (°)',0,-180,180,1],['Y (°)',0,-180,180,1],['Z (°)',0,-180,180,1]],()=>{})
 extra.mesh=Object.assign(()=>{
  if(!original)throw Error('Vyber STL / Select STL')
  let a=original.slice(),positions=new THREE.BufferAttribute(a,3)
  positions.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...[v.mesh1,v.mesh2,v.mesh3].map(x=>x*Math.PI/180))))
  const b=new THREE.Box3().setFromBufferAttribute(positions)
  for(let i=0;i<a.length;i+=3){
    a[i]=(a[i]-b.min.x)*v.mesh0/100
    a[i+1]=(a[i+1]-b.min.y)*v.mesh0/100
    a[i+2]=(a[i+2]-b.min.z)*v.mesh0/100
  }
  return {P:[{a,k:0}],info:'STL · '+a.length/9+' △ · '+v.mesh0+' %'}
 },{title:'STL Studio'})
 function parse(buf){
  const dv=new DataView(buf),n=buf.byteLength>=84?dv.getUint32(80,true):0
  let a
  if(n&&84+50*n===buf.byteLength){
   if(n>250000)throw Error('Max 250 000 △')
   a=new Float32Array(9*n)
   for(let i=0;i<n;i++)for(let j=0;j<9;j++)a[9*i+j]=dv.getFloat32(96+50*i+j*4,true)
  }else{
   const text=new TextDecoder().decode(buf)
   if(!/^\s*solid\b/i.test(text)||!/endsolid/i.test(text))throw Error('STL')
   const data=[]
   for(let m of text.matchAll(/^\s*vertex\s+(\S+)\s+(\S+)\s+(\S+)/gim)){
    if(data.length>=2250000)throw Error('Max 250 000 △')
    data.push(+m[1],+m[2],+m[3])
   }
   a=new Float32Array(data)
  }
  if(!a.length||a.length%9||a.some(x=>!Number.isFinite(x)||Math.abs(x)>1e6))throw Error('XYZ')
  return a
 }
 window.addEventListener('DOMContentLoaded',()=>{
  const field=document.createElement('input');field.type='file';field.accept='.stl,.zip';field.id='meshFile'
  const note=document.createElement('p');note.textContent='STL / ZIP · mm · max. 250 000 △ · 32 MB'
  const panel=document.createElement('div')
  panel.className='meshInput';panel.append(field,note)
  $('secTitle').after(panel)
  for(let k of ['store','share','json','load'])$(k).hidden=true
  async function load(file){
   if(!file)return
   try{
    if(file.size>32*1024*1024)throw Error('32 MB')
    let data=await file.arrayBuffer()
    if(/\.zip$/i.test(file.name)){
     let found=false
     const bytes=fflate.unzipSync(new Uint8Array(data),{filter:e=>{
      if(e.name!=='model.stl')return false
      if(found||e.originalSize>32000000)throw Error('ZIP')
      return found=true
     }})['model.stl']
     if(!bytes)throw Error('model.stl')
     data=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length)
    }
    const next=parse(data);original=next
    v={...V0};start()
    note.textContent=file.name+' · mm'
   }catch(e){note.textContent='⚠ '+e.message}
  }
  field.onchange=()=>load(field.files[0])
  document.ondragover=e=>e.preventDefault()
  document.ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0])}
  for(let axis of ['X','Y','Z'])btn(panel,'rotate'+axis,axis+' +90°',()=>{
    const k='mesh'+('XYZ'.indexOf(axis)+1)
    v[k]=(v[k]+270)%360-180
    ui();update(true)
  })
 })
}
if(location.search.startsWith('?mesh'))window.addEventListener('DOMContentLoaded',()=>{
 const panel=document.querySelector('.meshInput')
 const dims=document.createElement('div')
 dims.className='xyz'
 panel.append(dims)
 for(let i=0;i<3;i++){
  const item=document.createElement('label')
  item.textContent='XYZ'[i]+' mm'
  const f=document.createElement('input')
  f.type='number';f.step='any';f.min=.001;f.id='target'+i
  item.append(f);dims.append(item)
  f.onchange=()=>{
   if(!ready||!stats.dims[i])return
   let request=+f.value*v.mesh0/stats.dims[i]
   if(request>500||request<1){msg('1–500 %');refresh();return}
   v.mesh0=+request.toFixed(7);ui();update(true)
  }
 }
 const refresh=()=>{for(let i=0;i<3;i++){
   let x=$('target'+i);x.disabled=!ready||!stats.dims[i];x.value=ready?+stats.dims[i].toFixed(4):''
 }}
 const prev=update;update=function(fit){prev(fit);refresh()};refresh()
})
