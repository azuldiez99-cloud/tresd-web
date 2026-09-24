# PLACEHOLDERS — Datos pendientes de TRES D

> Todo dato que el sitio muestra y que **no está confirmado** vive acá con un ID.
> En el CMS, el registro correspondiente tiene `esPlaceholder: true`. Reglas en `docs/11` §5.
> Se completa en el Paso 0.3 y se va vaciando en el Paso 5.1.

**Estados:** `PH` placeholder · `OK` confirmado (anotar fuente/fecha) · `N/A` no se usará

| ID | Dato | Dónde se usa | Estado | Valor provisorio | Notas |
|---|---|---|---|---|---|
| PH-001 | Teléfono | Footer, contacto, schema | PH | `+54 9 299 000-0000` | No publicar en schema mientras sea PH |
| PH-002 | WhatsApp (número) | CTA flotante, contacto | PH | `5492990000000` | Formato internacional sin `+` para `wa.me` |
| PH-003 | Email comercial | Footer, contacto, notificaciones | PH | `contacto@ejemplo.com` | |
| PH-004 | Dirección del taller / showroom | Contacto, schema, mapa | PH | "Neuquén, Argentina" | Confirmar si se publica dirección exacta |
| PH-005 | Zona de trabajo | Hero (bajada), SEO local, schema `areaServed` | PH | "Neuquén y Alto Valle" | Confirmar alcance real (¿Patagonia? ¿país?) |
| PH-006 | Horarios de atención | Contacto, schema | PH | — | |
| PH-007 | Instagram (URL) | Footer, schema `sameAs` | PH | — | |
| PH-008 | Otras redes (Facebook, LinkedIn…) | Footer, schema | PH | — | LinkedIn relevante para B2B |
| PH-009 | Perfil de Google Business | Contacto, schema | PH | — | |
| PH-010 | Dominio del sitio | Canonical, OG, sitemap | PH | `https://tresd.example` | |
| PH-011 | Años de experiencia | Quiénes somos | PH | — | No mostrar número hasta confirmar |
| PH-012 | Cantidad de proyectos / unidades amobladas | Experiencia | PH | — | Idem |
| PH-013 | Caso multi-unidad: nombre, ubicación, año, constructora | Proyecto destacado, `/proyectos/...` | PH | "Edificio residencial · 85 unidades" | **OK (usuaria, 2026-09-24):** 85 departamentos; alcance: cocinas, vanitorys, placares y parte del equipamiento de oficinas. Falta el resto. Pedir permiso para nombrar a la constructora |
| PH-014 | Fotos reales de obras | Todo el sitio | PH | Imágenes generadas/placeholder | Ver `docs/11` |
| PH-015 | Fotos/video del taller y maquinaria | Fabricación propia | PH | Placeholder | Confirmar qué máquinas hay (¿CNC? ¿escuadradora? ¿canteadora?) |
| PH-016 | Catálogo de placas (marcas, nombres, códigos, espesores) | `/materiales` | PH | Nombres genéricos ("Madera clara 01") | **No usar nombres comerciales reales hasta confirmar** |
| PH-017 | Testimonios / clientes que autorizan ser mencionados | Confianza | PH | — | No inventar. Si no hay, la sección no se muestra |
| PH-018 | Garantía ofrecida | Confianza, FAQ | PH | — | |
| PH-019 | Plazos típicos de fabricación/instalación | Proceso, B2B | PH | — | |
| PH-020 | Razón social / CUIT para legales | Footer, privacidad | PH | — | |
| PH-021 | Logo en SVG (positivo y negativo) | Header, footer, OG | PH | Wordmark de texto provisorio | Está en Drive → carpeta `tresd/Logos`; pedir SVG |
