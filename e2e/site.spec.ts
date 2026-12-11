import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/portfolio", "/cv", "/blog", "/now", "/uses", "/contact", "/blog/building-rezhanoe-com"];

for (const path of pages) {
  test(`${path} renders, is accessible and logs no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error" && !/\/stats\//.test(m.location().url) && !/MIME type/.test(m.text())) errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" }); // audit the settled page, not a fade-in frame
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    for (const theme of ["light", "dark"]) {
      await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme);
      await page.waitForTimeout(400); // let the theme transition finish
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map((v) => `${theme}: ${v.id} ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test("chat widget opens, answers and closes with Esc", async ({ page, isMobile }) => {
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Chat with Rezha's assistant" });
  await launcher.click();
  const dialog = page.getByRole("dialog", { name: "Rezha's Assistant" });
  await expect(dialog).toBeVisible();
  await expect(page.getByLabel("Your question")).toBeFocused();
  if (isMobile) {
    const box = (await dialog.boundingBox())!;
    expect(box.width).toBe(page.viewportSize()!.width);
  }
  await dialog.getByRole("button", { name: "Is he open to new roles?" }).click();
  // CI has no model behind the API, so the answer is the offline notice; either way a reply bubble appears.
  await expect(dialog.getByText(/open|offline/i).last()).toBeVisible();
  await expect(page.getByLabel("Your question")).toBeFocused({ timeout: 60_000 }); // the reply has finished; a live model can take a while
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(launcher).toBeFocused();
});

test("/ask opens the widget on the home page", async ({ page }) => {
  await page.goto("/ask");
  await expect(page).toHaveURL(/\/#chat$/);
  await expect(page.getByRole("dialog", { name: "Rezha's Assistant" })).toBeVisible();
});
