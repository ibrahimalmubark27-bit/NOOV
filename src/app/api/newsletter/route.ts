import { db } from "@/db";
import { subscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { email?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 160) {
    return Response.json({ error: "البريد الإلكتروني غير صالح" }, { status: 400 });
  }

  try {
    const inserted = await db
      .insert(subscribers)
      .values({ email })
      .onConflictDoNothing({ target: subscribers.email })
      .returning({ id: subscribers.id });
    return Response.json({ ok: true, alreadySubscribed: inserted.length === 0 });
  } catch {
    return Response.json({ error: "تعذّر الاشتراك، حاول مرة أخرى" }, { status: 500 });
  }
}
