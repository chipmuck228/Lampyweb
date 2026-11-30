import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { MomentAssembly } from "@/components/moment-assembly";
import { getHomepageContent } from "@/i18n/get-content";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
function mount() {
 return render(<MomentAssembly copy={getHomepageContent("en").momentMotion} writing={<p>Words kept here.</p>} photo={<span>Photograph</span>} sound={<p>A familiar voice.</p>}/>);
}
function browser(reduced = false) {
 let notify: (entries: {isIntersecting: boolean}[]) => void = () => {};
 let preferenceChange: () => void = () => {};
 const preference = { matches: reduced, addEventListener: vi.fn((_name, listener) => { preferenceChange=listener; }), removeEventListener: vi.fn() };
 const disconnect=vi.fn();
 vi.stubGlobal("matchMedia", vi.fn(() => preference));
 vi.stubGlobal("IntersectionObserver", class { constructor(callback: typeof notify) {notify=callback;} observe(){} disconnect=disconnect; });
 return { enter: (value: boolean) => act(() => notify([{isIntersecting:value}])), reduce: () => act(() => {preference.matches=true;preferenceChange();}), disconnect };
}
describe("moment assembly animation", () => {
 it("keeps the original photograph poster when motion capabilities are unavailable", () => {
  vi.stubGlobal("matchMedia", undefined);
  const view=mount();
  expect(view.container.querySelector("[data-moment-assembly]")?.getAttribute("data-motion")).toBe("poster");
  expect(view.queryByRole("button")).toBeNull();
  expect(view.container.textContent).toContain("Words kept here.");
  expect(view.container.querySelector("audio")).toBeNull();
 });
 it("starts only in view, pauses on request, respects changed motion preference and cleans up", () => {
  const b=browser();const view=mount();const root=view.container.querySelector("[data-moment-assembly]")!;
  expect(root.getAttribute("data-running")).toBe("false");b.enter(true);
  expect(root.getAttribute("data-running")).toBe("true");
  expect(view.getByRole("button").textContent).toBe("");
  expect(view.getByRole("button").querySelector("svg")).not.toBeNull();
  expect(view.container.textContent).not.toContain("Interface illustration");
  fireEvent.click(view.getByRole("button",{name:"Pause animation"}));
  expect(root.getAttribute("data-running")).toBe("false");
  fireEvent.click(view.getByRole("button",{name:"Resume animation"}));b.enter(false);
  expect(root.getAttribute("data-running")).toBe("false");b.reduce();
  expect(root.getAttribute("data-motion")).toBe("static");expect(view.queryByRole("button")).toBeNull();
  view.unmount();expect(b.disconnect).toHaveBeenCalledOnce();
 });
 it("honors a reduced-motion preference from first render", () => {
  browser(true);const view=mount();expect(view.container.querySelector("[data-moment-assembly]")?.getAttribute("data-motion")).toBe("static");expect(view.queryByRole("button")).toBeNull();
 });
});

it("server-renders the photograph-first state before any effect or hydration", () => {
  const html=renderToString(<MomentAssembly copy={getHomepageContent("en").momentMotion} writing={<p>Note</p>} photo={<span>Photo</span>} sound={<p>Sound</p>}/>);
  expect(html).toContain('data-motion="poster"');
  expect(html).not.toContain("Interface illustration");
  expect(html).not.toContain("<button");
});

it("keeps the full-photo poster until the photograph has loaded", () => {
  browser();
  const view=render(<MomentAssembly copy={getHomepageContent("en").momentMotion} writing={<p>Note</p>} photo={<img src="/slow-image.jpg" alt="Scene"/>} sound={<p>Voice</p>}/>);
  const root=view.container.querySelector("[data-moment-assembly]")!;
  expect(root.getAttribute("data-motion")).toBe("poster");
  fireEvent.load(view.getByRole("img"));
  expect(root.getAttribute("data-motion")).toBe("enabled");
});
