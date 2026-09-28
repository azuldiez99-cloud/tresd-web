import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "materiales_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"materiales_id" integer
  );
  
  ALTER TABLE "ajustes" ADD COLUMN "plantilla_catalogo_rotulo_combinaciones" varchar DEFAULT 'Combina con' NOT NULL;
  ALTER TABLE "materiales_rels" ADD CONSTRAINT "materiales_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materiales_rels" ADD CONSTRAINT "materiales_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "materiales_rels_order_idx" ON "materiales_rels" USING btree ("order");
  CREATE INDEX "materiales_rels_parent_idx" ON "materiales_rels" USING btree ("parent_id");
  CREATE INDEX "materiales_rels_path_idx" ON "materiales_rels" USING btree ("path");
  CREATE INDEX "materiales_rels_materiales_id_idx" ON "materiales_rels" USING btree ("materiales_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "materiales_rels" CASCADE;
  ALTER TABLE "ajustes" DROP COLUMN "plantilla_catalogo_rotulo_combinaciones";`)
}
