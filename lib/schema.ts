import { pgTable, text, timestamp, integer, uuid, boolean, date } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  color: text("color").notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  habits: many(habits),
}));

export const habits = pgTable("habits", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  emoji: text("emoji").notNull(),
  color: text("color").notNull(),
  categoryId: uuid("category_id").references(() => categories.id, { onDelete: "set null" }),
  reminderTime: text("reminder_time"), // format "HH:mm"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const habitsRelations = relations(habits, ({ one, many }) => ({
  category: one(categories, {
    fields: [habits.categoryId],
    references: [categories.id],
  }),
  logs: many(habitLogs),
  notes: many(notes),
}));

export const habitLogs = pgTable("habit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  habitId: uuid("habit_id").references(() => habits.id, { onDelete: "cascade" }).notNull(),
  date: date("date").notNull(), // "YYYY-MM-DD"
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const habitLogsRelations = relations(habitLogs, ({ one }) => ({
  habit: one(habits, {
    fields: [habitLogs.habitId],
    references: [habits.id],
  }),
}));

export const notes = pgTable("notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  habitId: uuid("habit_id").references(() => habits.id, { onDelete: "cascade" }).notNull(),
  date: date("date").notNull(), // "YYYY-MM-DD"
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const notesRelations = relations(notes, ({ one }) => ({
  habit: one(habits, {
    fields: [notes.habitId],
    references: [habits.id],
  }),
}));

export const userStats = pgTable("user_stats", {
  id: integer("id").primaryKey().default(1), // Single row with id 1
  totalPoints: integer("total_points").default(0).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const storeItems = pgTable("store_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  emoji: text("emoji").notNull(),
  cost: integer("cost").notNull(),
  quantity: integer("quantity"), // null = unlimited
  active: boolean("active").default(true).notNull(),
});

export const storeItemsRelations = relations(storeItems, ({ many }) => ({
  redemptions: many(redemptions),
}));

export const redemptions = pgTable("redemptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  storeItemId: uuid("store_item_id").references(() => storeItems.id, { onDelete: "cascade" }).notNull(),
  pointsSpent: integer("points_spent").notNull(),
  redeemedAt: timestamp("redeemed_at").defaultNow().notNull(),
});

export const redemptionsRelations = relations(redemptions, ({ one }) => ({
  storeItem: one(storeItems, {
    fields: [redemptions.storeItemId],
    references: [storeItems.id],
  }),
}));
