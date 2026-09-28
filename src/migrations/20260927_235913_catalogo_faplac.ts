import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "materiales" ADD COLUMN "linea" varchar;
  ALTER TABLE "materiales" ADD COLUMN "resistente_humedad" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "materiales" DROP COLUMN "linea";
  ALTER TABLE "materiales" DROP COLUMN "resistente_humedad";`)
}
