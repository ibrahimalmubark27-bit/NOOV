import { db } from "@/db";
import { savedPieces } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

async function idsFor(sessionId: string) {
  const rows = await db
    .select({ productId: savedPieces.productId })
    .from(savedPieces)
    .where(eq(savedPieces.sessionId, sessionId));
  return rows.map((row) => row.productId);
}

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("sessionId");
  if (!sessionId) return Response.json({ ids: [] });
  try {
    return Response.json({ ids: await idsFor(sessionId) });
  } catch {
    return Response.json({ ids: [] }, { status: 200 });
  }
}

export async function POST(request: Request) {
  let body: { sessionId?: string; productId?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const sessionId = body.sessionId?.trim();
  const productId = body.productId?.trim();
  if (!sessionId || !productId || productId.length > 80) {
    return Response.json({ error: "sessionId and productId are required" }, { status: 400 });
  }

  try {
    const existing = await db
      .select({ id: savedPieces.id })
      .from(savedPieces)
      .where(and(eq(savedPieces.sessionId, sessionId), eq(savedPieces.productId, productId)))
      .limit(1);

    if (existing.length > 0) {
      await db.delete(savedPieces).where(eq(savedPieces.id, existing[0].id));
    } else {
      await db.insert(savedPieces).values({ sessionId, productId });
    }

    return Response.json({ saved: existing.length === 0, ids: await idsFor(sessionId) });
  } catch {
    return Response.json({ error: "Could not update saved pieces" }, { status: 500 });
  }
}
