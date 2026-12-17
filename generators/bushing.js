lab('bushing','Pouzdro s přírubou · Flanged bush',[['Ø hřídele / shaft (mm)',8,1,80,.05],['Radiální vůle / gap (mm)',.2,0,1.5,.05],['Ø těla / body (mm)',14,4,110,.1],['Ø příruby / flange (mm)',22,6,150,.1],['H (mm)',18,3,150,.1],['Příruba / lip (mm)',3,1,20,.1]],()=>{})
extra.bushing=Object.assign(()=>{
 let [shaft,g,d,f,h,t]=DEF.bushing.map(x=>v[x[0]])
 const r=shaft/2+g
 if(d/2-r<.8||f-d<1.6||h-t<1)throw Error('Ø těla ≥ Ø otvoru + 1,6 mm · Ø příruby ≥ Ø těla + 1,6 mm · H > t')
 const pts=[[r,0],[f/2,0],[f/2,t],[d/2,t],[d/2,h],[r,h],[r,0]]
 let mesh=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),128)
 mesh.rotateX(Math.PI/2)
 const a=fixOr(mesh.toNonIndexed().attributes.position.array);mesh.dispose()
 return {P:[{a,k:0}],info:'Ø '+(2*r).toFixed(2)+' mm · Ø '+d+' / '+f+' mm'}
},{title:extra.bushing.title})
