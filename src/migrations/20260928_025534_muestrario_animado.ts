import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_paginas_blocks_muestrario_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_muestrario_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_muestrario_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_muestrario_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_muestrario_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_muestrario_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_muestrario_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_muestrario_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_muestrario_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_muestrario_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_muestrario_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_muestrario_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_muestrario_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_muestrario_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_muestrario_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_muestrario_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TABLE "paginas_blocks_muestrario" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_muestrario_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"datos" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_muestrario_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_muestrario_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_muestrario_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_muestrario" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_muestrario_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"datos" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_muestrario_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_muestrario_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_muestrario_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_muestrario" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_muestrario_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"datos" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_muestrario_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_muestrario_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_muestrario_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_muestrario" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_muestrario_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"datos" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_muestrario_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_muestrario_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_muestrario_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "paginas_blocks_muestrario" ADD CONSTRAINT "paginas_blocks_muestrario_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_muestrario" ADD CONSTRAINT "_paginas_v_blocks_muestrario_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_muestrario" ADD CONSTRAINT "home_blocks_muestrario_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_muestrario" ADD CONSTRAINT "_home_v_blocks_muestrario_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "paginas_blocks_muestrario_order_idx" ON "paginas_blocks_muestrario" USING btree ("_order");
  CREATE INDEX "paginas_blocks_muestrario_parent_id_idx" ON "paginas_blocks_muestrario" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_muestrario_path_idx" ON "paginas_blocks_muestrario" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_muestrario_order_idx" ON "_paginas_v_blocks_muestrario" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_muestrario_parent_id_idx" ON "_paginas_v_blocks_muestrario" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_muestrario_path_idx" ON "_paginas_v_blocks_muestrario" USING btree ("_path");
  CREATE INDEX "home_blocks_muestrario_order_idx" ON "home_blocks_muestrario" USING btree ("_order");
  CREATE INDEX "home_blocks_muestrario_parent_id_idx" ON "home_blocks_muestrario" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_muestrario_path_idx" ON "home_blocks_muestrario" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_muestrario_order_idx" ON "_home_v_blocks_muestrario" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_muestrario_parent_id_idx" ON "_home_v_blocks_muestrario" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_muestrario_path_idx" ON "_home_v_blocks_muestrario" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "paginas_blocks_muestrario" CASCADE;
  DROP TABLE "_paginas_v_blocks_muestrario" CASCADE;
  DROP TABLE "home_blocks_muestrario" CASCADE;
  DROP TABLE "_home_v_blocks_muestrario" CASCADE;
  DROP TYPE "public"."enum_paginas_blocks_muestrario_tema";
  DROP TYPE "public"."enum_paginas_blocks_muestrario_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_muestrario_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_muestrario_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_muestrario_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_muestrario_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_muestrario_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_muestrario_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_muestrario_tema";
  DROP TYPE "public"."enum_home_blocks_muestrario_cta_accion";
  DROP TYPE "public"."enum_home_blocks_muestrario_cta_variante";
  DROP TYPE "public"."enum_home_blocks_muestrario_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_muestrario_tema";
  DROP TYPE "public"."enum__home_v_blocks_muestrario_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_muestrario_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_muestrario_cta_link_tipo";`)
}
