import { int, sqliteTable, text } from "drizzle-orm/sqlite-core/index";

export const userTable = sqliteTable("users", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  email: text().notNull(),
  password: text().notNull(),
});

export const sessionTable = sqliteTable("sessions", {
  id: text().primaryKey(),
  userId: int()
    .notNull()
    .references(() => userTable.id, { onDelete: "cascade" }),
  expiresAt: int({ mode: "timestamp" }),
});

export const noteTable = sqliteTable("notes", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  content: text().notNull(),
  userId: int()
    .notNull()
    .references(() => userTable.id, { onDelete: "cascade" }),
});
