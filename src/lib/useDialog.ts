import { useEffect, type RefObject } from "react";
import { lockScroll } from "./scroll";

/** Modal behaviour: freezes the page, traps focus, closes on Escape and returns focus afterwards. */
export function useDialog(open: boolean, panel: RefObject<HTMLElement>, close: () => void) {
  useEffect(() => {
    const node = panel.current;
    if (!open || !node) return;
    const opener = document.activeElement as HTMLElement | null;
    const items = () => Array.from(node.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), video[controls]"));

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return close();
      if (event.key !== "Tab") return;
      const list = items();
      if (!list.length) return;
      const from = event.shiftKey ? list[0] : list[list.length - 1];
      const to = event.shiftKey ? list[list.length - 1] : list[0];
      if (document.activeElement === from || !node.contains(document.activeElement)) {
        event.preventDefault();
        to.focus();
      }
    };

    lockScroll(true);
    items()[0]?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- close is recreated each render; only "open" matters
  }, [open]);
}
