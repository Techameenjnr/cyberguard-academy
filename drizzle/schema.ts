import { pgTable, serial, text, real, unique, varchar, integer, timestamp, foreignKey, boolean, jsonb, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const difficulty = pgEnum("difficulty", ['beginner', 'intermediate', 'advanced'])
export const labType = pgEnum("lab_type", ['guided', 'challenge', 'sandbox', 'ctf'])


export const playingWithNeon = pgTable("playing_with_neon", {
	id: serial().primaryKey().notNull(),
	name: text().notNull(),
	value: real(),
});

export const users = pgTable("users", {
	id: serial().primaryKey().notNull(),
	email: varchar({ length: 255 }).notNull(),
	name: varchar({ length: 255 }).notNull(),
	passwordHash: text("password_hash").notNull(),
	avatar: varchar({ length: 500 }),
	bio: text(),
	xp: integer().default(0).notNull(),
	level: integer().default(1).notNull(),
	streak: integer().default(0).notNull(),
	role: varchar({ length: 50 }).default('student').notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("users_email_unique").on(table.email),
]);

export const bookmarks = pgTable("bookmarks", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	courseId: integer("course_id"),
	labId: integer("lab_id"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "bookmarks_user_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.courseId],
			foreignColumns: [courses.id],
			name: "bookmarks_course_id_courses_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.labId],
			foreignColumns: [labs.id],
			name: "bookmarks_lab_id_labs_id_fk"
		}).onDelete("cascade"),
]);

export const courses = pgTable("courses", {
	id: serial().primaryKey().notNull(),
	title: varchar({ length: 500 }).notNull(),
	slug: varchar({ length: 500 }).notNull(),
	description: text().notNull(),
	longDescription: text("long_description"),
	icon: varchar({ length: 100 }),
	difficulty: difficulty().default('beginner').notNull(),
	category: varchar({ length: 200 }).notNull(),
	estimatedHours: integer("estimated_hours").default(5).notNull(),
	labPercentage: integer("lab_percentage").default(80).notNull(),
	prerequisites: text(),
	published: boolean().default(true).notNull(),
	orderIndex: integer("order_index").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("courses_slug_unique").on(table.slug),
]);

export const labs = pgTable("labs", {
	id: serial().primaryKey().notNull(),
	courseId: integer("course_id").notNull(),
	moduleId: integer("module_id"),
	title: varchar({ length: 500 }).notNull(),
	slug: varchar({ length: 500 }).notNull(),
	description: text().notNull(),
	instructions: text().notNull(),
	labType: labType("lab_type").default('guided').notNull(),
	difficulty: difficulty().default('beginner').notNull(),
	xpReward: integer("xp_reward").default(50).notNull(),
	estimatedMinutes: integer("estimated_minutes").default(30).notNull(),
	hints: jsonb(),
	objectives: jsonb(),
	tools: jsonb(),
	flag: varchar({ length: 500 }),
	published: boolean().default(true).notNull(),
	orderIndex: integer("order_index").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.courseId],
			foreignColumns: [courses.id],
			name: "labs_course_id_courses_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.moduleId],
			foreignColumns: [modules.id],
			name: "labs_module_id_modules_id_fk"
		}).onDelete("set null"),
	unique("labs_slug_unique").on(table.slug),
]);

export const labSubmissions = pgTable("lab_submissions", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	labId: integer("lab_id").notNull(),
	answer: text(),
	correct: boolean().default(false).notNull(),
	xpAwarded: integer("xp_awarded").default(0).notNull(),
	submittedAt: timestamp("submitted_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "lab_submissions_user_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.labId],
			foreignColumns: [labs.id],
			name: "lab_submissions_lab_id_labs_id_fk"
		}).onDelete("cascade"),
]);

export const modules = pgTable("modules", {
	id: serial().primaryKey().notNull(),
	courseId: integer("course_id").notNull(),
	title: varchar({ length: 500 }).notNull(),
	description: text(),
	orderIndex: integer("order_index").default(0).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.courseId],
			foreignColumns: [courses.id],
			name: "modules_course_id_courses_id_fk"
		}).onDelete("cascade"),
]);

export const lessons = pgTable("lessons", {
	id: serial().primaryKey().notNull(),
	moduleId: integer("module_id").notNull(),
	title: varchar({ length: 500 }).notNull(),
	content: text().notNull(),
	type: varchar({ length: 50 }).default('theory').notNull(),
	orderIndex: integer("order_index").default(0).notNull(),
	xpReward: integer("xp_reward").default(10).notNull(),
	estimatedMinutes: integer("estimated_minutes").default(15).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.moduleId],
			foreignColumns: [modules.id],
			name: "lessons_module_id_modules_id_fk"
		}).onDelete("cascade"),
]);

export const notes = pgTable("notes", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	courseId: integer("course_id"),
	labId: integer("lab_id"),
	title: varchar({ length: 500 }).notNull(),
	content: text().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "notes_user_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.courseId],
			foreignColumns: [courses.id],
			name: "notes_course_id_courses_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.labId],
			foreignColumns: [labs.id],
			name: "notes_lab_id_labs_id_fk"
		}).onDelete("cascade"),
]);

export const userAchievements = pgTable("user_achievements", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	achievementId: integer("achievement_id").notNull(),
	earnedAt: timestamp("earned_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "user_achievements_user_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.achievementId],
			foreignColumns: [achievements.id],
			name: "user_achievements_achievement_id_achievements_id_fk"
		}).onDelete("cascade"),
]);

export const achievements = pgTable("achievements", {
	id: serial().primaryKey().notNull(),
	title: varchar({ length: 255 }).notNull(),
	description: text().notNull(),
	icon: varchar({ length: 100 }).notNull(),
	xpReward: integer("xp_reward").default(100).notNull(),
	criteria: text().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const userProgress = pgTable("user_progress", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	courseId: integer("course_id").notNull(),
	lessonId: integer("lesson_id"),
	labId: integer("lab_id"),
	completed: boolean().default(false).notNull(),
	score: integer(),
	timeSpent: integer("time_spent").default(0),
	completedAt: timestamp("completed_at", { mode: 'string' }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "user_progress_user_id_users_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.courseId],
			foreignColumns: [courses.id],
			name: "user_progress_course_id_courses_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.lessonId],
			foreignColumns: [lessons.id],
			name: "user_progress_lesson_id_lessons_id_fk"
		}).onDelete("set null"),
	foreignKey({
			columns: [table.labId],
			foreignColumns: [labs.id],
			name: "user_progress_lab_id_labs_id_fk"
		}).onDelete("set null"),
]);
