"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Read on the client only, so the prerendered shell never bakes in the current time.
export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return <span>{year ?? ""}</span>;
}
