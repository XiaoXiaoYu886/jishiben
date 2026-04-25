import { pgTable, serial, timestamp, varchar, text, boolean, integer, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const healthCheck = pgTable("health_check", {
	id: serial().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 分享的笔记
export const sharedNotes = pgTable(
  "shared_notes",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()),
    note_id: varchar("note_id", { length: 64 }).notNull(),  // 原始笔记ID
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content").notNull(),
    author_name: varchar("author_name", { length: 64 }).default('匿名用户'),
    tags: varchar("tags", { length: 255 }),  // JSON 字符串
    is_public: boolean("is_public").default(false).notNull(),  // 是否公开到社区
    view_count: integer("view_count").default(0).notNull(),
    like_count: integer("like_count").default(0).notNull(),
    share_code: varchar("share_code", { length: 16 }).notNull().unique(),  // 分享码
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("shared_notes_share_code_idx").on(table.share_code),
    index("shared_notes_is_public_idx").on(table.is_public),
    index("shared_notes_created_at_idx").on(table.created_at),
  ]
);

// 笔记评论
export const noteComments = pgTable(
  "note_comments",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()),
    shared_note_id: varchar("shared_note_id", { length: 36 }).notNull().references(() => sharedNotes.id, { onDelete: "cascade" }),
    author_name: varchar("author_name", { length: 64 }).default('访客'),
    content: text("content").notNull(),
    parent_id: varchar("parent_id", { length: 36 }),  // 回复评论的ID
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("note_comments_shared_note_id_idx").on(table.shared_note_id),
    index("note_comments_parent_id_idx").on(table.parent_id),
    index("note_comments_created_at_idx").on(table.created_at),
  ]
);
