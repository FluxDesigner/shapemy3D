lab('seal','Ploché těsnění · Gasket',[['W (mm)',88,12,350,.1],['D (mm)',55,12,350,.1],['R (mm)',12,0,100,.1],['Šířka pásu / band (mm)',5,1,40,.1],['Z (mm)',2,.4,14,.1]],(add,w,d,r,t,h)=>{
 if(Math.min(w,d)<=2*Math.max(r,t)+1)return true
 add(rr(0,0,w,d,r),h,[rr(t,t,w-t,d-t,Math.max(0,r-t))])
})
