// Only comment metadata. Never send or execute machine instructions.
function slicerSummary(text) {
  const comments=text.replace(/;\s*total estimated time/gi,'\n; total estimated time').split(/\r?\n/).filter(s=>/^\s*;/.test(s))
  let total,materials,seconds,timePriority=0
  for(const s of comments){
    let m=s.match(/^\s*;\s*(total )?filament (?:used|weight)\s*\[g\]\s*[:=]\s*([0-9., ;]+)/i)
    if(m){
      const values=m[2].trim().split(/[,;]\s*/).filter(Boolean).map(Number)
      if(values.length&&values.every(x=>Number.isFinite(x)&&x>=0)){
        if(m[1])total=values.reduce((a,b)=>a+b,0)
        else materials=values
      }
    }
    const duration=s.match(/(total estimated time|estimated printing time(?: \(normal mode\))?|model printing time|^;TIME)\s*[:=]\s*([^;]+)/i)
    if(!duration)continue
    let priority=/total/i.test(duration[1])?3:/model/i.test(duration[1])?1:2
    if(priority<timePriority)continue
    let t=duration[2].trim(),n=0
    if(/^\d+(?:\.\d+)?$/.test(t))n=+t
    else for(const a of t.matchAll(/([0-9.]+)\s*([dhms])/gi))n+=Number(a[1])*({d:86400,h:3600,m:60,s:1})[a[2].toLowerCase()]
    if(n>0&&Number.isFinite(n)){seconds=n;timePriority=priority}
  }
  if(!materials||total!==undefined&&Math.abs(materials.reduce((a,b)=>a+b,0)-total)>.1)materials=total?[total]:[]
  return {materials,seconds}
}
async function loadPlates(files){
 let result=[],budget=128*1024*1024
 for(const file of files){
  if(/\.3mf$/i.test(file.name)){
   if(file.size>70000000)throw Error('3MF > 70 MB')
   let data=fflate.unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:entry=>{
    if(!/\.gcode$/i.test(entry.name))return false
    budget-=entry.originalSize
    if(budget<0)throw Error('G-code > 128 MB')
    return true
   }})
   if(!Object.keys(data).length)throw Error('3MF bez G-code / unsliced')
   for(const [name,bytes] of Object.entries(data)){
    const decode=a=>new TextDecoder().decode(a)
    result.push({name,...slicerSummary(decode(bytes.subarray(0,262144))+'\n'+decode(bytes.slice(-262144)))})
   }
  }else if(/\.gcode$/i.test(file.name)){
   result.push({name:file.name,...slicerSummary(await file.slice(0,262144).text()+'\n'+await file.slice(-262144).text())})
  }else throw Error('G-code / 3MF')
 }
 if(!result.length||result.some(p=>!p.materials.length||!p.seconds))throw Error('Chybí čas nebo hmotnost v g · Missing time or grams')
 return result
}
