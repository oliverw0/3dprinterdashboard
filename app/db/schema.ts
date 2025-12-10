import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';
import { uuid, boolean, jsonb, inet } from 'drizzle-orm/pg-core';


export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email'),
  password: text('password'),
  name: text('name'),
  created_at: timestamp('created_at').defaultNow(),
});


export const printers = pgTable('printers', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  ipaddr: inet('ipaddr'),
  api_key: text('api_key'),
  printer_uuid: uuid('printer_uuid'),
  model: text('model'),
  serial_number: text('serial_number'),
  is_active: boolean('is_active').default(true),
  is_online: boolean('is_online').default(false),
  details: jsonb('details').default({}),
  last_seen_at: timestamp('last_seen_at', { withTimezone: true }),
  created_at: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updated_at: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});
