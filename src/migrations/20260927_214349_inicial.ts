import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_paginas_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum_paginas_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_faq_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_que_fab_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_que_fab_tarjeta_obras_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_que_fab_tarjeta_obras_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_que_fab_tarjeta_obras_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_que_fab_variante" AS ENUM('mosaico', 'tira');
  CREATE TYPE "public"."enum_que_fab_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_que_fab_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_que_fab_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_blocks_quienes_somos_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_quienes_somos_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_quienes_somos_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_quienes_somos_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_destacado_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_destacado_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_destacado_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_destacado_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_destacado_cta_secundario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_destacado_cta_secundario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_destacado_cta_secundario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_blocks_proceso_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_materiales_adelanto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_materiales_adelanto_seleccion" AS ENUM('destacados', 'manual');
  CREATE TYPE "public"."enum_paginas_blocks_materiales_adelanto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_materiales_adelanto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_materiales_adelanto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_blocks_formulario_obra_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_fabricacion_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_blocks_zona_trabajo_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_zona_trabajo_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_zona_trabajo_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_zona_trabajo_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_blocks_contacto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_contacto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_contacto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_contacto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_blocks_cta_presupuesto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_paginas_blocks_cta_presupuesto_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_paginas_blocks_cta_presupuesto_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_paginas_blocks_cta_presupuesto_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_paginas_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__paginas_v_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum__paginas_v_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__faq_v_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__que_fab_v_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__que_fab_v_tarjeta_obras_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__que_fab_v_tarjeta_obras_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__que_fab_v_tarjeta_obras_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__que_fab_v_variante" AS ENUM('mosaico', 'tira');
  CREATE TYPE "public"."enum__que_fab_v_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__que_fab_v_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__que_fab_v_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_quienes_somos_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_quienes_somos_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_quienes_somos_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_quienes_somos_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__destacado_v_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__destacado_v_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__destacado_v_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__destacado_v_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__destacado_v_cta_secundario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__destacado_v_cta_secundario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__destacado_v_cta_secundario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_proceso_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_seleccion" AS ENUM('destacados', 'manual');
  CREATE TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_formulario_obra_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_fabricacion_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_zona_trabajo_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_zona_trabajo_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_zona_trabajo_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_zona_trabajo_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_contacto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_contacto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_contacto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_contacto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__paginas_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_tipologias_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_tipologias_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_tipologias_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_tipologias_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_tipologias_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_tipologias_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum_tipologias_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_tipologias_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_tipologias_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_tipologias_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_tipologias_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_tipologias_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_tipologias_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__tipologias_v_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__tipologias_v_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__tipologias_v_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__tipologias_v_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__tipologias_v_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__tipologias_v_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum__tipologias_v_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__tipologias_v_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__tipologias_v_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__tipologias_v_version_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__tipologias_v_version_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__tipologias_v_version_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__tipologias_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_proyectos_galeria_ambiente" AS ENUM('cocina', 'living', 'dormitorio', 'placard', 'bano', 'oficina', 'detalle', 'terminacion', 'instalacion', 'resultado');
  CREATE TYPE "public"."enum_proyectos_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_proyectos_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_proyectos_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_proyectos_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_proyectos_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_proyectos_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum_proyectos_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_proyectos_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_proyectos_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_proyectos_tipo" AS ENUM('vivienda', 'multi-unidad', 'oficina', 'comercial');
  CREATE TYPE "public"."enum_proyectos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__proyectos_v_version_galeria_ambiente" AS ENUM('cocina', 'living', 'dormitorio', 'placard', 'bano', 'oficina', 'detalle', 'terminacion', 'instalacion', 'resultado');
  CREATE TYPE "public"."enum__proyectos_v_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__proyectos_v_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__proyectos_v_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__proyectos_v_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__proyectos_v_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__proyectos_v_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum__proyectos_v_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__proyectos_v_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__proyectos_v_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__proyectos_v_version_tipo" AS ENUM('vivienda', 'multi-unidad', 'oficina', 'comercial');
  CREATE TYPE "public"."enum__proyectos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_guias_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__guias_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_materiales_tono" AS ENUM('claro', 'medio', 'oscuro');
  CREATE TYPE "public"."enum_consultas_tipo" AS ENUM('particular', 'profesional', 'obra', 'otra');
  CREATE TYPE "public"."enum_consultas_estado" AS ENUM('nueva', 'en-curso', 'presupuestada', 'cerrada');
  CREATE TYPE "public"."enum_consultas_obra_etapa" AS ENUM('proyecto', 'construccion', 'terminacion');
  CREATE TYPE "public"."enum_media_tipo_origen" AS ENUM('foto-real', 'generada', 'render', 'stock', 'grafica');
  CREATE TYPE "public"."enum_productos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__productos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_rol" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_home_blocks_hero_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_hero_tono_header" AS ENUM('claro', 'oscuro');
  CREATE TYPE "public"."enum_home_blocks_hero_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_hero_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_hero_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_hero_acceso_b2_b_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_hero_acceso_b2_b_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_hero_acceso_b2_b_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_quienes_somos_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_quienes_somos_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_quienes_somos_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_quienes_somos_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_servicios_items_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_servicios_items_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_servicios_items_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_servicios_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_experiencia_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_experiencia_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_experiencia_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_experiencia_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_tarjeta_obras_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_tarjeta_obras_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_tarjeta_obras_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_variante" AS ENUM('mosaico', 'tira');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_que_fabricamos_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_materiales_adelanto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_materiales_adelanto_seleccion" AS ENUM('destacados', 'manual');
  CREATE TYPE "public"."enum_home_blocks_materiales_adelanto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_materiales_adelanto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_materiales_adelanto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_fabricacion_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_proceso_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_cta_secundario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_cta_secundario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_proyecto_destacado_cta_secundario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_cta_presupuesto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_cta_presupuesto_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_cta_presupuesto_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_cta_presupuesto_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_contacto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_contacto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_contacto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_contacto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum_home_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum_home_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_home_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_home_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_blocks_hero_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_hero_tono_header" AS ENUM('claro', 'oscuro');
  CREATE TYPE "public"."enum__home_v_blocks_hero_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_hero_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_hero_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_hero_acceso_b2_b_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_hero_acceso_b2_b_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_hero_acceso_b2_b_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_quienes_somos_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_quienes_somos_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_quienes_somos_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_quienes_somos_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_servicios_items_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_servicios_items_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_servicios_items_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_servicios_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_experiencia_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_experiencia_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_experiencia_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_experiencia_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_variante" AS ENUM('mosaico', 'tira');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_que_fabricamos_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_materiales_adelanto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_materiales_adelanto_seleccion" AS ENUM('destacados', 'manual');
  CREATE TYPE "public"."enum__home_v_blocks_materiales_adelanto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_materiales_adelanto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_materiales_adelanto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_fabricacion_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_proceso_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_secundario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_secundario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_secundario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_cta_presupuesto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_cta_presupuesto_cta_primario_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_cta_presupuesto_cta_primario_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_cta_presupuesto_cta_primario_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_contacto_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_contacto_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_contacto_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_contacto_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_blocks_texto_rico_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_galeria_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_cita_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_imagen_completa_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_split_tema" AS ENUM('crema', 'lino', 'carbon', 'nogal', 'cobre');
  CREATE TYPE "public"."enum__home_v_blocks_split_imagen_a" AS ENUM('derecha', 'izquierda');
  CREATE TYPE "public"."enum__home_v_blocks_split_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum__home_v_blocks_split_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum__home_v_blocks_split_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contacto_zona_trabajo_provincia" AS ENUM('neuquen', 'rio-negro');
  CREATE TYPE "public"."enum_contacto_redes_red" AS ENUM('instagram', 'facebook', 'linkedin', 'youtube', 'tiktok');
  CREATE TYPE "public"."enum_navegacion_items_hijos_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_navegacion_items_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_navegacion_cta_header_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_navegacion_cta_header_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_navegacion_cta_header_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_footer_columnas_links_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_footer_links_legales_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TYPE "public"."enum_footer_cta_accion" AS ENUM('link', 'presupuesto', 'whatsapp');
  CREATE TYPE "public"."enum_footer_cta_variante" AS ENUM('primario', 'secundario');
  CREATE TYPE "public"."enum_footer_cta_link_tipo" AS ENUM('interno', 'ruta', 'externo');
  CREATE TABLE "paginas_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum_paginas_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "faq_preguntas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pregunta" varchar,
  	"respuesta" varchar
  );
  
  CREATE TABLE "faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_faq_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "que_fab" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_que_fab_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"tarjeta_obras_titulo" varchar,
  	"tarjeta_obras_imagen_id" integer,
  	"tarjeta_obras_cta_label" varchar,
  	"tarjeta_obras_cta_accion" "enum_que_fab_tarjeta_obras_cta_accion" DEFAULT 'link',
  	"tarjeta_obras_cta_variante" "enum_que_fab_tarjeta_obras_cta_variante" DEFAULT 'primario',
  	"tarjeta_obras_cta_link_tipo" "enum_que_fab_tarjeta_obras_cta_link_tipo" DEFAULT 'interno',
  	"tarjeta_obras_cta_link_nueva_pestana" boolean DEFAULT false,
  	"tarjeta_obras_cta_link_ruta" varchar,
  	"tarjeta_obras_cta_link_url" varchar,
  	"tarjeta_obras_cta_id_tracking" varchar,
  	"variante" "enum_que_fab_variante" DEFAULT 'mosaico',
  	"cta_label" varchar,
  	"cta_accion" "enum_que_fab_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_que_fab_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_que_fab_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_quienes_somos_puntos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar
  );
  
  CREATE TABLE "paginas_blocks_quienes_somos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_quienes_somos_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_quienes_somos_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_quienes_somos_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_quienes_somos_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "destacado" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_destacado_tema" DEFAULT 'carbon',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"proyecto_id" integer,
  	"titular" varchar,
  	"bajada" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum_destacado_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum_destacado_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum_destacado_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"cta_secundario_label" varchar,
  	"cta_secundario_accion" "enum_destacado_cta_secundario_accion" DEFAULT 'link',
  	"cta_secundario_variante" "enum_destacado_cta_secundario_variante" DEFAULT 'primario',
  	"cta_secundario_link_tipo" "enum_destacado_cta_secundario_link_tipo" DEFAULT 'interno',
  	"cta_secundario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_secundario_link_ruta" varchar,
  	"cta_secundario_link_url" varchar,
  	"cta_secundario_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_proceso_pasos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"imagen_id" integer
  );
  
  CREATE TABLE "paginas_blocks_proceso" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_proceso_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_materiales_adelanto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_materiales_adelanto_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"seleccion" "enum_paginas_blocks_materiales_adelanto_seleccion" DEFAULT 'destacados',
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_materiales_adelanto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_materiales_adelanto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_materiales_adelanto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_formulario_obra" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_formulario_obra_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_fabricacion_capacidades" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"frase" varchar,
  	"imagen_id" integer
  );
  
  CREATE TABLE "paginas_blocks_fabricacion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_fabricacion_tema" DEFAULT 'nogal',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"video_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_fabricacion_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_fabricacion_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_fabricacion_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_zona_trabajo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_zona_trabajo_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_zona_trabajo_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_zona_trabajo_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_zona_trabajo_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_contacto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_contacto_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_paginas_blocks_contacto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_paginas_blocks_contacto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_paginas_blocks_contacto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"mostrar_datos" boolean DEFAULT true,
  	"mostrar_mapa" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_cta_presupuesto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_paginas_blocks_cta_presupuesto_tema" DEFAULT 'cobre',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum_paginas_blocks_cta_presupuesto_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum_paginas_blocks_cta_presupuesto_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum_paginas_blocks_cta_presupuesto_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"mostrar_whats_app" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"slug" varchar,
  	"bajada" varchar,
  	"es_placeholder" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_indexar" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_paginas_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "paginas_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "_paginas_v_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum__paginas_v_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_faq_v_preguntas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pregunta" varchar,
  	"respuesta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_faq_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__faq_v_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_que_fab_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__que_fab_v_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"tarjeta_obras_titulo" varchar,
  	"tarjeta_obras_imagen_id" integer,
  	"tarjeta_obras_cta_label" varchar,
  	"tarjeta_obras_cta_accion" "enum__que_fab_v_tarjeta_obras_cta_accion" DEFAULT 'link',
  	"tarjeta_obras_cta_variante" "enum__que_fab_v_tarjeta_obras_cta_variante" DEFAULT 'primario',
  	"tarjeta_obras_cta_link_tipo" "enum__que_fab_v_tarjeta_obras_cta_link_tipo" DEFAULT 'interno',
  	"tarjeta_obras_cta_link_nueva_pestana" boolean DEFAULT false,
  	"tarjeta_obras_cta_link_ruta" varchar,
  	"tarjeta_obras_cta_link_url" varchar,
  	"tarjeta_obras_cta_id_tracking" varchar,
  	"variante" "enum__que_fab_v_variante" DEFAULT 'mosaico',
  	"cta_label" varchar,
  	"cta_accion" "enum__que_fab_v_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__que_fab_v_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__que_fab_v_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_quienes_somos_puntos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_quienes_somos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_quienes_somos_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_quienes_somos_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_quienes_somos_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_quienes_somos_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_destacado_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__destacado_v_tema" DEFAULT 'carbon',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"proyecto_id" integer,
  	"titular" varchar,
  	"bajada" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum__destacado_v_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum__destacado_v_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum__destacado_v_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"cta_secundario_label" varchar,
  	"cta_secundario_accion" "enum__destacado_v_cta_secundario_accion" DEFAULT 'link',
  	"cta_secundario_variante" "enum__destacado_v_cta_secundario_variante" DEFAULT 'primario',
  	"cta_secundario_link_tipo" "enum__destacado_v_cta_secundario_link_tipo" DEFAULT 'interno',
  	"cta_secundario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_secundario_link_ruta" varchar,
  	"cta_secundario_link_url" varchar,
  	"cta_secundario_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_proceso_pasos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"imagen_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_proceso" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_proceso_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_materiales_adelanto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_materiales_adelanto_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"seleccion" "enum__paginas_v_blocks_materiales_adelanto_seleccion" DEFAULT 'destacados',
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_materiales_adelanto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_materiales_adelanto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_materiales_adelanto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_formulario_obra" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_formulario_obra_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_fabricacion_capacidades" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"frase" varchar,
  	"imagen_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_fabricacion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_fabricacion_tema" DEFAULT 'nogal',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"video_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_fabricacion_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_fabricacion_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_fabricacion_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_zona_trabajo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_zona_trabajo_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_zona_trabajo_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_zona_trabajo_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_zona_trabajo_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_contacto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_contacto_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__paginas_v_blocks_contacto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__paginas_v_blocks_contacto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__paginas_v_blocks_contacto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"mostrar_datos" boolean DEFAULT true,
  	"mostrar_mapa" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_cta_presupuesto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__paginas_v_blocks_cta_presupuesto_tema" DEFAULT 'cobre',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum__paginas_v_blocks_cta_presupuesto_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum__paginas_v_blocks_cta_presupuesto_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum__paginas_v_blocks_cta_presupuesto_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"mostrar_whats_app" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titulo" varchar,
  	"version_slug" varchar,
  	"version_bajada" varchar,
  	"version_es_placeholder" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_indexar" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__paginas_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_paginas_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "tipologias_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_tipologias_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "tipologias_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_tipologias_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tipologias_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_tipologias_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tipologias_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_tipologias_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tipologias_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_tipologias_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum_tipologias_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum_tipologias_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_tipologias_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_tipologias_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tipologias_preguntas_frecuentes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pregunta" varchar,
  	"respuesta" varchar
  );
  
  CREATE TABLE "tipologias" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"nombre" varchar,
  	"slug" varchar,
  	"titular" varchar,
  	"resumen" varchar,
  	"imagen_portada_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum_tipologias_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_tipologias_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_tipologias_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"mensaje_whats_app" varchar,
  	"es_placeholder" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_indexar" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_tipologias_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "tipologias_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "_tipologias_v_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__tipologias_v_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tipologias_v_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__tipologias_v_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tipologias_v_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__tipologias_v_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tipologias_v_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__tipologias_v_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tipologias_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__tipologias_v_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum__tipologias_v_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum__tipologias_v_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__tipologias_v_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__tipologias_v_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tipologias_v_version_preguntas_frecuentes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pregunta" varchar,
  	"respuesta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tipologias_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_nombre" varchar,
  	"version_slug" varchar,
  	"version_titular" varchar,
  	"version_resumen" varchar,
  	"version_imagen_portada_id" integer,
  	"version_cta_label" varchar,
  	"version_cta_accion" "enum__tipologias_v_version_cta_accion" DEFAULT 'link',
  	"version_cta_variante" "enum__tipologias_v_version_cta_variante" DEFAULT 'primario',
  	"version_cta_link_tipo" "enum__tipologias_v_version_cta_link_tipo" DEFAULT 'interno',
  	"version_cta_link_nueva_pestana" boolean DEFAULT false,
  	"version_cta_link_ruta" varchar,
  	"version_cta_link_url" varchar,
  	"version_cta_id_tracking" varchar,
  	"version_mensaje_whats_app" varchar,
  	"version_es_placeholder" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_indexar" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__tipologias_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_tipologias_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "proyectos_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"imagen_id" integer,
  	"ambiente" "enum_proyectos_galeria_ambiente",
  	"caption" varchar
  );
  
  CREATE TABLE "proyectos_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_proyectos_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "proyectos_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_proyectos_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proyectos_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_proyectos_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proyectos_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_proyectos_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proyectos_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_proyectos_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum_proyectos_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum_proyectos_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_proyectos_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_proyectos_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "proyectos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"titulo" varchar,
  	"slug" varchar,
  	"tipo" "enum_proyectos_tipo",
  	"unidades" numeric,
  	"anio" numeric,
  	"ubicacion" varchar,
  	"alcance" varchar,
  	"cliente" varchar,
  	"cliente_autorizado" boolean DEFAULT false,
  	"es_conceptual" boolean DEFAULT false,
  	"resumen" varchar,
  	"portada_id" integer,
  	"video_url" varchar,
  	"video_poster_id" integer,
  	"destacado" boolean DEFAULT false,
  	"es_placeholder" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_indexar" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_proyectos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "proyectos_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "_proyectos_v_version_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"imagen_id" integer,
  	"ambiente" "enum__proyectos_v_version_galeria_ambiente",
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_proyectos_v_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__proyectos_v_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_proyectos_v_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__proyectos_v_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_proyectos_v_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__proyectos_v_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_proyectos_v_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__proyectos_v_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_proyectos_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__proyectos_v_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum__proyectos_v_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum__proyectos_v_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__proyectos_v_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__proyectos_v_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_proyectos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_titulo" varchar,
  	"version_slug" varchar,
  	"version_tipo" "enum__proyectos_v_version_tipo",
  	"version_unidades" numeric,
  	"version_anio" numeric,
  	"version_ubicacion" varchar,
  	"version_alcance" varchar,
  	"version_cliente" varchar,
  	"version_cliente_autorizado" boolean DEFAULT false,
  	"version_es_conceptual" boolean DEFAULT false,
  	"version_resumen" varchar,
  	"version_portada_id" integer,
  	"version_video_url" varchar,
  	"version_video_poster_id" integer,
  	"version_destacado" boolean DEFAULT false,
  	"version_es_placeholder" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_indexar" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__proyectos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_proyectos_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "guias_blocks_guia_texto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"contenido" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "guias_blocks_guia_medidas_filas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"concepto" varchar,
  	"medida" varchar
  );
  
  CREATE TABLE "guias_blocks_guia_medidas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titular" varchar,
  	"nota" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guias_blocks_guia_imagen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guias_preguntas_frecuentes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pregunta" varchar,
  	"respuesta" varchar
  );
  
  CREATE TABLE "guias" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"titulo" varchar,
  	"slug" varchar,
  	"resumen" varchar,
  	"portada_id" integer,
  	"fecha_revision" timestamp(3) with time zone,
  	"es_placeholder" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_indexar" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_guias_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "guias_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tipologias_id" integer
  );
  
  CREATE TABLE "_guias_v_blocks_guia_texto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"contenido" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guias_v_blocks_guia_medidas_filas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"concepto" varchar,
  	"medida" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guias_v_blocks_guia_medidas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titular" varchar,
  	"nota" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guias_v_blocks_guia_imagen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guias_v_version_preguntas_frecuentes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pregunta" varchar,
  	"respuesta" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guias_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_titulo" varchar,
  	"version_slug" varchar,
  	"version_resumen" varchar,
  	"version_portada_id" integer,
  	"version_fecha_revision" timestamp(3) with time zone,
  	"version_es_placeholder" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_indexar" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__guias_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_guias_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tipologias_id" integer
  );
  
  CREATE TABLE "testimonios" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"texto" varchar NOT NULL,
  	"autor" varchar NOT NULL,
  	"rol_empresa" varchar,
  	"proyecto_id" integer,
  	"autorizado" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "materiales_espesores" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mm" numeric NOT NULL
  );
  
  CREATE TABLE "materiales" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"nombre" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"codigo" varchar,
  	"marca" varchar,
  	"familia_id" integer NOT NULL,
  	"tono" "enum_materiales_tono" NOT NULL,
  	"acabado_id" integer,
  	"imagen_textura_id" integer NOT NULL,
  	"imagen_ambiente_id" integer,
  	"descripcion" varchar,
  	"color_referencia" varchar,
  	"formato" varchar,
  	"disponible" boolean DEFAULT true,
  	"destacado" boolean DEFAULT false,
  	"notas" varchar,
  	"es_placeholder" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categorias_material" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"nombre" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"descripcion" varchar,
  	"imagen_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "acabados_material" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"nombre" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "consultas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tipo" "enum_consultas_tipo" DEFAULT 'particular' NOT NULL,
  	"estado" "enum_consultas_estado" DEFAULT 'nueva' NOT NULL,
  	"nombre" varchar NOT NULL,
  	"empresa" varchar,
  	"telefono" varchar,
  	"email" varchar,
  	"localidad" varchar,
  	"otro_mueble" boolean DEFAULT false,
  	"mensaje" varchar,
  	"obra_unidades" numeric,
  	"obra_etapa" "enum_consultas_obra_etapa",
  	"obra_plazo_estimado" varchar,
  	"obra_tipologias_por_unidad" varchar,
  	"notas_internas" varchar,
  	"origen" varchar,
  	"utm_source" varchar,
  	"utm_medium" varchar,
  	"utm_campaign" varchar,
  	"utm_term" varchar,
  	"utm_content" varchar,
  	"consentimiento_aceptado" boolean,
  	"consentimiento_fecha" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "consultas_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tipologias_id" integer,
  	"adjuntos_consultas_id" integer
  );
  
  CREATE TABLE "adjuntos_consultas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"tipo_origen" "enum_media_tipo_origen" NOT NULL,
  	"caption" varchar,
  	"credito" varchar,
  	"es_placeholder" boolean DEFAULT false,
  	"blur_data_u_r_l" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_w480_url" varchar,
  	"sizes_w480_width" numeric,
  	"sizes_w480_height" numeric,
  	"sizes_w480_mime_type" varchar,
  	"sizes_w480_filesize" numeric,
  	"sizes_w480_filename" varchar,
  	"sizes_w768_url" varchar,
  	"sizes_w768_width" numeric,
  	"sizes_w768_height" numeric,
  	"sizes_w768_mime_type" varchar,
  	"sizes_w768_filesize" numeric,
  	"sizes_w768_filename" varchar,
  	"sizes_w1080_url" varchar,
  	"sizes_w1080_width" numeric,
  	"sizes_w1080_height" numeric,
  	"sizes_w1080_mime_type" varchar,
  	"sizes_w1080_filesize" numeric,
  	"sizes_w1080_filename" varchar,
  	"sizes_w1440_url" varchar,
  	"sizes_w1440_width" numeric,
  	"sizes_w1440_height" numeric,
  	"sizes_w1440_mime_type" varchar,
  	"sizes_w1440_filesize" numeric,
  	"sizes_w1440_filename" varchar,
  	"sizes_w1920_url" varchar,
  	"sizes_w1920_width" numeric,
  	"sizes_w1920_height" numeric,
  	"sizes_w1920_mime_type" varchar,
  	"sizes_w1920_filesize" numeric,
  	"sizes_w1920_filename" varchar,
  	"sizes_w2560_url" varchar,
  	"sizes_w2560_width" numeric,
  	"sizes_w2560_height" numeric,
  	"sizes_w2560_mime_type" varchar,
  	"sizes_w2560_filesize" numeric,
  	"sizes_w2560_filename" varchar
  );
  
  CREATE TABLE "productos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"slug" varchar,
  	"descripcion" varchar,
  	"medidas_ancho" numeric,
  	"medidas_alto" numeric,
  	"medidas_profundidad" numeric,
  	"precio" numeric,
  	"es_placeholder" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_productos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "productos_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "_productos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_nombre" varchar,
  	"version_slug" varchar,
  	"version_descripcion" varchar,
  	"version_medidas_ancho" numeric,
  	"version_medidas_alto" numeric,
  	"version_medidas_profundidad" numeric,
  	"version_precio" numeric,
  	"version_es_placeholder" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__productos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_productos_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"rol" "enum_users_rol" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"testimonios_id" integer,
  	"materiales_id" integer,
  	"categorias_material_id" integer,
  	"acabados_material_id" integer,
  	"consultas_id" integer,
  	"adjuntos_consultas_id" integer,
  	"media_id" integer,
  	"productos_id" integer,
  	"users_id" integer,
  	"redirects_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_hero_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"bajada" varchar,
  	"media_id" integer,
  	"tono_header" "enum_home_blocks_hero_tono_header" DEFAULT 'claro',
  	"poster_id" integer,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum_home_blocks_hero_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum_home_blocks_hero_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum_home_blocks_hero_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"acceso_b2_b_texto" varchar,
  	"acceso_b2_b_cta_label" varchar,
  	"acceso_b2_b_cta_accion" "enum_home_blocks_hero_acceso_b2_b_cta_accion" DEFAULT 'link',
  	"acceso_b2_b_cta_variante" "enum_home_blocks_hero_acceso_b2_b_cta_variante" DEFAULT 'primario',
  	"acceso_b2_b_cta_link_tipo" "enum_home_blocks_hero_acceso_b2_b_cta_link_tipo" DEFAULT 'interno',
  	"acceso_b2_b_cta_link_nueva_pestana" boolean DEFAULT false,
  	"acceso_b2_b_cta_link_ruta" varchar,
  	"acceso_b2_b_cta_link_url" varchar,
  	"acceso_b2_b_cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_quienes_somos_puntos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar
  );
  
  CREATE TABLE "home_blocks_quienes_somos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_quienes_somos_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_quienes_somos_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_quienes_somos_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_quienes_somos_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_servicios_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"imagen_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_servicios_items_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_servicios_items_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_servicios_items_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar
  );
  
  CREATE TABLE "home_blocks_servicios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_servicios_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_experiencia_cifras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"valor" varchar,
  	"descripcion" varchar
  );
  
  CREATE TABLE "home_blocks_experiencia" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_experiencia_tema" DEFAULT 'carbon',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_experiencia_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_experiencia_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_experiencia_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_que_fabricamos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_que_fabricamos_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"tarjeta_obras_titulo" varchar,
  	"tarjeta_obras_imagen_id" integer,
  	"tarjeta_obras_cta_label" varchar,
  	"tarjeta_obras_cta_accion" "enum_home_blocks_que_fabricamos_tarjeta_obras_cta_accion" DEFAULT 'link',
  	"tarjeta_obras_cta_variante" "enum_home_blocks_que_fabricamos_tarjeta_obras_cta_variante" DEFAULT 'primario',
  	"tarjeta_obras_cta_link_tipo" "enum_home_blocks_que_fabricamos_tarjeta_obras_cta_link_tipo" DEFAULT 'interno',
  	"tarjeta_obras_cta_link_nueva_pestana" boolean DEFAULT false,
  	"tarjeta_obras_cta_link_ruta" varchar,
  	"tarjeta_obras_cta_link_url" varchar,
  	"tarjeta_obras_cta_id_tracking" varchar,
  	"variante" "enum_home_blocks_que_fabricamos_variante" DEFAULT 'mosaico',
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_que_fabricamos_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_que_fabricamos_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_que_fabricamos_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_materiales_adelanto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_materiales_adelanto_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"seleccion" "enum_home_blocks_materiales_adelanto_seleccion" DEFAULT 'destacados',
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_materiales_adelanto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_materiales_adelanto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_materiales_adelanto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_fabricacion_capacidades" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"frase" varchar,
  	"imagen_id" integer
  );
  
  CREATE TABLE "home_blocks_fabricacion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_fabricacion_tema" DEFAULT 'nogal',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"video_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_fabricacion_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_fabricacion_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_fabricacion_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_proceso_pasos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"imagen_id" integer
  );
  
  CREATE TABLE "home_blocks_proceso" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_proceso_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_proyecto_destacado" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_proyecto_destacado_tema" DEFAULT 'carbon',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"proyecto_id" integer,
  	"titular" varchar,
  	"bajada" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum_home_blocks_proyecto_destacado_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum_home_blocks_proyecto_destacado_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum_home_blocks_proyecto_destacado_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"cta_secundario_label" varchar,
  	"cta_secundario_accion" "enum_home_blocks_proyecto_destacado_cta_secundario_accion" DEFAULT 'link',
  	"cta_secundario_variante" "enum_home_blocks_proyecto_destacado_cta_secundario_variante" DEFAULT 'primario',
  	"cta_secundario_link_tipo" "enum_home_blocks_proyecto_destacado_cta_secundario_link_tipo" DEFAULT 'interno',
  	"cta_secundario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_secundario_link_ruta" varchar,
  	"cta_secundario_link_url" varchar,
  	"cta_secundario_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_cta_presupuesto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_cta_presupuesto_tema" DEFAULT 'cobre',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum_home_blocks_cta_presupuesto_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum_home_blocks_cta_presupuesto_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum_home_blocks_cta_presupuesto_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"mostrar_whats_app" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_contacto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_contacto_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_contacto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_contacto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_contacto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"mostrar_datos" boolean DEFAULT true,
  	"mostrar_mapa" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tema" "enum_home_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum_home_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum_home_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_home_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_home_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_indexar" boolean DEFAULT false,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"media_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "_home_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_hero_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"bajada" varchar,
  	"media_id" integer,
  	"tono_header" "enum__home_v_blocks_hero_tono_header" DEFAULT 'claro',
  	"poster_id" integer,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum__home_v_blocks_hero_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum__home_v_blocks_hero_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum__home_v_blocks_hero_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"acceso_b2_b_texto" varchar,
  	"acceso_b2_b_cta_label" varchar,
  	"acceso_b2_b_cta_accion" "enum__home_v_blocks_hero_acceso_b2_b_cta_accion" DEFAULT 'link',
  	"acceso_b2_b_cta_variante" "enum__home_v_blocks_hero_acceso_b2_b_cta_variante" DEFAULT 'primario',
  	"acceso_b2_b_cta_link_tipo" "enum__home_v_blocks_hero_acceso_b2_b_cta_link_tipo" DEFAULT 'interno',
  	"acceso_b2_b_cta_link_nueva_pestana" boolean DEFAULT false,
  	"acceso_b2_b_cta_link_ruta" varchar,
  	"acceso_b2_b_cta_link_url" varchar,
  	"acceso_b2_b_cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_quienes_somos_puntos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_quienes_somos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_quienes_somos_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_quienes_somos_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_quienes_somos_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_quienes_somos_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_servicios_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"imagen_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_servicios_items_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_servicios_items_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_servicios_items_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_servicios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_servicios_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_experiencia_cifras" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"valor" varchar,
  	"descripcion" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_experiencia" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_experiencia_tema" DEFAULT 'carbon',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_experiencia_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_experiencia_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_experiencia_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_que_fabricamos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_que_fabricamos_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"tarjeta_obras_titulo" varchar,
  	"tarjeta_obras_imagen_id" integer,
  	"tarjeta_obras_cta_label" varchar,
  	"tarjeta_obras_cta_accion" "enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_accion" DEFAULT 'link',
  	"tarjeta_obras_cta_variante" "enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_variante" DEFAULT 'primario',
  	"tarjeta_obras_cta_link_tipo" "enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_link_tipo" DEFAULT 'interno',
  	"tarjeta_obras_cta_link_nueva_pestana" boolean DEFAULT false,
  	"tarjeta_obras_cta_link_ruta" varchar,
  	"tarjeta_obras_cta_link_url" varchar,
  	"tarjeta_obras_cta_id_tracking" varchar,
  	"variante" "enum__home_v_blocks_que_fabricamos_variante" DEFAULT 'mosaico',
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_que_fabricamos_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_que_fabricamos_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_que_fabricamos_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_materiales_adelanto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_materiales_adelanto_tema" DEFAULT 'lino',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"seleccion" "enum__home_v_blocks_materiales_adelanto_seleccion" DEFAULT 'destacados',
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_materiales_adelanto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_materiales_adelanto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_materiales_adelanto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_fabricacion_capacidades" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar,
  	"frase" varchar,
  	"imagen_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_fabricacion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_fabricacion_tema" DEFAULT 'nogal',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"video_id" integer,
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_fabricacion_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_fabricacion_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_fabricacion_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_proceso_pasos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"frase" varchar,
  	"imagen_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_proceso" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_proceso_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_proyecto_destacado" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_proyecto_destacado_tema" DEFAULT 'carbon',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"proyecto_id" integer,
  	"titular" varchar,
  	"bajada" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum__home_v_blocks_proyecto_destacado_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum__home_v_blocks_proyecto_destacado_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum__home_v_blocks_proyecto_destacado_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"cta_secundario_label" varchar,
  	"cta_secundario_accion" "enum__home_v_blocks_proyecto_destacado_cta_secundario_accion" DEFAULT 'link',
  	"cta_secundario_variante" "enum__home_v_blocks_proyecto_destacado_cta_secundario_variante" DEFAULT 'primario',
  	"cta_secundario_link_tipo" "enum__home_v_blocks_proyecto_destacado_cta_secundario_link_tipo" DEFAULT 'interno',
  	"cta_secundario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_secundario_link_ruta" varchar,
  	"cta_secundario_link_url" varchar,
  	"cta_secundario_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_cta_presupuesto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_cta_presupuesto_tema" DEFAULT 'cobre',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" varchar,
  	"cta_primario_label" varchar,
  	"cta_primario_accion" "enum__home_v_blocks_cta_presupuesto_cta_primario_accion" DEFAULT 'link',
  	"cta_primario_variante" "enum__home_v_blocks_cta_presupuesto_cta_primario_variante" DEFAULT 'primario',
  	"cta_primario_link_tipo" "enum__home_v_blocks_cta_presupuesto_cta_primario_link_tipo" DEFAULT 'interno',
  	"cta_primario_link_nueva_pestana" boolean DEFAULT false,
  	"cta_primario_link_ruta" varchar,
  	"cta_primario_link_url" varchar,
  	"cta_primario_id_tracking" varchar,
  	"mostrar_whats_app" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_contacto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_contacto_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_contacto_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_contacto_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_contacto_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"mostrar_datos" boolean DEFAULT true,
  	"mostrar_mapa" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_texto_rico" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_texto_rico_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"contenido" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_galeria_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_cita" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_cita_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"frase" varchar,
  	"autor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_imagen_completa" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_imagen_completa_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"imagen_id" integer,
  	"epigrafe" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tema" "enum__home_v_blocks_split_tema" DEFAULT 'crema',
  	"id_ancla" varchar,
  	"oculto" boolean DEFAULT false,
  	"titular" varchar,
  	"texto" jsonb,
  	"imagen_id" integer,
  	"imagen_a" "enum__home_v_blocks_split_imagen_a" DEFAULT 'derecha',
  	"cta_label" varchar,
  	"cta_accion" "enum__home_v_blocks_split_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum__home_v_blocks_split_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum__home_v_blocks_split_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_indexar" boolean DEFAULT false,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_home_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer,
  	"media_id" integer,
  	"materiales_id" integer
  );
  
  CREATE TABLE "contacto_zona_trabajo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"localidad" varchar NOT NULL,
  	"provincia" "enum_contacto_zona_trabajo_provincia" NOT NULL
  );
  
  CREATE TABLE "contacto_redes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"red" "enum_contacto_redes_red" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "contacto" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"telefono_valor" varchar,
  	"telefono_confirmado" boolean DEFAULT false,
  	"whatsapp_valor" varchar,
  	"whatsapp_confirmado" boolean DEFAULT false,
  	"email_valor" varchar,
  	"email_confirmado" boolean DEFAULT false,
  	"direccion_valor" varchar,
  	"direccion_confirmado" boolean DEFAULT false,
  	"localidad_valor" varchar,
  	"localidad_confirmado" boolean DEFAULT false,
  	"provincia_valor" varchar,
  	"provincia_confirmado" boolean DEFAULT false,
  	"codigo_postal_valor" varchar,
  	"codigo_postal_confirmado" boolean DEFAULT false,
  	"horarios_valor" varchar,
  	"horarios_confirmado" boolean DEFAULT false,
  	"coordenadas_lat" numeric,
  	"coordenadas_lng" numeric,
  	"coordenadas_confirmado" boolean DEFAULT false,
  	"maps_url_valor" varchar,
  	"maps_url_confirmado" boolean DEFAULT false,
  	"mapa_imagen_id" integer,
  	"google_business_url_valor" varchar,
  	"google_business_url_confirmado" boolean DEFAULT false,
  	"zona_resumen" varchar,
  	"mensajes_whats_app_general" varchar DEFAULT 'Hola TRES D, quiero consultar por un proyecto de mobiliario.',
  	"mensajes_whats_app_tipologia" varchar DEFAULT 'Hola TRES D, quiero consultar por {tipologia} a medida.',
  	"mensajes_whats_app_material" varchar DEFAULT 'Hola TRES D, quiero consultar por el material {nombre}.',
  	"mensajes_whats_app_obra" varchar DEFAULT 'Hola TRES D, quiero cotizar mobiliario para una obra.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navegacion_items_hijos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_tipo" "enum_navegacion_items_hijos_link_tipo" DEFAULT 'interno',
  	"link_nueva_pestana" boolean DEFAULT false,
  	"link_ruta" varchar,
  	"link_url" varchar
  );
  
  CREATE TABLE "navegacion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_tipo" "enum_navegacion_items_link_tipo" DEFAULT 'interno',
  	"link_nueva_pestana" boolean DEFAULT false,
  	"link_ruta" varchar,
  	"link_url" varchar,
  	"solo_mobile" boolean DEFAULT false
  );
  
  CREATE TABLE "navegacion" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_header_label" varchar,
  	"cta_header_accion" "enum_navegacion_cta_header_accion" DEFAULT 'link',
  	"cta_header_variante" "enum_navegacion_cta_header_variante" DEFAULT 'primario',
  	"cta_header_link_tipo" "enum_navegacion_cta_header_link_tipo" DEFAULT 'interno',
  	"cta_header_link_nueva_pestana" boolean DEFAULT false,
  	"cta_header_link_ruta" varchar,
  	"cta_header_link_url" varchar,
  	"cta_header_id_tracking" varchar,
  	"cta_header_mobile" varchar DEFAULT 'Presupuesto',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navegacion_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer
  );
  
  CREATE TABLE "footer_columnas_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_tipo" "enum_footer_columnas_links_link_tipo" DEFAULT 'interno',
  	"link_nueva_pestana" boolean DEFAULT false,
  	"link_ruta" varchar,
  	"link_url" varchar
  );
  
  CREATE TABLE "footer_columnas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL
  );
  
  CREATE TABLE "footer_links_legales" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_tipo" "enum_footer_links_legales_link_tipo" DEFAULT 'interno',
  	"link_nueva_pestana" boolean DEFAULT false,
  	"link_ruta" varchar,
  	"link_url" varchar
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"frase" varchar,
  	"cta_label" varchar,
  	"cta_accion" "enum_footer_cta_accion" DEFAULT 'link',
  	"cta_variante" "enum_footer_cta_variante" DEFAULT 'primario',
  	"cta_link_tipo" "enum_footer_cta_link_tipo" DEFAULT 'interno',
  	"cta_link_nueva_pestana" boolean DEFAULT false,
  	"cta_link_ruta" varchar,
  	"cta_link_url" varchar,
  	"cta_id_tracking" varchar,
  	"texto_marca" varchar,
  	"mostrar_datos_contacto" boolean DEFAULT true,
  	"titulo_contacto" varchar DEFAULT 'Contacto',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"paginas_id" integer,
  	"tipologias_id" integer,
  	"proyectos_id" integer,
  	"guias_id" integer
  );
  
  CREATE TABLE "ajustes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre_sitio" varchar DEFAULT 'TRES D Amoblamientos',
  	"marca_logo_id" integer,
  	"marca_logo_sobre_oscuro_id" integer,
  	"seo_por_defecto_plantilla_titulo" varchar DEFAULT '%s · TRES D Amoblamientos',
  	"seo_por_defecto_descripcion" varchar,
  	"seo_por_defecto_imagen_o_g_id" integer,
  	"flags_mostrar_productos" boolean DEFAULT false,
  	"flags_mostrar_testimonios" boolean DEFAULT false,
  	"flags_mostrar_avisos_placeholder" boolean DEFAULT true,
  	"aviso_imagenes_ilustrativas" varchar DEFAULT 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
  	"plantilla_tipologia_titulo_galeria" varchar DEFAULT 'Qué resolvemos' NOT NULL,
  	"plantilla_tipologia_titulo_materiales" varchar DEFAULT 'Placas que funcionan acá' NOT NULL,
  	"plantilla_tipologia_link_materiales" varchar DEFAULT 'Explorá los materiales' NOT NULL,
  	"plantilla_tipologia_titulo_proceso" varchar DEFAULT 'Cómo trabajamos' NOT NULL,
  	"plantilla_tipologia_link_proceso" varchar DEFAULT 'Mirá el proceso completo' NOT NULL,
  	"plantilla_tipologia_titulo_proyectos" varchar DEFAULT 'Proyectos' NOT NULL,
  	"plantilla_tipologia_titulo_preguntas" varchar DEFAULT 'Preguntas frecuentes' NOT NULL,
  	"plantilla_tipologia_titulo_afines" varchar DEFAULT 'También fabricamos' NOT NULL,
  	"plantilla_tipologia_titulo_guias" varchar DEFAULT 'Para leer antes de decidir' NOT NULL,
  	"plantilla_tipologia_titulo_cierre" varchar DEFAULT '¿Lo hacemos? Contanos qué necesitás.' NOT NULL,
  	"plantilla_proyecto_titulo_galeria" varchar DEFAULT 'Ambiente por ambiente' NOT NULL,
  	"plantilla_proyecto_rotulo_siguiente" varchar DEFAULT 'Proyecto siguiente' NOT NULL,
  	"plantilla_proyecto_titulo_cierre" varchar DEFAULT '¿Tenés un proyecto parecido? Contanos qué necesitás.' NOT NULL,
  	"plantilla_proyecto_cta_cierre" varchar DEFAULT 'Pedí tu presupuesto' NOT NULL,
  	"plantilla_proyecto_titulo_cierre_obra" varchar DEFAULT '¿Tenés una obra de varias unidades? Cotizala con nosotros.' NOT NULL,
  	"plantilla_proyecto_cta_cierre_obra" varchar DEFAULT 'Cotizá una obra similar' NOT NULL,
  	"plantilla_guia_titulo_tipologias" varchar DEFAULT 'Lo fabricamos a tu medida' NOT NULL,
  	"plantilla_guia_titulo_otras" varchar DEFAULT 'Otras guías' NOT NULL,
  	"plantilla_guia_titulo_cierre" varchar DEFAULT '¿Ya tenés las medidas? Contanos qué necesitás.' NOT NULL,
  	"plantilla_guia_cta_cierre" varchar DEFAULT 'Pedí tu presupuesto' NOT NULL,
  	"pagina404_titular" varchar DEFAULT 'Esta página no existe, pero tu mueble sí puede.' NOT NULL,
  	"pagina404_texto" varchar DEFAULT 'Puede que el link esté viejo o mal escrito. Te dejamos por dónde seguir.',
  	"pagina404_cta_presupuesto" varchar DEFAULT 'Pedí tu presupuesto' NOT NULL,
  	"pagina404_cta_inicio" varchar DEFAULT 'Volvé al inicio' NOT NULL,
  	"pagina404_titulo_links" varchar DEFAULT 'Por dónde seguir' NOT NULL,
  	"plantilla_catalogo_cta_consulta" varchar DEFAULT 'Consultá por este material' NOT NULL,
  	"plantilla_catalogo_rotulo_usos" varchar DEFAULT 'Usala en' NOT NULL,
  	"textos_formulario_exito" varchar DEFAULT 'Recibimos tu consulta, {nombre}.',
  	"textos_formulario_que_sigue" varchar,
  	"textos_formulario_titulo_pasos" varchar DEFAULT 'Qué pasa después',
  	"textos_formulario_titulo_contacto" varchar DEFAULT '¿Preferís hablar?',
  	"textos_formulario_error" varchar DEFAULT 'No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp: no perdiste lo que escribiste.',
  	"textos_formulario_enviar_acuse" boolean DEFAULT false,
  	"textos_formulario_asunto_acuse" varchar DEFAULT 'Recibimos tu consulta',
  	"textos_formulario_texto_acuse" varchar,
  	"analytics_ga_id" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "paginas_blocks_texto_rico" ADD CONSTRAINT "paginas_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_galeria" ADD CONSTRAINT "paginas_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_cita" ADD CONSTRAINT "paginas_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_imagen_completa" ADD CONSTRAINT "paginas_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_imagen_completa" ADD CONSTRAINT "paginas_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_split" ADD CONSTRAINT "paginas_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_split" ADD CONSTRAINT "paginas_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faq_preguntas" ADD CONSTRAINT "faq_preguntas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faq" ADD CONSTRAINT "faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "que_fab" ADD CONSTRAINT "que_fab_tarjeta_obras_imagen_id_media_id_fk" FOREIGN KEY ("tarjeta_obras_imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "que_fab" ADD CONSTRAINT "que_fab_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_quienes_somos_puntos" ADD CONSTRAINT "paginas_blocks_quienes_somos_puntos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas_blocks_quienes_somos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_quienes_somos" ADD CONSTRAINT "paginas_blocks_quienes_somos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "destacado" ADD CONSTRAINT "destacado_proyecto_id_proyectos_id_fk" FOREIGN KEY ("proyecto_id") REFERENCES "public"."proyectos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "destacado" ADD CONSTRAINT "destacado_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_proceso_pasos" ADD CONSTRAINT "paginas_blocks_proceso_pasos_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_proceso_pasos" ADD CONSTRAINT "paginas_blocks_proceso_pasos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas_blocks_proceso"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_proceso" ADD CONSTRAINT "paginas_blocks_proceso_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_materiales_adelanto" ADD CONSTRAINT "paginas_blocks_materiales_adelanto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_formulario_obra" ADD CONSTRAINT "paginas_blocks_formulario_obra_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_fabricacion_capacidades" ADD CONSTRAINT "paginas_blocks_fabricacion_capacidades_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_fabricacion_capacidades" ADD CONSTRAINT "paginas_blocks_fabricacion_capacidades_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas_blocks_fabricacion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_fabricacion" ADD CONSTRAINT "paginas_blocks_fabricacion_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_fabricacion" ADD CONSTRAINT "paginas_blocks_fabricacion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_zona_trabajo" ADD CONSTRAINT "paginas_blocks_zona_trabajo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_contacto" ADD CONSTRAINT "paginas_blocks_contacto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_cta_presupuesto" ADD CONSTRAINT "paginas_blocks_cta_presupuesto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas" ADD CONSTRAINT "paginas_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_texto_rico" ADD CONSTRAINT "_paginas_v_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_galeria" ADD CONSTRAINT "_paginas_v_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_cita" ADD CONSTRAINT "_paginas_v_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_imagen_completa" ADD CONSTRAINT "_paginas_v_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_imagen_completa" ADD CONSTRAINT "_paginas_v_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_split" ADD CONSTRAINT "_paginas_v_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_split" ADD CONSTRAINT "_paginas_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faq_v_preguntas" ADD CONSTRAINT "_faq_v_preguntas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faq_v" ADD CONSTRAINT "_faq_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_que_fab_v" ADD CONSTRAINT "_que_fab_v_tarjeta_obras_imagen_id_media_id_fk" FOREIGN KEY ("tarjeta_obras_imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_que_fab_v" ADD CONSTRAINT "_que_fab_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_quienes_somos_puntos" ADD CONSTRAINT "_paginas_v_blocks_quienes_somos_puntos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v_blocks_quienes_somos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_quienes_somos" ADD CONSTRAINT "_paginas_v_blocks_quienes_somos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_destacado_v" ADD CONSTRAINT "_destacado_v_proyecto_id_proyectos_id_fk" FOREIGN KEY ("proyecto_id") REFERENCES "public"."proyectos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_destacado_v" ADD CONSTRAINT "_destacado_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_proceso_pasos" ADD CONSTRAINT "_paginas_v_blocks_proceso_pasos_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_proceso_pasos" ADD CONSTRAINT "_paginas_v_blocks_proceso_pasos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v_blocks_proceso"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_proceso" ADD CONSTRAINT "_paginas_v_blocks_proceso_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_materiales_adelanto" ADD CONSTRAINT "_paginas_v_blocks_materiales_adelanto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_formulario_obra" ADD CONSTRAINT "_paginas_v_blocks_formulario_obra_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_fabricacion_capacidades" ADD CONSTRAINT "_paginas_v_blocks_fabricacion_capacidades_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_fabricacion_capacidades" ADD CONSTRAINT "_paginas_v_blocks_fabricacion_capacidades_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v_blocks_fabricacion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD CONSTRAINT "_paginas_v_blocks_fabricacion_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_fabricacion" ADD CONSTRAINT "_paginas_v_blocks_fabricacion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_zona_trabajo" ADD CONSTRAINT "_paginas_v_blocks_zona_trabajo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_contacto" ADD CONSTRAINT "_paginas_v_blocks_contacto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_cta_presupuesto" ADD CONSTRAINT "_paginas_v_blocks_cta_presupuesto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v" ADD CONSTRAINT "_paginas_v_parent_id_paginas_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."paginas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v" ADD CONSTRAINT "_paginas_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_texto_rico" ADD CONSTRAINT "tipologias_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_galeria" ADD CONSTRAINT "tipologias_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_cita" ADD CONSTRAINT "tipologias_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_imagen_completa" ADD CONSTRAINT "tipologias_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_imagen_completa" ADD CONSTRAINT "tipologias_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_split" ADD CONSTRAINT "tipologias_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tipologias_blocks_split" ADD CONSTRAINT "tipologias_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_preguntas_frecuentes" ADD CONSTRAINT "tipologias_preguntas_frecuentes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias" ADD CONSTRAINT "tipologias_imagen_portada_id_media_id_fk" FOREIGN KEY ("imagen_portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tipologias" ADD CONSTRAINT "tipologias_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tipologias_rels" ADD CONSTRAINT "tipologias_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_texto_rico" ADD CONSTRAINT "_tipologias_v_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_galeria" ADD CONSTRAINT "_tipologias_v_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_cita" ADD CONSTRAINT "_tipologias_v_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_imagen_completa" ADD CONSTRAINT "_tipologias_v_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_imagen_completa" ADD CONSTRAINT "_tipologias_v_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_split" ADD CONSTRAINT "_tipologias_v_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tipologias_v_blocks_split" ADD CONSTRAINT "_tipologias_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_version_preguntas_frecuentes" ADD CONSTRAINT "_tipologias_v_version_preguntas_frecuentes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v" ADD CONSTRAINT "_tipologias_v_parent_id_tipologias_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tipologias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tipologias_v" ADD CONSTRAINT "_tipologias_v_version_imagen_portada_id_media_id_fk" FOREIGN KEY ("version_imagen_portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tipologias_v" ADD CONSTRAINT "_tipologias_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tipologias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tipologias_v_rels" ADD CONSTRAINT "_tipologias_v_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_galeria" ADD CONSTRAINT "proyectos_galeria_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proyectos_galeria" ADD CONSTRAINT "proyectos_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_texto_rico" ADD CONSTRAINT "proyectos_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_galeria" ADD CONSTRAINT "proyectos_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_cita" ADD CONSTRAINT "proyectos_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_imagen_completa" ADD CONSTRAINT "proyectos_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_imagen_completa" ADD CONSTRAINT "proyectos_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_split" ADD CONSTRAINT "proyectos_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proyectos_blocks_split" ADD CONSTRAINT "proyectos_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos" ADD CONSTRAINT "proyectos_portada_id_media_id_fk" FOREIGN KEY ("portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proyectos" ADD CONSTRAINT "proyectos_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proyectos" ADD CONSTRAINT "proyectos_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "proyectos_rels" ADD CONSTRAINT "proyectos_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_version_galeria" ADD CONSTRAINT "_proyectos_v_version_galeria_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v_version_galeria" ADD CONSTRAINT "_proyectos_v_version_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_texto_rico" ADD CONSTRAINT "_proyectos_v_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_galeria" ADD CONSTRAINT "_proyectos_v_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_cita" ADD CONSTRAINT "_proyectos_v_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_imagen_completa" ADD CONSTRAINT "_proyectos_v_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_imagen_completa" ADD CONSTRAINT "_proyectos_v_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_split" ADD CONSTRAINT "_proyectos_v_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v_blocks_split" ADD CONSTRAINT "_proyectos_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v" ADD CONSTRAINT "_proyectos_v_parent_id_proyectos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."proyectos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v" ADD CONSTRAINT "_proyectos_v_version_portada_id_media_id_fk" FOREIGN KEY ("version_portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v" ADD CONSTRAINT "_proyectos_v_version_video_poster_id_media_id_fk" FOREIGN KEY ("version_video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v" ADD CONSTRAINT "_proyectos_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_proyectos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_proyectos_v_rels" ADD CONSTRAINT "_proyectos_v_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias_blocks_guia_texto" ADD CONSTRAINT "guias_blocks_guia_texto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias_blocks_guia_medidas_filas" ADD CONSTRAINT "guias_blocks_guia_medidas_filas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guias_blocks_guia_medidas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias_blocks_guia_medidas" ADD CONSTRAINT "guias_blocks_guia_medidas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias_blocks_guia_imagen" ADD CONSTRAINT "guias_blocks_guia_imagen_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guias_blocks_guia_imagen" ADD CONSTRAINT "guias_blocks_guia_imagen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias_preguntas_frecuentes" ADD CONSTRAINT "guias_preguntas_frecuentes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias" ADD CONSTRAINT "guias_portada_id_media_id_fk" FOREIGN KEY ("portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guias" ADD CONSTRAINT "guias_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guias_rels" ADD CONSTRAINT "guias_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guias_rels" ADD CONSTRAINT "guias_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v_blocks_guia_texto" ADD CONSTRAINT "_guias_v_blocks_guia_texto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v_blocks_guia_medidas_filas" ADD CONSTRAINT "_guias_v_blocks_guia_medidas_filas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guias_v_blocks_guia_medidas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v_blocks_guia_medidas" ADD CONSTRAINT "_guias_v_blocks_guia_medidas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v_blocks_guia_imagen" ADD CONSTRAINT "_guias_v_blocks_guia_imagen_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guias_v_blocks_guia_imagen" ADD CONSTRAINT "_guias_v_blocks_guia_imagen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v_version_preguntas_frecuentes" ADD CONSTRAINT "_guias_v_version_preguntas_frecuentes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v" ADD CONSTRAINT "_guias_v_parent_id_guias_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guias_v" ADD CONSTRAINT "_guias_v_version_portada_id_media_id_fk" FOREIGN KEY ("version_portada_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guias_v" ADD CONSTRAINT "_guias_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guias_v_rels" ADD CONSTRAINT "_guias_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_guias_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guias_v_rels" ADD CONSTRAINT "_guias_v_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonios" ADD CONSTRAINT "testimonios_proyecto_id_proyectos_id_fk" FOREIGN KEY ("proyecto_id") REFERENCES "public"."proyectos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "materiales_espesores" ADD CONSTRAINT "materiales_espesores_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "materiales" ADD CONSTRAINT "materiales_familia_id_categorias_material_id_fk" FOREIGN KEY ("familia_id") REFERENCES "public"."categorias_material"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "materiales" ADD CONSTRAINT "materiales_acabado_id_acabados_material_id_fk" FOREIGN KEY ("acabado_id") REFERENCES "public"."acabados_material"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "materiales" ADD CONSTRAINT "materiales_imagen_textura_id_media_id_fk" FOREIGN KEY ("imagen_textura_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "materiales" ADD CONSTRAINT "materiales_imagen_ambiente_id_media_id_fk" FOREIGN KEY ("imagen_ambiente_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categorias_material" ADD CONSTRAINT "categorias_material_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "consultas_rels" ADD CONSTRAINT "consultas_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."consultas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "consultas_rels" ADD CONSTRAINT "consultas_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "consultas_rels" ADD CONSTRAINT "consultas_rels_adjuntos_consultas_fk" FOREIGN KEY ("adjuntos_consultas_id") REFERENCES "public"."adjuntos_consultas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_rels" ADD CONSTRAINT "productos_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_rels" ADD CONSTRAINT "productos_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "productos_rels" ADD CONSTRAINT "productos_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v" ADD CONSTRAINT "_productos_v_parent_id_productos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."productos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_productos_v_rels" ADD CONSTRAINT "_productos_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_productos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_rels" ADD CONSTRAINT "_productos_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_productos_v_rels" ADD CONSTRAINT "_productos_v_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonios_fk" FOREIGN KEY ("testimonios_id") REFERENCES "public"."testimonios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categorias_material_fk" FOREIGN KEY ("categorias_material_id") REFERENCES "public"."categorias_material"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_acabados_material_fk" FOREIGN KEY ("acabados_material_id") REFERENCES "public"."acabados_material"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_consultas_fk" FOREIGN KEY ("consultas_id") REFERENCES "public"."consultas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_adjuntos_consultas_fk" FOREIGN KEY ("adjuntos_consultas_id") REFERENCES "public"."adjuntos_consultas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_productos_fk" FOREIGN KEY ("productos_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_hero" ADD CONSTRAINT "home_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_hero" ADD CONSTRAINT "home_blocks_hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_hero" ADD CONSTRAINT "home_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_quienes_somos_puntos" ADD CONSTRAINT "home_blocks_quienes_somos_puntos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_quienes_somos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_quienes_somos" ADD CONSTRAINT "home_blocks_quienes_somos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_servicios_items" ADD CONSTRAINT "home_blocks_servicios_items_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_servicios_items" ADD CONSTRAINT "home_blocks_servicios_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_servicios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_servicios" ADD CONSTRAINT "home_blocks_servicios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_experiencia_cifras" ADD CONSTRAINT "home_blocks_experiencia_cifras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_experiencia"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_experiencia" ADD CONSTRAINT "home_blocks_experiencia_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_que_fabricamos" ADD CONSTRAINT "home_blocks_que_fabricamos_tarjeta_obras_imagen_id_media_id_fk" FOREIGN KEY ("tarjeta_obras_imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_que_fabricamos" ADD CONSTRAINT "home_blocks_que_fabricamos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_materiales_adelanto" ADD CONSTRAINT "home_blocks_materiales_adelanto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_fabricacion_capacidades" ADD CONSTRAINT "home_blocks_fabricacion_capacidades_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_fabricacion_capacidades" ADD CONSTRAINT "home_blocks_fabricacion_capacidades_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_fabricacion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_fabricacion" ADD CONSTRAINT "home_blocks_fabricacion_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_fabricacion" ADD CONSTRAINT "home_blocks_fabricacion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_proceso_pasos" ADD CONSTRAINT "home_blocks_proceso_pasos_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_proceso_pasos" ADD CONSTRAINT "home_blocks_proceso_pasos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_proceso"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_proceso" ADD CONSTRAINT "home_blocks_proceso_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_proyecto_destacado" ADD CONSTRAINT "home_blocks_proyecto_destacado_proyecto_id_proyectos_id_fk" FOREIGN KEY ("proyecto_id") REFERENCES "public"."proyectos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_proyecto_destacado" ADD CONSTRAINT "home_blocks_proyecto_destacado_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_cta_presupuesto" ADD CONSTRAINT "home_blocks_cta_presupuesto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_contacto" ADD CONSTRAINT "home_blocks_contacto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_texto_rico" ADD CONSTRAINT "home_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_galeria" ADD CONSTRAINT "home_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_cita" ADD CONSTRAINT "home_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_imagen_completa" ADD CONSTRAINT "home_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_imagen_completa" ADD CONSTRAINT "home_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_split" ADD CONSTRAINT "home_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_split" ADD CONSTRAINT "home_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero" ADD CONSTRAINT "_home_v_blocks_hero_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero" ADD CONSTRAINT "_home_v_blocks_hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_hero" ADD CONSTRAINT "_home_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_quienes_somos_puntos" ADD CONSTRAINT "_home_v_blocks_quienes_somos_puntos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_quienes_somos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_quienes_somos" ADD CONSTRAINT "_home_v_blocks_quienes_somos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_servicios_items" ADD CONSTRAINT "_home_v_blocks_servicios_items_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_servicios_items" ADD CONSTRAINT "_home_v_blocks_servicios_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_servicios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_servicios" ADD CONSTRAINT "_home_v_blocks_servicios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_experiencia_cifras" ADD CONSTRAINT "_home_v_blocks_experiencia_cifras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_experiencia"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_experiencia" ADD CONSTRAINT "_home_v_blocks_experiencia_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_que_fabricamos" ADD CONSTRAINT "_home_v_blocks_que_fabricamos_tarjeta_obras_imagen_id_media_id_fk" FOREIGN KEY ("tarjeta_obras_imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_que_fabricamos" ADD CONSTRAINT "_home_v_blocks_que_fabricamos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_materiales_adelanto" ADD CONSTRAINT "_home_v_blocks_materiales_adelanto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_fabricacion_capacidades" ADD CONSTRAINT "_home_v_blocks_fabricacion_capacidades_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_fabricacion_capacidades" ADD CONSTRAINT "_home_v_blocks_fabricacion_capacidades_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_fabricacion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD CONSTRAINT "_home_v_blocks_fabricacion_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_fabricacion" ADD CONSTRAINT "_home_v_blocks_fabricacion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_proceso_pasos" ADD CONSTRAINT "_home_v_blocks_proceso_pasos_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_proceso_pasos" ADD CONSTRAINT "_home_v_blocks_proceso_pasos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_proceso"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_proceso" ADD CONSTRAINT "_home_v_blocks_proceso_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_proyecto_destacado" ADD CONSTRAINT "_home_v_blocks_proyecto_destacado_proyecto_id_proyectos_id_fk" FOREIGN KEY ("proyecto_id") REFERENCES "public"."proyectos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_proyecto_destacado" ADD CONSTRAINT "_home_v_blocks_proyecto_destacado_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_cta_presupuesto" ADD CONSTRAINT "_home_v_blocks_cta_presupuesto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_contacto" ADD CONSTRAINT "_home_v_blocks_contacto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_texto_rico" ADD CONSTRAINT "_home_v_blocks_texto_rico_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_galeria" ADD CONSTRAINT "_home_v_blocks_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_cita" ADD CONSTRAINT "_home_v_blocks_cita_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_imagen_completa" ADD CONSTRAINT "_home_v_blocks_imagen_completa_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_imagen_completa" ADD CONSTRAINT "_home_v_blocks_imagen_completa_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_split" ADD CONSTRAINT "_home_v_blocks_split_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_split" ADD CONSTRAINT "_home_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_materiales_fk" FOREIGN KEY ("materiales_id") REFERENCES "public"."materiales"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacto_zona_trabajo" ADD CONSTRAINT "contacto_zona_trabajo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacto_redes" ADD CONSTRAINT "contacto_redes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacto" ADD CONSTRAINT "contacto_mapa_imagen_id_media_id_fk" FOREIGN KEY ("mapa_imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navegacion_items_hijos" ADD CONSTRAINT "navegacion_items_hijos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navegacion_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navegacion_items" ADD CONSTRAINT "navegacion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navegacion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navegacion_rels" ADD CONSTRAINT "navegacion_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."navegacion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navegacion_rels" ADD CONSTRAINT "navegacion_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navegacion_rels" ADD CONSTRAINT "navegacion_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navegacion_rels" ADD CONSTRAINT "navegacion_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navegacion_rels" ADD CONSTRAINT "navegacion_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columnas_links" ADD CONSTRAINT "footer_columnas_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columnas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columnas" ADD CONSTRAINT "footer_columnas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_links_legales" ADD CONSTRAINT "footer_links_legales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_tipologias_fk" FOREIGN KEY ("tipologias_id") REFERENCES "public"."tipologias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_proyectos_fk" FOREIGN KEY ("proyectos_id") REFERENCES "public"."proyectos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_guias_fk" FOREIGN KEY ("guias_id") REFERENCES "public"."guias"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ajustes" ADD CONSTRAINT "ajustes_marca_logo_id_media_id_fk" FOREIGN KEY ("marca_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ajustes" ADD CONSTRAINT "ajustes_marca_logo_sobre_oscuro_id_media_id_fk" FOREIGN KEY ("marca_logo_sobre_oscuro_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ajustes" ADD CONSTRAINT "ajustes_seo_por_defecto_imagen_o_g_id_media_id_fk" FOREIGN KEY ("seo_por_defecto_imagen_o_g_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "paginas_blocks_texto_rico_order_idx" ON "paginas_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "paginas_blocks_texto_rico_parent_id_idx" ON "paginas_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_texto_rico_path_idx" ON "paginas_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "paginas_blocks_galeria_order_idx" ON "paginas_blocks_galeria" USING btree ("_order");
  CREATE INDEX "paginas_blocks_galeria_parent_id_idx" ON "paginas_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_galeria_path_idx" ON "paginas_blocks_galeria" USING btree ("_path");
  CREATE INDEX "paginas_blocks_cita_order_idx" ON "paginas_blocks_cita" USING btree ("_order");
  CREATE INDEX "paginas_blocks_cita_parent_id_idx" ON "paginas_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_cita_path_idx" ON "paginas_blocks_cita" USING btree ("_path");
  CREATE INDEX "paginas_blocks_imagen_completa_order_idx" ON "paginas_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "paginas_blocks_imagen_completa_parent_id_idx" ON "paginas_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_imagen_completa_path_idx" ON "paginas_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "paginas_blocks_imagen_completa_imagen_idx" ON "paginas_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "paginas_blocks_split_order_idx" ON "paginas_blocks_split" USING btree ("_order");
  CREATE INDEX "paginas_blocks_split_parent_id_idx" ON "paginas_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_split_path_idx" ON "paginas_blocks_split" USING btree ("_path");
  CREATE INDEX "paginas_blocks_split_imagen_idx" ON "paginas_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "faq_preguntas_order_idx" ON "faq_preguntas" USING btree ("_order");
  CREATE INDEX "faq_preguntas_parent_id_idx" ON "faq_preguntas" USING btree ("_parent_id");
  CREATE INDEX "faq_order_idx" ON "faq" USING btree ("_order");
  CREATE INDEX "faq_parent_id_idx" ON "faq" USING btree ("_parent_id");
  CREATE INDEX "faq_path_idx" ON "faq" USING btree ("_path");
  CREATE INDEX "que_fab_order_idx" ON "que_fab" USING btree ("_order");
  CREATE INDEX "que_fab_parent_id_idx" ON "que_fab" USING btree ("_parent_id");
  CREATE INDEX "que_fab_path_idx" ON "que_fab" USING btree ("_path");
  CREATE INDEX "que_fab_tarjeta_obras_tarjeta_obras_imagen_idx" ON "que_fab" USING btree ("tarjeta_obras_imagen_id");
  CREATE INDEX "paginas_blocks_quienes_somos_puntos_order_idx" ON "paginas_blocks_quienes_somos_puntos" USING btree ("_order");
  CREATE INDEX "paginas_blocks_quienes_somos_puntos_parent_id_idx" ON "paginas_blocks_quienes_somos_puntos" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_quienes_somos_order_idx" ON "paginas_blocks_quienes_somos" USING btree ("_order");
  CREATE INDEX "paginas_blocks_quienes_somos_parent_id_idx" ON "paginas_blocks_quienes_somos" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_quienes_somos_path_idx" ON "paginas_blocks_quienes_somos" USING btree ("_path");
  CREATE INDEX "destacado_order_idx" ON "destacado" USING btree ("_order");
  CREATE INDEX "destacado_parent_id_idx" ON "destacado" USING btree ("_parent_id");
  CREATE INDEX "destacado_path_idx" ON "destacado" USING btree ("_path");
  CREATE INDEX "destacado_proyecto_idx" ON "destacado" USING btree ("proyecto_id");
  CREATE INDEX "paginas_blocks_proceso_pasos_order_idx" ON "paginas_blocks_proceso_pasos" USING btree ("_order");
  CREATE INDEX "paginas_blocks_proceso_pasos_parent_id_idx" ON "paginas_blocks_proceso_pasos" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_proceso_pasos_imagen_idx" ON "paginas_blocks_proceso_pasos" USING btree ("imagen_id");
  CREATE INDEX "paginas_blocks_proceso_order_idx" ON "paginas_blocks_proceso" USING btree ("_order");
  CREATE INDEX "paginas_blocks_proceso_parent_id_idx" ON "paginas_blocks_proceso" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_proceso_path_idx" ON "paginas_blocks_proceso" USING btree ("_path");
  CREATE INDEX "paginas_blocks_materiales_adelanto_order_idx" ON "paginas_blocks_materiales_adelanto" USING btree ("_order");
  CREATE INDEX "paginas_blocks_materiales_adelanto_parent_id_idx" ON "paginas_blocks_materiales_adelanto" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_materiales_adelanto_path_idx" ON "paginas_blocks_materiales_adelanto" USING btree ("_path");
  CREATE INDEX "paginas_blocks_formulario_obra_order_idx" ON "paginas_blocks_formulario_obra" USING btree ("_order");
  CREATE INDEX "paginas_blocks_formulario_obra_parent_id_idx" ON "paginas_blocks_formulario_obra" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_formulario_obra_path_idx" ON "paginas_blocks_formulario_obra" USING btree ("_path");
  CREATE INDEX "paginas_blocks_fabricacion_capacidades_order_idx" ON "paginas_blocks_fabricacion_capacidades" USING btree ("_order");
  CREATE INDEX "paginas_blocks_fabricacion_capacidades_parent_id_idx" ON "paginas_blocks_fabricacion_capacidades" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_fabricacion_capacidades_imagen_idx" ON "paginas_blocks_fabricacion_capacidades" USING btree ("imagen_id");
  CREATE INDEX "paginas_blocks_fabricacion_order_idx" ON "paginas_blocks_fabricacion" USING btree ("_order");
  CREATE INDEX "paginas_blocks_fabricacion_parent_id_idx" ON "paginas_blocks_fabricacion" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_fabricacion_path_idx" ON "paginas_blocks_fabricacion" USING btree ("_path");
  CREATE INDEX "paginas_blocks_fabricacion_video_idx" ON "paginas_blocks_fabricacion" USING btree ("video_id");
  CREATE INDEX "paginas_blocks_zona_trabajo_order_idx" ON "paginas_blocks_zona_trabajo" USING btree ("_order");
  CREATE INDEX "paginas_blocks_zona_trabajo_parent_id_idx" ON "paginas_blocks_zona_trabajo" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_zona_trabajo_path_idx" ON "paginas_blocks_zona_trabajo" USING btree ("_path");
  CREATE INDEX "paginas_blocks_contacto_order_idx" ON "paginas_blocks_contacto" USING btree ("_order");
  CREATE INDEX "paginas_blocks_contacto_parent_id_idx" ON "paginas_blocks_contacto" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_contacto_path_idx" ON "paginas_blocks_contacto" USING btree ("_path");
  CREATE INDEX "paginas_blocks_cta_presupuesto_order_idx" ON "paginas_blocks_cta_presupuesto" USING btree ("_order");
  CREATE INDEX "paginas_blocks_cta_presupuesto_parent_id_idx" ON "paginas_blocks_cta_presupuesto" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_cta_presupuesto_path_idx" ON "paginas_blocks_cta_presupuesto" USING btree ("_path");
  CREATE UNIQUE INDEX "paginas_slug_idx" ON "paginas" USING btree ("slug");
  CREATE INDEX "paginas_meta_meta_image_idx" ON "paginas" USING btree ("meta_image_id");
  CREATE INDEX "paginas_updated_at_idx" ON "paginas" USING btree ("updated_at");
  CREATE INDEX "paginas_created_at_idx" ON "paginas" USING btree ("created_at");
  CREATE INDEX "paginas__status_idx" ON "paginas" USING btree ("_status");
  CREATE INDEX "paginas_rels_order_idx" ON "paginas_rels" USING btree ("order");
  CREATE INDEX "paginas_rels_parent_idx" ON "paginas_rels" USING btree ("parent_id");
  CREATE INDEX "paginas_rels_path_idx" ON "paginas_rels" USING btree ("path");
  CREATE INDEX "paginas_rels_media_id_idx" ON "paginas_rels" USING btree ("media_id");
  CREATE INDEX "paginas_rels_paginas_id_idx" ON "paginas_rels" USING btree ("paginas_id");
  CREATE INDEX "paginas_rels_tipologias_id_idx" ON "paginas_rels" USING btree ("tipologias_id");
  CREATE INDEX "paginas_rels_proyectos_id_idx" ON "paginas_rels" USING btree ("proyectos_id");
  CREATE INDEX "paginas_rels_guias_id_idx" ON "paginas_rels" USING btree ("guias_id");
  CREATE INDEX "paginas_rels_materiales_id_idx" ON "paginas_rels" USING btree ("materiales_id");
  CREATE INDEX "_paginas_v_blocks_texto_rico_order_idx" ON "_paginas_v_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_texto_rico_parent_id_idx" ON "_paginas_v_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_texto_rico_path_idx" ON "_paginas_v_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_galeria_order_idx" ON "_paginas_v_blocks_galeria" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_galeria_parent_id_idx" ON "_paginas_v_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_galeria_path_idx" ON "_paginas_v_blocks_galeria" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_cita_order_idx" ON "_paginas_v_blocks_cita" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_cita_parent_id_idx" ON "_paginas_v_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_cita_path_idx" ON "_paginas_v_blocks_cita" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_imagen_completa_order_idx" ON "_paginas_v_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_imagen_completa_parent_id_idx" ON "_paginas_v_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_imagen_completa_path_idx" ON "_paginas_v_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_imagen_completa_imagen_idx" ON "_paginas_v_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "_paginas_v_blocks_split_order_idx" ON "_paginas_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_split_parent_id_idx" ON "_paginas_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_split_path_idx" ON "_paginas_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_split_imagen_idx" ON "_paginas_v_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "_faq_v_preguntas_order_idx" ON "_faq_v_preguntas" USING btree ("_order");
  CREATE INDEX "_faq_v_preguntas_parent_id_idx" ON "_faq_v_preguntas" USING btree ("_parent_id");
  CREATE INDEX "_faq_v_order_idx" ON "_faq_v" USING btree ("_order");
  CREATE INDEX "_faq_v_parent_id_idx" ON "_faq_v" USING btree ("_parent_id");
  CREATE INDEX "_faq_v_path_idx" ON "_faq_v" USING btree ("_path");
  CREATE INDEX "_que_fab_v_order_idx" ON "_que_fab_v" USING btree ("_order");
  CREATE INDEX "_que_fab_v_parent_id_idx" ON "_que_fab_v" USING btree ("_parent_id");
  CREATE INDEX "_que_fab_v_path_idx" ON "_que_fab_v" USING btree ("_path");
  CREATE INDEX "_que_fab_v_tarjeta_obras_tarjeta_obras_imagen_idx" ON "_que_fab_v" USING btree ("tarjeta_obras_imagen_id");
  CREATE INDEX "_paginas_v_blocks_quienes_somos_puntos_order_idx" ON "_paginas_v_blocks_quienes_somos_puntos" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_quienes_somos_puntos_parent_id_idx" ON "_paginas_v_blocks_quienes_somos_puntos" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_quienes_somos_order_idx" ON "_paginas_v_blocks_quienes_somos" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_quienes_somos_parent_id_idx" ON "_paginas_v_blocks_quienes_somos" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_quienes_somos_path_idx" ON "_paginas_v_blocks_quienes_somos" USING btree ("_path");
  CREATE INDEX "_destacado_v_order_idx" ON "_destacado_v" USING btree ("_order");
  CREATE INDEX "_destacado_v_parent_id_idx" ON "_destacado_v" USING btree ("_parent_id");
  CREATE INDEX "_destacado_v_path_idx" ON "_destacado_v" USING btree ("_path");
  CREATE INDEX "_destacado_v_proyecto_idx" ON "_destacado_v" USING btree ("proyecto_id");
  CREATE INDEX "_paginas_v_blocks_proceso_pasos_order_idx" ON "_paginas_v_blocks_proceso_pasos" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_proceso_pasos_parent_id_idx" ON "_paginas_v_blocks_proceso_pasos" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_proceso_pasos_imagen_idx" ON "_paginas_v_blocks_proceso_pasos" USING btree ("imagen_id");
  CREATE INDEX "_paginas_v_blocks_proceso_order_idx" ON "_paginas_v_blocks_proceso" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_proceso_parent_id_idx" ON "_paginas_v_blocks_proceso" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_proceso_path_idx" ON "_paginas_v_blocks_proceso" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_materiales_adelanto_order_idx" ON "_paginas_v_blocks_materiales_adelanto" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_materiales_adelanto_parent_id_idx" ON "_paginas_v_blocks_materiales_adelanto" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_materiales_adelanto_path_idx" ON "_paginas_v_blocks_materiales_adelanto" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_formulario_obra_order_idx" ON "_paginas_v_blocks_formulario_obra" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_formulario_obra_parent_id_idx" ON "_paginas_v_blocks_formulario_obra" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_formulario_obra_path_idx" ON "_paginas_v_blocks_formulario_obra" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_fabricacion_capacidades_order_idx" ON "_paginas_v_blocks_fabricacion_capacidades" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_fabricacion_capacidades_parent_id_idx" ON "_paginas_v_blocks_fabricacion_capacidades" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_fabricacion_capacidades_imagen_idx" ON "_paginas_v_blocks_fabricacion_capacidades" USING btree ("imagen_id");
  CREATE INDEX "_paginas_v_blocks_fabricacion_order_idx" ON "_paginas_v_blocks_fabricacion" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_fabricacion_parent_id_idx" ON "_paginas_v_blocks_fabricacion" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_fabricacion_path_idx" ON "_paginas_v_blocks_fabricacion" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_fabricacion_video_idx" ON "_paginas_v_blocks_fabricacion" USING btree ("video_id");
  CREATE INDEX "_paginas_v_blocks_zona_trabajo_order_idx" ON "_paginas_v_blocks_zona_trabajo" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_zona_trabajo_parent_id_idx" ON "_paginas_v_blocks_zona_trabajo" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_zona_trabajo_path_idx" ON "_paginas_v_blocks_zona_trabajo" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_contacto_order_idx" ON "_paginas_v_blocks_contacto" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_contacto_parent_id_idx" ON "_paginas_v_blocks_contacto" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_contacto_path_idx" ON "_paginas_v_blocks_contacto" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_cta_presupuesto_order_idx" ON "_paginas_v_blocks_cta_presupuesto" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_cta_presupuesto_parent_id_idx" ON "_paginas_v_blocks_cta_presupuesto" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_cta_presupuesto_path_idx" ON "_paginas_v_blocks_cta_presupuesto" USING btree ("_path");
  CREATE INDEX "_paginas_v_parent_idx" ON "_paginas_v" USING btree ("parent_id");
  CREATE INDEX "_paginas_v_version_version_slug_idx" ON "_paginas_v" USING btree ("version_slug");
  CREATE INDEX "_paginas_v_version_meta_version_meta_image_idx" ON "_paginas_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_paginas_v_version_version_updated_at_idx" ON "_paginas_v" USING btree ("version_updated_at");
  CREATE INDEX "_paginas_v_version_version_created_at_idx" ON "_paginas_v" USING btree ("version_created_at");
  CREATE INDEX "_paginas_v_version_version__status_idx" ON "_paginas_v" USING btree ("version__status");
  CREATE INDEX "_paginas_v_created_at_idx" ON "_paginas_v" USING btree ("created_at");
  CREATE INDEX "_paginas_v_updated_at_idx" ON "_paginas_v" USING btree ("updated_at");
  CREATE INDEX "_paginas_v_latest_idx" ON "_paginas_v" USING btree ("latest");
  CREATE INDEX "_paginas_v_rels_order_idx" ON "_paginas_v_rels" USING btree ("order");
  CREATE INDEX "_paginas_v_rels_parent_idx" ON "_paginas_v_rels" USING btree ("parent_id");
  CREATE INDEX "_paginas_v_rels_path_idx" ON "_paginas_v_rels" USING btree ("path");
  CREATE INDEX "_paginas_v_rels_media_id_idx" ON "_paginas_v_rels" USING btree ("media_id");
  CREATE INDEX "_paginas_v_rels_paginas_id_idx" ON "_paginas_v_rels" USING btree ("paginas_id");
  CREATE INDEX "_paginas_v_rels_tipologias_id_idx" ON "_paginas_v_rels" USING btree ("tipologias_id");
  CREATE INDEX "_paginas_v_rels_proyectos_id_idx" ON "_paginas_v_rels" USING btree ("proyectos_id");
  CREATE INDEX "_paginas_v_rels_guias_id_idx" ON "_paginas_v_rels" USING btree ("guias_id");
  CREATE INDEX "_paginas_v_rels_materiales_id_idx" ON "_paginas_v_rels" USING btree ("materiales_id");
  CREATE INDEX "tipologias_blocks_texto_rico_order_idx" ON "tipologias_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "tipologias_blocks_texto_rico_parent_id_idx" ON "tipologias_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "tipologias_blocks_texto_rico_path_idx" ON "tipologias_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "tipologias_blocks_galeria_order_idx" ON "tipologias_blocks_galeria" USING btree ("_order");
  CREATE INDEX "tipologias_blocks_galeria_parent_id_idx" ON "tipologias_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "tipologias_blocks_galeria_path_idx" ON "tipologias_blocks_galeria" USING btree ("_path");
  CREATE INDEX "tipologias_blocks_cita_order_idx" ON "tipologias_blocks_cita" USING btree ("_order");
  CREATE INDEX "tipologias_blocks_cita_parent_id_idx" ON "tipologias_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "tipologias_blocks_cita_path_idx" ON "tipologias_blocks_cita" USING btree ("_path");
  CREATE INDEX "tipologias_blocks_imagen_completa_order_idx" ON "tipologias_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "tipologias_blocks_imagen_completa_parent_id_idx" ON "tipologias_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "tipologias_blocks_imagen_completa_path_idx" ON "tipologias_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "tipologias_blocks_imagen_completa_imagen_idx" ON "tipologias_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "tipologias_blocks_split_order_idx" ON "tipologias_blocks_split" USING btree ("_order");
  CREATE INDEX "tipologias_blocks_split_parent_id_idx" ON "tipologias_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "tipologias_blocks_split_path_idx" ON "tipologias_blocks_split" USING btree ("_path");
  CREATE INDEX "tipologias_blocks_split_imagen_idx" ON "tipologias_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "tipologias_preguntas_frecuentes_order_idx" ON "tipologias_preguntas_frecuentes" USING btree ("_order");
  CREATE INDEX "tipologias_preguntas_frecuentes_parent_id_idx" ON "tipologias_preguntas_frecuentes" USING btree ("_parent_id");
  CREATE INDEX "tipologias__order_idx" ON "tipologias" USING btree ("_order");
  CREATE UNIQUE INDEX "tipologias_slug_idx" ON "tipologias" USING btree ("slug");
  CREATE INDEX "tipologias_imagen_portada_idx" ON "tipologias" USING btree ("imagen_portada_id");
  CREATE INDEX "tipologias_meta_meta_image_idx" ON "tipologias" USING btree ("meta_image_id");
  CREATE INDEX "tipologias_updated_at_idx" ON "tipologias" USING btree ("updated_at");
  CREATE INDEX "tipologias_created_at_idx" ON "tipologias" USING btree ("created_at");
  CREATE INDEX "tipologias__status_idx" ON "tipologias" USING btree ("_status");
  CREATE INDEX "tipologias_rels_order_idx" ON "tipologias_rels" USING btree ("order");
  CREATE INDEX "tipologias_rels_parent_idx" ON "tipologias_rels" USING btree ("parent_id");
  CREATE INDEX "tipologias_rels_path_idx" ON "tipologias_rels" USING btree ("path");
  CREATE INDEX "tipologias_rels_media_id_idx" ON "tipologias_rels" USING btree ("media_id");
  CREATE INDEX "tipologias_rels_paginas_id_idx" ON "tipologias_rels" USING btree ("paginas_id");
  CREATE INDEX "tipologias_rels_tipologias_id_idx" ON "tipologias_rels" USING btree ("tipologias_id");
  CREATE INDEX "tipologias_rels_proyectos_id_idx" ON "tipologias_rels" USING btree ("proyectos_id");
  CREATE INDEX "tipologias_rels_guias_id_idx" ON "tipologias_rels" USING btree ("guias_id");
  CREATE INDEX "tipologias_rels_materiales_id_idx" ON "tipologias_rels" USING btree ("materiales_id");
  CREATE INDEX "_tipologias_v_blocks_texto_rico_order_idx" ON "_tipologias_v_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "_tipologias_v_blocks_texto_rico_parent_id_idx" ON "_tipologias_v_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "_tipologias_v_blocks_texto_rico_path_idx" ON "_tipologias_v_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "_tipologias_v_blocks_galeria_order_idx" ON "_tipologias_v_blocks_galeria" USING btree ("_order");
  CREATE INDEX "_tipologias_v_blocks_galeria_parent_id_idx" ON "_tipologias_v_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "_tipologias_v_blocks_galeria_path_idx" ON "_tipologias_v_blocks_galeria" USING btree ("_path");
  CREATE INDEX "_tipologias_v_blocks_cita_order_idx" ON "_tipologias_v_blocks_cita" USING btree ("_order");
  CREATE INDEX "_tipologias_v_blocks_cita_parent_id_idx" ON "_tipologias_v_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "_tipologias_v_blocks_cita_path_idx" ON "_tipologias_v_blocks_cita" USING btree ("_path");
  CREATE INDEX "_tipologias_v_blocks_imagen_completa_order_idx" ON "_tipologias_v_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "_tipologias_v_blocks_imagen_completa_parent_id_idx" ON "_tipologias_v_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "_tipologias_v_blocks_imagen_completa_path_idx" ON "_tipologias_v_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "_tipologias_v_blocks_imagen_completa_imagen_idx" ON "_tipologias_v_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "_tipologias_v_blocks_split_order_idx" ON "_tipologias_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_tipologias_v_blocks_split_parent_id_idx" ON "_tipologias_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_tipologias_v_blocks_split_path_idx" ON "_tipologias_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_tipologias_v_blocks_split_imagen_idx" ON "_tipologias_v_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "_tipologias_v_version_preguntas_frecuentes_order_idx" ON "_tipologias_v_version_preguntas_frecuentes" USING btree ("_order");
  CREATE INDEX "_tipologias_v_version_preguntas_frecuentes_parent_id_idx" ON "_tipologias_v_version_preguntas_frecuentes" USING btree ("_parent_id");
  CREATE INDEX "_tipologias_v_parent_idx" ON "_tipologias_v" USING btree ("parent_id");
  CREATE INDEX "_tipologias_v_version_version__order_idx" ON "_tipologias_v" USING btree ("version__order");
  CREATE INDEX "_tipologias_v_version_version_slug_idx" ON "_tipologias_v" USING btree ("version_slug");
  CREATE INDEX "_tipologias_v_version_version_imagen_portada_idx" ON "_tipologias_v" USING btree ("version_imagen_portada_id");
  CREATE INDEX "_tipologias_v_version_meta_version_meta_image_idx" ON "_tipologias_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_tipologias_v_version_version_updated_at_idx" ON "_tipologias_v" USING btree ("version_updated_at");
  CREATE INDEX "_tipologias_v_version_version_created_at_idx" ON "_tipologias_v" USING btree ("version_created_at");
  CREATE INDEX "_tipologias_v_version_version__status_idx" ON "_tipologias_v" USING btree ("version__status");
  CREATE INDEX "_tipologias_v_created_at_idx" ON "_tipologias_v" USING btree ("created_at");
  CREATE INDEX "_tipologias_v_updated_at_idx" ON "_tipologias_v" USING btree ("updated_at");
  CREATE INDEX "_tipologias_v_latest_idx" ON "_tipologias_v" USING btree ("latest");
  CREATE INDEX "_tipologias_v_rels_order_idx" ON "_tipologias_v_rels" USING btree ("order");
  CREATE INDEX "_tipologias_v_rels_parent_idx" ON "_tipologias_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tipologias_v_rels_path_idx" ON "_tipologias_v_rels" USING btree ("path");
  CREATE INDEX "_tipologias_v_rels_media_id_idx" ON "_tipologias_v_rels" USING btree ("media_id");
  CREATE INDEX "_tipologias_v_rels_paginas_id_idx" ON "_tipologias_v_rels" USING btree ("paginas_id");
  CREATE INDEX "_tipologias_v_rels_tipologias_id_idx" ON "_tipologias_v_rels" USING btree ("tipologias_id");
  CREATE INDEX "_tipologias_v_rels_proyectos_id_idx" ON "_tipologias_v_rels" USING btree ("proyectos_id");
  CREATE INDEX "_tipologias_v_rels_guias_id_idx" ON "_tipologias_v_rels" USING btree ("guias_id");
  CREATE INDEX "_tipologias_v_rels_materiales_id_idx" ON "_tipologias_v_rels" USING btree ("materiales_id");
  CREATE INDEX "proyectos_galeria_order_idx" ON "proyectos_galeria" USING btree ("_order");
  CREATE INDEX "proyectos_galeria_parent_id_idx" ON "proyectos_galeria" USING btree ("_parent_id");
  CREATE INDEX "proyectos_galeria_imagen_idx" ON "proyectos_galeria" USING btree ("imagen_id");
  CREATE INDEX "proyectos_blocks_texto_rico_order_idx" ON "proyectos_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "proyectos_blocks_texto_rico_parent_id_idx" ON "proyectos_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "proyectos_blocks_texto_rico_path_idx" ON "proyectos_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "proyectos_blocks_galeria_order_idx" ON "proyectos_blocks_galeria" USING btree ("_order");
  CREATE INDEX "proyectos_blocks_galeria_parent_id_idx" ON "proyectos_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "proyectos_blocks_galeria_path_idx" ON "proyectos_blocks_galeria" USING btree ("_path");
  CREATE INDEX "proyectos_blocks_cita_order_idx" ON "proyectos_blocks_cita" USING btree ("_order");
  CREATE INDEX "proyectos_blocks_cita_parent_id_idx" ON "proyectos_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "proyectos_blocks_cita_path_idx" ON "proyectos_blocks_cita" USING btree ("_path");
  CREATE INDEX "proyectos_blocks_imagen_completa_order_idx" ON "proyectos_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "proyectos_blocks_imagen_completa_parent_id_idx" ON "proyectos_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "proyectos_blocks_imagen_completa_path_idx" ON "proyectos_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "proyectos_blocks_imagen_completa_imagen_idx" ON "proyectos_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "proyectos_blocks_split_order_idx" ON "proyectos_blocks_split" USING btree ("_order");
  CREATE INDEX "proyectos_blocks_split_parent_id_idx" ON "proyectos_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "proyectos_blocks_split_path_idx" ON "proyectos_blocks_split" USING btree ("_path");
  CREATE INDEX "proyectos_blocks_split_imagen_idx" ON "proyectos_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "proyectos__order_idx" ON "proyectos" USING btree ("_order");
  CREATE UNIQUE INDEX "proyectos_slug_idx" ON "proyectos" USING btree ("slug");
  CREATE INDEX "proyectos_portada_idx" ON "proyectos" USING btree ("portada_id");
  CREATE INDEX "proyectos_video_video_poster_idx" ON "proyectos" USING btree ("video_poster_id");
  CREATE INDEX "proyectos_meta_meta_image_idx" ON "proyectos" USING btree ("meta_image_id");
  CREATE INDEX "proyectos_updated_at_idx" ON "proyectos" USING btree ("updated_at");
  CREATE INDEX "proyectos_created_at_idx" ON "proyectos" USING btree ("created_at");
  CREATE INDEX "proyectos__status_idx" ON "proyectos" USING btree ("_status");
  CREATE INDEX "proyectos_rels_order_idx" ON "proyectos_rels" USING btree ("order");
  CREATE INDEX "proyectos_rels_parent_idx" ON "proyectos_rels" USING btree ("parent_id");
  CREATE INDEX "proyectos_rels_path_idx" ON "proyectos_rels" USING btree ("path");
  CREATE INDEX "proyectos_rels_media_id_idx" ON "proyectos_rels" USING btree ("media_id");
  CREATE INDEX "proyectos_rels_paginas_id_idx" ON "proyectos_rels" USING btree ("paginas_id");
  CREATE INDEX "proyectos_rels_tipologias_id_idx" ON "proyectos_rels" USING btree ("tipologias_id");
  CREATE INDEX "proyectos_rels_proyectos_id_idx" ON "proyectos_rels" USING btree ("proyectos_id");
  CREATE INDEX "proyectos_rels_guias_id_idx" ON "proyectos_rels" USING btree ("guias_id");
  CREATE INDEX "proyectos_rels_materiales_id_idx" ON "proyectos_rels" USING btree ("materiales_id");
  CREATE INDEX "_proyectos_v_version_galeria_order_idx" ON "_proyectos_v_version_galeria" USING btree ("_order");
  CREATE INDEX "_proyectos_v_version_galeria_parent_id_idx" ON "_proyectos_v_version_galeria" USING btree ("_parent_id");
  CREATE INDEX "_proyectos_v_version_galeria_imagen_idx" ON "_proyectos_v_version_galeria" USING btree ("imagen_id");
  CREATE INDEX "_proyectos_v_blocks_texto_rico_order_idx" ON "_proyectos_v_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "_proyectos_v_blocks_texto_rico_parent_id_idx" ON "_proyectos_v_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "_proyectos_v_blocks_texto_rico_path_idx" ON "_proyectos_v_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "_proyectos_v_blocks_galeria_order_idx" ON "_proyectos_v_blocks_galeria" USING btree ("_order");
  CREATE INDEX "_proyectos_v_blocks_galeria_parent_id_idx" ON "_proyectos_v_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "_proyectos_v_blocks_galeria_path_idx" ON "_proyectos_v_blocks_galeria" USING btree ("_path");
  CREATE INDEX "_proyectos_v_blocks_cita_order_idx" ON "_proyectos_v_blocks_cita" USING btree ("_order");
  CREATE INDEX "_proyectos_v_blocks_cita_parent_id_idx" ON "_proyectos_v_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "_proyectos_v_blocks_cita_path_idx" ON "_proyectos_v_blocks_cita" USING btree ("_path");
  CREATE INDEX "_proyectos_v_blocks_imagen_completa_order_idx" ON "_proyectos_v_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "_proyectos_v_blocks_imagen_completa_parent_id_idx" ON "_proyectos_v_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "_proyectos_v_blocks_imagen_completa_path_idx" ON "_proyectos_v_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "_proyectos_v_blocks_imagen_completa_imagen_idx" ON "_proyectos_v_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "_proyectos_v_blocks_split_order_idx" ON "_proyectos_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_proyectos_v_blocks_split_parent_id_idx" ON "_proyectos_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_proyectos_v_blocks_split_path_idx" ON "_proyectos_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_proyectos_v_blocks_split_imagen_idx" ON "_proyectos_v_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "_proyectos_v_parent_idx" ON "_proyectos_v" USING btree ("parent_id");
  CREATE INDEX "_proyectos_v_version_version__order_idx" ON "_proyectos_v" USING btree ("version__order");
  CREATE INDEX "_proyectos_v_version_version_slug_idx" ON "_proyectos_v" USING btree ("version_slug");
  CREATE INDEX "_proyectos_v_version_version_portada_idx" ON "_proyectos_v" USING btree ("version_portada_id");
  CREATE INDEX "_proyectos_v_version_video_version_video_poster_idx" ON "_proyectos_v" USING btree ("version_video_poster_id");
  CREATE INDEX "_proyectos_v_version_meta_version_meta_image_idx" ON "_proyectos_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_proyectos_v_version_version_updated_at_idx" ON "_proyectos_v" USING btree ("version_updated_at");
  CREATE INDEX "_proyectos_v_version_version_created_at_idx" ON "_proyectos_v" USING btree ("version_created_at");
  CREATE INDEX "_proyectos_v_version_version__status_idx" ON "_proyectos_v" USING btree ("version__status");
  CREATE INDEX "_proyectos_v_created_at_idx" ON "_proyectos_v" USING btree ("created_at");
  CREATE INDEX "_proyectos_v_updated_at_idx" ON "_proyectos_v" USING btree ("updated_at");
  CREATE INDEX "_proyectos_v_latest_idx" ON "_proyectos_v" USING btree ("latest");
  CREATE INDEX "_proyectos_v_rels_order_idx" ON "_proyectos_v_rels" USING btree ("order");
  CREATE INDEX "_proyectos_v_rels_parent_idx" ON "_proyectos_v_rels" USING btree ("parent_id");
  CREATE INDEX "_proyectos_v_rels_path_idx" ON "_proyectos_v_rels" USING btree ("path");
  CREATE INDEX "_proyectos_v_rels_media_id_idx" ON "_proyectos_v_rels" USING btree ("media_id");
  CREATE INDEX "_proyectos_v_rels_paginas_id_idx" ON "_proyectos_v_rels" USING btree ("paginas_id");
  CREATE INDEX "_proyectos_v_rels_tipologias_id_idx" ON "_proyectos_v_rels" USING btree ("tipologias_id");
  CREATE INDEX "_proyectos_v_rels_proyectos_id_idx" ON "_proyectos_v_rels" USING btree ("proyectos_id");
  CREATE INDEX "_proyectos_v_rels_guias_id_idx" ON "_proyectos_v_rels" USING btree ("guias_id");
  CREATE INDEX "_proyectos_v_rels_materiales_id_idx" ON "_proyectos_v_rels" USING btree ("materiales_id");
  CREATE INDEX "guias_blocks_guia_texto_order_idx" ON "guias_blocks_guia_texto" USING btree ("_order");
  CREATE INDEX "guias_blocks_guia_texto_parent_id_idx" ON "guias_blocks_guia_texto" USING btree ("_parent_id");
  CREATE INDEX "guias_blocks_guia_texto_path_idx" ON "guias_blocks_guia_texto" USING btree ("_path");
  CREATE INDEX "guias_blocks_guia_medidas_filas_order_idx" ON "guias_blocks_guia_medidas_filas" USING btree ("_order");
  CREATE INDEX "guias_blocks_guia_medidas_filas_parent_id_idx" ON "guias_blocks_guia_medidas_filas" USING btree ("_parent_id");
  CREATE INDEX "guias_blocks_guia_medidas_order_idx" ON "guias_blocks_guia_medidas" USING btree ("_order");
  CREATE INDEX "guias_blocks_guia_medidas_parent_id_idx" ON "guias_blocks_guia_medidas" USING btree ("_parent_id");
  CREATE INDEX "guias_blocks_guia_medidas_path_idx" ON "guias_blocks_guia_medidas" USING btree ("_path");
  CREATE INDEX "guias_blocks_guia_imagen_order_idx" ON "guias_blocks_guia_imagen" USING btree ("_order");
  CREATE INDEX "guias_blocks_guia_imagen_parent_id_idx" ON "guias_blocks_guia_imagen" USING btree ("_parent_id");
  CREATE INDEX "guias_blocks_guia_imagen_path_idx" ON "guias_blocks_guia_imagen" USING btree ("_path");
  CREATE INDEX "guias_blocks_guia_imagen_imagen_idx" ON "guias_blocks_guia_imagen" USING btree ("imagen_id");
  CREATE INDEX "guias_preguntas_frecuentes_order_idx" ON "guias_preguntas_frecuentes" USING btree ("_order");
  CREATE INDEX "guias_preguntas_frecuentes_parent_id_idx" ON "guias_preguntas_frecuentes" USING btree ("_parent_id");
  CREATE INDEX "guias__order_idx" ON "guias" USING btree ("_order");
  CREATE UNIQUE INDEX "guias_slug_idx" ON "guias" USING btree ("slug");
  CREATE INDEX "guias_portada_idx" ON "guias" USING btree ("portada_id");
  CREATE INDEX "guias_meta_meta_image_idx" ON "guias" USING btree ("meta_image_id");
  CREATE INDEX "guias_updated_at_idx" ON "guias" USING btree ("updated_at");
  CREATE INDEX "guias_created_at_idx" ON "guias" USING btree ("created_at");
  CREATE INDEX "guias__status_idx" ON "guias" USING btree ("_status");
  CREATE INDEX "guias_rels_order_idx" ON "guias_rels" USING btree ("order");
  CREATE INDEX "guias_rels_parent_idx" ON "guias_rels" USING btree ("parent_id");
  CREATE INDEX "guias_rels_path_idx" ON "guias_rels" USING btree ("path");
  CREATE INDEX "guias_rels_tipologias_id_idx" ON "guias_rels" USING btree ("tipologias_id");
  CREATE INDEX "_guias_v_blocks_guia_texto_order_idx" ON "_guias_v_blocks_guia_texto" USING btree ("_order");
  CREATE INDEX "_guias_v_blocks_guia_texto_parent_id_idx" ON "_guias_v_blocks_guia_texto" USING btree ("_parent_id");
  CREATE INDEX "_guias_v_blocks_guia_texto_path_idx" ON "_guias_v_blocks_guia_texto" USING btree ("_path");
  CREATE INDEX "_guias_v_blocks_guia_medidas_filas_order_idx" ON "_guias_v_blocks_guia_medidas_filas" USING btree ("_order");
  CREATE INDEX "_guias_v_blocks_guia_medidas_filas_parent_id_idx" ON "_guias_v_blocks_guia_medidas_filas" USING btree ("_parent_id");
  CREATE INDEX "_guias_v_blocks_guia_medidas_order_idx" ON "_guias_v_blocks_guia_medidas" USING btree ("_order");
  CREATE INDEX "_guias_v_blocks_guia_medidas_parent_id_idx" ON "_guias_v_blocks_guia_medidas" USING btree ("_parent_id");
  CREATE INDEX "_guias_v_blocks_guia_medidas_path_idx" ON "_guias_v_blocks_guia_medidas" USING btree ("_path");
  CREATE INDEX "_guias_v_blocks_guia_imagen_order_idx" ON "_guias_v_blocks_guia_imagen" USING btree ("_order");
  CREATE INDEX "_guias_v_blocks_guia_imagen_parent_id_idx" ON "_guias_v_blocks_guia_imagen" USING btree ("_parent_id");
  CREATE INDEX "_guias_v_blocks_guia_imagen_path_idx" ON "_guias_v_blocks_guia_imagen" USING btree ("_path");
  CREATE INDEX "_guias_v_blocks_guia_imagen_imagen_idx" ON "_guias_v_blocks_guia_imagen" USING btree ("imagen_id");
  CREATE INDEX "_guias_v_version_preguntas_frecuentes_order_idx" ON "_guias_v_version_preguntas_frecuentes" USING btree ("_order");
  CREATE INDEX "_guias_v_version_preguntas_frecuentes_parent_id_idx" ON "_guias_v_version_preguntas_frecuentes" USING btree ("_parent_id");
  CREATE INDEX "_guias_v_parent_idx" ON "_guias_v" USING btree ("parent_id");
  CREATE INDEX "_guias_v_version_version__order_idx" ON "_guias_v" USING btree ("version__order");
  CREATE INDEX "_guias_v_version_version_slug_idx" ON "_guias_v" USING btree ("version_slug");
  CREATE INDEX "_guias_v_version_version_portada_idx" ON "_guias_v" USING btree ("version_portada_id");
  CREATE INDEX "_guias_v_version_meta_version_meta_image_idx" ON "_guias_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_guias_v_version_version_updated_at_idx" ON "_guias_v" USING btree ("version_updated_at");
  CREATE INDEX "_guias_v_version_version_created_at_idx" ON "_guias_v" USING btree ("version_created_at");
  CREATE INDEX "_guias_v_version_version__status_idx" ON "_guias_v" USING btree ("version__status");
  CREATE INDEX "_guias_v_created_at_idx" ON "_guias_v" USING btree ("created_at");
  CREATE INDEX "_guias_v_updated_at_idx" ON "_guias_v" USING btree ("updated_at");
  CREATE INDEX "_guias_v_latest_idx" ON "_guias_v" USING btree ("latest");
  CREATE INDEX "_guias_v_rels_order_idx" ON "_guias_v_rels" USING btree ("order");
  CREATE INDEX "_guias_v_rels_parent_idx" ON "_guias_v_rels" USING btree ("parent_id");
  CREATE INDEX "_guias_v_rels_path_idx" ON "_guias_v_rels" USING btree ("path");
  CREATE INDEX "_guias_v_rels_tipologias_id_idx" ON "_guias_v_rels" USING btree ("tipologias_id");
  CREATE INDEX "testimonios_proyecto_idx" ON "testimonios" USING btree ("proyecto_id");
  CREATE INDEX "testimonios_updated_at_idx" ON "testimonios" USING btree ("updated_at");
  CREATE INDEX "testimonios_created_at_idx" ON "testimonios" USING btree ("created_at");
  CREATE INDEX "materiales_espesores_order_idx" ON "materiales_espesores" USING btree ("_order");
  CREATE INDEX "materiales_espesores_parent_id_idx" ON "materiales_espesores" USING btree ("_parent_id");
  CREATE INDEX "materiales__order_idx" ON "materiales" USING btree ("_order");
  CREATE UNIQUE INDEX "materiales_slug_idx" ON "materiales" USING btree ("slug");
  CREATE INDEX "materiales_familia_idx" ON "materiales" USING btree ("familia_id");
  CREATE INDEX "materiales_acabado_idx" ON "materiales" USING btree ("acabado_id");
  CREATE INDEX "materiales_imagen_textura_idx" ON "materiales" USING btree ("imagen_textura_id");
  CREATE INDEX "materiales_imagen_ambiente_idx" ON "materiales" USING btree ("imagen_ambiente_id");
  CREATE INDEX "materiales_updated_at_idx" ON "materiales" USING btree ("updated_at");
  CREATE INDEX "materiales_created_at_idx" ON "materiales" USING btree ("created_at");
  CREATE INDEX "categorias_material__order_idx" ON "categorias_material" USING btree ("_order");
  CREATE UNIQUE INDEX "categorias_material_slug_idx" ON "categorias_material" USING btree ("slug");
  CREATE INDEX "categorias_material_imagen_idx" ON "categorias_material" USING btree ("imagen_id");
  CREATE INDEX "categorias_material_updated_at_idx" ON "categorias_material" USING btree ("updated_at");
  CREATE INDEX "categorias_material_created_at_idx" ON "categorias_material" USING btree ("created_at");
  CREATE INDEX "acabados_material__order_idx" ON "acabados_material" USING btree ("_order");
  CREATE UNIQUE INDEX "acabados_material_slug_idx" ON "acabados_material" USING btree ("slug");
  CREATE INDEX "acabados_material_updated_at_idx" ON "acabados_material" USING btree ("updated_at");
  CREATE INDEX "acabados_material_created_at_idx" ON "acabados_material" USING btree ("created_at");
  CREATE INDEX "consultas_updated_at_idx" ON "consultas" USING btree ("updated_at");
  CREATE INDEX "consultas_created_at_idx" ON "consultas" USING btree ("created_at");
  CREATE INDEX "consultas_rels_order_idx" ON "consultas_rels" USING btree ("order");
  CREATE INDEX "consultas_rels_parent_idx" ON "consultas_rels" USING btree ("parent_id");
  CREATE INDEX "consultas_rels_path_idx" ON "consultas_rels" USING btree ("path");
  CREATE INDEX "consultas_rels_tipologias_id_idx" ON "consultas_rels" USING btree ("tipologias_id");
  CREATE INDEX "consultas_rels_adjuntos_consultas_id_idx" ON "consultas_rels" USING btree ("adjuntos_consultas_id");
  CREATE INDEX "adjuntos_consultas_updated_at_idx" ON "adjuntos_consultas" USING btree ("updated_at");
  CREATE INDEX "adjuntos_consultas_created_at_idx" ON "adjuntos_consultas" USING btree ("created_at");
  CREATE UNIQUE INDEX "adjuntos_consultas_filename_idx" ON "adjuntos_consultas" USING btree ("filename");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_w480_sizes_w480_filename_idx" ON "media" USING btree ("sizes_w480_filename");
  CREATE INDEX "media_sizes_w768_sizes_w768_filename_idx" ON "media" USING btree ("sizes_w768_filename");
  CREATE INDEX "media_sizes_w1080_sizes_w1080_filename_idx" ON "media" USING btree ("sizes_w1080_filename");
  CREATE INDEX "media_sizes_w1440_sizes_w1440_filename_idx" ON "media" USING btree ("sizes_w1440_filename");
  CREATE INDEX "media_sizes_w1920_sizes_w1920_filename_idx" ON "media" USING btree ("sizes_w1920_filename");
  CREATE INDEX "media_sizes_w2560_sizes_w2560_filename_idx" ON "media" USING btree ("sizes_w2560_filename");
  CREATE UNIQUE INDEX "productos_slug_idx" ON "productos" USING btree ("slug");
  CREATE INDEX "productos_updated_at_idx" ON "productos" USING btree ("updated_at");
  CREATE INDEX "productos_created_at_idx" ON "productos" USING btree ("created_at");
  CREATE INDEX "productos__status_idx" ON "productos" USING btree ("_status");
  CREATE INDEX "productos_rels_order_idx" ON "productos_rels" USING btree ("order");
  CREATE INDEX "productos_rels_parent_idx" ON "productos_rels" USING btree ("parent_id");
  CREATE INDEX "productos_rels_path_idx" ON "productos_rels" USING btree ("path");
  CREATE INDEX "productos_rels_media_id_idx" ON "productos_rels" USING btree ("media_id");
  CREATE INDEX "productos_rels_materiales_id_idx" ON "productos_rels" USING btree ("materiales_id");
  CREATE INDEX "_productos_v_parent_idx" ON "_productos_v" USING btree ("parent_id");
  CREATE INDEX "_productos_v_version_version_slug_idx" ON "_productos_v" USING btree ("version_slug");
  CREATE INDEX "_productos_v_version_version_updated_at_idx" ON "_productos_v" USING btree ("version_updated_at");
  CREATE INDEX "_productos_v_version_version_created_at_idx" ON "_productos_v" USING btree ("version_created_at");
  CREATE INDEX "_productos_v_version_version__status_idx" ON "_productos_v" USING btree ("version__status");
  CREATE INDEX "_productos_v_created_at_idx" ON "_productos_v" USING btree ("created_at");
  CREATE INDEX "_productos_v_updated_at_idx" ON "_productos_v" USING btree ("updated_at");
  CREATE INDEX "_productos_v_latest_idx" ON "_productos_v" USING btree ("latest");
  CREATE INDEX "_productos_v_rels_order_idx" ON "_productos_v_rels" USING btree ("order");
  CREATE INDEX "_productos_v_rels_parent_idx" ON "_productos_v_rels" USING btree ("parent_id");
  CREATE INDEX "_productos_v_rels_path_idx" ON "_productos_v_rels" USING btree ("path");
  CREATE INDEX "_productos_v_rels_media_id_idx" ON "_productos_v_rels" USING btree ("media_id");
  CREATE INDEX "_productos_v_rels_materiales_id_idx" ON "_productos_v_rels" USING btree ("materiales_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_paginas_id_idx" ON "redirects_rels" USING btree ("paginas_id");
  CREATE INDEX "redirects_rels_tipologias_id_idx" ON "redirects_rels" USING btree ("tipologias_id");
  CREATE INDEX "redirects_rels_proyectos_id_idx" ON "redirects_rels" USING btree ("proyectos_id");
  CREATE INDEX "redirects_rels_guias_id_idx" ON "redirects_rels" USING btree ("guias_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_paginas_id_idx" ON "payload_locked_documents_rels" USING btree ("paginas_id");
  CREATE INDEX "payload_locked_documents_rels_tipologias_id_idx" ON "payload_locked_documents_rels" USING btree ("tipologias_id");
  CREATE INDEX "payload_locked_documents_rels_proyectos_id_idx" ON "payload_locked_documents_rels" USING btree ("proyectos_id");
  CREATE INDEX "payload_locked_documents_rels_guias_id_idx" ON "payload_locked_documents_rels" USING btree ("guias_id");
  CREATE INDEX "payload_locked_documents_rels_testimonios_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonios_id");
  CREATE INDEX "payload_locked_documents_rels_materiales_id_idx" ON "payload_locked_documents_rels" USING btree ("materiales_id");
  CREATE INDEX "payload_locked_documents_rels_categorias_material_id_idx" ON "payload_locked_documents_rels" USING btree ("categorias_material_id");
  CREATE INDEX "payload_locked_documents_rels_acabados_material_id_idx" ON "payload_locked_documents_rels" USING btree ("acabados_material_id");
  CREATE INDEX "payload_locked_documents_rels_consultas_id_idx" ON "payload_locked_documents_rels" USING btree ("consultas_id");
  CREATE INDEX "payload_locked_documents_rels_adjuntos_consultas_id_idx" ON "payload_locked_documents_rels" USING btree ("adjuntos_consultas_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_productos_id_idx" ON "payload_locked_documents_rels" USING btree ("productos_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_blocks_hero_order_idx" ON "home_blocks_hero" USING btree ("_order");
  CREATE INDEX "home_blocks_hero_parent_id_idx" ON "home_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_hero_path_idx" ON "home_blocks_hero" USING btree ("_path");
  CREATE INDEX "home_blocks_hero_media_idx" ON "home_blocks_hero" USING btree ("media_id");
  CREATE INDEX "home_blocks_hero_poster_idx" ON "home_blocks_hero" USING btree ("poster_id");
  CREATE INDEX "home_blocks_quienes_somos_puntos_order_idx" ON "home_blocks_quienes_somos_puntos" USING btree ("_order");
  CREATE INDEX "home_blocks_quienes_somos_puntos_parent_id_idx" ON "home_blocks_quienes_somos_puntos" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_quienes_somos_order_idx" ON "home_blocks_quienes_somos" USING btree ("_order");
  CREATE INDEX "home_blocks_quienes_somos_parent_id_idx" ON "home_blocks_quienes_somos" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_quienes_somos_path_idx" ON "home_blocks_quienes_somos" USING btree ("_path");
  CREATE INDEX "home_blocks_servicios_items_order_idx" ON "home_blocks_servicios_items" USING btree ("_order");
  CREATE INDEX "home_blocks_servicios_items_parent_id_idx" ON "home_blocks_servicios_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_servicios_items_imagen_idx" ON "home_blocks_servicios_items" USING btree ("imagen_id");
  CREATE INDEX "home_blocks_servicios_order_idx" ON "home_blocks_servicios" USING btree ("_order");
  CREATE INDEX "home_blocks_servicios_parent_id_idx" ON "home_blocks_servicios" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_servicios_path_idx" ON "home_blocks_servicios" USING btree ("_path");
  CREATE INDEX "home_blocks_experiencia_cifras_order_idx" ON "home_blocks_experiencia_cifras" USING btree ("_order");
  CREATE INDEX "home_blocks_experiencia_cifras_parent_id_idx" ON "home_blocks_experiencia_cifras" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_experiencia_order_idx" ON "home_blocks_experiencia" USING btree ("_order");
  CREATE INDEX "home_blocks_experiencia_parent_id_idx" ON "home_blocks_experiencia" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_experiencia_path_idx" ON "home_blocks_experiencia" USING btree ("_path");
  CREATE INDEX "home_blocks_que_fabricamos_order_idx" ON "home_blocks_que_fabricamos" USING btree ("_order");
  CREATE INDEX "home_blocks_que_fabricamos_parent_id_idx" ON "home_blocks_que_fabricamos" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_que_fabricamos_path_idx" ON "home_blocks_que_fabricamos" USING btree ("_path");
  CREATE INDEX "home_blocks_que_fabricamos_tarjeta_obras_tarjeta_obras_i_idx" ON "home_blocks_que_fabricamos" USING btree ("tarjeta_obras_imagen_id");
  CREATE INDEX "home_blocks_materiales_adelanto_order_idx" ON "home_blocks_materiales_adelanto" USING btree ("_order");
  CREATE INDEX "home_blocks_materiales_adelanto_parent_id_idx" ON "home_blocks_materiales_adelanto" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_materiales_adelanto_path_idx" ON "home_blocks_materiales_adelanto" USING btree ("_path");
  CREATE INDEX "home_blocks_fabricacion_capacidades_order_idx" ON "home_blocks_fabricacion_capacidades" USING btree ("_order");
  CREATE INDEX "home_blocks_fabricacion_capacidades_parent_id_idx" ON "home_blocks_fabricacion_capacidades" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_fabricacion_capacidades_imagen_idx" ON "home_blocks_fabricacion_capacidades" USING btree ("imagen_id");
  CREATE INDEX "home_blocks_fabricacion_order_idx" ON "home_blocks_fabricacion" USING btree ("_order");
  CREATE INDEX "home_blocks_fabricacion_parent_id_idx" ON "home_blocks_fabricacion" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_fabricacion_path_idx" ON "home_blocks_fabricacion" USING btree ("_path");
  CREATE INDEX "home_blocks_fabricacion_video_idx" ON "home_blocks_fabricacion" USING btree ("video_id");
  CREATE INDEX "home_blocks_proceso_pasos_order_idx" ON "home_blocks_proceso_pasos" USING btree ("_order");
  CREATE INDEX "home_blocks_proceso_pasos_parent_id_idx" ON "home_blocks_proceso_pasos" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_proceso_pasos_imagen_idx" ON "home_blocks_proceso_pasos" USING btree ("imagen_id");
  CREATE INDEX "home_blocks_proceso_order_idx" ON "home_blocks_proceso" USING btree ("_order");
  CREATE INDEX "home_blocks_proceso_parent_id_idx" ON "home_blocks_proceso" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_proceso_path_idx" ON "home_blocks_proceso" USING btree ("_path");
  CREATE INDEX "home_blocks_proyecto_destacado_order_idx" ON "home_blocks_proyecto_destacado" USING btree ("_order");
  CREATE INDEX "home_blocks_proyecto_destacado_parent_id_idx" ON "home_blocks_proyecto_destacado" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_proyecto_destacado_path_idx" ON "home_blocks_proyecto_destacado" USING btree ("_path");
  CREATE INDEX "home_blocks_proyecto_destacado_proyecto_idx" ON "home_blocks_proyecto_destacado" USING btree ("proyecto_id");
  CREATE INDEX "home_blocks_cta_presupuesto_order_idx" ON "home_blocks_cta_presupuesto" USING btree ("_order");
  CREATE INDEX "home_blocks_cta_presupuesto_parent_id_idx" ON "home_blocks_cta_presupuesto" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_cta_presupuesto_path_idx" ON "home_blocks_cta_presupuesto" USING btree ("_path");
  CREATE INDEX "home_blocks_contacto_order_idx" ON "home_blocks_contacto" USING btree ("_order");
  CREATE INDEX "home_blocks_contacto_parent_id_idx" ON "home_blocks_contacto" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_contacto_path_idx" ON "home_blocks_contacto" USING btree ("_path");
  CREATE INDEX "home_blocks_texto_rico_order_idx" ON "home_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "home_blocks_texto_rico_parent_id_idx" ON "home_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_texto_rico_path_idx" ON "home_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "home_blocks_galeria_order_idx" ON "home_blocks_galeria" USING btree ("_order");
  CREATE INDEX "home_blocks_galeria_parent_id_idx" ON "home_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_galeria_path_idx" ON "home_blocks_galeria" USING btree ("_path");
  CREATE INDEX "home_blocks_cita_order_idx" ON "home_blocks_cita" USING btree ("_order");
  CREATE INDEX "home_blocks_cita_parent_id_idx" ON "home_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_cita_path_idx" ON "home_blocks_cita" USING btree ("_path");
  CREATE INDEX "home_blocks_imagen_completa_order_idx" ON "home_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "home_blocks_imagen_completa_parent_id_idx" ON "home_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_imagen_completa_path_idx" ON "home_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "home_blocks_imagen_completa_imagen_idx" ON "home_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "home_blocks_split_order_idx" ON "home_blocks_split" USING btree ("_order");
  CREATE INDEX "home_blocks_split_parent_id_idx" ON "home_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_split_path_idx" ON "home_blocks_split" USING btree ("_path");
  CREATE INDEX "home_blocks_split_imagen_idx" ON "home_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "home_meta_meta_image_idx" ON "home" USING btree ("meta_image_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "home_rels_order_idx" ON "home_rels" USING btree ("order");
  CREATE INDEX "home_rels_parent_idx" ON "home_rels" USING btree ("parent_id");
  CREATE INDEX "home_rels_path_idx" ON "home_rels" USING btree ("path");
  CREATE INDEX "home_rels_paginas_id_idx" ON "home_rels" USING btree ("paginas_id");
  CREATE INDEX "home_rels_tipologias_id_idx" ON "home_rels" USING btree ("tipologias_id");
  CREATE INDEX "home_rels_proyectos_id_idx" ON "home_rels" USING btree ("proyectos_id");
  CREATE INDEX "home_rels_guias_id_idx" ON "home_rels" USING btree ("guias_id");
  CREATE INDEX "home_rels_media_id_idx" ON "home_rels" USING btree ("media_id");
  CREATE INDEX "home_rels_materiales_id_idx" ON "home_rels" USING btree ("materiales_id");
  CREATE INDEX "_home_v_blocks_hero_order_idx" ON "_home_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_hero_parent_id_idx" ON "_home_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_hero_path_idx" ON "_home_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_hero_media_idx" ON "_home_v_blocks_hero" USING btree ("media_id");
  CREATE INDEX "_home_v_blocks_hero_poster_idx" ON "_home_v_blocks_hero" USING btree ("poster_id");
  CREATE INDEX "_home_v_blocks_quienes_somos_puntos_order_idx" ON "_home_v_blocks_quienes_somos_puntos" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_quienes_somos_puntos_parent_id_idx" ON "_home_v_blocks_quienes_somos_puntos" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_quienes_somos_order_idx" ON "_home_v_blocks_quienes_somos" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_quienes_somos_parent_id_idx" ON "_home_v_blocks_quienes_somos" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_quienes_somos_path_idx" ON "_home_v_blocks_quienes_somos" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_servicios_items_order_idx" ON "_home_v_blocks_servicios_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_servicios_items_parent_id_idx" ON "_home_v_blocks_servicios_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_servicios_items_imagen_idx" ON "_home_v_blocks_servicios_items" USING btree ("imagen_id");
  CREATE INDEX "_home_v_blocks_servicios_order_idx" ON "_home_v_blocks_servicios" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_servicios_parent_id_idx" ON "_home_v_blocks_servicios" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_servicios_path_idx" ON "_home_v_blocks_servicios" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_experiencia_cifras_order_idx" ON "_home_v_blocks_experiencia_cifras" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_experiencia_cifras_parent_id_idx" ON "_home_v_blocks_experiencia_cifras" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_experiencia_order_idx" ON "_home_v_blocks_experiencia" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_experiencia_parent_id_idx" ON "_home_v_blocks_experiencia" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_experiencia_path_idx" ON "_home_v_blocks_experiencia" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_que_fabricamos_order_idx" ON "_home_v_blocks_que_fabricamos" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_que_fabricamos_parent_id_idx" ON "_home_v_blocks_que_fabricamos" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_que_fabricamos_path_idx" ON "_home_v_blocks_que_fabricamos" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_que_fabricamos_tarjeta_obras_tarjeta_obra_idx" ON "_home_v_blocks_que_fabricamos" USING btree ("tarjeta_obras_imagen_id");
  CREATE INDEX "_home_v_blocks_materiales_adelanto_order_idx" ON "_home_v_blocks_materiales_adelanto" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_materiales_adelanto_parent_id_idx" ON "_home_v_blocks_materiales_adelanto" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_materiales_adelanto_path_idx" ON "_home_v_blocks_materiales_adelanto" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_fabricacion_capacidades_order_idx" ON "_home_v_blocks_fabricacion_capacidades" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_fabricacion_capacidades_parent_id_idx" ON "_home_v_blocks_fabricacion_capacidades" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_fabricacion_capacidades_imagen_idx" ON "_home_v_blocks_fabricacion_capacidades" USING btree ("imagen_id");
  CREATE INDEX "_home_v_blocks_fabricacion_order_idx" ON "_home_v_blocks_fabricacion" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_fabricacion_parent_id_idx" ON "_home_v_blocks_fabricacion" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_fabricacion_path_idx" ON "_home_v_blocks_fabricacion" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_fabricacion_video_idx" ON "_home_v_blocks_fabricacion" USING btree ("video_id");
  CREATE INDEX "_home_v_blocks_proceso_pasos_order_idx" ON "_home_v_blocks_proceso_pasos" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_proceso_pasos_parent_id_idx" ON "_home_v_blocks_proceso_pasos" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_proceso_pasos_imagen_idx" ON "_home_v_blocks_proceso_pasos" USING btree ("imagen_id");
  CREATE INDEX "_home_v_blocks_proceso_order_idx" ON "_home_v_blocks_proceso" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_proceso_parent_id_idx" ON "_home_v_blocks_proceso" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_proceso_path_idx" ON "_home_v_blocks_proceso" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_proyecto_destacado_order_idx" ON "_home_v_blocks_proyecto_destacado" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_proyecto_destacado_parent_id_idx" ON "_home_v_blocks_proyecto_destacado" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_proyecto_destacado_path_idx" ON "_home_v_blocks_proyecto_destacado" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_proyecto_destacado_proyecto_idx" ON "_home_v_blocks_proyecto_destacado" USING btree ("proyecto_id");
  CREATE INDEX "_home_v_blocks_cta_presupuesto_order_idx" ON "_home_v_blocks_cta_presupuesto" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_cta_presupuesto_parent_id_idx" ON "_home_v_blocks_cta_presupuesto" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_cta_presupuesto_path_idx" ON "_home_v_blocks_cta_presupuesto" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_contacto_order_idx" ON "_home_v_blocks_contacto" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_contacto_parent_id_idx" ON "_home_v_blocks_contacto" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_contacto_path_idx" ON "_home_v_blocks_contacto" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_texto_rico_order_idx" ON "_home_v_blocks_texto_rico" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_texto_rico_parent_id_idx" ON "_home_v_blocks_texto_rico" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_texto_rico_path_idx" ON "_home_v_blocks_texto_rico" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_galeria_order_idx" ON "_home_v_blocks_galeria" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_galeria_parent_id_idx" ON "_home_v_blocks_galeria" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_galeria_path_idx" ON "_home_v_blocks_galeria" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_cita_order_idx" ON "_home_v_blocks_cita" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_cita_parent_id_idx" ON "_home_v_blocks_cita" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_cita_path_idx" ON "_home_v_blocks_cita" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_imagen_completa_order_idx" ON "_home_v_blocks_imagen_completa" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_imagen_completa_parent_id_idx" ON "_home_v_blocks_imagen_completa" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_imagen_completa_path_idx" ON "_home_v_blocks_imagen_completa" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_imagen_completa_imagen_idx" ON "_home_v_blocks_imagen_completa" USING btree ("imagen_id");
  CREATE INDEX "_home_v_blocks_split_order_idx" ON "_home_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_split_parent_id_idx" ON "_home_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_split_path_idx" ON "_home_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_split_imagen_idx" ON "_home_v_blocks_split" USING btree ("imagen_id");
  CREATE INDEX "_home_v_version_meta_version_meta_image_idx" ON "_home_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_home_v_rels_order_idx" ON "_home_v_rels" USING btree ("order");
  CREATE INDEX "_home_v_rels_parent_idx" ON "_home_v_rels" USING btree ("parent_id");
  CREATE INDEX "_home_v_rels_path_idx" ON "_home_v_rels" USING btree ("path");
  CREATE INDEX "_home_v_rels_paginas_id_idx" ON "_home_v_rels" USING btree ("paginas_id");
  CREATE INDEX "_home_v_rels_tipologias_id_idx" ON "_home_v_rels" USING btree ("tipologias_id");
  CREATE INDEX "_home_v_rels_proyectos_id_idx" ON "_home_v_rels" USING btree ("proyectos_id");
  CREATE INDEX "_home_v_rels_guias_id_idx" ON "_home_v_rels" USING btree ("guias_id");
  CREATE INDEX "_home_v_rels_media_id_idx" ON "_home_v_rels" USING btree ("media_id");
  CREATE INDEX "_home_v_rels_materiales_id_idx" ON "_home_v_rels" USING btree ("materiales_id");
  CREATE INDEX "contacto_zona_trabajo_order_idx" ON "contacto_zona_trabajo" USING btree ("_order");
  CREATE INDEX "contacto_zona_trabajo_parent_id_idx" ON "contacto_zona_trabajo" USING btree ("_parent_id");
  CREATE INDEX "contacto_redes_order_idx" ON "contacto_redes" USING btree ("_order");
  CREATE INDEX "contacto_redes_parent_id_idx" ON "contacto_redes" USING btree ("_parent_id");
  CREATE INDEX "contacto_mapa_imagen_idx" ON "contacto" USING btree ("mapa_imagen_id");
  CREATE INDEX "navegacion_items_hijos_order_idx" ON "navegacion_items_hijos" USING btree ("_order");
  CREATE INDEX "navegacion_items_hijos_parent_id_idx" ON "navegacion_items_hijos" USING btree ("_parent_id");
  CREATE INDEX "navegacion_items_order_idx" ON "navegacion_items" USING btree ("_order");
  CREATE INDEX "navegacion_items_parent_id_idx" ON "navegacion_items" USING btree ("_parent_id");
  CREATE INDEX "navegacion_rels_order_idx" ON "navegacion_rels" USING btree ("order");
  CREATE INDEX "navegacion_rels_parent_idx" ON "navegacion_rels" USING btree ("parent_id");
  CREATE INDEX "navegacion_rels_path_idx" ON "navegacion_rels" USING btree ("path");
  CREATE INDEX "navegacion_rels_paginas_id_idx" ON "navegacion_rels" USING btree ("paginas_id");
  CREATE INDEX "navegacion_rels_tipologias_id_idx" ON "navegacion_rels" USING btree ("tipologias_id");
  CREATE INDEX "navegacion_rels_proyectos_id_idx" ON "navegacion_rels" USING btree ("proyectos_id");
  CREATE INDEX "navegacion_rels_guias_id_idx" ON "navegacion_rels" USING btree ("guias_id");
  CREATE INDEX "footer_columnas_links_order_idx" ON "footer_columnas_links" USING btree ("_order");
  CREATE INDEX "footer_columnas_links_parent_id_idx" ON "footer_columnas_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columnas_order_idx" ON "footer_columnas" USING btree ("_order");
  CREATE INDEX "footer_columnas_parent_id_idx" ON "footer_columnas" USING btree ("_parent_id");
  CREATE INDEX "footer_links_legales_order_idx" ON "footer_links_legales" USING btree ("_order");
  CREATE INDEX "footer_links_legales_parent_id_idx" ON "footer_links_legales" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_paginas_id_idx" ON "footer_rels" USING btree ("paginas_id");
  CREATE INDEX "footer_rels_tipologias_id_idx" ON "footer_rels" USING btree ("tipologias_id");
  CREATE INDEX "footer_rels_proyectos_id_idx" ON "footer_rels" USING btree ("proyectos_id");
  CREATE INDEX "footer_rels_guias_id_idx" ON "footer_rels" USING btree ("guias_id");
  CREATE INDEX "ajustes_marca_marca_logo_idx" ON "ajustes" USING btree ("marca_logo_id");
  CREATE INDEX "ajustes_marca_marca_logo_sobre_oscuro_idx" ON "ajustes" USING btree ("marca_logo_sobre_oscuro_id");
  CREATE INDEX "ajustes_seo_por_defecto_seo_por_defecto_imagen_o_g_idx" ON "ajustes" USING btree ("seo_por_defecto_imagen_o_g_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "paginas_blocks_texto_rico" CASCADE;
  DROP TABLE "paginas_blocks_galeria" CASCADE;
  DROP TABLE "paginas_blocks_cita" CASCADE;
  DROP TABLE "paginas_blocks_imagen_completa" CASCADE;
  DROP TABLE "paginas_blocks_split" CASCADE;
  DROP TABLE "faq_preguntas" CASCADE;
  DROP TABLE "faq" CASCADE;
  DROP TABLE "que_fab" CASCADE;
  DROP TABLE "paginas_blocks_quienes_somos_puntos" CASCADE;
  DROP TABLE "paginas_blocks_quienes_somos" CASCADE;
  DROP TABLE "destacado" CASCADE;
  DROP TABLE "paginas_blocks_proceso_pasos" CASCADE;
  DROP TABLE "paginas_blocks_proceso" CASCADE;
  DROP TABLE "paginas_blocks_materiales_adelanto" CASCADE;
  DROP TABLE "paginas_blocks_formulario_obra" CASCADE;
  DROP TABLE "paginas_blocks_fabricacion_capacidades" CASCADE;
  DROP TABLE "paginas_blocks_fabricacion" CASCADE;
  DROP TABLE "paginas_blocks_zona_trabajo" CASCADE;
  DROP TABLE "paginas_blocks_contacto" CASCADE;
  DROP TABLE "paginas_blocks_cta_presupuesto" CASCADE;
  DROP TABLE "paginas" CASCADE;
  DROP TABLE "paginas_rels" CASCADE;
  DROP TABLE "_paginas_v_blocks_texto_rico" CASCADE;
  DROP TABLE "_paginas_v_blocks_galeria" CASCADE;
  DROP TABLE "_paginas_v_blocks_cita" CASCADE;
  DROP TABLE "_paginas_v_blocks_imagen_completa" CASCADE;
  DROP TABLE "_paginas_v_blocks_split" CASCADE;
  DROP TABLE "_faq_v_preguntas" CASCADE;
  DROP TABLE "_faq_v" CASCADE;
  DROP TABLE "_que_fab_v" CASCADE;
  DROP TABLE "_paginas_v_blocks_quienes_somos_puntos" CASCADE;
  DROP TABLE "_paginas_v_blocks_quienes_somos" CASCADE;
  DROP TABLE "_destacado_v" CASCADE;
  DROP TABLE "_paginas_v_blocks_proceso_pasos" CASCADE;
  DROP TABLE "_paginas_v_blocks_proceso" CASCADE;
  DROP TABLE "_paginas_v_blocks_materiales_adelanto" CASCADE;
  DROP TABLE "_paginas_v_blocks_formulario_obra" CASCADE;
  DROP TABLE "_paginas_v_blocks_fabricacion_capacidades" CASCADE;
  DROP TABLE "_paginas_v_blocks_fabricacion" CASCADE;
  DROP TABLE "_paginas_v_blocks_zona_trabajo" CASCADE;
  DROP TABLE "_paginas_v_blocks_contacto" CASCADE;
  DROP TABLE "_paginas_v_blocks_cta_presupuesto" CASCADE;
  DROP TABLE "_paginas_v" CASCADE;
  DROP TABLE "_paginas_v_rels" CASCADE;
  DROP TABLE "tipologias_blocks_texto_rico" CASCADE;
  DROP TABLE "tipologias_blocks_galeria" CASCADE;
  DROP TABLE "tipologias_blocks_cita" CASCADE;
  DROP TABLE "tipologias_blocks_imagen_completa" CASCADE;
  DROP TABLE "tipologias_blocks_split" CASCADE;
  DROP TABLE "tipologias_preguntas_frecuentes" CASCADE;
  DROP TABLE "tipologias" CASCADE;
  DROP TABLE "tipologias_rels" CASCADE;
  DROP TABLE "_tipologias_v_blocks_texto_rico" CASCADE;
  DROP TABLE "_tipologias_v_blocks_galeria" CASCADE;
  DROP TABLE "_tipologias_v_blocks_cita" CASCADE;
  DROP TABLE "_tipologias_v_blocks_imagen_completa" CASCADE;
  DROP TABLE "_tipologias_v_blocks_split" CASCADE;
  DROP TABLE "_tipologias_v_version_preguntas_frecuentes" CASCADE;
  DROP TABLE "_tipologias_v" CASCADE;
  DROP TABLE "_tipologias_v_rels" CASCADE;
  DROP TABLE "proyectos_galeria" CASCADE;
  DROP TABLE "proyectos_blocks_texto_rico" CASCADE;
  DROP TABLE "proyectos_blocks_galeria" CASCADE;
  DROP TABLE "proyectos_blocks_cita" CASCADE;
  DROP TABLE "proyectos_blocks_imagen_completa" CASCADE;
  DROP TABLE "proyectos_blocks_split" CASCADE;
  DROP TABLE "proyectos" CASCADE;
  DROP TABLE "proyectos_rels" CASCADE;
  DROP TABLE "_proyectos_v_version_galeria" CASCADE;
  DROP TABLE "_proyectos_v_blocks_texto_rico" CASCADE;
  DROP TABLE "_proyectos_v_blocks_galeria" CASCADE;
  DROP TABLE "_proyectos_v_blocks_cita" CASCADE;
  DROP TABLE "_proyectos_v_blocks_imagen_completa" CASCADE;
  DROP TABLE "_proyectos_v_blocks_split" CASCADE;
  DROP TABLE "_proyectos_v" CASCADE;
  DROP TABLE "_proyectos_v_rels" CASCADE;
  DROP TABLE "guias_blocks_guia_texto" CASCADE;
  DROP TABLE "guias_blocks_guia_medidas_filas" CASCADE;
  DROP TABLE "guias_blocks_guia_medidas" CASCADE;
  DROP TABLE "guias_blocks_guia_imagen" CASCADE;
  DROP TABLE "guias_preguntas_frecuentes" CASCADE;
  DROP TABLE "guias" CASCADE;
  DROP TABLE "guias_rels" CASCADE;
  DROP TABLE "_guias_v_blocks_guia_texto" CASCADE;
  DROP TABLE "_guias_v_blocks_guia_medidas_filas" CASCADE;
  DROP TABLE "_guias_v_blocks_guia_medidas" CASCADE;
  DROP TABLE "_guias_v_blocks_guia_imagen" CASCADE;
  DROP TABLE "_guias_v_version_preguntas_frecuentes" CASCADE;
  DROP TABLE "_guias_v" CASCADE;
  DROP TABLE "_guias_v_rels" CASCADE;
  DROP TABLE "testimonios" CASCADE;
  DROP TABLE "materiales_espesores" CASCADE;
  DROP TABLE "materiales" CASCADE;
  DROP TABLE "categorias_material" CASCADE;
  DROP TABLE "acabados_material" CASCADE;
  DROP TABLE "consultas" CASCADE;
  DROP TABLE "consultas_rels" CASCADE;
  DROP TABLE "adjuntos_consultas" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "productos" CASCADE;
  DROP TABLE "productos_rels" CASCADE;
  DROP TABLE "_productos_v" CASCADE;
  DROP TABLE "_productos_v_rels" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_blocks_hero" CASCADE;
  DROP TABLE "home_blocks_quienes_somos_puntos" CASCADE;
  DROP TABLE "home_blocks_quienes_somos" CASCADE;
  DROP TABLE "home_blocks_servicios_items" CASCADE;
  DROP TABLE "home_blocks_servicios" CASCADE;
  DROP TABLE "home_blocks_experiencia_cifras" CASCADE;
  DROP TABLE "home_blocks_experiencia" CASCADE;
  DROP TABLE "home_blocks_que_fabricamos" CASCADE;
  DROP TABLE "home_blocks_materiales_adelanto" CASCADE;
  DROP TABLE "home_blocks_fabricacion_capacidades" CASCADE;
  DROP TABLE "home_blocks_fabricacion" CASCADE;
  DROP TABLE "home_blocks_proceso_pasos" CASCADE;
  DROP TABLE "home_blocks_proceso" CASCADE;
  DROP TABLE "home_blocks_proyecto_destacado" CASCADE;
  DROP TABLE "home_blocks_cta_presupuesto" CASCADE;
  DROP TABLE "home_blocks_contacto" CASCADE;
  DROP TABLE "home_blocks_texto_rico" CASCADE;
  DROP TABLE "home_blocks_galeria" CASCADE;
  DROP TABLE "home_blocks_cita" CASCADE;
  DROP TABLE "home_blocks_imagen_completa" CASCADE;
  DROP TABLE "home_blocks_split" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_rels" CASCADE;
  DROP TABLE "_home_v_blocks_hero" CASCADE;
  DROP TABLE "_home_v_blocks_quienes_somos_puntos" CASCADE;
  DROP TABLE "_home_v_blocks_quienes_somos" CASCADE;
  DROP TABLE "_home_v_blocks_servicios_items" CASCADE;
  DROP TABLE "_home_v_blocks_servicios" CASCADE;
  DROP TABLE "_home_v_blocks_experiencia_cifras" CASCADE;
  DROP TABLE "_home_v_blocks_experiencia" CASCADE;
  DROP TABLE "_home_v_blocks_que_fabricamos" CASCADE;
  DROP TABLE "_home_v_blocks_materiales_adelanto" CASCADE;
  DROP TABLE "_home_v_blocks_fabricacion_capacidades" CASCADE;
  DROP TABLE "_home_v_blocks_fabricacion" CASCADE;
  DROP TABLE "_home_v_blocks_proceso_pasos" CASCADE;
  DROP TABLE "_home_v_blocks_proceso" CASCADE;
  DROP TABLE "_home_v_blocks_proyecto_destacado" CASCADE;
  DROP TABLE "_home_v_blocks_cta_presupuesto" CASCADE;
  DROP TABLE "_home_v_blocks_contacto" CASCADE;
  DROP TABLE "_home_v_blocks_texto_rico" CASCADE;
  DROP TABLE "_home_v_blocks_galeria" CASCADE;
  DROP TABLE "_home_v_blocks_cita" CASCADE;
  DROP TABLE "_home_v_blocks_imagen_completa" CASCADE;
  DROP TABLE "_home_v_blocks_split" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "_home_v_rels" CASCADE;
  DROP TABLE "contacto_zona_trabajo" CASCADE;
  DROP TABLE "contacto_redes" CASCADE;
  DROP TABLE "contacto" CASCADE;
  DROP TABLE "navegacion_items_hijos" CASCADE;
  DROP TABLE "navegacion_items" CASCADE;
  DROP TABLE "navegacion" CASCADE;
  DROP TABLE "navegacion_rels" CASCADE;
  DROP TABLE "footer_columnas_links" CASCADE;
  DROP TABLE "footer_columnas" CASCADE;
  DROP TABLE "footer_links_legales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "ajustes" CASCADE;
  DROP TYPE "public"."enum_paginas_blocks_texto_rico_tema";
  DROP TYPE "public"."enum_paginas_blocks_galeria_tema";
  DROP TYPE "public"."enum_paginas_blocks_cita_tema";
  DROP TYPE "public"."enum_paginas_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum_paginas_blocks_split_tema";
  DROP TYPE "public"."enum_paginas_blocks_split_imagen_a";
  DROP TYPE "public"."enum_paginas_blocks_split_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_split_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum_faq_tema";
  DROP TYPE "public"."enum_que_fab_tema";
  DROP TYPE "public"."enum_que_fab_tarjeta_obras_cta_accion";
  DROP TYPE "public"."enum_que_fab_tarjeta_obras_cta_variante";
  DROP TYPE "public"."enum_que_fab_tarjeta_obras_cta_link_tipo";
  DROP TYPE "public"."enum_que_fab_variante";
  DROP TYPE "public"."enum_que_fab_cta_accion";
  DROP TYPE "public"."enum_que_fab_cta_variante";
  DROP TYPE "public"."enum_que_fab_cta_link_tipo";
  DROP TYPE "public"."enum_paginas_blocks_quienes_somos_tema";
  DROP TYPE "public"."enum_paginas_blocks_quienes_somos_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_quienes_somos_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_quienes_somos_cta_link_tipo";
  DROP TYPE "public"."enum_destacado_tema";
  DROP TYPE "public"."enum_destacado_cta_primario_accion";
  DROP TYPE "public"."enum_destacado_cta_primario_variante";
  DROP TYPE "public"."enum_destacado_cta_primario_link_tipo";
  DROP TYPE "public"."enum_destacado_cta_secundario_accion";
  DROP TYPE "public"."enum_destacado_cta_secundario_variante";
  DROP TYPE "public"."enum_destacado_cta_secundario_link_tipo";
  DROP TYPE "public"."enum_paginas_blocks_proceso_tema";
  DROP TYPE "public"."enum_paginas_blocks_materiales_adelanto_tema";
  DROP TYPE "public"."enum_paginas_blocks_materiales_adelanto_seleccion";
  DROP TYPE "public"."enum_paginas_blocks_materiales_adelanto_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_materiales_adelanto_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_materiales_adelanto_cta_link_tipo";
  DROP TYPE "public"."enum_paginas_blocks_formulario_obra_tema";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_tema";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_fabricacion_cta_link_tipo";
  DROP TYPE "public"."enum_paginas_blocks_zona_trabajo_tema";
  DROP TYPE "public"."enum_paginas_blocks_zona_trabajo_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_zona_trabajo_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_zona_trabajo_cta_link_tipo";
  DROP TYPE "public"."enum_paginas_blocks_contacto_tema";
  DROP TYPE "public"."enum_paginas_blocks_contacto_cta_accion";
  DROP TYPE "public"."enum_paginas_blocks_contacto_cta_variante";
  DROP TYPE "public"."enum_paginas_blocks_contacto_cta_link_tipo";
  DROP TYPE "public"."enum_paginas_blocks_cta_presupuesto_tema";
  DROP TYPE "public"."enum_paginas_blocks_cta_presupuesto_cta_primario_accion";
  DROP TYPE "public"."enum_paginas_blocks_cta_presupuesto_cta_primario_variante";
  DROP TYPE "public"."enum_paginas_blocks_cta_presupuesto_cta_primario_link_tipo";
  DROP TYPE "public"."enum_paginas_status";
  DROP TYPE "public"."enum__paginas_v_blocks_texto_rico_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_galeria_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_cita_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_split_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_split_imagen_a";
  DROP TYPE "public"."enum__paginas_v_blocks_split_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_split_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum__faq_v_tema";
  DROP TYPE "public"."enum__que_fab_v_tema";
  DROP TYPE "public"."enum__que_fab_v_tarjeta_obras_cta_accion";
  DROP TYPE "public"."enum__que_fab_v_tarjeta_obras_cta_variante";
  DROP TYPE "public"."enum__que_fab_v_tarjeta_obras_cta_link_tipo";
  DROP TYPE "public"."enum__que_fab_v_variante";
  DROP TYPE "public"."enum__que_fab_v_cta_accion";
  DROP TYPE "public"."enum__que_fab_v_cta_variante";
  DROP TYPE "public"."enum__que_fab_v_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_quienes_somos_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_quienes_somos_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_quienes_somos_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_quienes_somos_cta_link_tipo";
  DROP TYPE "public"."enum__destacado_v_tema";
  DROP TYPE "public"."enum__destacado_v_cta_primario_accion";
  DROP TYPE "public"."enum__destacado_v_cta_primario_variante";
  DROP TYPE "public"."enum__destacado_v_cta_primario_link_tipo";
  DROP TYPE "public"."enum__destacado_v_cta_secundario_accion";
  DROP TYPE "public"."enum__destacado_v_cta_secundario_variante";
  DROP TYPE "public"."enum__destacado_v_cta_secundario_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_proceso_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_seleccion";
  DROP TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_materiales_adelanto_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_formulario_obra_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_fabricacion_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_zona_trabajo_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_zona_trabajo_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_zona_trabajo_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_zona_trabajo_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_contacto_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_contacto_cta_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_contacto_cta_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_contacto_cta_link_tipo";
  DROP TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_tema";
  DROP TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_cta_primario_accion";
  DROP TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_cta_primario_variante";
  DROP TYPE "public"."enum__paginas_v_blocks_cta_presupuesto_cta_primario_link_tipo";
  DROP TYPE "public"."enum__paginas_v_version_status";
  DROP TYPE "public"."enum_tipologias_blocks_texto_rico_tema";
  DROP TYPE "public"."enum_tipologias_blocks_galeria_tema";
  DROP TYPE "public"."enum_tipologias_blocks_cita_tema";
  DROP TYPE "public"."enum_tipologias_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum_tipologias_blocks_split_tema";
  DROP TYPE "public"."enum_tipologias_blocks_split_imagen_a";
  DROP TYPE "public"."enum_tipologias_blocks_split_cta_accion";
  DROP TYPE "public"."enum_tipologias_blocks_split_cta_variante";
  DROP TYPE "public"."enum_tipologias_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum_tipologias_cta_accion";
  DROP TYPE "public"."enum_tipologias_cta_variante";
  DROP TYPE "public"."enum_tipologias_cta_link_tipo";
  DROP TYPE "public"."enum_tipologias_status";
  DROP TYPE "public"."enum__tipologias_v_blocks_texto_rico_tema";
  DROP TYPE "public"."enum__tipologias_v_blocks_galeria_tema";
  DROP TYPE "public"."enum__tipologias_v_blocks_cita_tema";
  DROP TYPE "public"."enum__tipologias_v_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum__tipologias_v_blocks_split_tema";
  DROP TYPE "public"."enum__tipologias_v_blocks_split_imagen_a";
  DROP TYPE "public"."enum__tipologias_v_blocks_split_cta_accion";
  DROP TYPE "public"."enum__tipologias_v_blocks_split_cta_variante";
  DROP TYPE "public"."enum__tipologias_v_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum__tipologias_v_version_cta_accion";
  DROP TYPE "public"."enum__tipologias_v_version_cta_variante";
  DROP TYPE "public"."enum__tipologias_v_version_cta_link_tipo";
  DROP TYPE "public"."enum__tipologias_v_version_status";
  DROP TYPE "public"."enum_proyectos_galeria_ambiente";
  DROP TYPE "public"."enum_proyectos_blocks_texto_rico_tema";
  DROP TYPE "public"."enum_proyectos_blocks_galeria_tema";
  DROP TYPE "public"."enum_proyectos_blocks_cita_tema";
  DROP TYPE "public"."enum_proyectos_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum_proyectos_blocks_split_tema";
  DROP TYPE "public"."enum_proyectos_blocks_split_imagen_a";
  DROP TYPE "public"."enum_proyectos_blocks_split_cta_accion";
  DROP TYPE "public"."enum_proyectos_blocks_split_cta_variante";
  DROP TYPE "public"."enum_proyectos_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum_proyectos_tipo";
  DROP TYPE "public"."enum_proyectos_status";
  DROP TYPE "public"."enum__proyectos_v_version_galeria_ambiente";
  DROP TYPE "public"."enum__proyectos_v_blocks_texto_rico_tema";
  DROP TYPE "public"."enum__proyectos_v_blocks_galeria_tema";
  DROP TYPE "public"."enum__proyectos_v_blocks_cita_tema";
  DROP TYPE "public"."enum__proyectos_v_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum__proyectos_v_blocks_split_tema";
  DROP TYPE "public"."enum__proyectos_v_blocks_split_imagen_a";
  DROP TYPE "public"."enum__proyectos_v_blocks_split_cta_accion";
  DROP TYPE "public"."enum__proyectos_v_blocks_split_cta_variante";
  DROP TYPE "public"."enum__proyectos_v_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum__proyectos_v_version_tipo";
  DROP TYPE "public"."enum__proyectos_v_version_status";
  DROP TYPE "public"."enum_guias_status";
  DROP TYPE "public"."enum__guias_v_version_status";
  DROP TYPE "public"."enum_materiales_tono";
  DROP TYPE "public"."enum_consultas_tipo";
  DROP TYPE "public"."enum_consultas_estado";
  DROP TYPE "public"."enum_consultas_obra_etapa";
  DROP TYPE "public"."enum_media_tipo_origen";
  DROP TYPE "public"."enum_productos_status";
  DROP TYPE "public"."enum__productos_v_version_status";
  DROP TYPE "public"."enum_users_rol";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_home_blocks_hero_tema";
  DROP TYPE "public"."enum_home_blocks_hero_tono_header";
  DROP TYPE "public"."enum_home_blocks_hero_cta_primario_accion";
  DROP TYPE "public"."enum_home_blocks_hero_cta_primario_variante";
  DROP TYPE "public"."enum_home_blocks_hero_cta_primario_link_tipo";
  DROP TYPE "public"."enum_home_blocks_hero_acceso_b2_b_cta_accion";
  DROP TYPE "public"."enum_home_blocks_hero_acceso_b2_b_cta_variante";
  DROP TYPE "public"."enum_home_blocks_hero_acceso_b2_b_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_quienes_somos_tema";
  DROP TYPE "public"."enum_home_blocks_quienes_somos_cta_accion";
  DROP TYPE "public"."enum_home_blocks_quienes_somos_cta_variante";
  DROP TYPE "public"."enum_home_blocks_quienes_somos_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_servicios_items_cta_accion";
  DROP TYPE "public"."enum_home_blocks_servicios_items_cta_variante";
  DROP TYPE "public"."enum_home_blocks_servicios_items_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_servicios_tema";
  DROP TYPE "public"."enum_home_blocks_experiencia_tema";
  DROP TYPE "public"."enum_home_blocks_experiencia_cta_accion";
  DROP TYPE "public"."enum_home_blocks_experiencia_cta_variante";
  DROP TYPE "public"."enum_home_blocks_experiencia_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_tema";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_tarjeta_obras_cta_accion";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_tarjeta_obras_cta_variante";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_tarjeta_obras_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_variante";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_cta_accion";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_cta_variante";
  DROP TYPE "public"."enum_home_blocks_que_fabricamos_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_materiales_adelanto_tema";
  DROP TYPE "public"."enum_home_blocks_materiales_adelanto_seleccion";
  DROP TYPE "public"."enum_home_blocks_materiales_adelanto_cta_accion";
  DROP TYPE "public"."enum_home_blocks_materiales_adelanto_cta_variante";
  DROP TYPE "public"."enum_home_blocks_materiales_adelanto_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_fabricacion_tema";
  DROP TYPE "public"."enum_home_blocks_fabricacion_cta_accion";
  DROP TYPE "public"."enum_home_blocks_fabricacion_cta_variante";
  DROP TYPE "public"."enum_home_blocks_fabricacion_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_proceso_tema";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_tema";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_cta_primario_accion";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_cta_primario_variante";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_cta_primario_link_tipo";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_cta_secundario_accion";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_cta_secundario_variante";
  DROP TYPE "public"."enum_home_blocks_proyecto_destacado_cta_secundario_link_tipo";
  DROP TYPE "public"."enum_home_blocks_cta_presupuesto_tema";
  DROP TYPE "public"."enum_home_blocks_cta_presupuesto_cta_primario_accion";
  DROP TYPE "public"."enum_home_blocks_cta_presupuesto_cta_primario_variante";
  DROP TYPE "public"."enum_home_blocks_cta_presupuesto_cta_primario_link_tipo";
  DROP TYPE "public"."enum_home_blocks_contacto_tema";
  DROP TYPE "public"."enum_home_blocks_contacto_cta_accion";
  DROP TYPE "public"."enum_home_blocks_contacto_cta_variante";
  DROP TYPE "public"."enum_home_blocks_contacto_cta_link_tipo";
  DROP TYPE "public"."enum_home_blocks_texto_rico_tema";
  DROP TYPE "public"."enum_home_blocks_galeria_tema";
  DROP TYPE "public"."enum_home_blocks_cita_tema";
  DROP TYPE "public"."enum_home_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum_home_blocks_split_tema";
  DROP TYPE "public"."enum_home_blocks_split_imagen_a";
  DROP TYPE "public"."enum_home_blocks_split_cta_accion";
  DROP TYPE "public"."enum_home_blocks_split_cta_variante";
  DROP TYPE "public"."enum_home_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_blocks_hero_tema";
  DROP TYPE "public"."enum__home_v_blocks_hero_tono_header";
  DROP TYPE "public"."enum__home_v_blocks_hero_cta_primario_accion";
  DROP TYPE "public"."enum__home_v_blocks_hero_cta_primario_variante";
  DROP TYPE "public"."enum__home_v_blocks_hero_cta_primario_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_hero_acceso_b2_b_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_hero_acceso_b2_b_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_hero_acceso_b2_b_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_quienes_somos_tema";
  DROP TYPE "public"."enum__home_v_blocks_quienes_somos_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_quienes_somos_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_quienes_somos_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_servicios_items_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_servicios_items_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_servicios_items_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_servicios_tema";
  DROP TYPE "public"."enum__home_v_blocks_experiencia_tema";
  DROP TYPE "public"."enum__home_v_blocks_experiencia_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_experiencia_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_experiencia_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_tema";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_tarjeta_obras_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_variante";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_que_fabricamos_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_materiales_adelanto_tema";
  DROP TYPE "public"."enum__home_v_blocks_materiales_adelanto_seleccion";
  DROP TYPE "public"."enum__home_v_blocks_materiales_adelanto_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_materiales_adelanto_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_materiales_adelanto_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_tema";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_fabricacion_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_proceso_tema";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_tema";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_primario_accion";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_primario_variante";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_primario_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_secundario_accion";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_secundario_variante";
  DROP TYPE "public"."enum__home_v_blocks_proyecto_destacado_cta_secundario_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_cta_presupuesto_tema";
  DROP TYPE "public"."enum__home_v_blocks_cta_presupuesto_cta_primario_accion";
  DROP TYPE "public"."enum__home_v_blocks_cta_presupuesto_cta_primario_variante";
  DROP TYPE "public"."enum__home_v_blocks_cta_presupuesto_cta_primario_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_contacto_tema";
  DROP TYPE "public"."enum__home_v_blocks_contacto_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_contacto_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_contacto_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_blocks_texto_rico_tema";
  DROP TYPE "public"."enum__home_v_blocks_galeria_tema";
  DROP TYPE "public"."enum__home_v_blocks_cita_tema";
  DROP TYPE "public"."enum__home_v_blocks_imagen_completa_tema";
  DROP TYPE "public"."enum__home_v_blocks_split_tema";
  DROP TYPE "public"."enum__home_v_blocks_split_imagen_a";
  DROP TYPE "public"."enum__home_v_blocks_split_cta_accion";
  DROP TYPE "public"."enum__home_v_blocks_split_cta_variante";
  DROP TYPE "public"."enum__home_v_blocks_split_cta_link_tipo";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_contacto_zona_trabajo_provincia";
  DROP TYPE "public"."enum_contacto_redes_red";
  DROP TYPE "public"."enum_navegacion_items_hijos_link_tipo";
  DROP TYPE "public"."enum_navegacion_items_link_tipo";
  DROP TYPE "public"."enum_navegacion_cta_header_accion";
  DROP TYPE "public"."enum_navegacion_cta_header_variante";
  DROP TYPE "public"."enum_navegacion_cta_header_link_tipo";
  DROP TYPE "public"."enum_footer_columnas_links_link_tipo";
  DROP TYPE "public"."enum_footer_links_legales_link_tipo";
  DROP TYPE "public"."enum_footer_cta_accion";
  DROP TYPE "public"."enum_footer_cta_variante";
  DROP TYPE "public"."enum_footer_cta_link_tipo";`)
}
