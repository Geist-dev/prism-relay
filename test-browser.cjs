const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:1280,height:900}}),p=await context.newPage();p.setDefaultTimeout(5000);
 const errors=[];const remote=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url())});
 await p.goto(pathToFileURL(__dirname+'/index.html').href);
 await p.locator('#board').waitFor();
 assert.equal(await p.locator('#moves').textContent(),'0');
 await p.keyboard.press('a');assert.equal(await p.locator('#moves').textContent(),'1');assert.equal(await p.getByRole('button',{name:'Flip group A'}).getAttribute('aria-pressed'),'true');
 await p.getByRole('button',{name:'Undo',exact:true}).click();assert.equal(await p.locator('#moves').textContent(),'0');
 await p.getByRole('button',{name:'Flip group B'}).click();await p.getByRole('button',{name:'Reset',exact:true}).click();assert.equal(await p.locator('#moves').textContent(),'0');
 await p.screenshot({path:__dirname+'/docs/desktop.png',fullPage:true});
 const masks=[3,7,7,30,62,119];
 for(const [i,m] of masks.entries()){
  assert.match(await p.locator('#level-title').textContent(),new RegExp('^'+(i+1)+' / 6'));
  for(let j=0;j<7;j++)if(m&(1<<j))await p.getByRole('button',{name:'Flip group '+String.fromCharCode(65+j)}).click();
  assert.equal(await p.locator('#matched').textContent(),'3/3');
  assert.equal(await p.locator('#moves').textContent(),await p.locator('#par').textContent());
  if(i<5)await p.getByRole('button',{name:'Next level'}).click();
 }
 assert.match(await p.locator('#progress').textContent(),/6 of 6/);
 await p.screenshot({path:__dirname+'/docs/completed.png',fullPage:true});
 await p.reload();assert.match(await p.locator('#progress').textContent(),/6 of 6/);
 await p.getByRole('button',{name:'Level 6',exact:true}).click();
 await p.setViewportSize({width:375,height:812});
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth),false);
 assert.equal(await p.locator('#board-panel #play-controls').count(),1);
 const bounds=await p.locator('#board').boundingBox();assert(bounds.width<375&&bounds.width>250);
 await p.screenshot({path:__dirname+'/docs/mobile.png',fullPage:true});
 assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);
 console.log('PASS: offline browser, all six levels, par, keyboard, undo/reset, progress persistence, 375px layout, no page errors or external requests.');
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
