"use client";

import * as React from "react";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { RAIL_DEMO_ITEMS } from "@/components/ui/demo";

export function RailSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <section id="rail" dir="ltr" className="relative border-y border-border bg-card">
      <div className="mx-auto max-w-[1500px]">
        <ClothingRailHero
          items={RAIL_DEMO_ITEMS}
          hanger="none"
          autoplay
          interval={3200}
          eyebrow="علّاقة الورشة"
          heading="عشر قطع على علّاقة واحدة. قلّبها لتعرفها."
          caption="مرّر المؤشر على القطع، اسحب إحدى العلّاقات، أو اضغط على قطعة لترى وجهها الآخر."
          labels={{ front: "الأمام", back: "الخلف", close: "إغلاق", show: "عرض" }}
          onOpenChange={setOpenIndex}
          action={
            <button
              type="button"
              onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full bg-foreground px-5 py-2.5 text-[13px] font-medium text-background outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card motion-reduce:transition-none"
            >
              اقرأ تفاصيل القطع
            </button>
          }
        />
      </div>
      <div className="pointer-events-none absolute bottom-5 left-6 hidden text-[11px] text-muted-foreground lg:block">
        {openIndex === null ? "مرّر المؤشر واسحب العلّاقة" : `القطعة ${openIndex + 1} مفتوحة`}
      </div>
    </section>
  );
}
