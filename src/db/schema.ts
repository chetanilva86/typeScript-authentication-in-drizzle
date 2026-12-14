
import { timestamp } from "drizzle-orm/cockroach-core";
import { date } from "drizzle-orm/mssql-core";
import { integer, pgTable, varchar,uuid ,text} from "drizzle-orm/pg-core";


export const UsersTable = pgTable('user',{
    id:uuid("id").primaryKey().defaultRandom(),
    firstName: varchar("first_name",{ length:45}).notNull(),
    lastName: varchar("last_name",{ length:45}),
    email: varchar("email",{ length:322}).notNull().unique(),

    password:varchar("passwrod",{length:66}) ,
    salt:text('salt'),

    createAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').$onUpdate(()=> new Date())

})