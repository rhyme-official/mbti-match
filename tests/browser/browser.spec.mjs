// Real-browser checks for the ko/en/ja site. Run with `npm run test:browser` (builds first).
// Needs a Chromium that playwright-core can launch (PLAYWRIGHT_BROWSERS_PATH or the default cache).
// Optional env: SCREENSHOT_DIR (save screenshots), BROWSER_REPORT (write JSON findings).
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "../..");
const dist = path.join(root, "dist");
const editorial = require("../../src/_data/editorial.js");
const categories = require("../../src/_data/categories.js");

const languages = ["ko", "en", "ja"];
const devices = {
  pc: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
const staticPages = ["/about/", "/methodology/", "/contact/", "/privacy-policy/", "/terms/"];
const hangulPattern = /[\uac00-\ud7a3]/;
const expectedLocale = { ko: "ko-KR", en: "en-US", ja: "ja-JP" };
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

let server;
let browser;
let base;
const findings = [];

before(async () => {
  assert.ok(fs.existsSync(path.join(dist, "index.html")), "run `npm run build` first");
  server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(request.url.split("?")[0]);
    let file = path.join(dist, pathname);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      file = path.join(file, "index.html");
    }
    if (!file.startsWith(dist) || !fs.existsSync(file)) {
      response.statusCode = 404;
      return response.end("not found");
    }
    response.setHeader("content-type", mime[path.extname(file)] || "application/octet-stream");
    response.end(fs.readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
  if (process.env.BROWSER_REPORT) {
    fs.writeFileSync(process.env.BROWSER_REPORT, `${JSON.stringify(findings, null, 2)}\n`);
  }
});

async function waitForLanguage(page, language) {
  await page.waitForFunction(
    (expected) => document.documentElement.lang === expected,
    expectedLocale[language],
  );
}

async function openPage(language, device, url = "/") {
  const context = await browser.newContext({ viewport: devices[device] });
  // Seed the stored language once so reloads keep whatever the page itself saved.
  await context.addInitScript((value) => {
    if (!sessionStorage.getItem("__seeded")) {
      localStorage.setItem("mbti-match-language", value);
      sessionStorage.setItem("__seeded", "1");
    }
  }, language);
  // The AdSense script is intentionally not loaded from the test environment.
  await context.route("**/pagead2.googlesyndication.com/**", (route) => route.abort());
  const page = await context.newPage();
  const problems = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("ERR_FAILED")) {
      problems.push(`console: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  page.on("requestfailed", (request) => {
    if (!request.url().includes("googlesyndication.com")) problems.push(`requestfailed: ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && response.url().startsWith(base)) {
      problems.push(`http ${response.status()}: ${response.url()}`);
    }
  });
  await page.goto(base + url, { waitUntil: "load" });
  await waitForLanguage(page, language);
  return { context, page, problems };
}

async function shot(page, language, device, name) {
  if (!process.env.SCREENSHOT_DIR) return;
  fs.mkdirSync(process.env.SCREENSHOT_DIR, { recursive: true });
  await page.screenshot({
    path: path.join(process.env.SCREENSHOT_DIR, `${name}-${language}-${device}.png`),
    fullPage: name === "home",
  });
}

// Visible text nodes with Hangul outside intentionally Korean content. The language name "한국어"
// (selector option, fallback notice) and untranslated Korean article cards (lang="ko") are allowed.
function untranslatedKorean(page) {
  return page.evaluate(() => {
    const result = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const element = node.parentElement;
      if (!/[\uac00-\ud7a3]/.test(node.textContent.replaceAll("한국어", ""))) continue;
      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(element.tagName)) continue;
      if (element.closest("[hidden], .hidden") || !element.checkVisibility()) continue;
      if (element.closest("[data-article-card]") && element.closest("[lang]")?.lang.startsWith("ko")) continue;
      result.push(`${element.tagName}: ${node.textContent.trim().slice(0, 60)}`);
    }
    return result;
  });
}

// Title and social/description metadata must follow the selected language too.
async function assertLocalizedMeta(page, language) {
  const meta = await page.evaluate(() => ({
    title: document.title,
    values: [
      'meta[name="description"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[name="twitter:title"]',
      'meta[name="twitter:description"]',
    ].map((selector) => [selector, document.querySelector(selector)?.content ?? ""]),
  }));
  const all = [["title", meta.title], ...meta.values];
  for (const [name, value] of all) {
    assert.ok(value.trim(), `${name} is empty`);
    if (language !== "ko") assert.ok(!hangulPattern.test(value), `${name} still Korean in ${language}: ${value}`);
  }
}

function horizontalOverflow(page) {
  return page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
}

function accessibilityProblems(page) {
  return page.evaluate(() => {
    const issues = [];
    const accessibleName = (element) => {
      const labelledBy = element.getAttribute("aria-labelledby");
      return (
        element.getAttribute("aria-label") ||
        (labelledBy && document.getElementById(labelledBy)?.textContent) ||
        element.labels?.[0]?.textContent ||
        element.textContent ||
        element.getAttribute("title") ||
        ""
      ).trim();
    };
    for (const element of document.querySelectorAll("a[href], button, select, input, textarea, summary")) {
      if (element.checkVisibility() && !accessibleName(element)) {
        issues.push(`no accessible name: ${element.outerHTML.slice(0, 80)}`);
      }
    }
    for (const image of document.querySelectorAll("img")) {
      if (!image.hasAttribute("alt")) issues.push(`img without alt: ${image.src}`);
      if (image.complete && image.naturalWidth === 0) issues.push(`img failed to load: ${image.src}`);
    }
    for (const element of document.querySelectorAll("[aria-labelledby], [aria-describedby], [aria-controls]")) {
      for (const attribute of ["aria-labelledby", "aria-describedby", "aria-controls"]) {
        for (const id of (element.getAttribute(attribute) || "").split(/\s+/).filter(Boolean)) {
          if (!document.getElementById(id)) issues.push(`${attribute} points to missing #${id}`);
        }
      }
    }
    const ids = new Map();
    for (const element of document.querySelectorAll("[id]")) ids.set(element.id, (ids.get(element.id) || 0) + 1);
    for (const [id, count] of ids) if (count > 1) issues.push(`duplicate id #${id}`);
    return issues;
  });
}

function categoryCards(page) {
  return page.$$eval(".editorial-category-card", (cards) =>
    cards.map((card) => ({
      title: card.querySelector("h3").textContent.trim(),
      description: card.querySelector("p").textContent.trim(),
    })),
  );
}

function expectedCards(language) {
  return categories.map((category) => ({
    title: editorial.messages[language][category.translationKey],
    description: editorial.messages[language][`${category.translationKey}Description`],
  }));
}

function lockedLabels(page) {
  return page.$$eval("[data-language-lock='en']", (elements) =>
    elements.map((e) => ({ lang: e.lang, dir: e.dir, text: e.textContent.trim() })),
  );
}

for (const language of languages) {
  for (const device of Object.keys(devices)) {
    const label = `${language}/${device}`;

    test(`home page: ${label}`, async () => {
      const { context, page, problems } = await openPage(language, device);
      try {
        assert.equal(await page.evaluate(() => document.documentElement.dir), "ltr");
        assert.equal(await page.inputValue("#language-selector"), language);
        assert.deepEqual(await categoryCards(page), expectedCards(language));
        await assertLocalizedMeta(page, language);
        assert.equal(await page.locator("#my-mbti option").count(), 17, "16 types + placeholder");

        const empty = await page.$$eval("[data-i18n], [data-editorial-i18n]", (elements) =>
          elements.filter((e) => !e.textContent.trim()).map((e) => e.outerHTML.slice(0, 80)),
        );
        assert.deepEqual(empty, [], "empty translated elements");

        if (language !== "ko") assert.deepEqual(await untranslatedKorean(page), []);

        const locked = await lockedLabels(page);
        assert.ok(locked.length >= 8, "fixed English labels present");
        for (const item of locked) {
          assert.equal(item.lang, "en");
          assert.equal(item.dir, "ltr");
          assert.match(item.text, /^[\x20-\x7e]+$/, "locked label must stay English");
        }

        const { scrollWidth, clientWidth } = await horizontalOverflow(page);
        assert.ok(scrollWidth <= clientWidth, `horizontal overflow ${scrollWidth}>${clientWidth}`);
        assert.deepEqual(problems, []);

        const issues = await accessibilityProblems(page);
        findings.push({ check: "a11y-home", label, issues });
        assert.deepEqual(issues, []);
        await shot(page, language, device, "home");
      } finally {
        await context.close();
      }
    });

    test(`calculator flow: ${label}`, async () => {
      const { context, page, problems } = await openPage(language, device);
      try {
        await page.selectOption("#my-mbti", "ENFP");
        await page.selectOption("#partner-mbti", "ISTJ");
        await page.click("#analyze-button");
        await page.waitForSelector("#result-screen:not(.hidden)");

        assert.equal(await page.textContent("#result-my-type"), "ENFP");
        assert.equal(await page.textContent("#result-partner-type"), "ISTJ");
        const total = Number(await page.textContent("#total-score"));
        let sum = 0;
        for (const id of ["harmony", "coordination", "chemistry"]) sum += Number(await page.textContent(`#${id}-score`));
        assert.equal(total, sum, "total equals the sum of the three score parts");
        assert.ok(total > 0 && total <= 100);
        assert.ok((await page.locator("#common-points li").count()) > 0);

        const empty = await page.$$eval(
          "#result-screen h2, #result-screen h3, #result-screen strong, #result-screen button",
          (elements) => elements.filter((e) => e.checkVisibility() && !e.textContent.trim()).map((e) => e.id || e.tagName),
        );
        assert.deepEqual(empty, []);
        if (language !== "ko") assert.deepEqual(await untranslatedKorean(page), []);
        const { scrollWidth, clientWidth } = await horizontalOverflow(page);
        assert.ok(scrollWidth <= clientWidth, `result overflow ${scrollWidth}>${clientWidth}`);
        assert.deepEqual(await accessibilityProblems(page), []);
        await shot(page, language, device, "result");

        // Changing language on the result screen keeps the same result and re-renders the text.
        const other = language === "en" ? "ja" : "en";
        await page.selectOption("#language-selector", other);
        await waitForLanguage(page, other);
        assert.equal(await page.textContent("#result-my-type"), "ENFP");
        assert.equal(Number(await page.textContent("#total-score")), total);
        assert.deepEqual(await untranslatedKorean(page), []);
        await page.selectOption("#language-selector", language);
        await waitForLanguage(page, language);

        await page.click("#restart-button");
        await page.waitForSelector("#selection-screen:not(.hidden)");
        assert.ok(await page.locator("#result-screen").evaluate((e) => e.classList.contains("hidden")));
        assert.deepEqual(problems, []);
      } finally {
        await context.close();
      }
    });

    test(`footer modal: ${label}`, async () => {
      const { context, page, problems } = await openPage(language, device);
      try {
        const opener = page.locator('button.footer-link[data-content="calculation"]');
        await opener.focus();
        await page.keyboard.press("Enter");
        await page.waitForSelector("#content-modal:not(.hidden)");
        assert.ok((await page.textContent("#modal-content")).trim().length > 50);
        if (language !== "ko") assert.deepEqual(await untranslatedKorean(page), []);

        const dialog = page.locator("#content-modal .modal-container");
        assert.equal(await dialog.getAttribute("role"), "dialog");
        assert.equal(await dialog.getAttribute("aria-modal"), "true");
        const titleId = await dialog.getAttribute("aria-labelledby");
        assert.ok((await page.locator(`#${titleId}`).textContent()).trim(), "dialog needs a visible title");
        assert.equal(await page.evaluate(() => document.activeElement.id), "modal-close");
        assert.ok(!hangulPattern.test(await page.getAttribute("#modal-close", "aria-label")) || language === "ko");

        await page.keyboard.press("Escape");
        await page.waitForSelector("#content-modal.hidden", { state: "attached" });
        assert.equal(
          await page.evaluate(() => document.activeElement.dataset.content),
          "calculation",
          "focus returns to the control that opened the dialog",
        );
        assert.deepEqual(problems, []);
      } finally {
        await context.close();
      }
    });

    for (const url of staticPages) {
      test(`static page ${url}: ${label}`, async () => {
        const { context, page, problems } = await openPage(language, device, url);
        try {
          assert.equal(await page.inputValue("#language-selector"), language);
          assert.equal(await page.evaluate(() => document.documentElement.dir), "ltr");
          assert.ok((await page.textContent("main")).trim().length > 100);
          if (language !== "ko") assert.deepEqual(await untranslatedKorean(page), []);
          await assertLocalizedMeta(page, language);
          const { scrollWidth, clientWidth } = await horizontalOverflow(page);
          assert.ok(scrollWidth <= clientWidth, `overflow ${scrollWidth}>${clientWidth}`);
          assert.deepEqual(problems, []);
          const issues = await accessibilityProblems(page);
          findings.push({ check: "a11y-static", url, label, issues });
          assert.deepEqual(issues, []);
          await shot(page, language, device, `static${url.replaceAll("/", "-")}`.replace(/-$/, ""));
        } finally {
          await context.close();
        }
      });
    }
  }
}

test("switching language updates category cards without leaving stale text", async () => {
  const { context, page, problems } = await openPage("ko", "pc");
  try {
    for (const language of ["en", "ja", "ko", "ja", "en"]) {
      await page.selectOption("#language-selector", language);
      await waitForLanguage(page, language);
      assert.deepEqual(await categoryCards(page), expectedCards(language), `cards after switching to ${language}`);
      if (language !== "ko") assert.deepEqual(await untranslatedKorean(page), []);
      const locked = (await lockedLabels(page)).map((item) => item.text);
      assert.ok(locked.every((text) => /^[\x20-\x7e]+$/.test(text)), `locked labels changed after ${language}: ${locked}`);
      for (const text of ["FAQ", "EDITORIAL", "16 MBTI TYPES"]) assert.ok(locked.includes(text), `${text} missing`);
    }
    assert.deepEqual(problems, []);
  } finally {
    await context.close();
  }
});

test("selected language survives a reload and navigation", async () => {
  for (const language of ["en", "ja"]) {
    const { context, page } = await openPage("ko", "pc");
    try {
      await page.selectOption("#language-selector", language);
      await page.reload();
      await waitForLanguage(page, language);
      assert.equal(await page.inputValue("#language-selector"), language);
      assert.deepEqual(await categoryCards(page), expectedCards(language));
      await page.goto(`${base}/about/`);
      await waitForLanguage(page, language);
      assert.equal(await page.inputValue("#language-selector"), language);
    } finally {
      await context.close();
    }
  }
});

test("keyboard: tab order reaches the main controls and focus is visible", async () => {
  const { context, page } = await openPage("en", "pc");
  try {
    const visited = [];
    for (let step = 0; step < 16; step += 1) {
      await page.keyboard.press("Tab");
      visited.push(
        await page.evaluate(() => {
          const element = document.activeElement;
          const style = getComputedStyle(element);
          return {
            id: element.id || element.className || element.tagName,
            outline: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
          };
        }),
      );
    }
    const ids = visited.map((item) => item.id);
    for (const id of ["language-selector", "my-mbti", "partner-mbti", "analyze-button"]) {
      assert.ok(ids.includes(id), `${id} not reachable by Tab: ${ids}`);
    }
    assert.ok(ids.indexOf("my-mbti") < ids.indexOf("partner-mbti"));
    assert.ok(ids.indexOf("partner-mbti") < ids.indexOf("analyze-button"));
    const unfocused = visited.filter((item) => !item.outline);
    assert.deepEqual(unfocused, [], "every focused element needs a visible focus ring");

    await page.focus("#my-mbti");
    await page.keyboard.press("ArrowDown");
    await page.focus("#partner-mbti");
    await page.keyboard.press("ArrowDown");
    await page.focus("#analyze-button");
    await page.keyboard.press("Enter");
    await page.waitForSelector("#result-screen:not(.hidden)");
    await page.focus("#restart-button");
    await page.keyboard.press("Enter");
    await page.waitForSelector("#selection-screen:not(.hidden)");
  } finally {
    await context.close();
  }
});

test("every internal link on the home, hub and static pages resolves", async () => {
  const { context, page } = await openPage("en", "pc");
  try {
    const seen = new Set();
    for (const url of ["/", ...staticPages, "/blog/"]) {
      await page.goto(base + url);
      const hrefs = await page.$$eval("a[href]", (links) => links.map((a) => a.href));
      for (const href of hrefs) {
        const key = href.split("#")[0];
        if (!href.startsWith(base) || seen.has(key)) continue;
        seen.add(key);
        const response = await page.request.get(key);
        assert.equal(response.status(), 200, `${url} links to ${href}`);
      }
    }
    assert.ok(seen.size >= 10, `only ${seen.size} internal links found`);
  } finally {
    await context.close();
  }
});
