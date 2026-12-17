lab('handle','Úchytka · Handle',[['Rozteč / spacing (mm)',96,32,280],['Ø otvor (mm)',4.3,2,9,.1],['Šířka / width (mm)',18,12,35],['Výška / height (mm)',32,20,70],['Tloušťka / thickness (mm)',8,4,16]],(add,p,b,w,h,t)=>{
 if(w<b+4||h-t<12||p-w<12)return true
 add(rr(-w/2,-w/2,p+w/2,w/2,w*.4),t)
 for(let x of [0,p])add(circle(w*.49,x),h-t,[circle(b/2,x)],t)
})
