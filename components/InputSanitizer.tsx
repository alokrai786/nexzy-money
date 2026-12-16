"use client";
import { useEffect } from "react";

export function InputSanitizer() {
  useEffect(() => {
    const sanitize = (target: EventTarget | null, isBlur: boolean) => {
      if (!(target instanceof HTMLInputElement) || target.type !== "number") return;
      const raw = target.value;
      if (raw === "") {
        if (isBlur) target.value = "0";
        return;
      }
      const allowDecimal = Boolean(target.getAttribute("step")?.includes("."));
      let cleaned = raw.replace(/^(-?)0+(?=[0-9])/, "$1");
      if (!allowDecimal) {
        const rounded = Math.round(Number(cleaned));
        if (Number.isFinite(rounded)) cleaned = String(rounded);
      }
      if (cleaned !== raw) target.value = cleaned;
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
