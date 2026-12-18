import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
const server = spawn(process.execPath, ['scripts/serve.mjs'], { env: { ...process.env, PREVIEW_PORT:'4175' }, stdio:'inherit' });
const url = 'http://127.0.0.1:4175/'; let browser;
try {
  for(let i=0;i<40;i++){if((await fetch(url).catch(()=>null))?.ok)break;await new Promise(r=>setTimeout(r,100));}
  browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>localStorage.setItem('mingjie-light-field','off'));
  await page.goto(url);await page.locator('#nav a[href="#constellation"]').click();
  await page.waitForFunction(()=>window.constellationController?.space.stats.frames>0);
  assert.equal(await page.title(),'Constellation | Mingjie Bao');
  assert.equal(await page.locator('#nav a[aria-current="page"]').innerText(),'constellation');
  assert.equal(await page.evaluate(()=>constellationController.view),'constellation');
  assert.equal(await page.locator('.thought-map').isHidden(),true);
  assert.ok(await page.locator('.constellation-label').count()>2);
  const scales=await page.locator('.constellation-label').evaluateAll(labels=>labels.map(el=>parseFloat(getComputedStyle(el).fontSize)));
  assert.ok(Math.max(...scales)/Math.min(...scales)>5,'Distant composition should express widely separated viewing planes');
  const overlaps=await page.locator('.constellation-label').evaluateAll(labels=>{
    const boxes=labels.filter(el=>Number(getComputedStyle(el).opacity)>.5).map(el=>el.getBoundingClientRect());
    return boxes.some((a,i)=>boxes.slice(i+1).some(b=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top));
  });
  assert.equal(overlaps,false,'Distant text must not collide');
  const initial=await page.evaluate(()=>JSON.stringify(thoughtGraphData));
  await page.screenshot({path:'output/playwright/constellation-distant.png',fullPage:true});
  const before=await page.evaluate(()=>({...constellationController.space.target}));
  await page.locator('[data-constellation-node="memory"]').click();
  await page.waitForFunction(()=>constellationController.space.camera.z>=.94);
  assert.equal(await page.locator('.thought-panel').isHidden(),true,'Single click approaches, without opening reader');
  assert.equal(await page.evaluate(()=>constellationController.space.focused),'memory');
  assert.equal(await page.locator('[data-constellation-node="memory"]').evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
  await page.screenshot({path:'output/playwright/constellation-approaching.png',fullPage:true});
  const approached=await page.evaluate(()=>({...constellationController.space.target}));
  await page.locator('.constellation-enter').click();
  assert.equal(await page.locator('.thought-panel').isVisible(),true);
  assert.equal(await page.locator('.thought-panel h2').innerText(),'Memory');
  await page.screenshot({path:'output/playwright/constellation-reading.png',fullPage:true});
  await page.locator('.thought-close').click();
  await page.waitForFunction(c=>Math.abs(constellationController.space.camera.x-c.x)<.1&&Math.abs(constellationController.space.camera.z-c.z)<.001,approached);
  await page.locator('#thought-search').fill('Modellect');
  await page.locator('.constellation-search-results button').filter({hasText:/^Modellect$/}).click();
  assert.equal(await page.locator('.thought-panel h2').innerText(),'Modellect');
  assert.equal(await page.locator('.thought-panel a[href$="#project-modellect"]').count(),1);
  for(const mode of ['graph','index','constellation']){
    await page.locator('[data-thought-view="'+mode+'"]').click();
    assert.equal(await page.evaluate(()=>constellationController.selected),'work-modellect');
    assert.equal(await page.locator('.thought-panel h2').innerText(),'Modellect');
  }
  await page.goto(url+'#thoughts/node/memory');
  await page.waitForFunction(()=>constellationController.selected==='memory');
  assert.equal(await page.locator('.thought-panel h2').innerText(),'Memory');
  await page.goto(url+'#article-he-she-they-ze');
  await page.waitForFunction(()=>constellationController.selected==='he-she-they-ze');
  assert.match(await page.locator('.thought-panel h2').innerText(),/He \/ She/);
  await page.locator('.thought-close').click();
  await page.locator('[data-thought-view="index"]').click();
  await page.locator('#thought-search').fill('Memory');
  assert.ok(await page.locator('.thought-index-row').count()>=1);
  await page.locator('.thought-index-row a').filter({hasText:/^Memory$/}).click();
  await page.waitForFunction(()=>constellationController.selected==='memory');
  assert.equal(await page.evaluate(()=>constellationController.view),'index');
  await page.locator('.thought-close').click();
  await page.locator('[data-thought-view="constellation"]').click();
  await page.locator('[data-thought-action="overview"]').click();
  await page.locator('#thought-search').fill('');
  const stage=page.locator('.constellation-stage');const box=await stage.boundingBox();
  await page.mouse.move(box.x+box.width*.5,box.y+40);await page.mouse.down();await page.mouse.move(box.x+box.width*.5+90,box.y+70,{steps:8});await page.mouse.up();
  await page.waitForTimeout(100);
  assert.notEqual(await page.evaluate(()=>constellationController.space.target.x),before.x);
  // Camera zoom is anchored to the exact world point below the cursor.
  const anchor=await page.evaluate(()=>{const s=constellationController.space,c={...s.target},x=185,y=145,w={x:(x-c.x)/c.z,y:(y-c.y)/c.z};s.zoom(1.2,x,y);return {a:w,b:{x:(x-s.target.x)/s.target.z,y:(y-s.target.y)/s.target.z}};});
  assert.ok(Math.abs(anchor.a.x-anchor.b.x)<1e-8&&Math.abs(anchor.a.y-anchor.b.y)<1e-8);
  await page.locator('#nav a[href="#home"]').click();await page.waitForFunction(()=>!constellationController.space.active);
  assert.equal(await page.evaluate(()=>constellationController.space.frame),0);
  await page.goto(url+'#constellation');
  await page.locator('[data-thought-action="overview"]').click();
  await page.locator('[data-constellation-node="memory"]').dblclick();
  assert.equal(await page.locator('.thought-panel h2').innerText(),'Memory');
  await page.locator('.thought-close').click();
  for(const width of [320,390,768]){
    await page.setViewportSize({width,height:844});
    await page.locator('[data-thought-action="overview"]').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'page overflow at '+width);
    stage.focus();await page.keyboard.press('+');await page.keyboard.press('ArrowLeft');
    await page.locator('#thought-search').fill('Memory');await page.locator('.constellation-search-results button').first().click();
    assert.equal(await page.locator('.thought-panel').isVisible(),true);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.screenshot({path:`output/playwright/constellation-${width}.png`,fullPage:true});
    await page.locator('.thought-close').click();await page.locator('#thought-search').fill('');
  }
  assert.equal(await page.evaluate(()=>JSON.stringify(thoughtGraphData)),initial,'Exploration must not mutate canonical data');
  await page.setViewportSize({width:1440,height:900});
  // Exercise actual Chromium touch-to-pointer events, including two-finger pinch.
  const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  await touch.addInitScript(()=>localStorage.setItem('mingjie-light-field','off'));
  const mobile=await touch.newPage();mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(url+'#constellation');
  await mobile.waitForFunction(()=>window.constellationController?.space.stats.frames>0);
  const client=await touch.newCDPSession(mobile), region=await mobile.locator('.constellation-stage').boundingBox();
  const initialZoom=await mobile.evaluate(()=>constellationController.space.target.z);
  const y=region.y+180;
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:140,y,id:1},{x:240,y,id:2}]});
  await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:100,y,id:1},{x:280,y,id:2}]});
  await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert.ok(await mobile.evaluate(z=>constellationController.space.target.z>z,initialZoom));
  await mobile.screenshot({path:'output/playwright/constellation-touch-390.png',fullPage:true});await touch.close();
  const animated=await browser.newPage({viewport:{width:1440,height:900}});
  await animated.addInitScript(()=>localStorage.setItem('mingjie-light-field','off'));
  animated.on('pageerror',e=>errors.push(e.message));await animated.goto(url+'#constellation');
  const fixed=await animated.evaluate(()=>JSON.stringify(constellationController.space.nodes.map(n=>[n.id,n.wx,n.wy])));
  await animated.locator('[data-constellation-node="memory"]').click();
  await animated.waitForFunction(()=>constellationController.space.fieldFocus.amount>.95);
  const deformation=await animated.evaluate(()=>{const s=constellationController.space,n=s.byId.get('memory'),point={x:n.wx+180,y:n.wy+90};return {point,warped:s.deform(point)};});
  assert.ok(Math.hypot(deformation.point.x-deformation.warped.x,deformation.point.y-deformation.warped.y)>20);
  assert.equal(await animated.evaluate(()=>JSON.stringify(constellationController.space.nodes.map(n=>[n.id,n.wx,n.wy]))),fixed,'Gravity must only deform decorative lines');
  await animated.locator('.constellation-enter').click();await animated.locator('.thought-close').click();
  await animated.waitForFunction(()=>document.querySelector('.thought-panel').hidden);
  await animated.waitForTimeout(1100);assert.ok(await animated.evaluate(()=>constellationController.space.frame)>0,'Flow remains alive while visible');
  await animated.goto(url+'#about');await animated.waitForFunction(()=>!constellationController.space.active);assert.equal(await animated.evaluate(()=>constellationController.space.frame),0);
  await animated.close();
  const performance=await page.evaluate(async()=>{
    const current=window.constellationController.space, currentTimes=[];
    for(let i=0;i<80;i++){current.paint();currentTimes.push(current.stats.paintMs);}
    currentTimes.sort((a,b)=>a-b);
    const results=[{nodes:current.nodes.length,setupMs:null,medianPaintMs:+currentTimes[40].toFixed(2),p95PaintMs:+currentTimes[76].toFixed(2),maximumLabels:current.stats.visible,maximumCandidates:current.stats.candidates}];
    for(const count of [200,1000]){
      const host=document.createElement('div');host.className='constellation constellation-stage';Object.assign(host.style,{position:'fixed',inset:'0',width:'1440px',height:'800px'});document.body.append(host);
      const data={nodes:Array.from({length:count},(_,i)=>({id:'fixture-'+i,title:'Test thought '+i,type:i%5===0?'concept':'fragment',constellationPosition:{x:(ConstellationSpace.hash('x'+i)%8000)-4000,y:(ConstellationSpace.hash('y'+i)%5000)-2500}})),edges:Array.from({length:count-1},(_,i)=>({source:'fixture-'+i,target:'fixture-'+(i+1)}))};
      const start=window.performance.now();const engine=new ConstellationSpace(host,data);engine.setActive(true);const setup=window.performance.now()-start;
      const times=[];let maximumLabels=0,maximumCandidates=0;
      for(let i=0;i<80;i++){engine.camera={x:720+Math.sin(i*.1)*700,y:400+Math.cos(i*.1)*300,z:.25+(i%20)*.05};engine.paint();times.push(engine.stats.paintMs);maximumLabels=Math.max(maximumLabels,engine.stats.visible);maximumCandidates=Math.max(maximumCandidates,engine.stats.candidates);}
      times.sort((a,b)=>a-b);results.push({nodes:count,setupMs:+setup.toFixed(2),medianPaintMs:+times[40].toFixed(2),p95PaintMs:+times[76].toFixed(2),maximumLabels,maximumCandidates});engine.destroy();host.remove();
    }
    return results;
  });
  assert.ok(performance.every(row=>row.maximumLabels<150),'Visible text should be bounded by screen space');
  assert.deepEqual(errors,[]);
  await writeFile('output/playwright/constellation-performance.json',JSON.stringify(performance,null,2)+'\n');
  console.log(JSON.stringify(performance));
  console.log('Constellation: shared data, 3 modes, legacy/canonical permalinks, camera/return, keyboard, search, lifecycle and 320/390/768/1440px passed.');
}finally{await browser?.close();server.kill();}
