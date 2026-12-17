;(()=>{
 if(mode==='mesh')return
 const id='compare.'+mode
 const cs=lang==='cs'
 let a=read(id,null)
 const panel=document.createElement('details')
 panel.className='cost';panel.id='compare'
 panel.innerHTML='<summary>'+ (cs?'Porovnat A / B':'Compare A / B')+'</summary>'
 $('secTitle').after(panel)
 const current=()=>({model:config(),vol:stats.vol,dims:stats.dims,tri:stats.n})
 const body=document.createElement('div')
 btn(panel,'pinA',cs?'Aktuální → A':'Current → A',()=>{
 if(!ready)return
 a=structuredClone(current());write(id,a);refresh()
 })
 const swap=btn(panel,'swapAB','A ⇄ B',()=>{
 if(!a||!ready)return
 const b=structuredClone(current())
 restore(a.model);a=b;write(id,a);start()
 })
 panel.append(body)
 function refresh(){
  swap.disabled=!a||!ready
  body.replaceChildren()
  if(!a||!ready){body.textContent=cs?'Ulož A a uprav parametry pro variantu B.':'Pin A and edit B.';return}
  const b=current()
  const row=(k,x,y)=>{const r=document.createElement('p');r.textContent=k+'  ·  '+x+' → '+y;body.append(r)}
  for(let i=0;i<3;i++)row('XYZ'[i]+' mm',+a.dims[i].toFixed(2),+b.dims[i].toFixed(2))
  const factor=+$('mat').value*+$('fill').value/100
  row('g ≈',(a.vol*factor).toFixed(1),(b.vol*factor).toFixed(1))
  row('Kč ≈',(a.vol*factor*+$('price').value/1000).toFixed(2),(b.vol*factor*+$('price').value/1000).toFixed(2))
  row('△',a.tri,b.tri)
  const A={...V0,...a.model.p},B={...V0,...b.model.p}
  for(let k of new Set([...Object.keys(A),...Object.keys(B)])){
   if(JSON.stringify(A[k])===JSON.stringify(B[k]))continue
   if(k==='lay'){row('Layout','A','B');continue}
   const label=$('i_'+k)?.closest('.row')?.querySelector('label')?.textContent||$('n_'+k)?.closest('.row')?.querySelector('label')?.textContent||k
   row(label.replace('inch','mm'),A[k],B[k])
  }
 }
 const old=update;update=function(fit){old(fit);if(panel.open)refresh()}
 panel.ontoggle=refresh
 $('print').addEventListener('change',refresh)
})()
