lab('knob','Hvězdicový knoflík · Grip knob',[['Ø (mm)',44,20,110],['Počet laloků / lobes',6,3,14],['Ø otvor (mm)',6.3,1,35,.05],['H (mm)',14,4,50]],(add,d,n,b,h)=>{
 if(d*.68<b+4)return true
 let pts=Array.from({length:32*n},(_,i)=>{let a=i*Math.PI/(16*n),r=d*(.42+.08*Math.cos(a*n));return [r*Math.cos(a),r*Math.sin(a)]})
 add(pts,h,[circle(b/2)])
})
