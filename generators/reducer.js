lab('reducer','Redukce hadice · Hose adapter',[['Ø A vně / outer (mm)',35,10,120,.1],['Ø B vně / outer (mm)',50,10,120,.1],['Stěna / wall (mm)',2,1,5,.1],['Hrdlo / sleeve (mm)',24,6,90],['Přechod / taper (mm)',25,4,120]],()=>{})
extra.reducer=Object.assign(()=>{
 let [a,b,t,h,l]=DEF.reducer.map(d=>v[d[0]])
 if(Math.min(a,b)<2*t+3)throw Error('Ø > 2t + 3 mm')
 let points=[[a/2,0],[a/2,h],[b/2,h+l],[b/2,2*h+l],[b/2-t,2*h+l],[b/2-t,h+l],[a/2-t,h],[a/2-t,0],[a/2,0]]
 let mesh=new THREE.LatheGeometry(points.map(([x,y])=>new THREE.Vector2(x,y)),128)
 mesh.rotateX(Math.PI/2)
 let arr=mesh.toNonIndexed().attributes.position.array
 mesh.dispose()
 return {P:[{a:fixOr(arr),k:0}],info:'Ø '+a+' → '+b+' mm · H '+(2*h+l)+' mm'+(Math.abs(b-a)>2*l?' ⚠ >45°':'')}
},{title:extra.reducer.title})
