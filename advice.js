;(()=>{
const cs=lang==='cs'
const tips={
 box:['Změř největší předmět i s výstupky. Od vnější šířky odečti obě stěny.','Pokud vložka drhne, zvětši její vůli. Vůli víka dolaď samostatně.','Subtract both walls from the outer width.','If the insert binds, increase insert clearance independently of lid fit.'],
 org:['Začni podle nejdelšího předmětu. Na pera nech horní část vyčnívat.','Přidání sloupce zúží všechny přihrádky. V průřezu přeměř jednu buňku.','Let the tops of pens stick out.','Adding columns narrows each cell. Measure one in a cross section.'],
 desk:['Změř papírky i s podložkou a nech prostor pro prsty.','Vysoké přihrádky dej dozadu. Zepředu pak dosáhneš na drobnosti.','Measure the whole notepad and leave finger space.','Keep taller compartments at the back for easier access.'],
 vase:['Pro širší základnu zvětši spodní průměr. Zkontroluj profil z boku.','Při výrazném kroucení sniž hloubku vln. V průřezu zkontroluj nejužší místo.','Increase the base diameter for a wider footprint.','For stronger twist reduce wave depth and check the narrowest section.'],
 lamp:['Nejdřív slaď otvor s rozměry světelného modulu.','Vytiskni krátký vzorek se stejnou stěnou. Porovnej průsvitnost před tiskem celé výšky.','Match the opening to your light module first.','Print a short sample with the same wall to compare translucency.'],
 drw:['Změř zásuvku vpředu i vzadu a vyjdi z menší hodnoty.','U nepravidelného dělení začni nejdelším předmětem. Pak rozděl zbývající prostor.','Use the smaller of front and rear drawer widths.','Reserve space for the longest item before subdividing the rest.'],
 stk:['Nejdřív nastav půdorys společný pro celou sadu.','Před sérií vyzkoušej stohování dvou nízkých boxů. U okna nech místo na popisek.','Use one footprint across your stack.','Test two shallow boxes before a full batch. Leave room for the label.'],
 jar:['Před vysokou dózou vyzkoušej nízkou variantu se stejným průměrem a závitem.','Pokud závit drhne, uprav vůli po malých krocích. Zachovej společné měřítko víka a těla.','Try a short jar with the same thread and diameter.','Adjust clearance in small steps and keep both parts at the same scale.'],
 thm:['Změř tělo teploměru za předním lemem.','Při změně sklonu se podívej z boku a zkontroluj prostor za přístrojem.','Measure behind the front bezel.','After changing tilt check rear clearance in side view.'],
 vac:['Ujasni si, zda hubice půjde na trubku nebo do ní. Změř odpovídající průměr.','U zahnuté hubice zvětši poloměr oblouku a zkontroluj průřez v ohybu.','Measure the mating diameter for an inside or outside fit.','Increase the bend radius and inspect the section through the elbow.'],
 spacer:['Otvor nastav podle šroubu včetně potřebné vůle.','Výškou upravíš odstup dílů. Pokud je stěna tenká, zvětši vnější průměr.','Size the bore for the screw plus clearance.','Adjust height for spacing. Increase outer diameter for thicker walls.'],
 plug:['Změř vnější průměr trubky ve dvou směrech. Počítej s větší hodnotou.','Vůle je na každé straně. Při těsném nasazení ji zvyš po 0,05 mm.','Measure the tube outside in two directions and use the larger diameter.','Clearance is radial. Increase in 0.05 mm steps if tight.'],
 flange:['PCD je průměr kružnice procházející středy šroubů.','U sudého počtu otvorů změř vzdálenost protilehlých středů. Zkontroluj i místo pro hlavy.','PCD is the bolt circle diameter.','With an even count measure opposite centres and check head clearance.'],
 gear:['Při náhradě kola zachovej modul protikusu. Počet zubů mění roztečný průměr.','Po úpravě otvoru zkontroluj materiál mezi hřídelí a patou zubů.','Match the mating gear module. Tooth count changes pitch diameter.','Check material between the shaft bore and tooth roots.'],
 car:['Po změně průměru kol ověř, zda kola nezasahují do karoserie.','Když se kolo na ose otáčí ztuha, zvětši vůli a nejdřív zkus jeden spoj.','Check wheel clearance against the body after resizing.','For a tight axle increase clearance and test one joint.'],
 tag:['Otvor přizpůsob kroužku a nech kolem něj dost materiálu.','Větší rádius zaoblí rohy. U malé visačky zkontroluj prostor pro gravírování.','Size the hole for the ring and leave a rim.','Larger corner radii reduce available engraving space.'],
 tile:['Počet otvorů nastav podle požadované symetrie.','Při zmenšení průměru přeměř můstky mezi otvory. Případně sniž jejich počet.','Choose the hole count for the symmetry you want.','Check webs after shrinking. Reduce the count if needed.'],
 fit:['Vytiskni kolík a šest otvorů stejným profilem jako cílový díl.','Zkoušej od největšího otvoru k menšímu. Vybranou radiální vůli zapiš do deníku.','Print the pin and six holes with your final profile.','Start with the largest hole. Record the chosen radial clearance.'],
 knob:['Změř prostor kolem osy včetně místa pro prsty.','Méně laloků vytvoří širší úchopy. Průměr otvoru dolaď na zkušebním kusu.','Allow finger clearance around the shaft.','Fewer lobes make wider grips. Test the bore on a sample.'],
 handle:['Rozteč změř mezi středy upevňovacích otvorů.','Pro více místa pod úchytkou zvětši výšku při zachování tloušťky madla.','Measure mounting holes centre to centre.','Increase height without changing grip thickness for extra finger space.'],
 clock:['Změř průměr a použitelnou délku závitu strojku.','Při zvětšení tloušťky ciferníku ověř, že zbude závit pro podložku a matici.','Measure shaft diameter and usable thread length.','Leave enough thread for the washer and nut when thickening the dial.'],
 reducer:['A i B jsou vnější průměry. Pro vnitřní rozměr odečti dvě tloušťky stěny.','Při velkém rozdílu průměrů prodluž přechod pro mírnější sklon.','A and B are outer diameters. Subtract two walls for bores.','Lengthen the transition for a shallower taper.'],
 pair:['Zuby A a B určují převod. Při změně počtu zubů přepočítej vzdálenost os.','Kola v exportu jsou od sebe pro tisk. Při montáži použij osovou vzdálenost uvedenou níže.','Tooth counts determine the ratio and centre distance.','Gears are separated for printing. Use the centre distance below for assembly.'],
 bushing:['Změř hřídel na několika místech. Vůle se přidává po obou stranách.','Pokud hřídel drhne, zvětši radiální vůli. Vnější průměr těla tím nezměníš.','Measure the shaft in several places. Clearance applies on both sides.','Adjust radial clearance for the shaft without changing the outer body.'],
 plate:['Rozteče X a Y měř mezi středy děr ve vodorovném a svislém směru.','Před tiskem porovnej obě úhlopříčky se skutečným protikusem.','Measure horizontal and vertical hole centre distances.','Compare both diagonals with the mating part.'],
 seal:['Začni vnějšími rozměry dosedací plochy.','Širší pás zmenší otvor z obou stran. V průřezu zkontroluj rohy.','Start with the outer mating dimensions.','A wider band shrinks both sides of the opening. Check corners in section.'],
 mesh:['STL se načítá v milimetrech. Ověř jeden známý rozměr.','Zadáním délky jedné osy se přepočítají i ostatní. Poté zkontroluj orientaci.','STL is read in mm. Check one known dimension.','Changing one target size scales all axes. Check orientation afterwards.']
}
const panel=document.createElement('details')
panel.id='advice';panel.className='cost'
panel.innerHTML='<summary>'+(cs?'Tipy pro nastavení a úpravy':'Setup & adjustment tips')+'</summary><ol><li></li><li></li></ol><output></output>'
$('secTitle').after(panel)
panel.querySelectorAll('li').forEach((li,i)=>li.textContent=tips[mode][i+(cs?0:2)])
function refresh(){
 const out=panel.querySelector('output')
 out.textContent=''
 if(!ready)return
 const [a,b,c,d,e]=Array.from({length:5},(_,i)=>v[mode+i])
 const n=x=>Number(x.toFixed(3)).toLocaleString(cs?'cs':'en',{maximumFractionDigits:3})
 const calc={
 spacer:()=>[cs?'Stěna':'Wall',n((a-b)/2)],
 plug:()=>['Ø '+(cs?'uvnitř':'inside'),n(a+2*b)],
 bushing:()=>['Ø '+(cs?'otvoru':'bore'),n(a+2*b)],
 gear:()=>[cs?'Roztečný Ø':'Pitch Ø',n(a*b)],
 pair:()=>[(cs?'Převod ':'Ratio ')+n(b/a)+(cs?' · Rozteč':' · Centres'),n(c*(a+b)/2)],
 fit:()=>['Ø',Array.from({length:6},(_,i)=>n(8+2*(a+i*b))).join(' / ')],
 reducer:()=>['Ø '+(cs?'uvnitř':'inside'),n(a-2*c)+' / '+n(b-2*c)],
 plate:()=>[cs?'Úhlopříčka děr':'Hole diagonal',n(Math.hypot(d,e))],
 seal:()=>[cs?'Otvor':'Opening',n(a-2*d)+' × '+n(b-2*d)],
 handle:()=>[cs?'Prostor pod madlem':'Grip clearance',n(d-e)],
 flange:()=>[cs?'Sousední středy':'Adjacent centres',n(c*Math.sin(Math.PI/e))]
 }
 const [label,value]=calc[mode]?.()||[cs?'Celá sestava':'Overall size',stats.dims.map(n).join(' × ')]
 out.textContent=label+' · '+value+' mm'
}
const prev=measure;measure=function(){prev();refresh()}
panel.ontoggle=refresh;refresh()
})()
