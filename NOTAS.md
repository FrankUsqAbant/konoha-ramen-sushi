# Notas del demo · Konoha Ramen & Sushi

Demo de diseño por abanto.dev. No es el sitio oficial. La franja de aviso va en la cabecera y se repite en el pie.

## Datos

Verificados en fuentes públicas: dirección Arnaldo Márquez 442, Cajamarca; teléfono +51 953 053 815; Instagram y TikTok @konoharamenysushi; página de Facebook Konoha Ramen & Sushi; lema publicado en Facebook; oferta que el local muestra en sus redes (ramen, makis acevichados, combos y rolls, torta de makis, alitas, hamburguesas, cerveza artesanal, delivery, manteles para pintar, noches temáticas).

Por confirmar: precios, horario exacto, nombres de platos y variantes. Sin reseñas, premios ni la palabra «gratis». El pedido se hace por teléfono; WhatsApp no está confirmado.

## Interfaz

Tokens en `src/tokens.css` (ink, bone, amber #FA9940 solo en filetes, sello, numerales y hover). Tipografías autoalojadas: Cormorant Garamond, Hanken Grotesk y Noto Serif JP. Motion discreto con GSAP y Lenis (`src/lib/motion.ts`); se apaga con `prefers-reduced-motion`.

- Carta filtrable por categoría (botones con `aria-pressed`).
- Armador de pedido: cuenta ítems, sin precios; «Pedir por teléfono» copia el resumen y, en móvil, abre `tel:+51953053815`.
- Cartel abierto/cerrado referencial según hora de Lima. La ventana interna vive solo en `src/data/horario-referencial.ts` y no se muestra como dato; el cartel siempre dice «horario referencial · por confirmar». En la página solo se lee «Horario por confirmar».

## Fotos

Las fotos salen de las redes públicas del local (Instagram y TikTok @konoharamenysushi), tratadas para la demo (recorte, corrección, grano). El listado detallado está en `CATALOGO-fotos.md`.

La foto de ambiente con personas (reel de Instagram DgI2hbuxXq8) se retiró del proyecto y no se publica. En el lote de fotos no hay otra del interior que sea nítida y sin personas (el techo, `tt-7639499419066584328`, mide 540 px y recorta manos). La sección se resuelve con un tratamiento tipográfico: sello, 木ノ葉 y el wordmark, en el lenguaje del Figma.
