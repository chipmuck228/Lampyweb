import { expect, test } from "@playwright/test";

for (const locale of ["en", "zh-cn"]) {
  test(`${locale} assembles three scenes with an explicit pause control`, async ({page}) => {
    await page.setViewportSize({width:390,height:844});
    await page.goto(`/${locale}`);
    const scenes=page.locator("[data-moment-assembly]");
    await expect(scenes).toHaveCount(3);
    const first=scenes.first();await first.scrollIntoViewIfNeeded();
    await expect(first).toHaveAttribute("data-running","true");
    const button=first.getByRole("button");await button.click();
    await expect(first).toHaveAttribute("data-running","false");
    await expect(button).toHaveAttribute("aria-pressed","true");
    await button.click();await expect(first).toHaveAttribute("data-running","true");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await expect(first.locator("audio")).toHaveCount(0);
  });
  test(`${locale} reduced-motion keeps completed scenes visible without animation controls`,async({page})=>{
    await page.emulateMedia({reducedMotion:"reduce"});await page.goto(`/${locale}`);
    const scenes=page.locator("[data-moment-assembly]");
    for(const scene of await scenes.all()){
      await expect(scene).toHaveAttribute("data-motion","static");
      await expect(scene.getByRole("button")).toHaveCount(0);
      await expect(scene.locator("img")).toBeVisible();
    }
  });
}
