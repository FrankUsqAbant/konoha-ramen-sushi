# Konoha Ramen & Sushi · Detalles del proyecto

[← Volver al inicio](https://github.com/FrankUsqAbant/konoha-ramen-sushi#readme) · [Abrir la web](https://frankusqabant.github.io/konoha-ramen-sushi/)

Web para un local de ramen y sushi de Cajamarca que toma pedidos por teléfono. La página ayuda a llegar a la llamada con el pedido claro. Está hecha con React 19, TypeScript, Tailwind 4 y Vite 6; el movimiento usa GSAP y Lenis. Es una muestra de diseño: no es el sitio oficial del negocio.

## Qué se puede hacer

- **Filtrar la carta:** ramen, makis y rolls, torta de makis, alitas y hamburguesas, y cerveza artesanal.
- **Armar el pedido:** se suman platos y el resumen los va contando.
- **Llamar con todo listo:** el botón copia el resumen y, en celular, abre la llamada.

El local no publica sus precios, así que la web dice «consultar» en vez de inventarlos.

## Qué hay aquí

```
src/components/    cada parte de la página
src/data/          carta y opciones del pedido
src/lib/           rutas y movimiento
src/tokens.css     colores, letras y medidas
public/            fotos y letras
docs/              portada animada, foto y esta página
```

## Verla en tu computadora

```bash
npm install
npm run dev
```

Las fotos vienen de las redes públicas del local; el origen de cada una está en [CATALOGO-fotos.md](../CATALOGO-fotos.md).

El código tiene licencia [MIT](../LICENSE). Las fotos y la marca pertenecen al negocio.
