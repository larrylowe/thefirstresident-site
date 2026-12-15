// Run with the existing Playwright installation on NODE_PATH.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const origin = process.env.HEATHROW_TEST_URL || "http://127.0.0.1:18443";

async function run() {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-gpu", "--use-angle=d3d11", "--disable-background-networking"],
  });
  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await desktop.route("**/*", (route) => route.request().url().startsWith(origin + "/")
      ? route.continue() : route.abort());
    const page = await desktop.newPage();
    let homepageRequests = [];
    page.on("request", (request) => homepageRequests.push(request.url()));
    await page.goto(origin, { waitUntil: "networkidle" });
    for (const link of [
      page.locator("nav").getByRole("link", { name: /^explore heathrow$/i }).filter({ visible: true }),
      page.locator("#hero").getByRole("link", { name: /^enter heathrow$/i }),
      page.locator("#history").getByRole("link", { name: /^enter heathrow$/i }),
      page.locator("footer").getByRole("link", { name: /^heathrow$/i }),
    ]) {
      assert.equal(await link.count(), 1, link.toString());
      assert.equal(await link.getAttribute("href"), "/heathrow");
    }
    assert.equal(await page.getByRole("link", { name: /Explore the History in the Archive/ }).count(), 1);
    assert.equal(await page.locator("#archives").getByRole("link", { name: /Explore the History in the Archive/ }).getAttribute("href"), "/archive");
    assert.equal(await page.locator("#history + #archives").count(), 1);
    assert.match(await page.locator("#buy").innerText(), /4\.99/);
    assert.equal(await page.locator("#prelude a").count(), 3);
    for (const path of new Set(await page.locator("#prelude a").evaluateAll((links) => links.map((link) => new URL(link.href).pathname)))) {
      const response = await desktop.request.head(origin + path);
      assert.equal(response.status(), 200, path);
    }
    assert(!homepageRequests.some((url) => url.includes("/heathrow-runtime/")));
    await page.locator("#hero").getByRole("link", { name: /^enter heathrow$/i }).click();
    await page.waitForURL(origin + "/heathrow");
    await page.waitForSelector("#enter:enabled");
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.thefirstresident.com/heathrow");
    assert.equal(await page.title(), "Heathrow: An Immersive Historical Experience");
    assert.equal(await page.locator('meta[property="og:title"]').getAttribute("content"), "Before it was Briar Glen, it was Heathrow.");
    const archive = await desktop.request.get(origin + "/archive");
    assert.equal(archive.status(), 200);
    assert.match(await archive.text(), /restore access|purchase|enter your email/i);
    const buy = await desktop.request.get(origin + "/buy", { maxRedirects: 0 });
    assert.equal(buy.status(), 303);
    assert.match(buy.headers().location, /checkout=unavailable#buy/);

    for (const mobile of [false, true]) {
      const context = await browser.newContext({
        viewport: mobile ? { width: 392, height: 844 } : { width: 1280, height: 720 },
        hasTouch: mobile, isMobile: mobile, reducedMotion: mobile ? "reduce" : "no-preference",
      });
      await context.route("**/*", (route) => route.request().url().startsWith(origin + "/")
        ? route.continue() : route.abort());
      const p = await context.newPage();
      const errors = [];
      const assetRequests = new Map();
      p.on("pageerror", (error) => errors.push(String(error)));
      p.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
      p.on("response", (response) => {
        if (response.url().includes("/heathrow-runtime/")) {
          assetRequests.set(response.url(), response.headers());
          if (!response.ok()) errors.push(response.status() + " " + response.url());
        }
      });
      await p.goto(origin + "/heathrow?measure&ref=direct");
      await p.waitForSelector("#enter:enabled", { timeout: 35000 });
      const variant = mobile ? "Mobile" : "Desktop";
      assert.equal(await p.evaluate(() => window.readStudy().dogStatus.variant), variant);
      if (mobile) {
        assert(await p.locator("#orientation-advice").isVisible());
        await p.setViewportSize({ width: 844, height: 390 });
        assert(!(await p.locator("#orientation-advice").isVisible()));
        await p.check("#quiet");
      } else {
        await p.reload();
        await p.waitForSelector("#enter:enabled", { timeout: 35000 });
      }
      await p.click("#enter");
      await p.click("#wear");
      await p.click("#door");
      await p.click("#tag");
      assert.match(await p.locator("#note h2").innerText(), /Blood on the Cotton/);
      await p.click("#back");
      await p.click("#light");
      assert.equal(await p.locator("#light").getAttribute("aria-pressed"), "true");
      await p.click("#light");
      await p.waitForFunction(() => performance.getEntriesByType("resource").some((entry) => entry.name.endsWith("BARK_B_Heavy_Hound.wav")));
      const dog = [...assetRequests.entries()].find(([url]) => url.endsWith(variant + ".glb"));
      assert(dog, "expected selected GLB");
      assert.equal(dog[1]["content-type"], "model/gltf-binary");
      assert.match(dog[1]["cache-control"], /immutable/);
      assert([...assetRequests.keys()].some((url) => url.endsWith("BARK_B_Heavy_Hound.wav")));
      assert.equal(await p.locator("#sound").getAttribute("aria-pressed"), "true");
      for (let stop = 1; stop <= 6; stop++) {
        await p.click("#guide");
        await p.waitForFunction((i) => {
          const state = window.readStudy();
          return state.stop === i && state.arrived;
        }, stop, { timeout: 45000 });
      }
      const incident = await p.evaluate(() => window.readStudy().events.filter((event) => "kennel" in event));
      assert.equal(incident.length, 1);
      assert.equal(incident[0].soft, mobile);
      const destinations = await p.locator("#closing a").evaluateAll((links) => links.map((link) => link.href));
      assert.deepEqual(destinations, ["https://www.thefirstresident.com/#buy", "https://www.thefirstresident.com/#prelude", "https://www.thefirstresident.com/"]);
      assert.deepEqual(errors, []);
      console.log(variant + " reached the kennel with the expected variant and sound configuration.");
      await context.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch((error) => { console.error(error); process.exitCode = 1; });
