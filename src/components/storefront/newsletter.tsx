"use client";

import * as React from "react";
import { Check } from "lucide-react";

export function Newsletter({ subscriberCount }: { subscriberCount: number }) {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = React.useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || status === "loading") return;
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { error?: string; alreadySubscribed?: boolean };
      if (!response.ok) throw new Error(data.error ?? "تعذّر الاشتراك");
      setStatus("done");
      setMessage(data.alreadySubscribed ? "أنت مشترك بالفعل. سنرسل لك النشرة القادمة." : "تمّ تسجيل بريدك. سنرسل لك نظام الدفعة القادمة.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "حاول مرة أخرى");
    }
  }

  return (
    <section id="newsletter" className="border-y border-ink bg-ink text-background">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-20 md:grid-cols-2 md:items-end md:px-10 md:py-24">
        <div>
          <h2 className="reveal text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.15] tracking-[-0.04em]">رسالة واحدة في كل دفعة جديدة.</h2>
          <p className="mt-6 max-w-[40ch] text-sm leading-[2] text-background/60">
            نكتب فيها ما صنعنه، ولماذا اخترناه، ومتى نضعه على العلّاقة. لا نرسل غيرها.
          </p>
        </div>
        <form onSubmit={submit} className="form-3d w-full">
          <label htmlFor="newsletter-email" className="mb-3 block text-sm text-background/70">بريدك الإلكتروني</label>
          <div className="flex items-center gap-3 border-b border-background/40 pb-3">
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => { setEmail(event.target.value); if (status !== "loading") setStatus("idle"); }}
              placeholder="name@example.com"
              className="w-full bg-transparent text-base outline-none placeholder:text-background/35"
            />
            <button type="submit" disabled={status === "loading"} className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-xs font-medium text-ink outline-none transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-background disabled:opacity-50">
              {status === "done" ? <Check className="size-3.5" /> : null}
              أرسل لي النشرة
            </button>
          </div>
          <p aria-live="polite" className={status === "error" ? "mt-3 text-xs text-red-200" : "mt-3 text-xs text-background/50"}>
            {message || `يقرأ هذه الرسالة ${subscriberCount} شخصاً بالفعل.`}
          </p>
        </form>
      </div>
    </section>
  );
}
