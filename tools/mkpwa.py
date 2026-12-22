import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import re
s=open(ROOT+'/app.html').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a,s.count(a))
    s=s.replace(a,b)
rep('<meta name="viewport" content="width=device-width,initial-scale=1">','''<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Progreso">
<meta name="theme-color" content="#0b0b12">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">''')
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
rep('<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n','')
rep('<title>Progreso Hipertrofia</title>','<title>Progreso</title>')
rep(".wrap{max-width:1100px;margin:0 auto;padding:16px max(16px,env(safe-area-inset-left)) 120px}",
    ".wrap{max-width:1100px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) calc(120px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}\n.sbar{position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);z-index:6;background:var(--glass);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}\nhtml{-webkit-text-size-adjust:100%}body{-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}")
rep("header{position:sticky;top:10px;","header{position:sticky;top:calc(env(safe-area-inset-top,0px) + 6px);")
rep(".save{position:sticky;bottom:14px;",".save{position:sticky;bottom:calc(14px + env(safe-area-inset-bottom,0px));")
rep("header{top:6px;","header{top:calc(env(safe-area-inset-top,0px) + 4px);")
rep('<div class="bgf" aria-hidden="true">','<div class="sbar" aria-hidden="true"></div><div class="bgf" aria-hidden="true">')
rep('<button class="btn gh" id="dl" hidden>Descargar CSV</button>','<button class="btn gh" id="dl">Descargar CSV</button>')
rep('<div class="stat" id="stat"></div>','''<section class="g card" id="bk"><h2>Respaldo</h2><p class="s">Tus datos viven solo en este iPhone. Exporta un respaldo de vez en cuando y guárdalo en Archivos o iCloud. Importar acepta un respaldo (.json) o el CSV exportado desde la versión web.</p>
<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="exp">Exportar respaldo</button><button class="btn gh" id="imp">Importar…</button><input type="file" id="impf" accept=".json,.csv,application/json,text/csv,text/plain" hidden></div></section>
<div class="stat" id="stat"></div>''')
rep("if(t.closest('#dl')){try{const dl=await claude.use('downloads');await dl.save({filename:`progreso-${(person()?.name||'').replace(/\\W+/g,'_')}.csv`,data:csv()})}catch(er){}return}});",
    "if(t.closest('#dl')){await saveFile(`progreso-${(person()?.name||'persona').replace(/\\W+/g,'_')}-${today()}.csv`,csv(),'text/csv');return}});")
i=s.index("(async()=>{let d=null;try{d=window.claude")
end="observe($('#main'),{childList:true});"
j=s.index(end)+len(end)
boot=open(ROOT+'/tools/boot.js').read()
s=s[:i]+boot+s[j:]
bad=[l for l in s.split('\n') if 'claude' in l]
assert not bad, bad[:3]
open(ROOT+'/pwa/index.html','w').write(s)
print('ok',len(s))
s=open(ROOT+'/pwa/index.html').read()
rep(" saveUi()}"," {const bk=$('#bk');if(bk)bk.hidden=ui.view!=='hist'}saveUi()}")
rep("#bk","#bk",cnt=s.count("#bk"))
s=s.replace('.stat{','#bk[hidden]{display:none}\n.stat{',1)
open(ROOT+'/pwa/index.html','w').write(s);print('ok2')
