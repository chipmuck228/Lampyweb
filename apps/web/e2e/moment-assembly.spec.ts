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
    await expect(button).toHaveText("");
    await expect(button.locator("svg")).toHaveCount(1);
    await expect(first).not.toContainText(/界面示意|Interface illustration/);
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

test("all scenes shrink a full-width photograph into the phone without viewport overflow", async ({page}) => {
  for (const width of [320, 390, 768, 1024, 1180, 1366, 1440, 1920, 2560]) {
    await page.setViewportSize({width,height:1000});
    await page.goto("/en");
    const scenes=page.locator("[data-moment-assembly]");
    for (const scene of await scenes.all()) {
      await scene.scrollIntoViewIfNeeded();
      await expect(scene).toHaveAttribute("data-motion","enabled");
      const dimensions=await scene.evaluate(el => {
        const animations=el.getAnimations({subtree:true});
        const image=el.querySelector("img")!;
        const sample=(time:number)=>{
          for(const animation of animations){animation.pause();animation.currentTime=time;}
          const rect=image.getBoundingClientRect();
          return {width:rect.width,left:rect.left,right:rect.right};
        };
        const large=sample(1000), middle=sample(6000), small=sample(11000);
        return {large,middle,small,container:el.getBoundingClientRect().width,viewport:innerWidth};
      });
      expect(dimensions.large.width).toBeGreaterThanOrEqual(dimensions.container * 0.98);
      expect(dimensions.large.width).toBeGreaterThan(dimensions.middle.width);
      expect(dimensions.middle.width).toBeGreaterThan(dimensions.small.width);
      expect(dimensions.large.left).toBeGreaterThanOrEqual(0);
      expect(dimensions.large.right).toBeLessThanOrEqual(dimensions.viewport);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
});

test.describe("photograph-first server paint", () => {
  test.use({javaScriptEnabled:false});
  test("never flashes the phone frame before hydration", async ({page}) => {
    for (const locale of ["en","zh-cn"]) {
      await page.goto(`/${locale}`);
      const first=page.locator("[data-moment-assembly]").first();
      await expect(first).toHaveAttribute("data-motion","poster");
      const state=await first.evaluate(el=>{
        const frame=el.querySelector('[class*="device"]')!;
        const image=el.querySelector("img")!;
        return {frameOpacity:getComputedStyle(frame).opacity,imageWidth:image.getBoundingClientRect().width,containerWidth:el.getBoundingClientRect().width};
      });
      expect(state.frameOpacity).toBe("0");
      expect(state.imageWidth).toBeGreaterThanOrEqual(state.containerWidth*.98);
      await expect(first.getByRole("button")).toHaveCount(0);
    }
  });
});
