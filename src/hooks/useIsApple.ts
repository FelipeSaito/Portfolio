"use client";

import { useSyncExternalStore } from "react";

function subscribeNothing() {
  return () => {};
}

/** true em Mac/iPhone/iPad, para mostrar ⌘ em vez de Ctrl nos atalhos. */
export function useIsApple(): boolean {
  return useSyncExternalStore(
    subscribeNothing,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  );
}