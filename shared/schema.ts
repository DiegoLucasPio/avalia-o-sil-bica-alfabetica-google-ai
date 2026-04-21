import { pgTable, text, integer, jsonb, date, timestamp } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const assessments = pgTable('assessments', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  student_name: text('student_name').notNull(),
  school_unit: text('school_unit').notNull(),
  teacher_name: text('teacher_name').notNull(),
  assessment_date: date('assessment_date').notNull().default(sql`CURRENT_DATE`),
  assessment_type: text('assessment_type').default('initial'),
  created_at: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updated_at: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export const assessment_responses = pgTable('assessment_responses', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  assessment_id: text('assessment_id').references(() => assessments.id, { onDelete: 'cascade' }),
  question_number: integer('question_number').notNull(),
  response_data: jsonb('response_data').default({}),
  observations: text('observations').default(''),
  created_at: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updated_at: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export type Assessment = typeof assessments.$inferSelect;
export type AssessmentResponse = typeof assessment_responses.$inferSelect;
