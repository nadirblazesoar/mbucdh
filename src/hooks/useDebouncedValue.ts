// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// src/hooks/useDebouncedValue.ts
//
// Debounce provider-backed search inputs so each keystroke does not
// create a separate provider request.

"use client";

import { useEffect, useState } from "react";

export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => window.clearTimeout(timeout);
  }, [value, delayMs]);

  return debouncedValue;
}
