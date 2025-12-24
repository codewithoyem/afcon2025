import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TEAMS ===
export const teams = pgTable("teams", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull(), // e.g. "NGA", "CIV"
  group: text("group").notNull(), // "A", "B", etc.
  flag: text("flag").notNull(), // Emoji or URL
  accentColor: text("accent_color").default("#ffffff"),
});

// === MATCHES ===
export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  homeTeamId: integer("home_team_id").notNull(),
  awayTeamId: integer("away_team_id").notNull(),
  startTime: timestamp("start_time").notNull(),
  status: text("status").notNull().default("upcoming"), // "upcoming", "live", "finished"
  homeScore: integer("home_score").default(0),
  awayScore: integer("away_score").default(0),
  isHot: boolean("is_hot").default(false), // Featured match
});

// === SCHEMAS ===
export const insertTeamSchema = createInsertSchema(teams).omit({ id: true });
export const insertMatchSchema = createInsertSchema(matches).omit({ id: true });

// === TYPES ===
export type Team = typeof teams.$inferSelect;
export type InsertTeam = z.infer<typeof insertTeamSchema>;
export type Match = typeof matches.$inferSelect;
export type InsertMatch = z.infer<typeof insertMatchSchema>;

// === API TYPES ===
export type TeamResponse = Team;
export type MatchResponse = Match & {
  homeTeam?: Team;
  awayTeam?: Team;
};
