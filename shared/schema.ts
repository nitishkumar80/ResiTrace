import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(), // farmer, vet, cooperative
  phoneNumber: text("phone_number"),
  region: text("region"),
  associationName: text("association_name"),
  vetType: text("vet_type"), // volunteer, professional
  certificationUploaded: timestamp("certification_uploaded"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Analytics data table
export const amuData = pgTable("amu_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  region: text("region").notNull(),
  date: timestamp("date").notNull(),
  usage: json("usage").notNull(), // JSON object with AMU metrics
  createdAt: timestamp("created_at").defaultNow(),
});

// File uploads table (for vet certifications)
export const fileUploads = pgTable("file_uploads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  filename: text("filename").notNull(),
  mimetype: text("mimetype").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
  phoneNumber: true,
  region: true,
  associationName: true,
  vetType: true,
});

export const insertAmuDataSchema = createInsertSchema(amuData).pick({
  region: true,
  date: true,
  usage: true,
});

export const insertFileUploadSchema = createInsertSchema(fileUploads).pick({
  userId: true,
  filename: true,
  mimetype: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertAmuData = z.infer<typeof insertAmuDataSchema>;
export type AmuData = typeof amuData.$inferSelect;
export type InsertFileUpload = z.infer<typeof insertFileUploadSchema>;
export type FileUpload = typeof fileUploads.$inferSelect;

// Frontend-specific types
export type UserRole = 'farmer' | 'vet' | 'cooperative';
export type VetType = 'volunteer' | 'professional';

export interface LoginFormData {
  role: UserRole;
  phoneNumber?: string;
  otp?: string;
  vetType?: VetType;
  certification?: File;
  region?: string;
  associationName?: string;
}