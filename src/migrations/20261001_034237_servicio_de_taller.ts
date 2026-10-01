import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_paginas_blocks_formulario_taller_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_despiece_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_acceso_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_acceso_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_acceso_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_cta_encabezado_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_cta_encabezado_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_cta_encabezado_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_formulario_taller_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_despiece_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_acceso_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_acceso_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_acceso_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_version_cta_encabezado_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_version_cta_encabezado_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_version_cta_encabezado_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_consultas_taller_entrega" AS ENUM('retiro', 'envio');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_acceso_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_acceso_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_acceso_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_acceso_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_acceso_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_acceso_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  ALTER TYPE "public"."enum_consultas_tipo" ADD VALUE 'taller' BEFORE 'otra';
  CREATE TABLE "paginas_blocks_formulario_taller" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_formulario_taller_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"que_sigue" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_despiece_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"detalle" varchar
  );
  
  CREATE TABLE "paginas_blocks_despiece_ejemplo_filas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pieza" varchar,
  	"medidas" varchar,
  	"cantidad" numeric,
  	"canto" varchar
  );
  
  CREATE TABLE "paginas_blocks_despiece" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_despiece_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"ejemplo_titulo" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_formulario_taller" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_formulario_taller_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"que_sigue" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_despiece_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"detalle" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_despiece_ejemplo_filas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pieza" varchar,
  	"medidas" varchar,
  	"cantidad" numeric,
  	"canto" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_despiece" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_despiece_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"ejemplo_titulo" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_texto" varchar;
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_label" varchar;
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_accion" "enum_paginas_blocks_fabricacion_acceso_cta_accion" DEFAULT 'link';
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_variante" "enum_paginas_blocks_fabricacion_acceso_cta_variante" DEFAULT 'primario';
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_link_tipo" "enum_paginas_blocks_fabricacion_acceso_cta_link_tipo" DEFAULT 'interno';
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_link_nueva_pestana" boolean DEFAULT false;
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_link_ruta" varchar;
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_link_url" varchar;
  ALTER TABLE "paginas_blocks_fabricacion" ADD COLUMN "acceso_cta_id_tracking" varchar;
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_label" varchar;
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_accion" "enum_paginas_cta_encabezado_accion" DEFAULT 'link';
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_variante" "enum_paginas_cta_encabezado_variante" DEFAULT 'primario';
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_link_tipo" "enum_paginas_cta_encabezado_link_tipo" DEFAULT 'interno';
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_link_nueva_pestana" boolean DEFAULT false;
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_link_ruta" varchar;
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_link_url" varchar;
  ALTER TABLE "paginas" ADD COLUMN "cta_encabezado_id_tracking" varchar;
  ALTER TABLE "paginas" ADD COLUMN "whatsapp_encabezado" boolean DEFAULT false;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_texto" varchar;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_label" varchar;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_accion" "enum__paginas_v_blocks_fabricacion_acceso_cta_accion" DEFAULT 'link';
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_variante" "enum__paginas_v_blocks_fabricacion_acceso_cta_variante" DEFAULT 'primario';
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_tipo" "enum__paginas_v_blocks_fabricacion_acceso_cta_link_tipo" DEFAULT 'interno';
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_nueva_pestana" boolean DEFAULT false;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_ruta" varchar;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_url" varchar;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD COLUMN "acceso_cta_id_tracking" varchar;
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_label" varchar;
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_accion" "enum__paginas_v_version_cta_encabezado_accion" DEFAULT 'link';
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_variante" "enum__paginas_v_version_cta_encabezado_variante" DEFAULT 'primario';
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_link_tipo" "enum__paginas_v_version_cta_encabezado_link_tipo" DEFAULT 'interno';
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_link_nueva_pestana" boolean DEFAULT false;
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_link_ruta" varchar;
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_link_url" varchar;
  ALTER TABLE "_paginas_v" ADD COLUMN "version_cta_encabezado_id_tracking" varchar;
  ALTER TABLE "_paginas_v" ADD COLUMN "version_whatsapp_encabezado" boolean DEFAULT false;
  ALTER TABLE "consultas" ADD COLUMN "taller_cantidad_placas" numeric;
  ALTER TABLE "consultas" ADD COLUMN "taller_pegado_de_canto" boolean;
  ALTER TABLE "consultas" ADD COLUMN "taller_perforado" boolean;
  ALTER TABLE "consultas" ADD COLUMN "taller_mecanizado" boolean;
  ALTER TABLE "consultas" ADD COLUMN "taller_entrega" "enum_consultas_taller_entrega";
  ALTER TABLE "consultas" ADD COLUMN "taller_plazo" varchar;
  ALTER TABLE "consultas_rels" ADD COLUMN "materiales_id" integer;
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_texto" varchar;
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_label" varchar;
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_accion" "enum_home_blocks_fabricacion_acceso_cta_accion" DEFAULT 'link';
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_variante" "enum_home_blocks_fabricacion_acceso_cta_variante" DEFAULT 'primario';
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_link_tipo" "enum_home_blocks_fabricacion_acceso_cta_link_tipo" DEFAULT 'interno';
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_link_nueva_pestana" boolean DEFAULT false;
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_link_ruta" varchar;
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_link_url" varchar;
  ALTER TABLE "home_blocks_fabricacion" ADD COLUMN "acceso_cta_id_tracking" varchar;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_texto" varchar;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_label" varchar;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_accion" "enum__home_v_blocks_fabricacion_acceso_cta_accion" DEFAULT 'link';
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_variante" "enum__home_v_blocks_fabricacion_acceso_cta_variante" DEFAULT 'primario';
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_tipo" "enum__home_v_blocks_fabricacion_acceso_cta_link_tipo" DEFAULT 'interno';
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_nueva_pestana" boolean DEFAULT false;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_ruta" varchar;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_link_url" varchar;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD COLUMN "acceso_cta_id_tracking" varchar;
  ALTER TABLE "contacto" ADD COLUMN "mensajes_whats_app_taller" varchar DEFAULT 'Hola TRES D, quiero consultar por el servicio de taller.';
  ALTER TABLE "ajustes" ADD COLUMN "plantilla_catalogo_cta_corte" varchar DEFAULT 'Pedir corte en este material';
  ALTER TABLE "paginas_blocks_formulario_taller" ADD CONSTRAINT "paginas_blocks_formulario_taller_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_despiece_items" ADD CONSTRAINT "paginas_blocks_despiece_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas_blocks_despiece"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_despiece_ejemplo_filas" ADD CONSTRAINT "paginas_blocks_despiece_ejemplo_filas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas_blocks_despiece"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_despiece" ADD CONSTRAINT "paginas_blocks_despiece_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_formulario_taller" ADD CONSTRAINT "_paginas_v_blocks_formulario_taller_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_despiece_items" ADD CONSTRAINT "_paginas_v_blocks_despiece_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v_blocks_despiece"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_despiece_ejemplo_filas" ADD CONSTRAINT "_paginas_v_blocks_despiece_ejemplo_filas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v_blocks_despiece"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_despiece" ADD CONSTRAINT "_paginas_v_blocks_despiece_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "paginas_blocks_formulario_taller_order_idx" ON "paginas_blocks_formulario_taller" USING btree ("_order");
  CREATE INDEX "paginas_blocks_formulario_taller_parent_id_idx" ON "paginas_blocks_formulario_taller" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_formulario_taller_path_idx" ON "paginas_blocks_formulario_taller" USING btree ("_path");
  CREATE INDEX "paginas_blocks_despiece_items_order_idx" ON "paginas_blocks_despiece_items" USING btree ("_order");
  CREATE INDEX "paginas_blocks_despiece_items_parent_id_idx" ON "paginas_blocks_despiece_items" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_despiece_ejemplo_filas_order_idx" ON "paginas_blocks_despiece_ejemplo_filas" USING btree ("_order");
  CREATE INDEX "paginas_blocks_despiece_ejemplo_filas_parent_id_idx" ON "paginas_blocks_despiece_ejemplo_filas" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_despiece_order_idx" ON "paginas_blocks_despiece" USING btree ("_order");
  CREATE INDEX "paginas_blocks_despiece_parent_id_idx" ON "paginas_blocks_despiece" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_despiece_path_idx" ON "paginas_blocks_despiece" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_formulario_taller_order_idx" ON "_paginas_v_blocks_formulario_taller" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_formulario_taller_parent_id_idx" ON "_paginas_v_blocks_formulario_taller" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_formulario_taller_path_idx" ON "_paginas_v_blocks_formulario_taller" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_despiece_items_order_idx" ON "_paginas_v_blocks_despiece_items" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_despiece_items_parent_id_idx" ON "_paginas_v_blocks_despiece_items" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_despiece_ejemplo_filas_order_idx" ON "_paginas_v_blocks_despiece_ejemplo_filas" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_despiece_ejemplo_filas_parent_id_idx" ON "_paginas_v_blocks_despiece_ejemplo_filas" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_despiece_order_idx" ON "_paginas_v_blocks_despiece" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_despiece_parent_id_idx" ON "_paginas_v_blocks_despiece" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_despiece_path_idx" ON "_paginas_v_blocks_despiece" USING btree ("_path");
  ALTER TABLE "consultas_rels" ADD CONSTRAINT "consultas_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "consultas_rels_materiales_id_idx" ON "consultas_rels" USING btree ("materiales_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "paginas_blocks_formulario_taller" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "paginas_blocks_despiece_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "paginas_blocks_despiece_ejemplo_filas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "paginas_blocks_despiece" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_paginas_v_blocks_formulario_taller" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_paginas_v_blocks_despiece_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_paginas_v_blocks_despiece_ejemplo_filas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_paginas_v_blocks_despiece" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "paginas_blocks_formulario_taller" CASCADE;
  DROP TABLE "paginas_blocks_despiece_items" CASCADE;
  DROP TABLE "paginas_blocks_despiece_ejemplo_filas" CASCADE;
  DROP TABLE "paginas_blocks_despiece" CASCADE;
  DROP TABLE "_paginas_v_blocks_formulario_taller" CASCADE;
  DROP TABLE "_paginas_v_blocks_despiece_items" CASCADE;
  DROP TABLE "_paginas_v_blocks_despiece_ejemplo_filas" CASCADE;
  DROP TABLE "_paginas_v_blocks_despiece" CASCADE;
  ALTER TABLE "consultas_rels" DROP CONSTRAINT "consultas_rels_materiales_fk";
  
  ALTER TABLE "consultas" ALTER COLUMN "tipo" SET DATA TYPE text;
  ALTER TABLE "consultas" ALTER COLUMN "tipo" SET DEFAULT 'particular'::text;
  DROP TYPE "public"."enum_consultas_tipo";
  CREATE TYPE "public"."enum_consultas_tipo" AS ENUM('particular', 'profesional', 'obra', 'otra');
  ALTER TABLE "consultas" ALTER COLUMN "tipo" SET DEFAULT 'particular'::"public"."enum_consultas_tipo";
  ALTER TABLE "consultas" ALTER COLUMN "tipo" SET DATA TYPE "public"."enum_consultas_tipo" USING "tipo"::"public"."enum_consultas_tipo";
  DROP INDEX "consultas_rels_materiales_id_idx";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_texto";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_label";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_accion";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_variante";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_link_tipo";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_link_nueva_pestana";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_link_ruta";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_link_url";
  ALTER TABLE "paginas_blocks_fabricacion" DROP COLUMN "acceso_cta_id_tracking";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_label";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_accion";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_variante";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_link_tipo";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_link_nueva_pestana";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_link_ruta";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_link_url";
  ALTER TABLE "paginas" DROP COLUMN "cta_encabezado_id_tracking";
  ALTER TABLE "paginas" DROP COLUMN "whatsapp_encabezado";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_texto";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_label";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_accion";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_variante";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_tipo";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_nueva_pestana";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_ruta";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_url";
  ALTER TABLE "_paginas_v_blocks_fabricacion" DROP COLUMN "acceso_cta_id_tracking";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_label";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_accion";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_variante";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_link_tipo";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_link_nueva_pestana";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_link_ruta";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_link_url";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_cta_encabezado_id_tracking";
  ALTER TABLE "_paginas_v" DROP COLUMN "version_whatsapp_encabezado";
  ALTER TABLE "consultas" DROP COLUMN "taller_cantidad_placas";
  ALTER TABLE "consultas" DROP COLUMN "taller_pegado_de_canto";
  ALTER TABLE "consultas" DROP COLUMN "taller_perforado";
  ALTER TABLE "consultas" DROP COLUMN "taller_mecanizado";
  ALTER TABLE "consultas" DROP COLUMN "taller_entrega";
  ALTER TABLE "consultas" DROP COLUMN "taller_plazo";
  ALTER TABLE "consultas_rels" DROP COLUMN "materiales_id";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_texto";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_label";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_accion";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_variante";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_link_tipo";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_link_nueva_pestana";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_link_ruta";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_link_url";
  ALTER TABLE "home_blocks_fabricacion" DROP COLUMN "acceso_cta_id_tracking";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_texto";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_label";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_accion";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_variante";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_tipo";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_nueva_pestana";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_ruta";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_link_url";
  ALTER TABLE "_home_v_blocks_fabricacion" DROP COLUMN "acceso_cta_id_tracking";
  ALTER TABLE "contacto" DROP COLUMN "mensajes_whats_app_taller";
  ALTER TABLE "ajustes" DROP COLUMN "plantilla_catalogo_cta_corte";
  DROP TYPE "public"."enum_paginas_blocks_formulario_taller_tema";
  DROP TYPE "public"."enum_paginas_blocks_despiece_tema";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_acceso_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_acceso_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_acceso_cta_link_tipo";
  DROP TYPE "public"."enum_paginas_cta_encabezado_accion";
  DROP TYPE "public"."enum_paginas_cta_encabezado_variante";
  DROP TYPE "public"."enum_paginas_cta_encabezado_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_formulario_taller_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_despiece_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_acceso_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_acceso_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_acceso_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_version_cta_encabezado_accion";
  DROP TYPE "public"."enum__paginas_v_version_cta_encabezado_variante";
  DROP TYPE "public"."enum__paginas_v_version_cta_encabezado_link_tipo";
  DROP TYPE "public"."enum_consultas_taller_entrega";
  DROP TYPE "public"."enum_home_blocks_fabricacion_acceso_cta_accion";
  DROP TYPE "public"."enum_home_blocks_fabricacion_acceso_cta_variante";
  DROP TYPE "public"."enum_home_blocks_fabricacion_acceso_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_acceso_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_acceso_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_acceso_cta_link_tipo";`)
}
