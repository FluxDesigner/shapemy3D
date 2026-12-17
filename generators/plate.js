lab('plate','Montážní deska · Mounting plate',[['Šířka / W (mm)',96,20,350,.5],['Hloubka / D (mm)',64,20,350,.5],['Tloušťka / T (mm)',5,1,30,.1],['Rozteč X (mm)',76,5,340,.1],['Rozteč Y (mm)',44,5,340,.1],['Ø šroubu / screw (mm)',4.5,1,18,.1],['Ø střed / center (mm)',28,0,220,.1],['R (mm)',6,0,30,.5]],(add,w,d,t,x,y,b,c,r)=>{
 if(r>=Math.min(w,d)/2||Math.min(x,y)<b+2||Math.min(w-x,d-y)<b+3||c>Math.min(w,d)-3||Math.hypot(x,y)<b+c+3)return true
 if(r&&Math.hypot(Math.max(0,r-(w-x)/2),Math.max(0,r-(d-y)/2))>r-b/2-1.49&&Math.max(r-(w-x)/2,r-(d-y)/2)>0)return true
 let holes=c?[circle(c/2)]:[]
 for(let i of [-1,1])for(let j of [-1,1])holes.push(circle(b/2,i*x/2,j*y/2))
 add(rr(-w/2,-d/2,w/2,d/2,r),t,holes)
})
