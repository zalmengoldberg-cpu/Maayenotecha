const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:+process.argv[2]||1});await p.goto('file://'+__dirname+'/ad.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const r=await p.evaluate(()=>[...document.querySelectorAll('.wrap>*')].map(e=>{const b=e.getBoundingClientRect();return e.className+' '+[b.left,b.top,b.right,b.bottom].map(Math.round)}));console.log(r.join('\n'));
await p.screenshot({path:process.argv[3]||'out.png'});await b.close()})()
