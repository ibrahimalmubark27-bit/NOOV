"use client";

import * as React from "react";
import { Heart } from "lucide-react";
import { RAIL_DEMO_ITEMS } from "@/components/ui/demo";
import { CATEGORY_LABELS, metaFor, type CategoryId } from "@/lib/catalog";
import { useStorefront } from "@/components/storefront/storefront-provider";
import { cn } from "@/lib/utils";

const FILTERS: (CategoryId | "all")[] = ["all", "tees", "knits", "shirts", "hoodies"];

export function Collection() {
  const [filter, setFilter] = React.useState<CategoryId | "all">("all");
  const [savedOnly, setSavedOnly] = React.useState(false);
  const { saved, isSaved, toggleSaved } = useStorefront();

  const items = React.useMemo(
    () =>
      RAIL_DEMO_ITEMS.filter((item) => {
        const meta = metaFor(item.id);
        return (filter === "all" || meta.category === filter) && (!savedOnly || saved.includes(item.id));
      }),
    [filter, savedOnly, saved],
  );

  return (
    <section id="collection" className="mx-auto max-w-[1500px] scroll-mt-24 px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-sm text-muted-foreground">هذه قطع الدفعة الحالية</p>
          <h2 className="reveal text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.1] tracking-[-0.04em]">اختر ما تبقى في خزانتك</h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          كل قطعة لها وصف قصير وصور من الأمام والخلف. احفظ ما تريد العودة إليه، وستجدها في قائمة المحفوظة.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {FILTERS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            aria-pressed={filter === id}
            className={cn(
              "rounded-full border px-4 py-2 text-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              filter === id ? "border-ink bg-ink text-background" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
            )}
          >
            {CATEGORY_LABELS[id]}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSavedOnly((value) => !value)}
          aria-pressed={savedOnly}
          className={cn(
            "mr-auto inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
            savedOnly ? "border-ink bg-ink text-background" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
          )}
        >
          <Heart className="size-3.5" fill={savedOnly ? "currentColor" : "none"} />
          المحفوظة {saved.length > 0 && `(${saved.length})`}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 border border-dashed border-border px-6 py-16 text-center">
          <p className="text-sm font-medium">لا توجد قطع هنا بعد</p>
          <p className="mt-2 text-xs text-muted-foreground">اختر تصنيفاً آخر، أو احفظ قطعة لتظهر في قائمتك.</p>
        </div>
      ) : (
        <div className="mt-10 border-t border-border">
          {items.map((item) => {
            const meta = metaFor(item.id);
            const savedItem = isSaved(item.id);
            return (
              <article
                key={item.id}
                className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-4 md:grid-cols-[88px_minmax(0,1.1fr)_minmax(0,1fr)_100px_40px] md:gap-6 md:py-5"
              >
                <div className="garment-thumb scene-3d aspect-[4/5] w-full overflow-hidden" style={{ backgroundColor: meta.tone }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-contain p-1" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium">{meta.nameAr}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{CATEGORY_LABELS[meta.category]}</p>
                </div>
                <p className="hidden text-xs leading-relaxed text-muted-foreground md:line-clamp-2 md:block">{item.description}</p>
                <p className="hidden text-sm md:block">{item.tag}</p>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-sm md:hidden">{item.tag}</span>
                  <button
                    type="button"
                    onClick={() => void toggleSaved(item.id)}
                    aria-label={savedItem ? `إزالة ${meta.nameAr} من المحفوظة` : `حفظ ${meta.nameAr}`}
                    aria-pressed={savedItem}
                    className="grid size-9 place-items-center rounded-full outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Heart className={cn("size-4", savedItem && "fill-foreground")} strokeWidth={1.6} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
