const {chromium} = require('playwright');
const fs = require('node:fs');
const base = 'http://127.0.0.1:5173/#';
const routes = ['/', '/locations', '/locations/1', '/trips', '/trips/1', '/workspace/2/overview', '/workspace/2/schedule', '/workspace/2/packing', '/workspace/2/expenses', '/workspace/2/members', '/profile', '/requests', '/notifications', '/community', '/posts/1', '/my-trips'];
const adminRoutes = ['/admin', '/admin/users', '/admin/users/minh', '/admin/posts', '/admin/posts/1', '/admin/locations', '/admin/locations/1', '/admin/trips', '/admin/trips/1', '/admin/categories', '/admin/reports', '/admin/reports/report-1', '/admin/statistics'];
(async()=>{
 const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',headless:true});
 try {
  const page = await browser.newPage({reducedMotion:'reduce'}), results = [], errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/');
  await page.evaluate(()=>{
   const s = JSON.parse(localStorage.getItem('wildroam-figma-v1'));
   const title = 'Hành trình khám phá núi rừng và biển cùng những người bạn đồng hành '.repeat(3);
   const word = 'WILDROAM'.repeat(25);
   s.trips=s.trips.map(t=>({...t,title,description:word,budget:1234567890123,notes:word}));
   s.activities=s.activities.map(a=>({...a,title:word,note:word}));
   s.packing=s.packing.map(i=>({...i,title:word}));
   s.expenses=s.expenses.map(e=>({...e,title:word,amount:1234567890123,note:word}));
   s.posts=s.posts.map(p=>({...p,title:word,content:title.repeat(10)}));
   s.profiles.minh={...s.profiles.minh,name:word,bio:title.repeat(3)};
   s.requests=s.requests.map(r=>({...r,message:word}));
   s.locations=s.locations.map(l=>({...l,name:title,description:word,note:word}));
   s.categories=s.categories.map(c=>({...c,name:word,description:word}));
   s.reports=s.reports.map(r=>({...r,reason:word,note:word}));
   s.notices=s.notices.map(n=>({...n,title:word,text:word}));
   localStorage.setItem('wildroam-figma-v1',JSON.stringify(s));
  });
  await page.reload();
  const check=async(width,route)=>{
   await page.goto(base+route); await page.locator('main').first().waitFor();
   const result=await page.evaluate(()=>{
    const wide=[...document.querySelectorAll('main *')].filter(e=>{
     if(e.closest('.wa-table-scroll,.wr-tabs,.wr-settings>nav'))return false;
     const r=e.getBoundingClientRect(),s=getComputedStyle(e);
     return r.width>0&&r.height>0&&s.visibility!=='hidden'&&(r.right>innerWidth+2||r.left< -2);
    }).map(e=>({cls:e.className,tag:e.tagName,text:e.textContent.slice(0,45)})).slice(0,16);
    const clippedCovers=[...document.querySelectorAll('.destination-card,.wr-trip-cover')].filter(e=>{const title=e.querySelector('h3,h1');if(!title)return false;const a=e.getBoundingClientRect(),b=title.getBoundingClientRect();return b.top<a.top||b.bottom>a.bottom;}).map(e=>e.className);
    return{overflow:document.documentElement.scrollWidth>innerWidth+2,wide,clippedCovers};
   });
   results.push({width,route,...result});
  };
  for(const width of [1440,1024,834,600,390,320]){
   await page.setViewportSize({width,height:900});
   for(const route of routes)await check(width,route);
  }
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('wildroam-figma-v1'));s.user='admin';localStorage.setItem('wildroam-figma-v1',JSON.stringify(s));});
  await page.reload();
  for(const width of [1440,1024,834,600,390,320]){
   await page.setViewportSize({width,height:900});
   for(const route of adminRoutes)await check(width,route);
  }
  fs.mkdirSync('verification/ui-audit',{recursive:true});
  fs.writeFileSync('verification/ui-audit/stress.json',JSON.stringify({errors,results},null,2));
  console.log(JSON.stringify({checks:results.length,errors,issues:results.filter(r=>r.overflow||r.clippedCovers.length)},null,2));
  if(errors.length||results.some(r=>r.overflow||r.clippedCovers.length))process.exitCode=1;
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
