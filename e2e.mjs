import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const base='/selab-lab6-pages/';
const root=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,'http://localhost').pathname;
    const file=resolve(root,path.slice(base.length)||'index.html');
    if(!path.startsWith(base)||!file.startsWith(root+sep)) throw Error('path');
    const data=await readFile(file);
    res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'})[extname(file)]||'application/octet-stream');
    res.end(data);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
let browser;
try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  const page=await browser.newPage({viewport:{width:1280,height:820}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
  await page.goto(process.env.SITE_URL||'http://127.0.0.1:'+server.address().port+base);
  for(const [link,heading] of [['مسیر انتشار','از کد تا اجرا'],['آزمون‌ها','یک درس تازه'],['بازیابی','اگر نسخهٔ تازه کار نکرد']]){
    await page.getByRole('link',{name:link,exact:true}).click();
    await page.getByRole('heading',{name:heading,exact:true}).waitFor({timeout:5000});
    await page.evaluate(()=>document.fonts.ready);
    if(process.env.PREVIEW)await page.screenshot({path:process.env.PREVIEW+'/'+page.url().split('#').at(-1)+'.png',fullPage:true});
    await page.getByRole('button').nth(1).click();
    assert.equal(await page.locator('[aria-pressed=true] .copy').count(),1);
    console.log('OK',page.url(),heading);
  }
  await page.setViewportSize({width:390,height:844});
  await page.getByRole('link',{name:'برگشت به شروع'}).click();
  await page.getByRole('heading',{name:'از کد تا اجرا'}).waitFor();
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
} finally {await browser?.close();server.close();}
