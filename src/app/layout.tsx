import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DH×WHY — علّاقة الموسم",
  description: "ورشة ملابس صغيرة: عشر قطع على علّاقة يمكنك لمسها وتقليبها، مع حفظ القطع التي تناسبك.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
