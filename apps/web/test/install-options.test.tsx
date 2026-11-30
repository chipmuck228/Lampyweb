import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { InstallPage } from "@/components/install-page";
import { resolveInstallOptions } from "@/lib/install-options";
import { LAMPY_TESTFLIGHT_URL } from "@/lib/app-open";
afterEach(cleanup);
describe("installation channels", () => {
  it("defaults to beta without publishing the existing placeholder URL", () => {
    expect(resolveInstallOptions({ NEXT_PUBLIC_IOS_APP_URL: "https://example.com/lampy/ios" })).toEqual({channel:"testflight"});
  });
  it("rejects an incomplete or unsafe release configuration", () => {
    for (const url of [undefined, "https://example.com/lampy", "http://apps.apple.com/app/id12345", "https://apps.apple.com.evil.test/app/id12345", "https://user:pass@apps.apple.com/app/id12345", "https://apps.apple.com/"]) {
      expect(() => resolveInstallOptions({NEXT_PUBLIC_IOS_INSTALL_CHANNEL:"app-store",NEXT_PUBLIC_IOS_APP_URL:url})).toThrow();
    }
    expect(() => resolveInstallOptions({NEXT_PUBLIC_IOS_INSTALL_CHANNEL:"store"})).toThrow();
  });
  for (const locale of ["en", "zh-CN"] as const) {
    it(`shows two illustrations and an inactive store placeholder in ${locale}`, () => {
      const {container} = render(<InstallPage locale={locale} options={{channel:"testflight"}}/>);
      expect(container.querySelector(`a[href='${LAMPY_TESTFLIGHT_URL}']`)).not.toBeNull();
      expect(container.querySelector("[aria-disabled=true]")?.tagName).toBe("DIV");
      expect(container.querySelectorAll("img")).toHaveLength(2);
    });
    it(`removes beta instructions and links after public release in ${locale}`, () => {
      const url="https://apps.apple.com/us/app/lampy/id123456789";
      const options=resolveInstallOptions({NEXT_PUBLIC_IOS_INSTALL_CHANNEL:"app-store",NEXT_PUBLIC_IOS_APP_URL:url});
      const {container}=render(<InstallPage locale={locale} options={options}/>);
      expect(container.querySelector(`a[href='${url}']`)).not.toBeNull();
      expect(container.innerHTML).not.toMatch(/TestFlight|testflight.apple.com|即将上线|Coming soon|测试版/);
      expect(container.querySelector("[aria-disabled]")).toBeNull();
    });
  }
});
