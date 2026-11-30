import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable("saved_artworks", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  creator: text("creator"),
  creationDate: text("creation_date"),
  currentLocation: text("current_location"),
  technique: text("technique"),
  tombstone: text("tombstone"),
  imageUrl: text("image_url"),
  aspectRatio: real("aspect_ratio").notNull().default(1),
  savedAt: integer("saved_at").notNull(),
});

export const appSettings = sqliteTable("app_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export type SavedArtworkRow = typeof savedArtworks.$inferSelect;