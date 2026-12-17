"""Install playwright and its Chromium runtime first. Run in a clean browser context."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page()
    page.goto((Path(__file__).resolve().parents[1]/'editor.html').as_uri()+'?vac')
    page.evaluate('solids')
    results = page.evaluate("""()=>{
      const rows=[]
      for(mode of ids){
        for(const q of [{p:{}},...(PRE[mode]||[])]){
          v=structuredClone({...V0,...q.p})
          inspect(cur())
          const odd=auditMesh(last.P).odd
          const buf=stl()
          rows.push([mode,T(q.n),odd,84+stats.n*50===buf.byteLength])
        }
      }
      return rows
    }""")
    for row in results:
        print(row)
    assert len(results)==89 and all(not row[2] and row[3] for row in results)
