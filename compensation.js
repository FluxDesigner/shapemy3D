;(()=>{
const cz=lang==='cs', details=document.createElement('details')
details.className='cost';details.id='corrections'
details.innerHTML='<summary>'+(cz?'Korekce rozměrů':'Dimensional correction')+'</summary><p>'+(cz?'Zadej rozměry kontrolního vzorku v mm. Korekce platí pro celou osu, včetně otvorů. Ve sliceru již neměň měřítko.':'Enter test coupon dimensions in mm. Scales the complete axis including holes. Keep slicer scale at 100%.')+'</p>'
$('placement').after(details)
const profile=()=>['scale',$('machine').value,$('mat').value,read('labSpec',{}).nozzle||.4].join('.')
let key
for(let a of ['X','Y','Z']){
 let row=document.createElement('div');row.className='xyz'
 row.innerHTML='<label>'+a+(cz?' návrh':' target')+'<input type="number" step=".01" id="ref'+a+'"></label><label>'+(cz?'Měření':'Actual')+'<input type="number" step=".01" id="obs'+a+'"></label>'
 details.append(row)
}
const note=document.createElement('p');details.append(note)
const fields=Array.from(details.querySelectorAll('input'))
function calculate(){
 let nums=fields.map(f=>+f.value),r=[0,2,4].map(i=>nums[i]/nums[i+1])
 let ok=ready&&nums.every(n=>n>0&&n<=2000)&&r.every(n=>n>=.95&&n<=1.05)
 exp.disabled=keep.disabled=!ok
 note.textContent=ok?r.map(n=>(100*n).toFixed(3)+'%').join(' / ')+' · '+stats.dims.map((d,i)=>(d*r[i]).toFixed(2)).join(' × ')+' mm':'⚠ 95–105 %'
 return ok?r:null
}
const keep=btn(details,'keepScale',cz?'Uložit korekci':'Save correction',()=>{if(calculate()&&write(key,fields.map(f=>+f.value)))msg('✓ XYZ')})
const exp=btn(details,'scaled','↓ STL · XYZ',()=>{
 const r=calculate();if(!r)return
 const P=last.P.map(p=>({k:p.k,a:p.a.map((x,i)=>x*r[i%3])}))
 window.plateJob('stl',{name:mode+'-XYZ',P})
})
function load(){key=profile();let values=read(key,[50,50,50,50,20,20]);fields.forEach((f,i)=>f.value=values[i]);calculate()}
details.oninput=calculate;details.ontoggle=calculate
const prev=measure;measure=function(){prev();if(key!==profile())load();else calculate()};load()
})()
