const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const base = process.env.UI_BASE_URL || 'http://127.0.0.1:5173';

(async () => {
  const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless:true });
  try {
    const page = await browser.newPage({ reducedMotion:'reduce', viewport:{width:1440,height:1000} });
    const errors = [], checks = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base);
    await page.getByRole('heading', {name:/Có những hành trình/}).waitFor();
    assert(await page.locator('html').getAttribute('lang') === 'vi', 'Document language');
    assert((await page.title()).includes('WILDROAM'), 'Document title');
    await page.getByRole('navigation', {name:'Điều hướng chính'}).getByRole('link', {name:'Chuyến đi',exact:true}).click();
    await page.getByRole('heading',{name:'Tìm chuyến đi phù hợp với bạn',exact:true}).waitFor();
    await page.reload();
    await page.getByRole('heading',{name:'Tìm chuyến đi phù hợp với bạn',exact:true}).waitFor();
    await page.goBack();
    await page.getByRole('heading',{name:/Có những hành trình/}).waitFor();
    checks.push('Approved home, navigation, reload and browser history');
    const aliases = [
      ['/trips/create','/create','Rủ nhau đi một nơi mới.'],
      ['/trips/2/members','/workspace/2/members','Thành viên chuyến đi'],
      ['/trips/2/workspace','/workspace/2/overview','Cùng chuẩn bị cho chuyến đi.'],
      ['/trips/2/workspace/packing','/workspace/2/packing','Vật dụng cần chuẩn bị'],
      ['/trips/2/edit','/edit/2','Hoàn thiện chuyến đi.'],
      ['/locations/1','/locations/1','Tà Xùa'],
    ];
    for (const [oldPath, canonical, title] of aliases) {
      await page.goto(base + oldPath);
      await page.getByRole('heading',{name:title,exact:true}).first().waitFor();
      assert(page.url().endsWith('#'+canonical), 'Alias mapping ' + oldPath);
      await page.reload();
      await page.getByRole('heading',{name:title,exact:true}).first().waitFor();
      checks.push('Legacy direct link and refresh ' + oldPath);
    }
    await page.goto(base + '/#/trips');
    await page.evaluate(() => { location.hash='/trips/2/workspace/packing'; });
    await page.getByRole('heading',{name:'Vật dụng cần chuẩn bị',exact:true}).waitFor();
    assert(page.url().endsWith('#/workspace/2/packing'), 'Legacy hash route after application load');
    checks.push('Legacy hash route after application load');
    await page.goto(base + '/trips?q=' + encodeURIComponent('Tà Xùa'));
    assert(await page.getByRole('textbox',{name:'Tìm kiếm',exact:true}).inputValue() === 'Tà Xùa', 'Direct URL query preservation');
    checks.push('Direct link search parameters');
    await page.emulateMedia({reducedMotion:'no-preference'});
    for (const width of [390,320]) {
      await page.setViewportSize({width,height:844});
      await page.goto(base + '/#/design-system');
      const overflow = await page.evaluate(async () => {
        for (let frame=0;frame<26;frame++) {
          await new Promise(requestAnimationFrame);
          if (document.documentElement.scrollWidth > innerWidth + 2) return true;
        }
        return false;
      });
      assert(!overflow, 'Page animation moves fixed tooltip outside viewport ' + width);
      checks.push('No transient overflow during page animation ' + width);
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.setViewportSize({width:1440,height:1000});
    // Test an actual image chosen from a device file, confined to the UI browser context.
    const imageBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a7x8AAAAASUVORK5CYII=', 'base64');
    await page.goto(base + '/#/community');
    await page.getByRole('button',{name:'+ Chia sẻ trải nghiệm',exact:true}).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Tiêu đề *',{exact:true}).fill('Kiểm tra chọn ảnh từ thiết bị');
    await dialog.getByLabel('Nội dung *',{exact:true}).fill('Nội dung kiểm tra giao diện chia sẻ trải nghiệm.');
    await dialog.locator('input[type=file]').setInputFiles({name:'anh-thiet-bi.png',mimeType:'image/png',buffer:imageBuffer});
    await page.waitForFunction(()=>document.querySelector('.wr-editor-photo')?.getAttribute('src')?.startsWith('data:image/png;'));
    await dialog.getByRole('button',{name:'Đăng bài viết',exact:true}).click();
    await page.getByRole('heading',{name:'Kiểm tra chọn ảnh từ thiết bị',exact:true}).waitFor();
    assert((await page.locator('.wr-story-cover').getAttribute('src')).startsWith('data:image/png;'), 'Uploaded preview retained in post');
    await page.reload();
    await page.getByRole('heading',{name:'Kiểm tra chọn ảnh từ thiết bị',exact:true}).waitFor();
    checks.push('Device file selection, preview, post creation and browser-local persistence');
    assert(!errors.length, errors.join('\n'));
    fs.mkdirSync('verification/project-integration',{recursive:true});
    fs.writeFileSync('verification/project-integration/results.json', JSON.stringify({errors,checks},null,2));
    console.log('PASS: '+checks.length+' project integration checks.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
