lab('pair','Převod · Gear pair',[['Zuby A / teeth',18,18,70],['Zuby B / teeth',36,18,96],['Modul (mm)',2,1,4,.1],['Ø otvor (mm)',5.3,2,36,.05],['H (mm)',8,3,35],['Boční vůle / backlash (mm)',.25,.1,.6,.05]],(add,n,z,m,b,h,g)=>{
 const dist=(n+z)*m/2
 for(let i of [0,1]){
 let a=i?Math.PI+Math.PI/z:0
 let error=spur((pts,t,holes)=>add(pts.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a)+i*(dist+3*m),x*Math.sin(a)+y*Math.cos(a)]),t,[circle(b/2,i*(dist+3*m))],0,i),i?z:n,m,b,h,g/2)
 if(error)return true
 }
})
const pairBuild=extra.pair
extra.pair=Object.assign(()=>{let model=pairBuild();model.info+=' · i = '+(v.pair1/v.pair0).toFixed(3)+' · ↔ '+((v.pair0+v.pair1)*v.pair2/2).toFixed(2)+' mm';return model},{title:pairBuild.title})
