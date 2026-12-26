import { useEffect, useLayoutEffect } from "react";

/** Layout effect in the browser, plain effect during server rendering. */
export const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
