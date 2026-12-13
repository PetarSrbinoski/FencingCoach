import { expect, test } from "@playwright/test";

const { data } = require("./mobile-fixtures.cjs");

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(/^http:\/\/localhost:8000\/|\/api\//, async (route) => {
    const url = new URL(route.request().url());
    url.pathname = url.pathname.replace(/^\/api(?=\/)/, "");
    await route.fulfill({
      status: route.request().method() === "OPTIONS" ? 204 : 200,
      contentType: "application/json",
      headers: {
        "Access-Control-Allow-Origin": new URL(baseURL ?? "http://localhost:3000").origin,
        "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: route.request().method() === "OPTIONS" ? "" : JSON.stringify(data(url.pathname, url)),
    });
  });
});

for (const theme of ["light", "dark"]) {
  test(`theme-aware panels preserve metric data and readable summary text in ${theme} mode`, async ({ page }) => {
    await page.addInitScript((theme) => {
      localStorage.setItem("theme", theme);
      localStorage.setItem("coach-motion", "paused");
    }, theme);
    await page.goto("/");
    const tiles = page.locator(".metric-tile");
    await expect(tiles).toHaveCount(5);
    await expect(page.locator(".metric-tile .metric-trend")).toHaveCount(5);
    for (const tile of await tiles.all()) {
      await expect(tile.locator(".metric-value")).not.toContainText("—");
      await expect(tile.locator(".metric-meta")).toContainText("vs prior reading");
      await expect(tile.locator(".recharts-line-curve")).toBeVisible();
      await expect(tile.locator(".metric-trend .sr-only")).toContainText("recent readings");
      await expect(tile).toHaveCSS("background-image", "none");
    }
    await page.goto("/weekly");
    const summary = page.locator(".weekly-summary");
    const foreground = await page.locator("body").evaluate((body) => getComputedStyle(body).color);
    await expect(summary.getByRole("heading", { name: "Weekly summary" })).toHaveCSS("color", foreground);
    await expect(summary.locator(".text-2xl").first()).toHaveCSS("color", foreground);
    await expect(summary).toHaveCSS("background-image", "none");
    await summary.locator("summary").click();
    await expect(summary.locator("summary")).toHaveCSS("color", foreground);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("motion preference persists and honors live system changes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const root = page.locator("html");
  const pause = page.getByRole("button", { name: "Pause animations", exact: true });
  const resume = page.getByRole("button", { name: "Resume animations", exact: true });
  await pause.click();
  await expect(root).toHaveAttribute("data-motion", "off");
  await page.reload();
  await expect(resume).toBeVisible();
  await resume.click();
  await expect(root).toHaveAttribute("data-motion", "on");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(root).toHaveAttribute("data-motion", "off");
  await expect(page.getByRole("button", { name: "Animations reduced by system" })).toBeDisabled();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(root).toHaveAttribute("data-motion", "on");
});

test("mobile dock and More sheet support navigation and browser Back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dock = page.getByRole("navigation", { name: "Mobile navigation" });
  await dock.getByRole("link", { name: "Training", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Training", level: 1 })).toBeVisible();
  const more = page.getByRole("button", { name: "More navigation and settings" });
  await more.click();
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(more).toBeFocused();
  await more.click();
  await sheet.getByRole("link", { name: "Profile", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Profile", level: 1 })).toBeVisible();
  await expect(sheet).not.toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Training", level: 1 })).toBeVisible();
});
