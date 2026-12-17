lab('clock','Ciferník · Dial',[['Ø (mm)',160,60,420],['Ø otvor (mm)',8.2,3,20,.1],['Délka značek / marks (mm)',13,3,40],['Z (mm)',3,1,9,.1]],(add,d,b,l,t)=>{
 if(d/2-l<Math.max(b/2+8,17))return true
 let slots=[circle(b/2)]
 for(let i=0;i<12;i++){
 let a=i*Math.PI/6, w=i%3?d/150:d/85,r=d*.44
 slots.push(rr(r-l*(i%3?.68:1),-w,r,w,w*.7).map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]))
 }
 add(circle(d/2),t,slots)
})
