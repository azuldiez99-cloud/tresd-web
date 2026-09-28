import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "materiales_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "lineas_material" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"nombre" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"bajada" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "materiales" ALTER COLUMN "imagen_textura_id" DROP NOT NULL;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "lineas_material_id" integer;
  ALTER TABLE "materiales_texts" ADD CONSTRAINT "materiales_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "materiales_texts_order_parent" ON "materiales_texts" USING btree ("order","parent_id");
  CREATE INDEX "lineas_material__order_idx" ON "lineas_material" USING btree ("_order");
  CREATE UNIQUE INDEX "lineas_material_slug_idx" ON "lineas_material" USING btree ("slug");
  CREATE INDEX "lineas_material_updated_at_idx" ON "lineas_material" USING btree ("updated_at");
  CREATE INDEX "lineas_material_created_at_idx" ON "lineas_material" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lineas_material_fk" FOREIGN KEY ("lineas_material_id") REFERENCES "public"."lineas_material"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_lineas_material_id_idx" ON "payload_locked_documents_rels" USING btree ("lineas_material_id");
  ALTER TABLE "materiales" DROP COLUMN "linea";
   ALTER TABLE "materiales" ADD COLUMN "linea_id" integer;
  ALTER TABLE "materiales" ADD CONSTRAINT "materiales_linea_id_lineas_material_id_fk" FOREIGN KEY ("linea_id") REFERENCES "public"."lineas_material"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "materiales_linea_idx" ON "materiales" USING btree ("linea_id");
   ALTER TABLE "contacto" ALTER COLUMN "mensajes_whats_app_material" SET DEFAULT 'Hola, quiero consultar por la placa {nombre} – Línea {linea}';
  ALTER TABLE "ajustes" ALTER COLUMN "plantilla_catalogo_cta_consulta" SET DEFAULT 'Consultar por esta placa';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contacto" ALTER COLUMN "mensajes_whats_app_material" SET DEFAULT 'Hola TRES D, quiero consultar por el material {nombre}.';
  ALTER TABLE "ajustes" ALTER COLUMN "plantilla_catalogo_cta_consulta" SET DEFAULT 'Consultá por este material';
   ALTER TABLE "materiales" DROP CONSTRAINT "materiales_linea_id_lineas_material_id_fk";
  
  DROP INDEX "materiales_linea_idx";
  ALTER TABLE "materiales" DROP COLUMN "linea_id";
   ALTER TABLE "materiales_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "lineas_material" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "materiales_texts" CASCADE;
  DROP TABLE "lineas_material" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_lineas_material_fk";
  
  DROP INDEX "payload_locked_documents_rels_lineas_material_id_idx";
  ALTER TABLE "materiales" ALTER COLUMN "imagen_textura_id" SET NOT NULL;
  ALTER TABLE "materiales" ADD COLUMN "linea" varchar;
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "lineas_material_id";`)
}
