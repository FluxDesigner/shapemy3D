;(()=>{
const cs=lang==='cs'
const t=(a,b)=>cs?a:b
const modal=document.createElement('dialog')
modal.id='workshop'
document.body.append(modal)
modal.innerHTML='<header><strong>ShapeMy3D <span> / Print Lab</span></strong><button id="leaveLab" aria-label="Close">×</button></header><nav></nav><section id="profiles"></section><section id="quote"></section><footer id="labFoot"></footer>'
const profile=$('profiles'),quote=$('quote'),status=$('labFoot')
function field(parent,id,title,value,min=0,max=1000000,step='any'){
 const label=document.createElement('label')
 label.textContent=title
 const x=document.createElement('input')
 x.type='number';x.min=min;x.max=max;x.step=step;x.id=id;x.value=value
 x.required=true;label.append(x);parent.append(label);return x
}
const heading=(parent,s)=>{let h=document.createElement('h3');h.textContent=s;parent.append(h)}
function page(isQuote){
 profile.hidden=isQuote;quote.hidden=!isQuote
 $('profileTab').classList.toggle('active',!isQuote);$('quoteTab').classList.toggle('active',isQuote)
 status.textContent=''
}
btn(modal.querySelector('nav'),'profileTab',t('Tiskový profil','Print profile'),()=>page(false))
btn(modal.querySelector('nav'),'quoteTab',t('Kalkulace','Estimate'),()=>page(true))
$('leaveLab').onclick=()=>modal.close()
const open=btn(bar,'openLab','Print Lab',()=>{
 if(!ready){msg('⚠ '+$('info').textContent);return}
 page(false);sync();modal.showModal()
})
$('home').after(open)
const tools=document.createElement('div')
profile.append(tools)
const picker=document.createElement('select')
picker.setAttribute('aria-label','Profile');tools.append(picker)
let profiles=read('profiles',[])
if(!Array.isArray(profiles))profiles=[]
function populate(idx=-1){
 picker.replaceChildren(new Option(t('Aktuální nastavení','Current settings'),'-1'))
 profiles.forEach((v,i)=>picker.add(new Option(v.name,i)));picker.value=idx
}
populate()
const name=document.createElement('input');name.placeholder=t('Název profilu','Profile name');name.maxLength=55;tools.append(name)
const grid=document.createElement('div');grid.className='fields';profile.append(grid)
const defaults={nozzle:.4,line:.42,layer:.2,diam:1.75,spool:1000}
const titles={nozzle:t('Tryska mm','Nozzle mm'),line:t('Šířka stopy mm','Line width mm'),layer:t('Vrstva mm','Layer mm'),diam:t('Filament Ø mm','Filament Ø mm'),spool:t('Zbývá na cívce g','Spool left g'),price:t('Cena Kč/kg','CZK/kg'),px:'X mm',py:'Y mm',pz:'Z mm'}
for(const [k,s] of Object.entries(titles))field(grid,'lab_'+k,s,defaults[k]??1,k==='price'||k==='spool'?0:.01,k==='price'||k==='spool'?100000: k.startsWith('p')?2000:5)
const mat=$('mat').cloneNode(true);mat.id='labMat';mat.setAttribute('aria-label','Material');grid.append(mat)
const review=document.createElement('div');review.className='review';profile.append(review)
function sync(p){
 const spec=p||{...read('labSpec',defaults),...Object.fromEntries(inputs.map(k=>[k,$(k).value]))}
 for(const k in titles)$('lab_'+k).value=spec[k]??defaults[k]
 mat.value=spec.mat;name.value=spec.name||'';if(!p)picker.value=-1
 analyse()
}
picker.onchange=()=>sync(profiles[+picker.value])
function values(){return Object.fromEntries(Object.keys(titles).map(k=>[k,+$('lab_'+k).value]))}
function analyse(){
 const d=values(),g=stats.vol*+mat.value*+$('fill').value/100
 const wall={box:v.t,org:v.ot,drw:v.xt,jar:v.jt,stk:v.qt,vase:v.vt,lamp:v.lwt,plug:v.plug2,reducer:v.reducer2,desk:v.dwl}[mode]
 const rows=[[$('secTitle').textContent,stats.dims.map(x=>+x.toFixed(2)).join(' × ')+' mm'],
 [t('Odhad celé sady','Set estimate'),g.toFixed(1)+' g · '+(g/(+mat.value*Math.PI*(d.diam/2)**2)).toFixed(2)+' m'],
 [t('Po tisku zbude','Remaining'),(d.spool-g).toFixed(1)+' g',g>d.spool],
 [t('Výška vrstvy / tryska','Layer / nozzle'),Math.round(100*d.layer/d.nozzle)+' %',d.layer>d.nozzle*.8],
 [t('Celá sestava XYZ','Full layout XYZ'),stats.dims.every((n,i)=>n<=[d.px,d.py,d.pz][i]+.001)?'✓':'⚠']]
 if(wall)rows.push([t('Jmenovitá stěna / stopa','Nominal wall / line'),wall+' mm · '+(wall/d.line).toFixed(2)+'×',wall<2*d.line])
 review.replaceChildren()
 for(const [label,value,warn] of rows){
 let row=document.createElement('div'),b=document.createElement('b');row.textContent=label;b.textContent=(warn?'⚠ ':'')+value;if(warn)b.style.color='var(--warn)';row.append(b);review.append(row)}
}
grid.oninput=analyse
function apply(store){
 for(let x of grid.querySelectorAll('input'))if(!x.reportValidity())return false
 const d=values()
 let machine=[$('px'),$('py'),$('pz')].every(x=>+x.value===d[x.id])?$('machine').value:'Custom'
 if(picker.value!=='-1'&&profiles[picker.value]&&printers[profiles[picker.value].machine]?.every((n,i)=>n===[d.px,d.py,d.pz][i]))machine=profiles[picker.value].machine
 if(store){
 if(!name.value.trim()){name.focus();status.textContent=name.placeholder;return false}
 const entry={...d,mat:mat.value,machine,name:name.value.trim()}
 const i=profiles.findIndex(p=>p.name===entry.name)
 if(i>=0&&!confirm(t('Přepsat profil?','Replace profile?')))return false
 const next=profiles.slice();next[i<0?next.length:i]=entry
 if(!write('profiles',next))return false
 profiles=next;populate(profiles.indexOf(entry))
 }
 for(let k of ['px','py','pz','price'])$(k).value=d[k]
 $('machine').value=machine;$('mat').value=mat.value
 write('labSpec',Object.fromEntries(Object.keys(defaults).map(k=>[k,d[k]])))
 measure();if(window.refreshView){refreshView();draw()}
 status.textContent=t('Použito v editoru','Applied')
 return true
}
const actions=document.createElement('nav');profile.append(actions)
btn(actions,'useSpec',t('Použít','Apply'),()=>{if(apply(false))modal.close()})
btn(actions,'saveSpec',t('Uložit a použít','Save & apply'),()=>apply(true))
btn(actions,'deleteSpec','×',()=>{if(+picker.value>=0&&confirm(t('Smazat profil?','Delete profile?'))){profiles.splice(+picker.value,1);write('profiles',profiles);populate();sync()}})
let tip=document.createElement('small');tip.textContent=t('Poměr stěny a šířky stopy je orientační. Spotřeba vychází z nastaveného podílu objemu. Pro přesnější cenu použij data ze sliceru.','Nominal wall ratio and volume are estimates. Use slicer data for pricing.');profile.append(tip)
heading(quote,t('Data za celou zakázku','Whole job'))
const file=document.createElement('input');file.id='sliceFile';file.type='file';file.multiple=true;file.accept='.gcode,.3mf';quote.append(file)
const desc=document.createElement('p');quote.append(desc)
const materials=document.createElement('div');quote.append(materials)
function row(g,price){
 const wrap=document.createElement('div');wrap.className='material'
 const idx=++row.seq
 field(wrap,'grams'+idx,t('Spotřeba g','Usage g'),g)
 field(wrap,'rate'+idx,'Kč/kg',price)
 btn(wrap,'remove'+idx,'×',()=>{if(materials.children.length>1)wrap.remove();recalc()})
 materials.append(wrap)
}
row.seq=0
btn(quote,'addMat',t('+ Další filament','+ Add filament'),()=>{row(0,+$('price').value);recalc()})
const rates=document.createElement('div');rates.className='fields';quote.append(rates)
const shop=read('shop',[1,0,0,0])
const keys=['qty','mins','watts','kwh','hour','prep','pay','other','markup']
const labels=cs?['Hotových kusů','Tisk celkem min','Příkon W','Kč / kWh','Stroj Kč/h¹','Práce min','Práce Kč/h','Ostatní Kč','Přirážka %']:['Finished units','Total print min','Power W','Kč/kWh','Machine Kč/h¹','Labour min','Labour Kč/h','Other Kč','Markup %']
const prices=read('pricing',[shop[2],shop[3],0,0,0,0,0])
keys.forEach((k,i)=>field(rates,k,labels[i],[1,0,...prices][i],i?0:1,1000000,i?'any':1))
const bill=document.createElement('div');bill.className='review';quote.append(bill)
const comment=document.createElement('small');comment.textContent=t('¹ Bez elektřiny. Výpočet nezahrnuje DPH. G-code nebo naslicované 3MF se čtou pouze lokálně. Po importu ověř hmotnosti a nastav ceny jednotlivých filamentů.','¹ Excludes electricity. VAT excluded. Local G-code or sliced 3MF only. Verify grams and prices.');quote.append(comment)
let rows=[],sourceKey=''
function initQuote(){
 let id=JSON.stringify([config(),$('price').value,$('mat').value,$('fill').value])
 if(id!==sourceKey){
 sourceKey=id;file.value='';materials.replaceChildren()
 row(+(stats.vol*+$('mat').value*+$('fill').value/100).toFixed(2),+$('price').value)
 $('qty').value=1;$('mins').value=0
 desc.textContent=t('Odhad pro jednu sadu. Zadej čas nebo načti .gcode či .3mf.','Estimate for one set. Enter time or load .gcode / .3mf.')
 }
 recalc()
}
loadPlates.version=0
file.onchange=async()=>{
 if(!file.files.length)return
 const token=sourceKey,request=++loadPlates.version
 try{
 const list=await loadPlates([...file.files]);if(token!==sourceKey||request!==loadPlates.version)return
 let grams=[]
 for(const plate of list)plate.materials.forEach((g,i)=>grams[i]=(grams[i]||0)+g)
 materials.replaceChildren();grams.forEach(x=>row(+x.toFixed(3),+$('price').value))
 $('mins').value=+(list.reduce((a,p)=>a+p.seconds,0)/60).toFixed(3)
 desc.textContent=t('Načteno podložek: ','Plates loaded: ')+list.length+' · '+list.map(x=>x.name).join(' · ')
 recalc()
 }catch(e){desc.textContent='⚠ '+e.message+t(' · Hodnoty zůstaly beze změny.',' · Values unchanged.')}
}
function recalc(){
 bill.replaceChildren();rows=[]
 if([...quote.querySelectorAll('input[type=number]')].some(x=>!x.validity.valid))return
 const [n,time,w,kwh,h,prep,pay,other,mark]=keys.map(k=>+$(k).value)
 let plastic=0
 for(const m of materials.children){let [g,p]=m.querySelectorAll('input');plastic+=g.value*p.value/1000}
 let energy=w*time*kwh/60000,wear=h*time/60,labor=prep*pay/60,cost=plastic+energy+wear+labor+other,price=cost*(1+mark/100)
 rows=[[t('Materiál','Material'),plastic],[t('Elektřina','Electricity'),energy],[t('Stroj','Machine'),wear],[t('Práce','Labour'),labor],[t('Ostatní','Other'),other],[t('Náklady','Cost'),cost],[t('Cena celkem','Total'),price],[t('Cena za kus','Unit price'),price/n]]
 for(let [k,x] of rows){let r=document.createElement('div');r.textContent=k;let val=document.createElement('b');val.textContent=x.toFixed(2)+' Kč';r.append(val);bill.append(r)}
 write('pricing',[w,kwh,h,0,pay,0,mark])
}
quote.addEventListener('input',recalc)
btn(quote,'billCSV','↓ CSV',()=>{
 if(!rows.length)return
 let csv=[...keys.map((k,i)=>[labels[i],+$(k).value])]
 Array.from(materials.children).forEach((m,i)=>{let [g,p]=m.querySelectorAll('input');csv.push(['F'+(i+1)+' g',+g.value],['F'+(i+1)+' Kč/kg',+p.value])})
 csv.push(...rows.map(([k,x])=>[k+' Kč',x.toFixed(2)]))
 save(mode+'-cost','csv','\uFEFF'+csv.map(([k,x])=>k+';'+String(x).replace('.',cs?',':'.')).join('\r\n'))
})
$('quoteTab').onclick=()=>{page(true);initQuote()}
})()
