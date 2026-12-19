import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { readBrand } from "../scripts/lib/brand.mjs";

const BRAND = readBrand();
const SITE_ORIGIN = new URL(BRAND.websiteUrl).origin;
const DARK = BRAND.colors.primary.toLowerCase();
const LIGHT = BRAND.colors.text.toLowerCase();
const THEME_COLOR = `<meta name="theme-color" content="${DARK}" data-theme-dark="${DARK}" data-theme-light="${LIGHT}" />`;
const themeTemplate = async () =>
  (await readFile(new URL("templates/theme.html.tmpl", import.meta.url), "utf8"))
    .replaceAll("$theme_dark", DARK)
    .replaceAll("$theme_light", LIGHT);

const origin = SITE_ORIGIN;
const openThemePage = async (t, translations, body = null) => {
  const browser = await chromium.launch({
    executablePath: process.env.REA_BROWSER_EXECUTABLE,
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  t.after(() => page.close());
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === "/") {
      return route.fulfill({
        contentType: "text/html",
        body:
          body ??
          `<!doctype html><html lang="en"><head>${THEME_COLOR}<script defer src="/assets/theme.js"></script><script type="application/json" id="website-messages">{"Switch to dark mode":"Passer au mode sombre"}</script></head><body><button type="button" data-theme-toggle>Theme</button></body></html>`,
      });
    }
    if (url.pathname === "/assets/theme.js") {
      return route.fulfill({
        contentType: "text/javascript",
        path: fileURLToPath(new URL("public/assets/theme.js", import.meta.url)),
      });
    }
    if (url.pathname === "/assets/i18n.js") {
      return translations(route);
    }
    return route.abort();
  });
  return page;
};

await test("the theme switch works before its translated labels load", async (t) => {
  let releaseTranslations;
  const translationsMayLoad = new Promise((resolve) => {
    releaseTranslations = resolve;
  });
  let translationsRequested;
  const requestStarted = new Promise((resolve) => {
    translationsRequested = resolve;
  });
  t.after(() => releaseTranslations());
  const page = await openThemePage(t, async (route) => {
    translationsRequested();
    await translationsMayLoad;
    return route.fulfill({
      contentType: "text/javascript",
      path: fileURLToPath(new URL("public/assets/i18n.js", import.meta.url)),
    });
  });
  await page.goto(`${origin}/`);
  await requestStarted;
  const toggle = page.locator("[data-theme-toggle]");
  assert.equal(
    await toggle.getAttribute("aria-label"),
    "Switch to light mode",
    "the visible switch has an accessible name while translations load",
  );
  await toggle.click();
  assert.equal(
    await page.evaluate(() => document.documentElement.dataset.theme),
    "light",
    "an early click still changes the theme",
  );
  assert.equal(
    await page.evaluate(() => localStorage.getItem("rea-theme")),
    "light",
  );
  releaseTranslations();
  await page.getByRole("button", { name: "Passer au mode sombre" }).waitFor({
    timeout: 5000,
  });
});

await test("the theme switch stays usable when translated labels fail to load", async (t) => {
  const page = await openThemePage(t, (route) => route.abort());
  const failureHandled = page.waitForEvent("console", {
    predicate: (message) =>
      message.type() === "error" && /^Theme .* failed/u.test(message.text()),
    timeout: 5000,
  });
  await page.goto(`${origin}/`);
  await failureHandled;
  const toggle = page.locator("[data-theme-toggle]");
  assert.equal(
    await toggle.isVisible(),
    true,
    "a translation failure keeps the theme switch visible",
  );
  assert.equal(await toggle.getAttribute("aria-label"), "Switch to light mode");
  await toggle.click();
  assert.equal(
    await page.evaluate(() => document.documentElement.dataset.theme),
    "light",
    "a translation failure keeps the theme switch functional",
  );
  assert.equal(
    await page.evaluate(() => localStorage.getItem("rea-theme")),
    "light",
  );
});

await test("the theme switch works without theme-color metadata", async (t) => {
  const template = await themeTemplate();
  const bootstrap = template
    .replace(/<meta name="theme-color"[^>]*>/u, "")
    .replace("${base}", "/");
  const page = await openThemePage(
    t,
    (route) => route.abort(),
    `<!doctype html><html lang="en"><head>${bootstrap}</head><body><button type="button" data-theme-toggle>Theme</button></body></html>`,
  );
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${origin}/`);
  const toggle = page.locator("[data-theme-toggle]");
  assert.equal(
    await toggle.getAttribute("aria-label"),
    "Switch to light mode",
    "the switch has an accessible name without a theme-color tag",
  );
  await toggle.click();
  assert.equal(
    await page.evaluate(() => document.documentElement.dataset.theme),
    "light",
    "a click still changes the theme without a theme-color tag",
  );
  assert.equal(
    await page.evaluate(() => localStorage.getItem("rea-theme")),
    "light",
  );
  assert.deepEqual(errors, []);
});

await test("mixed-case theme-color metadata follows the saved choice and toggle", async (t) => {
  const template = await themeTemplate();
  const bootstrap = template
    .replace('<meta name="theme-color"', '<meta name="Theme-Color"')
    .replace("${base}", "/");
  const page = await openThemePage(
    t,
    (route) => route.abort(),
    `<!doctype html><html lang="en"><head>${bootstrap}
    <script>window.initialColor = document.querySelector("meta").content;</script>
    </head><body><button data-theme-toggle>Theme</button></body></html>`,
  );
  await page.addInitScript(() => localStorage.setItem("rea-theme", "light"));
  await page.goto(origin + "/");
  assert.equal(await page.evaluate(() => window.initialColor), LIGHT);
  await page.locator("[data-theme-toggle]").click();
  assert.equal(await page.locator("meta").getAttribute("content"), DARK);
});

await test("the theme switch initializes when the script loads after DOMContentLoaded", async (t) => {
  const page = await openThemePage(
    t,
    (route) => route.abort(),
    '<!doctype html><html lang="en"><body><button data-theme-toggle>Theme</button></body></html>',
  );
  await page.goto(origin + "/");
  await page.addScriptTag({ url: "/assets/theme.js" });
  const toggle = page.locator("[data-theme-toggle]");
  assert.equal(await toggle.getAttribute("aria-label"), "Switch to light mode");
  await toggle.press("Enter");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  assert.equal(await toggle.getAttribute("aria-label"), "Switch to dark mode");
});

await test("dark-theme homepage content stays readable when printed", async (t) => {
  const browser = await chromium.launch({
    executablePath: process.env.REA_BROWSER_EXECUTABLE,
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  t.after(() => page.close());
  const body =
    '<!doctype html><html lang="en" data-theme="dark"><head>' +
    '<link rel="stylesheet" href="/assets/styles.css"></head><body>' +
    '<main class="home-page"><section class="home-intro">' +
    '<h1>Guide</h1><p class="lede">Read the guide.</p></section>' +
    '<div class="home-setup">Install</div>' +
    '<div class="showcase-tablist"><button aria-selected="true">Game</button></div>' +
    "</main></body></html>";
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === "/")
      return route.fulfill({ contentType: "text/html", body });
    if (url.pathname === "/assets/styles.css") {
      return route.fulfill({
        contentType: "text/css",
        path: fileURLToPath(
          new URL("public/assets/styles.css", import.meta.url),
        ),
      });
    }
    return route.abort();
  });
  await page.emulateMedia({ media: "print" });
  await page.goto(origin + "/");
  const styles = await page.evaluate(() => {
    const read = (selector, ...properties) => {
      const style = getComputedStyle(document.querySelector(selector));
      return properties.map((property) => style[property]);
    };
    return {
      lede: read(".home-intro .lede", "color", "textShadow"),
      setup: read(".home-setup", "backgroundColor")[0],
      tabs: read(".showcase-tablist", "backgroundColor")[0],
      selected: read(
        ".showcase-tablist button[aria-selected]",
        "backgroundColor",
        "color",
      ),
    };
  });
  assert.deepEqual(styles, {
    lede: ["rgb(51, 51, 51)", "none"],
    setup: "rgb(245, 245, 245)",
    tabs: "rgb(245, 245, 245)",
    selected: ["rgb(231, 231, 232)", "rgb(0, 0, 0)"],
  });
});

await test("a cached page picks up theme changes missed while frozen", async (t) => {
  const page = await openThemePage(t, (route) => route.abort());
  await page.goto(origin + "/");
  const restore = (choice) =>
    page.evaluate((value) => {
      if (value === null) localStorage.removeItem("rea-theme");
      else localStorage.setItem("rea-theme", value);
      window.dispatchEvent(
        new PageTransitionEvent("pageshow", { persisted: true }),
      );
      return [
        document.documentElement.dataset.theme,
        document.querySelector('meta[name="theme-color"]').content,
        document
          .querySelector("[data-theme-toggle]")
          .getAttribute("aria-label"),
      ];
    }, choice);
  assert.deepEqual(await restore("light"), [
    "light",
    LIGHT,
    "Switch to dark mode",
  ]);
  assert.deepEqual(await restore(null), [
    "dark",
    DARK,
    "Switch to light mode",
  ]);
});

await test("restoring the same stored choice keeps a page-only theme", async (t) => {
  const page = await openThemePage(t, (route) => route.abort());
  await page.goto(origin + "/");
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new Error("Storage full");
    };
  });
  await page.locator("[data-theme-toggle]").click();
  await page.evaluate(() =>
    window.dispatchEvent(
      new PageTransitionEvent("pageshow", { persisted: true }),
    ),
  );
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
});
