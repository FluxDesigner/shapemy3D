;(()=>{
 if(mode==='mesh')return
 const cz=lang==='cs'
 const panel=document.createElement('details')
 panel.id='testlog';panel.className='cost'
 panel.innerHTML='<summary>'+(cz?'Deník výtisků':'Print log')+'</summary><input id="testName" maxlength="60" placeholder="'+(cz?'Název vzorku':'Sample')+'"><select id="testState"><option value="ok">'+(cz?'Vyhovuje':'Pass')+'</option><option value="fix">'+(cz?'Nutná úprava':'Revise')+'</option></select><textarea id="testNotes" rows="3" maxlength="1600" placeholder="'+(cz?'Naměřený rozměr, vůle, úpravy…':'Measured size, fit, changes…')+'"></textarea>'
 $('compare').after(panel)
 const qc=document.createElement('fieldset')
 qc.id='quality'
 qc.innerHTML='<legend>'+(cz?'Kontrola rozměru · mm':'Dimension check · mm')+'</legend>'
 const field=(id,name,val='')=>{
  const label=document.createElement('label')
  label.textContent=name
  const input=document.createElement('input')
  input.type='number';input.step='any';input.min='0';input.max='10000'
  input.id=id;input.value=val;label.append(input);qc.append(label);return input
 }
 const nominal=field('nominal',cz?'Cíl':'Target'),tol=field('tolerance','±',.15)
 const samples=[1,2,3].map(n=>field('sample'+n,(cz?'Měření ':'Sample ')+n))
 const result=document.createElement('output')
 result.id='qcResult';qc.append(result);panel.append(qc)
 function assess(){
  const target=+nominal.value,limit=+tol.value
  const values=samples.filter(x=>x.value!=='').map(x=>+x.value)
  if(![nominal,...samples].some(x=>x.value||x.validity.badInput)){result.textContent='';return null}
  if(!target||!values.length||!tol.value||![nominal,tol,...samples].every(x=>x.checkValidity())||values.some(x=>x<=0)){
   result.textContent=cz?'Zadej cíl, toleranci a alespoň jedno měření.':'Enter target, tolerance and at least one reading.'
   return false
  }
  const mean=values.reduce((a,b)=>a+b)/values.length
  const span=Math.max(...values)-Math.min(...values)
  const pass=values.every(x=>Math.abs(x-target)<=limit+1e-9)
  result.textContent=(pass?'✓ ':'⚠ ')+target+' ± '+limit+' mm · Ø '+mean.toFixed(3)+' · Δ '+(mean-target).toFixed(3)+' · '+(cz?'rozpětí ':'range ')+span.toFixed(3)
  return {target,limit,values,mean,span,pass}
 }
 qc.oninput=()=>{const r=assess();if(r)$('testState').value=r.pass?'ok':'fix'}
 btn(panel,'saveTest',cz?'Zapsat výsledek':'Log result',()=>{
 if(!ready||!$('testName').value.trim()){$('testName').focus();return}
 let list=read('tests',[])
 const quality=assess();if(quality===false)return
 const entry={quality,date:new Date().toISOString(),name:$('testName').value.trim(),state:$('testState').value,note:$('testNotes').value,model:config(),printer:$('machine').value,material:$('mat').selectedOptions[0].textContent,nozzle:read('labSpec',{}).nozzle||.4}
 if(write('tests',[entry,...list])){$('testNotes').value='';samples.forEach(x=>x.value='');nominal.value='';assess();show()}else msg('Storage error')
 })
 const rows=document.createElement('div');panel.append(rows)
 function show(){
 const list=read('tests',[])
 rows.replaceChildren()
 list.forEach((x,i)=>{
 if(x.model.mode!==mode)return
 const item=document.createElement('article')
 const info=document.createElement('p');info.textContent=(x.state==='ok'?'✓ ':'⚠ ')+x.name+' · '+x.date.slice(0,10)+' · '+x.printer+' · '+x.material+' · Ø '+x.nozzle
 const note=document.createElement('p');note.textContent=x.note
 item.append(info,note)
 if(x.quality&&Array.isArray(x.quality.values)){const q=x.quality,line=document.createElement('p');line.textContent=(q.pass?'✓ ':'⚠ ')+q.target+' ± '+q.limit+' mm → '+q.values.join(' · ')+' mm';item.append(line)}
 btn(item,'test'+i,cz?'Načíst nastavení':'Load design',()=>{restore(x.model);start()})
 btn(item,'del'+i,'×',()=>{if(confirm('× '+x.name+'?')){list.splice(i,1);write('tests',list);show()}})
 rows.append(item)
 })
 }
 panel.ontoggle=show
})()
