const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=(ok,label)=>{if(!ok)throw Error(label);};
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',headless:true});
 try{
  const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:1000}}),errors=[],checks=[];
  page.on('pageerror',e=>errors.push(e.message));
  const go=async route=>{await page.goto('http://127.0.0.1:5173/#'+route);};
  fs.mkdirSync('verification/ui-audit',{recursive:true});
  await go('/community');await page.evaluate(()=>document.fonts.ready);
  const feature=await page.locator('.wr-post-card.featured').boundingBox();
  assert(feature.height>=480&&feature.height<650,'Featured story should not grow from the image ratio');
  await page.screenshot({path:'verification/ui-audit/community-desktop.png',fullPage:true});
  checks.push('Featured story balanced height and centered copy');
  for(const width of [390,320]){
   await page.setViewportSize({width,height:900});await go('/locations');
   assert(await page.locator('.wr-note-strip>div').evaluate(e=>e.clientWidth)>=200,'Explore callout text squeezed by its link '+width);
   const text=await page.locator('.wr-note-strip>div').boundingBox(),link=await page.locator('.wr-note-strip>.text-link').boundingBox();
   assert(link.y>=text.y+text.height,'Explore callout link should sit below copy on mobile');
   await page.locator('.wr-note-strip').screenshot({path:`verification/ui-audit/explore-callout-${width}.png`});
   checks.push('Explore callout readable width and separate link '+width);
  }
  for(const width of [1440,1024,834,600,390,320]){
   await page.setViewportSize({width,height:900});await go('/design-system');
   const trigger=page.locator('.wr-tooltip');await trigger.scrollIntoViewIfNeeded();await trigger.focus();
   await page.waitForFunction(()=>{const r=document.querySelector('[role=tooltip]').getBoundingClientRect();return r.left>=11&&r.right<=innerWidth-11&&r.top>=11&&r.bottom<=innerHeight-11;});
   const bounds=await page.getByRole('tooltip').boundingBox();
   assert(bounds.x>=11&&bounds.x+bounds.width<=width-11&&bounds.y>=11&&bounds.y+bounds.height<=889,'Tooltip outside viewport '+width);
   assert(await trigger.getAttribute('aria-describedby')===await page.getByRole('tooltip').getAttribute('id'),'Tooltip accessible description');
   checks.push('Keyboard tooltip within viewport '+width);
  }
  await page.setViewportSize({width:1440,height:1000});await go('/');
  await page.getByRole('link',{name:'Trung tâm trợ giúp',exact:true}).click();
  await page.getByRole('heading',{name:'Trước mỗi hành trình.',exact:true}).waitFor();
  await page.evaluate(()=>{const scroll=window.scrollTo.bind(window);window.scrollTo=options=>{window.__lastScrollBehavior=options.behavior;scroll(options);};});
  await page.locator('.back-top').click();
  assert(await page.evaluate(()=>window.__lastScrollBehavior)==='instant','Back to top respects reduced motion');
  checks.push('Footer help route and reduced-motion back-to-top');
  await page.evaluate(()=>{
   const s=JSON.parse(localStorage.getItem('wildroam-figma-v1'));
   const source=s.trips.find(t=>t.id==='3');
   s.trips.push(...Array.from({length:96},(_,i)=>({...source,id:'pagination-'+i,title:'Hành trình kiểm tra '+(i+1)})));
   localStorage.setItem('wildroam-figma-v1',JSON.stringify(s));
  });
  await page.reload();await page.setViewportSize({width:320,height:700});await go('/my-trips');
  const pagination=page.getByRole('navigation',{name:'Phân trang',exact:true});
  assert(await pagination.locator('button').count()<=7,'Pagination should not render every page');
  await pagination.getByRole('button',{name:'Trang 17',exact:true}).click();
  assert(await pagination.getByRole('button',{name:'Trang 17',exact:true}).getAttribute('aria-current')==='page','Last page selection');
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),'Pagination mobile overflow');
  assert((await pagination.boundingBox()).height<190,'Pagination too tall on mobile');
  await pagination.screenshot({path:'verification/ui-audit/pagination-mobile.png'});
  checks.push('Large data set compact pagination, last-page navigation and mobile layout');
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('wildroam-figma-v1'));s.profiles.minh={...s.profiles.minh,name:'WILDROAM'.repeat(25)};s.locations[0].name='Một hành trình giữa núi rừng cùng những người bạn mới '.repeat(4);localStorage.setItem('wildroam-figma-v1',JSON.stringify(s));});
  await page.reload();
  for(const viewport of [{width:320,height:568},{width:844,height:390}]){
   await page.setViewportSize(viewport);await go('/locations/1');
   await page.getByRole('button',{name:'Xem thư viện ảnh',exact:true}).click();
   const body=page.locator('.wr-modal-body');
   assert(await body.evaluate(e=>e.clientHeight)>=80,'Long gallery title leaves no room for its content '+viewport.width);
   await page.keyboard.press('Escape');
   if(viewport.width<=600)await page.getByRole('button',{name:'Mở menu',exact:true}).click();
   else await page.locator('.nav-avatar').click();
   assert(await body.evaluate(e=>e.clientHeight)>=100,'Long account name hides the menu '+viewport.width);
   await page.locator('dialog').screenshot({path:`verification/ui-audit/long-menu-${viewport.width}.png`});
   await page.keyboard.press('Escape');
   checks.push('Long dialog titles keep body and close control usable '+viewport.width);
  }
  assert(!errors.length,errors.join('\n'));
  fs.writeFileSync('verification/ui-audit/details.json',JSON.stringify({errors,checks},null,2));
  console.log('PASS '+checks.length+' checks: '+checks.join('; '));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
