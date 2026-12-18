interface AdSlotProps {
  slotId: string;
  label?: string;
  format?: "horizontal" | "rectangle";
  className?: string;
}

export function AdSlot({ slotId, label = "Advertisement", format = "horizontal", className = "" }: AdSlotProps) {
  const pubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || "ca-pub-2556256127109861";
  if (!pubId) return null;
  const minHeight = format === "horizontal" ? "min-h-[90px]" : "min-h-[250px]";

  return (
    <aside
      aria-label={label}
      data-ad-slot={slotId}
      className={`w-full rounded-xl border border-[#E6EAF0] bg-white/70 px-4 py-3 text-center ${minHeight} flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#64748B]">
        {label}
      </span>
      {pubId ? (
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={pubId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <p className="mt-1 text-xs text-[#64748B]">
          Reserved AdSense Placement • Slot: {slotId}
        </p>
      )}
    </aside>
  );
}
