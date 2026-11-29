import { index, pgTable, serial, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

/** Pieces a visitor has hearted, keyed by an anonymous browser session id. */
export const savedPieces = pgTable(
  "saved_pieces",
  {
    id: serial("id").primaryKey(),
    sessionId: text("session_id").notNull(),
    productId: text("product_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("saved_pieces_session_product_idx").on(table.sessionId, table.productId),
    index("saved_pieces_session_idx").on(table.sessionId),
  ],
);

/** Newsletter subscriptions collected from the footer form. */
export const subscribers = pgTable(
  "subscribers",
  {
    id: serial("id").primaryKey(),
    email: text("email").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("subscribers_email_idx").on(table.email)],
);

export type SavedPiece = typeof savedPieces.$inferSelect;
export type Subscriber = typeof subscribers.$inferSelect;
