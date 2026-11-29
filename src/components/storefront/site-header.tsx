"use client";

import * as React from "react";
import { Heart, Menu, X } from "lucide-react";
import { useStorefront } from "@/components/storefront/storefront-provider";

const LINKS = [
  { href: "#rail", label: "العلّاقة" },
  { href: "#story", label: "الورشة" },
  { href: "#collection", label: "المجموعة" },
  { href: "#newsletter", label: "النشرة" },
];

export function SiteHeader() {
  const { saved } = useStorefront();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-ink px-5 py-2 text-center text-xs text-background/75">
        نشحن مجاناً للطلبات فوق ١٥٠ $
      </div>
      <div className="border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#top" className="flex items-baseline gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="text-lg font-semibold tracking-[-0.07em]">DH×WHY</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">ورشة ملابس</span>
          </a>

          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#collection"
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-xs outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`القطع المحفوظة، ${saved.length}`}
            >
              <Heart className="size-4" strokeWidth={1.6} />
              <span>{saved.length > 0 ? `محفوظة ${saved.length}` : "المحفوظة"}</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring md:hidden"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="التنقل للجوال" className="border-t border-border bg-background px-5 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
