"use client";

import { useEffect } from "react";

export function InputSanitizer() {
  useEffect(() => {
    const sanitize = (target: EventTarget | null, isBlur: boolean) => {
      if (!(target instanceof HTMLInputElement)) return;
      if (target.type !== "number") return;

      const raw = target.value;
      if (raw === "") {
        if (isBlur) {
          target.value = "0";
          target.dispatchEvent(new Event("input", { bubbles: true }));
        }
        return;
      }

      const stepAttr = target.getAttribute("step");
      const allowDecimal = Boolean(stepAttr && stepAttr.includes("."));

      // Strip leading zeros like 012582 -> 12582 (keep single 0 or 0.xxx)
      let cleaned = raw.replace(/^(-?)0+(?=[0-9])/, "$1");

      if (!allowDecimal) {
        const rounded = Math.round(Number(cleaned));
        if (Number.isFinite(rounded)) {
          cleaned = String(rounded);
        }
      } else if (isBlur) {
        const num = Number(cleaned);
        if (Number.isFinite(num)) {
          cleaned = String(Math.round(num * 100) / 100);
        }
      }

      if (cleaned !== raw) {
        target.value = cleaned;
      }
    };

    const onInput = (e: Event) => sanitize(e.target, false);
    const onBlur = (e: Event) => sanitize(e.target, true);

    document.addEventListener("input", onInput, true);
    document.addEventListener("blur", onBlur, true);
    return () => {
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("blur", onBlur, true);
    };
  }, []);

  return null;
}
