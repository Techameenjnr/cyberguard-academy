import { relations } from "drizzle-orm/relations";
import { users, bookmarks, courses, labs, modules, labSubmissions, lessons, notes, userAchievements, achievements, userProgress } from "./schema";

export const bookmarksRelations = relations(bookmarks, ({one}) => ({
	user: one(users, {
		fields: [bookmarks.userId],
		references: [users.id]
	}),
	course: one(courses, {
		fields: [bookmarks.courseId],
		references: [courses.id]
	}),
	lab: one(labs, {
		fields: [bookmarks.labId],
		references: [labs.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	bookmarks: many(bookmarks),
	labSubmissions: many(labSubmissions),
	notes: many(notes),
	userAchievements: many(userAchievements),
	userProgresses: many(userProgress),
}));

export const coursesRelations = relations(courses, ({many}) => ({
	bookmarks: many(bookmarks),
	labs: many(labs),
	modules: many(modules),
	notes: many(notes),
	userProgresses: many(userProgress),
}));

export const labsRelations = relations(labs, ({one, many}) => ({
	bookmarks: many(bookmarks),
	course: one(courses, {
		fields: [labs.courseId],
		references: [courses.id]
	}),
	module: one(modules, {
		fields: [labs.moduleId],
		references: [modules.id]
	}),
	labSubmissions: many(labSubmissions),
	notes: many(notes),
	userProgresses: many(userProgress),
}));

export const modulesRelations = relations(modules, ({one, many}) => ({
	labs: many(labs),
	course: one(courses, {
		fields: [modules.courseId],
		references: [courses.id]
	}),
	lessons: many(lessons),
}));

export const labSubmissionsRelations = relations(labSubmissions, ({one}) => ({
	user: one(users, {
		fields: [labSubmissions.userId],
		references: [users.id]
	}),
	lab: one(labs, {
		fields: [labSubmissions.labId],
		references: [labs.id]
	}),
}));

export const lessonsRelations = relations(lessons, ({one, many}) => ({
	module: one(modules, {
		fields: [lessons.moduleId],
		references: [modules.id]
	}),
	userProgresses: many(userProgress),
}));

export const notesRelations = relations(notes, ({one}) => ({
	user: one(users, {
		fields: [notes.userId],
		references: [users.id]
	}),
	course: one(courses, {
		fields: [notes.courseId],
		references: [courses.id]
	}),
	lab: one(labs, {
		fields: [notes.labId],
		references: [labs.id]
	}),
}));

export const userAchievementsRelations = relations(userAchievements, ({one}) => ({
	user: one(users, {
		fields: [userAchievements.userId],
		references: [users.id]
	}),
	achievement: one(achievements, {
		fields: [userAchievements.achievementId],
		references: [achievements.id]
	}),
}));

export const achievementsRelations = relations(achievements, ({many}) => ({
	userAchievements: many(userAchievements),
}));

export const userProgressRelations = relations(userProgress, ({one}) => ({
	user: one(users, {
		fields: [userProgress.userId],
		references: [users.id]
	}),
	course: one(courses, {
		fields: [userProgress.courseId],
		references: [courses.id]
	}),
	lesson: one(lessons, {
		fields: [userProgress.lessonId],
		references: [lessons.id]
	}),
	lab: one(labs, {
		fields: [userProgress.labId],
		references: [labs.id]
	}),
}));