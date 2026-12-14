const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  fs.mkdirSync("verification", { recursive: true });
  const go = async route => { await page.goto(`http://127.0.0.1:5173/#${route}`, { waitUntil: "domcontentloaded" }); await page.waitForTimeout(180); };
  await go("/screens");
  await page.getByRole("button", { name: "Minh Anh", exact: true }).click();
  const routes = ["/", "/locations", "/locations/1", "/trips", "/trips/1", "/create", "/edit/2", "/workspace/2/overview", "/workspace/2/schedule", "/workspace/2/packing", "/workspace/2/expenses", "/workspace/2/members", "/community", "/posts/1", "/profile", "/my-trips", "/requests", "/notifications", "/settings", "/login", "/register", "/screens", "/states"];
  const checks = [];
  for (const route of routes) {
    await go(route);
    const h = await page.locator("h1,h2").first().innerText();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
    checks.push({ route, title: h, overflow });
  }
  for (const [route, name] of [["/", "home-desktop"], ["/trips", "trips-desktop"], ["/workspace/2/overview", "workspace-desktop"], ["/community", "community-desktop"]]) {
    await go(route); await page.waitForTimeout(700); await page.screenshot({ path: `verification/${name}.png`, fullPage: true });
  }
  // Request -> host approval -> participant workspace.
  await go("/trips/1");
  await page.getByRole("button", { name: "Gửi yêu cầu tham gia", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Gửi yêu cầu", exact: true }).click();
  await page.getByText("Yêu cầu đang chờ người tổ chức duyệt.").waitFor();
  await go("/screens");
  await page.getByRole("button", { name: "Linh Nguyễn", exact: true }).click();
  await go("/workspace/1/members");
  await page.getByRole("tab", { name: "Yêu cầu chờ duyệt" }).click();
  await page.getByRole("button", { name: "Chấp nhận", exact: true }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Chấp nhận", exact: true }).click();
  await go("/screens");
  await page.getByRole("button", { name: "Minh Anh", exact: true }).click();
  await go("/trips/1");
  await page.getByRole("link", { name: "Mở kế hoạch chuyến đi", exact: true }).waitFor();
  // Workspace CRUD persists across tabs.
  await go("/workspace/2/packing");
  await page.getByRole("button", { name: "+ Thêm vật dụng" }).click();
  await page.getByLabel("Tên vật dụng *", { exact: true }).fill("Túi chống nước");
  await page.getByLabel("Số lượng *", { exact: true }).fill("3");
  await page.getByLabel("Người chuẩn bị", { exact: true }).selectOption("minh");
  await page.getByRole("button", { name: "Lưu vật dụng" }).click();
  await page.getByRole("checkbox", { name: "Túi chống nước đã chuẩn bị" }).check();
  await go("/workspace/2/expenses");
  await page.getByRole("button", { name: "+ Ghi khoản chi" }).click();
  await page.getByLabel("Tên khoản chi *", { exact: true }).fill("Nước uống");
  await page.getByLabel("Số tiền (VND) *", { exact: true }).fill("100000");
  await page.getByLabel("Người thanh toán *", { exact: true }).selectOption("minh");
  await page.getByRole("button", { name: "Lưu khoản chi" }).click();
  await page.getByText("Nước uống", { exact: true }).waitFor();
  // Mobile layout checks.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of routes) {
    await go(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
    checks.push({ route, mobile: true, overflow });
  }
  await go("/workspace/2/packing");
  await page.screenshot({ path: "verification/packing-mobile.png", fullPage: true });
  await go("/locations");
  await page.screenshot({ path: "verification/locations-mobile.png", fullPage: true });
  await browser.close();
  fs.writeFileSync("verification/results.json", JSON.stringify({ errors, checks }, null, 2));
  console.log(JSON.stringify({ runtimeErrors: errors, routeChecks: checks.length, overflow: checks.filter(c => c.overflow) }, null, 2));
  if (errors.length || checks.some(c => c.overflow)) process.exitCode = 1;
})().catch(e => { console.error(e); process.exit(1); });
