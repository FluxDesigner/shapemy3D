;(()=>{
 if(!$('svg'))return
 function contours(){
 if(!ready||!flat.length)throw Error('Geometry')
 return flat.flat().map(poly=>poly.map(([x,y])=>[+(x-bb.mn[0]).toFixed(5),+(y-bb.mn[1]).toFixed(5)]))
 }
 btn(document.querySelector('.btns'),'dxf','↓ DXF · mm',()=>{
 if(!ready)return
 let rows=[0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1015',9,'$INSUNITS',70,4,0,'ENDSEC',0,'SECTION',2,'ENTITIES']
 for(let poly of contours()){
 rows.push(0,'LWPOLYLINE',100,'AcDbEntity',8,'0',100,'AcDbPolyline',90,poly.length,70,1)
 for(let [x,y] of poly)rows.push(10,x,20,y)
 }
 rows.push(0,'ENDSEC',0,'EOF','')
 save(mode,'dxf',rows.join('\r\n'))
 })
 const viewer=btn(document.querySelector('.btns'),'planSVG',lang==='cs'?'↓ Kótovaný půdorys':'↓ Dimensioned plan',()=>{
 if(!ready)return
 const [w,h,z]=stats.dims,scale=Math.min(850/w,560/h)
 let lines=contours().map(poly=>'M'+poly.map(([x,y])=>[100+x*scale,670-y*scale].join(',')).join(' L')+' Z').join(' ')
 let title=$('secTitle').textContent.replace(/[<>&]/g,' ')
 let doc='<svg xmlns="http://www.w3.org/2000/svg" width="297mm" height="210mm" viewBox="0 0 1188 840"><rect width="1188" height="840" fill="white"/><g stroke="#205cd2" stroke-width="2" fill="#ecf4ff" fill-rule="evenodd"><path d="'+lines+'"/></g><g stroke="#243957" fill="none"><path d="M100 690v44m'+w*scale+' 0v-44M100 712h'+w*scale+'M970 670h52m0 -'+h*scale+'h-52M996 670v-'+h*scale+'"/></g><g fill="#183664" font-family="sans-serif" font-size="21"><text x="50" y="52" font-weight="bold">ShapeMy3D / '+title+'</text><text x="100" y="759">'+w.toFixed(2)+' mm</text><text x="1020" y="420">'+h.toFixed(2)+' mm</text><text x="50" y="811">XY · Z '+z.toFixed(2)+' mm · NTS · '+mode+'</text></g></svg>'
 save(mode+'-plan','svg',doc)
 })
 const prev=update
 update=function(fit){prev(fit);viewer.disabled=$('dxf').disabled=!ready}
})()
