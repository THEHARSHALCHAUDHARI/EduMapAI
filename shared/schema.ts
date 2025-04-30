import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users Table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email"),
  createdAt: timestamp("created_at").defaultNow(),
  lastLogin: timestamp("last_login"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
});

// Educational Content Structure Tables
export const boards = pgTable("boards", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
});

export const insertBoardSchema = createInsertSchema(boards).pick({
  name: true,
  description: true,
});

export const mediums = pgTable("mediums", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  boardId: integer("board_id").notNull(),
});

export const insertMediumSchema = createInsertSchema(mediums).pick({
  name: true,
  boardId: true,
});

export const standards = pgTable("standards", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  boardId: integer("board_id").notNull(),
  mediumId: integer("medium_id").notNull(),
});

export const insertStandardSchema = createInsertSchema(standards).pick({
  name: true,
  description: true,
  boardId: true,
  mediumId: true,
});

export const semesters = pgTable("semesters", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  standardId: integer("standard_id").notNull(),
});

export const insertSemesterSchema = createInsertSchema(semesters).pick({
  name: true,
  standardId: true,
});

export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  standardId: integer("standard_id").notNull(),
  semesterId: integer("semester_id"),
  iconClass: text("icon_class"),
  color: text("color"),
});

export const insertSubjectSchema = createInsertSchema(subjects).pick({
  name: true,
  description: true,
  standardId: true,
  semesterId: true,
  iconClass: true,
  color: true,
});

export const chapters = pgTable("chapters", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  subjectId: integer("subject_id").notNull(),
  orderIndex: integer("order_index").notNull(),
});

export const insertChapterSchema = createInsertSchema(chapters).pick({
  title: true,
  description: true,
  subjectId: true,
  orderIndex: true,
});

// Content Types
export const contentTypes = pgTable("content_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  iconClass: text("icon_class"),
});

export const insertContentTypeSchema = createInsertSchema(contentTypes).pick({
  name: true,
  description: true,
  iconClass: true,
});

// Content Items
export const contentItems = pgTable("content_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(), // notes, videos, mcqs, past_papers, formulas, diagrams
  content: text("content").notNull(),
  chapterId: integer("chapter_id").notNull(),
  orderIndex: integer("order_index").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertContentItemSchema = createInsertSchema(contentItems).pick({
  title: true,
  type: true,
  content: true,
  chapterId: true,
  orderIndex: true,
});

// User Progress and Learning
export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  contentItemId: integer("content_item_id").notNull(),
  completed: boolean("completed").default(false),
  timeSpentSeconds: integer("time_spent_seconds").default(0),
  lastInteraction: timestamp("last_interaction").defaultNow(),
  masteryLevel: integer("mastery_level").default(0), // 0-100
});

export const insertUserProgressSchema = createInsertSchema(userProgress).pick({
  userId: true,
  contentItemId: true,
  completed: true,
  timeSpentSeconds: true,
  masteryLevel: true,
});

// User Learning Patterns
export const userLearningPatterns = pgTable("user_learning_patterns", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  contentItemId: integer("content_item_id").notNull(),
  interactionType: text("interaction_type").notNull(), // view, skip, pause, redo
  timestamp: timestamp("timestamp").defaultNow(),
  metadata: jsonb("metadata"), // For storing additional data like pause duration, etc.
});

export const insertUserLearningPatternSchema = createInsertSchema(userLearningPatterns).pick({
  userId: true,
  contentItemId: true,
  interactionType: true,
  metadata: true,
});

// Exams
export const exams = pgTable("exams", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  date: timestamp("date").notNull(),
  userId: integer("user_id").notNull(),
  subjectIds: text("subject_ids").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertExamSchema = createInsertSchema(exams).pick({
  title: true,
  description: true,
  date: true,
  userId: true,
  subjectIds: true,
});

// Study Plans
export const studyPlans = pgTable("study_plans", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  examId: integer("exam_id"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertStudyPlanSchema = createInsertSchema(studyPlans).pick({
  userId: true,
  title: true,
  description: true,
  examId: true,
  startDate: true,
  endDate: true,
});

// Study Plan Tasks
export const studyPlanTasks = pgTable("study_plan_tasks", {
  id: serial("id").primaryKey(),
  studyPlanId: integer("study_plan_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  contentItemId: integer("content_item_id"),
  dueDate: timestamp("due_date").notNull(),
  estimatedTimeMinutes: integer("estimated_time_minutes").notNull(),
  completed: boolean("completed").default(false),
  priority: text("priority").notNull(), // high, medium, low
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertStudyPlanTaskSchema = createInsertSchema(studyPlanTasks).pick({
  studyPlanId: true,
  title: true,
  description: true,
  contentItemId: true,
  dueDate: true,
  estimatedTimeMinutes: true,
  priority: true,
});

// AI Recommendations
export const aiRecommendations = pgTable("ai_recommendations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  contentItemId: integer("content_item_id").notNull(),
  reason: text("reason").notNull(),
  importance: integer("importance").notNull(), // 0-100
  createdAt: timestamp("created_at").defaultNow(),
  viewed: boolean("viewed").default(false),
  applied: boolean("applied").default(false),
});

export const insertAiRecommendationSchema = createInsertSchema(aiRecommendations).pick({
  userId: true,
  contentItemId: true,
  reason: true,
  importance: true,
});

// Define the export types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertBoard = z.infer<typeof insertBoardSchema>;
export type Board = typeof boards.$inferSelect;

export type InsertMedium = z.infer<typeof insertMediumSchema>;
export type Medium = typeof mediums.$inferSelect;

export type InsertStandard = z.infer<typeof insertStandardSchema>;
export type Standard = typeof standards.$inferSelect;

export type InsertSemester = z.infer<typeof insertSemesterSchema>;
export type Semester = typeof semesters.$inferSelect;

export type InsertSubject = z.infer<typeof insertSubjectSchema>;
export type Subject = typeof subjects.$inferSelect;

export type InsertChapter = z.infer<typeof insertChapterSchema>;
export type Chapter = typeof chapters.$inferSelect;

export type InsertContentType = z.infer<typeof insertContentTypeSchema>;
export type ContentType = typeof contentTypes.$inferSelect;

export type InsertContentItem = z.infer<typeof insertContentItemSchema>;
export type ContentItem = typeof contentItems.$inferSelect;

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

export type InsertUserLearningPattern = z.infer<typeof insertUserLearningPatternSchema>;
export type UserLearningPattern = typeof userLearningPatterns.$inferSelect;

export type InsertExam = z.infer<typeof insertExamSchema>;
export type Exam = typeof exams.$inferSelect;

export type InsertStudyPlan = z.infer<typeof insertStudyPlanSchema>;
export type StudyPlan = typeof studyPlans.$inferSelect;

export type InsertStudyPlanTask = z.infer<typeof insertStudyPlanTaskSchema>;
export type StudyPlanTask = typeof studyPlanTasks.$inferSelect;

export type InsertAiRecommendation = z.infer<typeof insertAiRecommendationSchema>;
export type AiRecommendation = typeof aiRecommendations.$inferSelect;
