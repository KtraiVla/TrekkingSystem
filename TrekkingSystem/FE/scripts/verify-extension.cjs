const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
 const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless:true });
 try {
 const page = await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[]; page.on('pageerror', e=>errors.push(e.message));
 const go=async p=>{await page.goto('http://127.0.0.1:5173/#'+p);};
 await go('/locations/1');
 await page.getByRole('button',{name:'Xem thư viện ảnh',exact:true}).click();
 await page.getByRole('dialog').waitFor(); await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Viết đánh giá',exact:true}).click();
 await page.getByRole('button',{name:'5 sao',exact:true}).click();
 await page.getByLabel('Chia sẻ trải nghiệm (không bắt buộc)',{exact:true}).fill('Hành trình đáng nhớ cùng nhóm bạn.');
 await page.getByRole('button',{name:'Gửi đánh giá',exact:true}).click();
 await page.getByRole('button',{name:'Chỉnh sửa đánh giá',exact:true}).waitFor();
 await go('/edit/2');
 await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();
 await page.getByLabel('Số thành viên tối đa *',{exact:true}).fill('12');
 await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();
 await page.getByRole('button',{name:'Lưu thay đổi',exact:true}).click();
 await page.getByRole('dialog').getByRole('button',{name:'Lưu thay đổi',exact:true}).click();
 await page.getByRole('heading',{name:'Thông tin đã được cập nhật.'}).waitFor();
 await go('/design-system'); await page.screenshot({path:'verification/design-system-desktop.png',fullPage:true});
 await go('/screens'); await page.getByRole('button',{name:'Khách chưa đăng nhập',exact:true}).click();
 await go('/trips/1'); await page.getByRole('button',{name:'Đăng nhập để tham gia',exact:true}).click();
 await page.getByLabel('Email *',{exact:true}).fill('demo@example.com');
 await page.locator('input[name="password"]').fill('demo12345');
 await page.getByRole('button',{name:'Đăng nhập',exact:true}).click();
 await page.getByRole('button',{name:'Gửi yêu cầu tham gia',exact:true}).waitFor();
 await go('/register'); await page.getByLabel('Họ và tên *',{exact:true}).fill('Người dùng thử');
 await page.getByLabel('Email *',{exact:true}).fill('new@example.com');
 await page.locator('input[name="password"]').fill('demo12345');
 await page.locator('input[name="confirm"]').fill('demo12345');
 await page.getByRole('button',{name:'Tạo tài khoản',exact:true}).click();
 await page.getByRole('heading',{name:'Tài khoản của bạn đã được tạo',exact:true}).waitFor();
 await page.setViewportSize({width:390,height:844});
 for (const route of ['/design-system','/locations/1','/trips','/register']) { await go(route); if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2)) throw Error('Overflow '+route); }
 await go('/locations/1'); await page.screenshot({path:'verification/location-detail-mobile.png',fullPage:true});
 if(errors.length) throw Error(errors.join('\n')); console.log('PASS: gallery, review, edit confirmation, guest return, registration success, UI kit and mobile layouts.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
