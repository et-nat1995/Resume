import { afterEach, describe, expect, it, vi } from "vitest";
import { openDialog } from "./pixel-dialog";

const WORDS = {};

/** Opens a pretend window, drags on it, and tells whether the page behind was held still. */
function holdsPage({ on = "words", contentHeight = 400, fingers = 1, zoom = 1, selected = false }) {
  vi.stubGlobal("visualViewport", { scale: zoom });
  vi.stubGlobal("getSelection", () => ({ isCollapsed: !selected, containsNode: () => selected }));
  const addEventListener = vi.fn();
  const dialog = { showModal() {}, focus() {}, scrollTo() {}, addEventListener, clientHeight: 400, scrollHeight: contentHeight };
  openDialog(dialog as unknown as HTMLDialogElement);
  const [type, drag, options] = addEventListener.mock.calls[0];
  expect([type, options]).toEqual(["touchmove", { passive: false }]);

  const preventDefault = vi.fn();
  const target = on === "words" ? WORDS : dialog;
  drag({ currentTarget: dialog, target, touches: { length: fingers }, cancelable: true, preventDefault });
  return preventDefault.mock.calls.length > 0;
}

describe("dragging on an open window", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("holds the page still beside any window, and inside a short one", () => {
    expect(holdsPage({ on: "backdrop" })).toBe(true);
    expect(holdsPage({ on: "backdrop", contentHeight: 900 })).toBe(true);
    expect(holdsPage({ on: "backdrop", selected: true })).toBe(true);
    expect(holdsPage({})).toBe(true);
  });

  it("lets a long window scroll", () => {
    expect(holdsPage({ contentHeight: 900 })).toBe(false);
  });

  it("lets visitors zoom and adjust selected text", () => {
    expect(holdsPage({ fingers: 2 })).toBe(false);
    expect(holdsPage({ zoom: 2 })).toBe(false);
    expect(holdsPage({ selected: true })).toBe(false);
  });
});
