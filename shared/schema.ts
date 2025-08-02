import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const itineraries = pgTable("itineraries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  startingLocation: text("starting_location").notNull(),
  budget: varchar("budget", { enum: ["low", "medium", "high"] }).notNull(),
  interests: jsonb("interests").$type<string[]>().notNull(),
  explorationRange: text("exploration_range").notNull(),
  numberOfPeople: text("number_of_people").notNull(),
  numberOfDays: text("number_of_days").notNull(),
  dailyTravelHours: text("daily_travel_hours").notNull(),
  generatedItinerary: jsonb("generated_itinerary").notNull(),
  paymentStatus: varchar("payment_status", { enum: ["pending", "completed"] }).default("pending"),
  paymentPlan: varchar("payment_plan", { enum: ["basic", "premium", "luxury"] }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertItinerarySchema = createInsertSchema(itineraries).omit({
  id: true,
  createdAt: true,
});

export type InsertItinerary = z.infer<typeof insertItinerarySchema>;
export type Itinerary = typeof itineraries.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
