const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../pdf.html'));await p.waitForTimeout(500);
await p.pdf({path:require('path').resolve(__dirname,'../Rutina_Hipertrofia_4_Dias.pdf'),format:'Letter',printBackground:true,preferCSSPageSize:true});
await b.close();})();
