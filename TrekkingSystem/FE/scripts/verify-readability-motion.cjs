const { chromium } = require('playwright');
const fs = require('node:fs');
const base = 'http://127.0.0.1:5173/#';
const publicRoutes = ['/', '/locations', '/locations/1', '/locations/2', '/locations/3', '/locations/4', '/trips', '/trips/1', '/trips/2', '/trips/3', '/create', '/edit/2', '/workspace/2/overview', '/workspace/2/schedule', '/workspace/2/packing', '/workspace/2/expenses', '/workspace/2/members', '/community', '/posts/1', '/posts/2', '/posts/3', '/profile', '/profile/linh', '/my-trips', '/requests', '/notifications', '/settings', '/login', '/register', '/screens', '/states', '/design-system', '/audit', '/help', '/not-found'];
const adminRoutes = ['/admin', '/admin/users', '/admin/users/minh', '/admin/posts', '/admin/posts/1', '/admin/locations', '/admin/locations/1', '/admin/locations/1/edit', '/admin/locations/new', '/admin/trips', '/admin/trips/1', '/admin/categories', '/admin/reports', '/admin/reports/report-1', '/admin/reports/report-2', '/admin/statistics'];
const assert = (ok, message) => { if (!ok) throw new Error(message); };
(async () => {
  const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless:true });
  try {
    const page = await browser.newPage({ reducedMotion:'reduce', viewport:{ width:1440, height:1000 } });
    const errors = [], layouts = [], flows = [], clipping = [];
    page.on('pageerror', error => errors.push(error.message));
    fs.mkdirSync('verification/readability-motion', { recursive:true });
    const go = async route => { await page.goto(base + route); await page.locator('main').first().waitFor(); };
    await go('/');
    await page.evaluate(() => document.fonts.ready);
    const snapshot = async (width, route) => {
      const result = await page.evaluate(() => {
        const visible = element => { const rect = element.getBoundingClientRect(); const style = getComputedStyle(element); return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden'; };
        return {
          overflow: document.documentElement.scrollWidth > innerWidth + 2,
          clipped: [...document.querySelectorAll('button, label, h1, h2, h3, .text-link, .wa-sidebar nav a')]
            .filter(element => visible(element) && !element.closest('.wa-table-scroll,.wr-tabs,.wr-settings>nav,.wr-chips') && element.scrollWidth > element.clientWidth + 3)
            .map(element => ({ text:element.textContent.trim().slice(0,80), className:element.className })),
        };
      });
      layouts.push({ width, route, overflow:result.overflow });
      assert(!result.overflow, `Page overflow: ${width} ${route}`);
      if(result.clipped.length) clipping.push({ width, route, items:result.clipped });
      if([1440,390].includes(width) && ['/', '/community', '/workspace/2/packing', '/create', '/admin', '/admin/users', '/admin/locations/new'].includes(route)) {
        await page.screenshot({ path:`verification/readability-motion/${width}-${route.replaceAll('/','_') || 'home'}.png`, fullPage:true });
      }
    };
    for(const role of process.argv.includes('--motion-only') ? [] : ['Minh Anh', 'Quản trị viên']) {
      await go('/screens');
      await page.getByRole('button', { name:role, exact:true }).click();
      for(const width of [1440,1024,834,600,390,320]) {
        await page.setViewportSize({ width, height:1000 });
        for(const route of role === 'Minh Anh' ? publicRoutes : adminRoutes) { await go(route); await snapshot(width, route); }
      }
    }
    fs.writeFileSync('verification/readability-motion/layouts.json', JSON.stringify({ errors, layouts, clipping }, null, 2));
    await page.setViewportSize({ width:1440, height:1000 });
    await go('/screens');
    await page.getByRole('button', { name:'Quản trị viên', exact:true }).click();
    await go('/admin/users');
    assert(await page.locator('.wa-table-scroll td').first().evaluate(el => parseFloat(getComputedStyle(el).fontSize)) >= 15, 'Admin table type should be 15px');
    await go('/screens');
    await page.getByRole('button', { name:'Minh Anh', exact:true }).click();
    await go('/create');
    assert(await page.locator('.wr-field input').first().evaluate(el => parseFloat(getComputedStyle(el).fontSize)) >= 16, 'Form type should be 16px');
    assert(await page.locator('.wr-field label').first().evaluate(el => parseFloat(getComputedStyle(el).fontSize)) >= 15, 'Label type should be 15px');
    flows.push('Readable Admin table, form controls and labels');
    for(const viewport of [{width:320,height:568},{width:844,height:390},{width:1440,height:1000}]) {
      await page.setViewportSize(viewport);
      await go('/workspace/2/expenses');
      await page.getByRole('button', { name:'+ Ghi khoản chi', exact:true }).click();
      const dialog = page.getByRole('dialog');
      const rect = await dialog.boundingBox();
      assert(rect.x >= 10 && rect.y >= 10 && rect.x + rect.width <= viewport.width - 10 && rect.y + rect.height <= viewport.height - 10, `Dialog bounds ${viewport.width}`);
      await dialog.getByLabel('Tên khoản chi *', {exact:true}).fill('Kiểm tra cỡ chữ');
      await dialog.getByLabel('Số tiền (VND) *', {exact:true}).fill('120000');
      await dialog.getByLabel('Người thanh toán *', {exact:true}).selectOption('minh');
      await dialog.getByRole('button', {name:'Lưu khoản chi',exact:true}).click();
      await dialog.waitFor({state:'detached'});
      flows.push(`Dialog readable, scrollable and save accessible ${viewport.width}x${viewport.height}`);
    }
    await page.emulateMedia({ reducedMotion:'no-preference' });
    await go('/design-system');
    await page.waitForFunction(() => document.getAnimations().some(animation => animation.effect?.target?.matches('.wr-page')));
    await page.waitForTimeout(400);
    await page.getByRole('button', { name:'Mở hộp thoại', exact:true }).click();
    assert(await page.getByRole('dialog').evaluate(el => getComputedStyle(el).animationName) === 'wr-dialog-in', 'Modal entrance animation');
    await page.waitForTimeout(260);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name:'Mở hộp thoại', exact:true }).waitFor({ state:'visible' });
    assert(await page.getByRole('button', { name:'Mở hộp thoại', exact:true }).evaluate(el => el === document.activeElement), 'Modal returns keyboard focus');
    await go('/');
    await page.waitForTimeout(400);
    await page.locator('.destination-card').first().scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.getAnimations().some(animation => animation.effect?.target?.matches('.destination-card')));
    flows.push('Route and scroll entrance, dialog animation, keyboard focus restoration');
    await page.emulateMedia({ reducedMotion:'reduce' });
    await page.waitForFunction(() => document.getAnimations().filter(animation => animation.playState === 'running').length === 0);
    await go('/design-system');
    await page.getByRole('button', { name:'Mở hộp thoại', exact:true }).click();
    assert(await page.getByRole('dialog').evaluate(el => getComputedStyle(el).animationName) === 'none', 'Reduced motion disables modal animation');
    await page.waitForFunction(() => document.getAnimations().filter(animation => animation.playState === 'running').length === 0);
    flows.push('Reduced-motion preference disables CSS and JavaScript animation');
    fs.writeFileSync('verification/readability-motion/results.json', JSON.stringify({ errors, layouts, clipping, flows }, null, 2));
    assert(!errors.length, errors.join('\n'));
    assert(!clipping.length, 'Clipped labels: ' + JSON.stringify(clipping));
    console.log(JSON.stringify({ layouts:layouts.length, errors, clipping, flows }, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
