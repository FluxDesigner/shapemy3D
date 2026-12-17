# ShapeMy3D 4.9 beta · Flux Designer

## Verze 4.9

Úvodní banner má tři klikací ukázky. Tyrkysová váza, dóza s víčkem a krabička s pantem a vložkou otevírají editor s odpovídajícími parametry. Ukázky nepřepíšou rozpracovaný návrh. V editoru jsou díly rozložené pro tisk.

## Verze 4.8

Při výběru základny v editoru se automaticky aktivuje vývod kabelu, který lze vypnout. U puku vede nad dnem. Automatická výška základny respektuje šířku vývodu, příliš nízká vlastní výška vyvolá upozornění. Dříve uložené volby se nemění.

## Verze 4.7

V parametrech rozbalte Tipy pro nastavení a úpravy. Každý generátor i STL Studio mají dva tipy v češtině a angličtině. Jedenáct generátorů přepočítává konstrukční rozměr, ostatní zobrazují velikost celé sestavy. Při jiné jazykové volbě se tipy zobrazí anglicky.

## Verze 4.6

Galerie obsahuje 26 renderů z Blenderu. Klikněte na obrázek pro rozměry a úpravu ukázky, na název pro běžný editor. Ukázku uložte ručně, nepřepisuje automatický koncept.

## Verze 4.5

V panelu tisku najdete šest orientací podle os. Tabulka řadí polohy podle rozměrů tiskárny, plochy převisů a kontaktu. STL se stáhne v dané orientaci. Výpočet očekává správné normály, nezohledňuje mosty, pevnost, zakázané oblasti ani podpěry pod převisy. Před tiskem zkontrolujte výsledek ve sliceru.

## Verze 4.4

V galerii lze filtrovat naměřené výsledky, vyhledat konkrétní vzorky a stáhnout zobrazené záznamy ve formátu CSV. Podíl v toleranci počítá pouze záznamy s měřením.

## Verze 4.3

V deníku zadejte jmenovitý rozměr, symetrickou toleranci a až tři měření. Zobrazí se průměr, odchylka a rozpětí. Všechna měření musí vyhovět. Celkový výsledek výtisku můžete zvolit ručně.

## Verze 4.2

Korekce rozměrů nyní vytvoří zkušební rámeček podle cílových hodnot XYZ. Spodní vnější hrana má zkosení 0,4 mm. Při měření zachovejte orientaci os. Ověřte korekci druhým tiskem.

## Verze 4.1

V průřezu klepněte na dvě místa. Body se přichytí k nejbližším úsečkám. Výsledek udává vzdálenost v rovině řezu a rozdíly X a Y. Přesnost závisí na výběru bodů a síti modelu.

## Verze 4.0

V galerii otevřete ZIP projektu a pokračujte s původními parametry. Profil tiskárny zůstává místní. Projekty z importovaného STL otevřete přímo ve STL Studiu jako ZIP s hotovou geometrií. Deník v galerii vyhledává v názvech, materiálech a poznámkách. Data prohlížeče pravidelně zálohujte přes Celá dílna.

## Verze 3.5

Projekt ZIP v panelu tisku ukládá model.stl, aktuální náhled view.png, project.json s údaji o tiskárně a modelu a u generátorů také settings.json. Nastavení může obsahovat text z modelu. STL je celá původní tisková sestava bez dodatečných korekcí.

## Verze 3.4

Deník výtisků ukládá pro každý generátor název vzorku, výsledek, poznámku, datum, tiskárnu, materiál, trysku a konfiguraci. Obnovit lze parametry modelu. Záznamy jsou místní a součástí úplné zálohy dílny. Nejde o veřejně ověřené výtisky.

## Verze 3.3

Porovnání A/B v parametrech generátoru uloží referenční konfiguraci A. Po změně rozměrů porovnej rozměry, gramáž, materiálové náklady a změněné parametry. Tlačítko A ⇄ B vymění obě varianty. Obě ceny používají aktuální materiál a jeho cenu. Vlastní STL je z této funkce vynecháno.

## Verze 3.2

V panelu tisku lze zvolit přesný vodorovný průřez v mm, změřit jeho vnější rozměry a uložit SVG. Jde o průsečnice trojúhelníků celé sestavy v tiskové poloze. Nejsou zaručené uzavřené křivky pro laser. Náhled 3D zaokrouhluje procento výšky, SVG používá zadanou rovinu.

## Verze 3.1

V STL Studiu můžeš přímo zadat nový rozměr X, Y nebo Z v milimetrech. Měřítko zůstává proporční. Limity jsou 1–500 % původní velikosti.

## Verze 3.0

STL Studio otevírá místní binární i ASCII STL v mm. Odkaz najdeš nad galerií. Změň měřítko nebo orientaci a exportuj upravený soubor. Lze použít i kontrolu hran, sériový tisk a polohu na podložce. Soubor se neukládá do prohlížeče ani do zálohy. Pro nové STL je vhodné otevřít čistou relaci. Limit 250 tisíc trojúhelníků a 32 MB.

## Verze 2.9

U rovinných modelů s SVG je k dispozici i DXF s uzavřenými polyliniemi v mm a kótovaný SVG půdorys s celkovými rozměry. Kótovaný list není v měřítku. Pro řezání použij čistý obrys a v cílovém programu ověř měřítko i šířku řezu.

## Verze 2.8

Korekce XYZ pracuje s poměrem návrhu a skutečného měření pro jednotlivé osy v rozsahu 95–105 %. Mění jen zvláštní export STL · XYZ, nikoliv základní model ani rozložení série. Nerovnoměrná změna může deformovat kruhy a závity. Korekce se ukládá pro tiskárnu, materiál a trysku.

## Verze 2.7

Repair Lab přidává pouzdro s přírubou, montážní desku a ploché těsnění. U pouzdra se radiální vůle přičítá na každé straně. Před použitím ověř rozměry a materiál na vzorku.

## Verze 2.6 · Print Lab

V editoru otevři Print Lab vedle Galerie. Zvol tiskárnu v hlavním panelu, nastav filament, cenu, rozměry, trysku, vrstvu a zbytek na cívce. Zadej název a zvol Uložit a použít. Profily jsou místní a zahrnuje je export Celá dílna. ShapeFit nově rozlišuje i průměr trysky. Starší hodnoty odpovídají výchozí 0,4mm trysce. Profil slouží k posouzení návrhu. Nemění parametry sliceru. Údaj o cívce se neodečítá automaticky. Jmenovitá stěna vychází z hlavního parametru podporovaných modelů, není měřením nejtenčího místa.

Kalkulace pracuje s celkovým časem a gramy za všechny podložky. Počet kusů slouží k výpočtu jednotkové ceny. Sazbu stroje zadávej bez elektřiny a času obsluhy. Přirážka se počítá z nákladů. Export CSV používá středníky a českou desetinnou čárku. Kalkulaci ulož před opuštěním editoru, sazby se ukládají, konkrétní importované zakázky nikoli.

Import podporuje textové .gcode a naslicované .3mf s vloženými soubory .gcode. Hledá v prvních a posledních 256 KiB anglické komentáře s hmotností v gramech a časem. Nepodporuje binární BGCODE ani 3MF bez drah. Limit 70 MB na 3MF, 128 MiB na rozbalené G-code soubory. Údaje z různých podložek se sčítají podle pořadí filamentů. Pokud soubor obsahuje pouze celkovou hmotnost, rozděl gramy mezi materiály ručně. Zkontroluj pořadí a ceny jednotlivých slotů. Funkce byla ověřena na testovacích datech, nikoli na všech verzích slicerů.

## Verze 2.5

V editoru klepni na Série. Zvol tiskárnu, počet celých sad a odstup mezi skupinami. Rezerva od kraje se přebírá z Umístění na podložce. Čísly přepínáš jednotlivé podložky. První tlačítko stáhne zobrazenou podložku, druhé stáhne ZIP se všemi podložkami. Každý STL načti v původním rozložení bez automatického přeskupení ve sliceru.

Algoritmus rozmisťuje obdélníkové obálky od největších. V případě potřeby zkouší otočení v XY. Pracuje se stejnými skupinami jako dílčí ZIP. U ostatních modelů zachovává sestavu pohromadě. Mezery uvnitř skupiny se nemění. Rozložení nemusí mít nejmenší možný počet podložek. Zkontroluj brim, oblasti vyhrazené tiskárnou a kolize ve sliceru. Odhad spotřeby vychází z objemu. Počet sad v sérii je nezávislý na kalkulačce zakázek. Pro omezení paměti lze plánovat nejvýše 50 sad, 300 skupin a 1,5 milionu trojúhelníků najednou.

## Verze 2.4

Nová galerie se třemi upravitelnými vázami. Hledání přijímá i slova bez diakritiky a názvy formátů STEP, SVG, STL a 3MF.

V Tisk a export otevři Umístění na podložce. Na telefonu klepni přímo na název tiskárny u záložek. Zvol rezervu od každého okraje a případně jeden díl ze ZIPu. Modrá plocha ukazuje konvexní obal půdorysu, přerušovaná čára vymezuje použitelnou část podložky. Pokud se díl nevejde v původním směru, výpočet hledá nejlepší rezervu v rovině XY po 1°. Kontroluje i výšku. Otočenou variantu získáš tlačítkem STL v této poloze. Běžný export zachovává původní orientaci. Slicer může změnit polohu. Připočti brim, klipy a další zakázané oblasti a vše ověř v náhledu sliceru. Otočení nemění původní 3D náhled.

## Verze 2.3

Rozbal celý ZIP a ve složce otevři index.html v Google Chrome. Neotvírej editor přímo v náhledu archivu. Na macOS ve Finderu klikni pravým tlačítkem na index.html a zvol Otevřít v aplikaci → Google Chrome. Pokud máš jediný přenosný soubor ShapeMy3D_4.9.html, otevři přímo ten. Server není pro editor nutný.

Galerie je součástí HTML. I v náhledu bez JavaScriptu uvidíš karty, ale editor vyžaduje spuštěné skripty. Při blokování Workeru běží export na hlavním vlákně, kde může dočasně pozastavit ovládání. Původní zálohy JSON lze importovat z galerie.

## Verze 2.2

Kontrola sítě, STL, STEP, 3MF a ZIP běží v samostatném vlákně z místního kódu. Křížek u běžící úlohy přeruší zpracování. Soubor odpovídá nastavení v okamžiku kliknutí. Změny během přípravy vyžadují nový export. Výpočet samotného modelu se dál provádí na hlavním vlákně.

Na úvodní stránce pod Moje návrhy stáhni volbou Celá dílna včetně fotek kompletní místní JSON. Obsahuje i nastavení, uložené kalibrace a fotky, neposílej jej veřejně. Volba Přidat ze zálohy přijme tento soubor i původní JSON. U celé dílny potvrdíš přepsání příslušných místních kolekcí. Před obnovou si proto stáhni aktuální dílnu. Data ze staršího samostatného HTML nemusejí být automaticky vidět v novém souboru. Ve verzi 2.1 použij Záloha návrhů, poté JSON přenes do verze 2.2. Starší záloha nezahrnuje fotky ani kalibrace.

V Print lab otevři Zakázka · náklady. Vyplň počet kusů, minuty na kus, průměrný příkon ve wattech a Kč za kWh. Součet počítá odhad materiálu a elektřinu bez práce a amortizace. Jeden kus je celá aktuální sestava. Čas a příkon musíš zadat.

## Změny ve verzi 2.1

Přidány úchytka, hvězdicový knoflík, redukce hadice, ciferník a dvojice čelních kol. Animace dvojice ukazuje převodový poměr při jmenovité osové vzdálenosti uvedené za ↔. Při exportu jsou kola záměrně od sebe, ZIP poskytne každé zvlášť. Mechanismus vyžaduje samostatné osy. Úchytka má slepé otvory od montážní plochy bez závitů. Převod, ciferník a knoflík mají navíc SVG. Ciferník a knoflík také ploškovaný STEP.

Zpět a znovu uchovávají až 50 stavů parametrů během otevření editoru. Záloha návrhů na úvodní stránce exportuje pojmenované návrhy, rozpracované modely a oblíbené položky do jednoho JSON. Na fotky a kalibrace použij úplnou zálohu dílny. Import přidává dosud neuložené kombinace parametrů jako pojmenované návrhy. U souborů otevřených z disku používá Sdílet přenos JSON. Pro URL použij webový hosting. Přenosné HTML se vytvoří spuštěním python3 portable.py ze zdrojů. Je určené pro místní použití. Na GitHub Pages použij modulární ZIP.

Ověření proběhlo v Chromiu. 23 výchozích konfigurací a 63 předvoleb prošlo kontrolou velikosti binárního STL a počtu výskytů hran po jednotlivých částech. Test znovu spustíš skriptem tests/regression.py s Pythonem a Playwright Chromium. Na konkrétní tiskárně zůstává třeba ověřit tolerance a funkčnost.

## První spuštění na Macu

Rozbal celý ZIP. Otevři index.html v Chrome. Pro přesné chování úložiště, webových workerů a odkazů doporučuji místní HTTP server. V terminálu v rozbalené složce spusť při nainstalovaném Pythonu 3 příkaz

    python3 -m http.server 8080 --bind 127.0.0.1

V prohlížeči otevři http://127.0.0.1:8080/ a po skončení použij Ctrl+C. Web nepotřebuje sestavení, npm ani vlastní backend. Při přímém otevření souborů se podle prohlížeče nemusí sdílet místní úložiště mezi stránkami. V takovém případě použij přenos přes JSON.

## GitHub Pages

1. Zachovej původní verzi jako zálohu. Nejprve vlož soubory včetně adresářů do podsložky beta v publikované větvi stávajícího projektu. Nahraj obsah archivu, samotný ZIP nestačí.
2. Vyzkoušej https://fluxdesigner.github.io/shapemy3D/beta/ po zveřejnění větve. Adresa je návrh nasazení.
3. Po ověření lze obsah přesunout do kořene webu. Odkazy ze zkušební adresy budou dál vyžadovat cestu beta. Knihovny, obrázky a fonty jsou místní, zachovej licence. Soubory README a tests nejsou pro běh nutné.

## Doporučený první test

- Otevři ShapeFit. Vyber A1 nebo A1 mini, filament a vytiskni vzorek bez změny měřítka. Otvory jdou podle průměru od nejmenšího. Při výchozím nastavení jsou radiální vůle 0,10 až 0,35 mm. Vyber naměřenou hodnotu v Print lab a v kompatibilním generátoru ji použij tlačítkem ShapeFit. Pro závit nebo pant výsledek ověř zvlášť. Profil ukládá jednu vůli pro kombinaci názvu tiskárny a materiálu.
- Zkus krabičku, otevři víko a zobraz řez posuvníkem Z. XYZ ukazuje obrys podložky. Průhlednost, řez, izolace a kóty mění náhled. Export obsahuje celou tiskovou sestavu v původní poloze. V mobilu přepni na Tisk a export.
- Vložka do šuplíku nabízí dělení X s kolíky nebo rybinou. V režimu samostatných misek XY vytvoří rovnoměrné odnímatelné misky podle profilu. Přepnutí na vlastní mřížku obnoví editor. Po změně tiskárny znovu spusť dělení. Pro samostatný tisk stáhni ZIP. Rozměry jsou bez brimu a ochranných zón.
- Uložení uchovává až 500 pojmenovaných konfigurací. Rozpracované platné parametry se obnovují samostatně pro každý generátor. JSON načítej ve stejném generátoru. URL obsahuje nastavení i případný text na modelu. Nesdílej osobní údaje. Fotky a návrhy zálohuj před smazáním dat prohlížeče.
- Mini Racer je volně pojízdná stavebnice. Po nasazení kol přilep pouze koncové kroužky na osy. Prototyp s drobnými díly. Samostatné ozubené kolo má přímé zuby s úhlem 20°. Nejde o ověřený převodový pár.
- SVG visacího štítku, rozety, příruby, pouzdra a kola obsahuje obrys v mm. Před řezáním ověř měřítko a kompenzaci šířky řezu ve vlastním softwaru. Žádné parametry výkonu nebo dráhy stroje nejsou obsažené.
- STEP u těchto pěti generátorů přenáší plochy trojúhelníků do BREP. Zaoblení jsou ploškovaná. Neobsahuje parametrickou historii Fusion. 3MF je obecný barevný model, bez strojních profilů Bambu Studio. Slicer může změnit barvy a rozmístění.

## Co ověřit před zveřejněním

Všechny modely zůstávají prototypy. Kontrola hran po částech počítá výskyty neorientovaných hran po zaokrouhlení na 0,0001 mm. Neověřuje samoprůniky, oddělené části, mechanické kolize ani výsledné sjednocení těles ve sliceru. U sestav mohou zůstat překryvy. Počet spodních trojúhelníků není počet potřebných podpor. Simulace víka vzorkuje body. Objem je součet příspěvků dílů a může započítat překryvy. Objem % znamená efektivní podíl plastu včetně stěn, nikoli výplň sliceru. Zkontroluj každou vrstvu náhledu zejména u závitů, pantů, připojení hubic, pohyblivých dílů, reliéfů a lamp. Kompatibilita s konkrétním vysavačem není potvrzená.

Fidgety byly vyřazeny. Původní zdroj zůstává samostatně mimo balíček. Základní prostředí je v pěti jazycích, nové doplňky a některé zprávy jsou zatím česky nebo anglicky. Výpočty geometrie běží na hlavním vlákně s prodlevou u posuvníků. Na HTTP(S) se kontrola sítě a balení 3MF počítají ve workerech. U velkých modelů mohou přepočty trvat. WebGL fallback nabízí půdorys. Fyzický Mac, Safari a Bambu Studio nebyly ověřeny.

## Správa projektu

- index.html a home.js tvoří katalog. editor.html načítá core.js, generators/, labs.js, editor.js, studio.js, export.js, check.js a view.js. Jde o klasické skripty se sdílenými proměnnými. Dodrž pořadí. Pro nový jednoduchý díl viz generators/spacer.js, připoj skript za labs.js, přidej kartu v home.js a obrázek img/ID.png.
- Veřejné fotografie přidej až po zkušebním tisku do img/ a do pole verifiedPrints v prints.js, například {src:"img/box-test.webp",title:"A1 · PETG · 0,20 mm",url:"editor.html?box"}. Vlastní snímky vložené přes web jsou pouze místní. Statistiky počítají načtení galerie a vyvolání exportu v daném prohlížeči, ne potvrzené stažení ani unikátní návštěvníky.
- Web neodesílá analytiku ani platby. Globální statistiky a účty nejsou zavedené. Zde se používají pouze odkazy na původní veřejné profily. Podporu a placené funkce lze doplnit po výběru poskytovatele.
- Závislosti Three.js r128, fflate, Manifold (spojka Dyson, lokální skript s vloženým WASM), šest rodin fontů z Fontsource. Licence jsou přiložené.
