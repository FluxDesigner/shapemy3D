;(()=>{
 const panel=document.createElement('details')
 panel.className='cost';panel.id='project'
 const cz=lang==='cs'
 panel.innerHTML='<summary>'+(cz?'Projekt ZIP':'Project ZIP')+'</summary><p>'+(cz?'STL, parametry, náhled a informace o tisku. Bez osobních poznámek.':'STL, settings, preview and print data. Excludes private notes.')+'</p>'
 document.querySelector('.btns').before(panel)
 btn(panel,'bundle',cz?'Uložit projekt':'Save project',()=>{
 if(!ready)return
 const snap=last
 const data={version:1,mode,config:mode==='mesh'?null:config(),machine:read('machine',{}),spec:read('labSpec',{}),dimensions:stats.dims,triangles:stats.n,grams:stats.vol*+$('mat').value*+$('fill').value/100}
 sketchBlob(async blob=>{
 if(!blob||last!==snap||!ready)return
 try{
 const files={'project.json':fflate.strToU8(JSON.stringify(data,null,2)),'model.stl':new Uint8Array(stl()),'view.png':new Uint8Array(await blob.arrayBuffer())}
 if(data.config)files['settings.json']=fflate.strToU8(JSON.stringify(data.config))
 save(mode+'-project','zip',fflate.zipSync(files,{level:2}))
 }catch(e){msg(e.message)}
 })
 })
})()
