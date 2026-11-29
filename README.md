# NOOV — DH×WHY clothing rail storefront

متجر تحريري عربي مبني على Next.js 16 (App Router) وTailwind 4 وDrizzle ORM مع PostgreSQL.

## تشغيل المشروع محلياً

```bash
npm install
cp .env.example .env
npx drizzle-kit push
npm run dev
```

ثم افتح `http://localhost:3000`.

## المتغيرات المطلوبة

- `DATABASE_URL`: رابط PostgreSQL محلي أو بعيد. مثال: `postgresql://postgres:postgres@127.0.0.1:5432/app_db`.

## ما يميّز الموقع

- مكوّن `product-rail-gallery` في `src/components/ui`: علّاقة ملابس تفاعلية ثلاثية الأبعاد مع سحب، تقليب للقطعة، ونافذة تفاصيل.
- واجهة "ورشة ملابس" كاملة: مشهد 3D في البطل، لوحة قماش، صفوف مجموعة تفاعلية، ونشرة بريدية.
- خطوط محلية `Noto Kufi Arabic` و`Instrument Serif` في `public/fonts` — لا حاجة لاتصال خارجي للخطوط.
- قاعدة البيانات تحفظ القطع المفضّلة والاشتراكات في النشرة عبر `/api/saved` و`/api/newsletter`.
- إرشادات التصميم مثبّتة في `.claude/skills/frontend-design/`.

## أوامر التحقق

```bash
npx next typegen
npm exec tsc -- --noEmit
npm run build
```

وللتأكد من صحة التشغيل بعد البناء: استدعاء `/api/health` يجب أن يعيد `{"ok":true}`.
