import { expect, test } from "@playwright/test";

const { data } = require("./mobile-fixtures.cjs");

test("shortcuts are discoverable and preserve focused inputs, dialogs and drafts", async ({ page, baseURL }) => {
  await page.route(/^http:\/\/localhost:8000\/|\/api\//, (route) => {
    const url = new URL(route.request().url());
    return route.fulfill({
      headers: { "Access-Control-Allow-Origin": new URL(baseURL!).origin },
      json: data(url.pathname.replace(/^\/api(?=\/)/, ""), url) ?? {},
    });
  });
  await page.goto("/profile");

  const more = page.getByRole("button", { name: "More navigation and settings" });
  const mobile = await more.isVisible();
  if (mobile) await more.click();
  const help = page.getByRole("button", { name: "Keyboard shortcuts", exact: true });
  await help.click();
  const helpDialog = page.getByRole("dialog", { name: "Keyboard shortcuts" });
  await expect(helpDialog).toContainText("Alt + Shift + 3");
  await page.keyboard.press("Alt+Shift+Digit3");
  await expect(page).toHaveURL(/\/profile$/);
  await page.keyboard.press("Escape");
  await expect(help).toBeFocused();
  if (mobile) await page.keyboard.press("Escape");

  await page.keyboard.press("Alt+Shift+KeyK");
  await expect(helpDialog).toBeVisible();
  await page.keyboard.press("Escape");

  const name = page.getByLabel("Name", { exact: true });
  await name.fill("Unsaved athlete");
  await page.keyboard.press("Alt+Shift+Digit3");
  await expect(name).toBeFocused();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await name.blur();
  await page.keyboard.press("Alt+Shift+Digit3");
  await expect(page.getByRole("dialog", { name: "Unsaved changes" })).toBeVisible();
  await page.getByRole("button", { name: "Leave and keep draft" }).click();
  await expect(page).toHaveURL(/\/training$/);
  await page.keyboard.press("Alt+Shift+Digit8");
  await expect(name).toHaveValue("Unsaved athlete");
});
