import { expect, test } from "@playwright/test";

const { data } = require("./mobile-fixtures.cjs");

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(/^http:\/\/localhost:8000\/|\/api\//, async (route) => {
    const url = new URL(route.request().url());
    const path = url.pathname.replace(/^\/api(?=\/)/, "");
    await route.fulfill({
      headers: { "Access-Control-Allow-Origin": new URL(baseURL!).origin },
      json: path === "/metrics/hrv"
        ? { kind: "hrv", points: [{ day: "2026-10-01", value: 0 }, { day: "2026-10-04", value: 62 }] }
        : (data(path, url) ?? {}),
    });
  });
});

test("recovery chart keeps absent dates, zero, and selected values distinct", async ({ page, hasTouch }) => {
  await page.goto("/weekly?view=recovery&metric=HRV");
  const date = page.getByLabel("Reading date");
  await expect(date).toHaveValue("2026-10-04");
  const readout = page.locator('[aria-live="polite"]').filter({ hasText: "HRV" });
  await expect(readout).toContainText("62 ms");
  await date.focus();
  await date.press("ArrowUp");
  await expect(date).toHaveValue("2026-10-03");
  await expect(readout).toContainText("No reading");
  await date.selectOption("2026-10-01");
  await expect(readout).toContainText("0 ms");
  await page.getByText("Explore exact values").click();
  await expect(page.getByRole("row", { name: /Oct 2 No reading/ })).toBeVisible();
  await expect(page.getByRole("row", { name: /Oct 1 0 ms/ })).toBeVisible();
  const point = page.locator(".trend-plot .recharts-line-dot").last();
  await expect(point).toBeVisible();
  const box = (await point.boundingBox())!;
  const plot = (await page.locator(".trend-plot").boundingBox())!;
  const x = box.x + box.width / 2;
  const y = plot.y + plot.height / 2;
  if (hasTouch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  await expect(date).toHaveValue("2026-10-04");
});

test("choosing a day changes the prescription and preserves its deep link", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Monday, September 28", { exact: true })).toBeVisible();
  await expect(page.getByText("Strength and power", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Open plan" }).click();
  await expect(page).toHaveURL(/\/training\?day=2026-09-28/);
  const week = page.getByRole("group", { name: "Select training day" });
  await expect(week.getByRole("button")).toHaveCount(7);
  await expect(week.getByRole("button", { name: /Monday.*Gym/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Romanian deadlift")).toBeVisible();
  await week.getByRole("button", { name: /Tuesday.*Fencing/ }).click();
  await expect(page).toHaveURL(/day=2026-09-29/);
  await expect(page.getByText(/Club session/)).toBeVisible();
  await page.reload();
  await expect(week.getByRole("button", { name: /Tuesday.*Fencing/ })).toHaveAttribute("aria-pressed", "true");
});
