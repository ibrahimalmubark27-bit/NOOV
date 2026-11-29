import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { sql } from "drizzle-orm";
import { SiteHeader } from "@/components/storefront/site-header";
import { RailSection } from "@/components/storefront/rail-section";
import { Collection } from "@/components/storefront/collection";
import { Newsletter } from "@/components/storefront/newsletter";
import { StorefrontProvider } from "@/components/storefront/storefront-provider";
import { CUTOUTS } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const HERO_IMAGE = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85";
const STORY_IMAGE = "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1500&q=85";

async function subscriberCount() {
  try {
    const rows = await db.select({ value: sql<number>`count(*)::int` }).from(subscribers);
    return Number(rows[0]?.value ?? 0);
  } catch {
    return 0;
  }
}

export default async function HomePage() {
  const readers = await subscriberCount();

  return (
    <StorefrontProvider>
      <main id="top" className="min-h-screen overflow-x-hidden">
        <SiteHeader />

        <section className="mx-auto max-w-[1500px] pt-5 md:pt-8">
          <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
            <div className="curtain-in flex flex-col justify-between bg-ink px-6 py-14 text-background sm:px-12 md:py-20 lg:min-h-[680px] lg:px-16">
              <p className="text-sm text-background/55">ورشة صغيرة في عمّان، نصنع عشر قطع في كل دفعة.</p>

              <div className="my-14 lg:my-10">
                <h1 className="text-[clamp(2.7rem,5.8vw,5.5rem)] font-light leading-[1.14] tracking-[-0.045em]">
                  صنعنا ملابس تخرج معك كل صباح.
                </h1>
                <p className="mt-8 max-w-[36ch] text-sm leading-[2] text-background/65">
                  لا نبدأ من صورة أو ترند. نبدأ من القماش، ثم نسأل: هل سيبقى مريحاً بعد غسلات كثيرة؟ هذه هي القطع التي وصلت إلى العلّاقة.
                </p>
                <a
                  href="#rail"
                  className="mt-10 inline-flex items-center rounded-full bg-background px-6 py-3 text-sm font-medium text-ink outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  جرّب العلّاقة
                </a>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-background/15 pt-6">
                <p className="text-xs text-background/50">الدفعة الحالية شتاء ٢٠٢٦</p>
                <p className="font-editorial text-2xl text-background/80">wear it, keep it</p>
              </div>
            </div>

            <div className="scene-3d relative min-h-[520px] overflow-hidden bg-muted lg:min-h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={HERO_IMAGE} alt="ملابس معلقة داخل ورشة" className="absolute inset-0 h-full w-full object-cover opacity-90" />
              <div aria-hidden="true" className="rail-rule absolute inset-x-0 top-0 h-2">
                <span className="absolute left-2 top-1/2 h-5 w-3 -translate-y-1/2 bg-ink/60" />
                <span className="absolute right-2 top-1/2 h-5 w-3 -translate-y-1/2 bg-ink/60" />
              </div>
              {[
                { src: CUTOUTS.bone, left: "8%", top: "10%", width: "27%", duration: "6.4s", delay: "-1.2s", rz: "-1.4deg", rz2: "1deg", ry: "-12deg", ry2: "-4deg", z: "40px" },
                { src: CUTOUTS.olive, left: "38%", top: "5%", width: "31%", duration: "7.6s", delay: "-3s", rz: "1.2deg", rz2: "-0.8deg", ry: "-8deg", ry2: "-2deg", z: "90px" },
                { src: CUTOUTS.sky, left: "72%", top: "13%", width: "24%", duration: "6.9s", delay: "-4.6s", rz: "-0.9deg", rz2: "1.4deg", ry: "-14deg", ry2: "-5deg", z: "20px" },
              ].map((piece) => (
                <div
                  key={piece.src}
                  aria-hidden="true"
                  className="garment-hanger hanger-thread absolute aspect-[200/310]"
                  style={{
                    left: piece.left,
                    top: piece.top,
                    width: piece.width,
                    ["--duration" as string]: piece.duration,
                    ["--delay" as string]: piece.delay,
                    ["--rz" as string]: piece.rz,
                    ["--rz2" as string]: piece.rz2,
                    ["--ry" as string]: piece.ry,
                    ["--ry2" as string]: piece.ry2,
                    ["--z" as string]: piece.z,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={piece.src} alt="" className="h-full w-full object-contain object-top" />
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-7 pt-24">
                <p className="max-w-[30ch] text-sm leading-relaxed text-background">ثلاث قطع من العلّاقة نفسها. قبل أن تقرأ الوصف، انظر كيف تسقط على القماش.</p>
              </div>
            </div>
          </div>
        </section>

        <RailSection />

        <section id="story" className="mx-auto grid max-w-[1500px] scroll-mt-24 gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="reveal relative">
            <div className="fabric-panel aspect-[4/3] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STORY_IMAGE} alt="صفوف من الملابس على علّاقات" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity" />
              <div className="hang-tag absolute bottom-6 left-6 bg-card px-4 py-3 text-xs text-ink">
                <span className="block text-[10px] text-muted-foreground">دفعة شتاء ٢٠٢٦</span>
                <span className="mt-1 block font-medium">قماش يُلمس قبل أن يُلبس</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">الورشة نفسها هي المعيار: ترتيب بسيط، وضوء يكشف ملمس القماش.</p>
          </div>

          <div>
            <h2 className="reveal text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.2] tracking-[-0.04em]">القماش يكتب القصة، ونحن ننفّذها.</h2>
            <p className="mt-7 max-w-[52ch] text-sm leading-[2] text-muted-foreground">
              اخترنا أقمشة تُستعمل فعلاً: قطن ثقيل يرتّب نفسه بعد الغسل، صوف يدفئ بلا حجم زائد، وبيكيه يبقى ملمسه بعد أسابيع. القصّة واسعة بما يكفي لتتحرك، ومحدودة بما يكفي لتعرف سبب اختيارك لها.
            </p>
            <dl className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-sm font-medium">نبدأ بالقماش</dt>
                <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">نختار الكثافة والملمس قبل رسم القصّة.</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">نصنع دفعات صغيرة</dt>
                <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">كميات محدودة تعني هدراً أقل وتفاصيل أشدّ.</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">نختبر اللبس</dt>
                <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">كل قطعة تُلبس وتُغسل قبل أن تصل إليك.</dd>
              </div>
            </dl>
          </div>
        </section>

        <Collection />
        <Newsletter subscriberCount={readers} />

        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10">
            <div>
              <p className="font-editorial text-2xl">DH×WHY</p>
              <p className="mt-2 text-xs text-muted-foreground">ورشة ملابس صغيرة، عمّان.</p>
            </div>
            <nav aria-label="روابط التذييل" className="flex gap-6 text-xs text-muted-foreground">
              <a href="#rail" className="hover:text-foreground">العلّاقة</a>
              <a href="#collection" className="hover:text-foreground">المجموعة</a>
              <a href="#newsletter" className="hover:text-foreground">النشرة</a>
            </nav>
            <p className="text-xs text-muted-foreground">© ٢٠٢٦ DH×WHY</p>
          </div>
        </footer>
      </main>
    </StorefrontProvider>
  );
}
