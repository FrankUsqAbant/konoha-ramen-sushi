import { asset } from '../lib/asset';
/** Datos verificados en fuentes públicas (ver 00 Notas del Figma y CATALOGO.md). Sin precios ni horarios. */
export const INFO = {
  nombre: 'Konoha Ramen & Sushi',
  lema: 'Konoha, una de las 5 grandes naciones Ninja, ofrece su gastronomía y cultura.',
  lemaFuente: 'Presentación oficial de su página de Facebook',
  direccion: 'Arnaldo Márquez 442',
  direccionCompleta: 'Arnaldo Márquez 442, Cajamarca',
  horario: 'Consulta el horario por teléfono',
  telVisible: '+51 953 053 815',
  telHref: 'tel:+51953053815',
  telPlano: '+51953053815',
  maps: 'https://www.google.com/maps/search/?api=1&query=Konoha%20Ramen%20%26%20Sushi%2C%20Arnaldo%20M%C3%A1rquez%20442%2C%20Cajamarca',
  instagram: 'https://www.instagram.com/konoharamenysushi/',
  tiktok: 'https://www.tiktok.com/@konoharamenysushi',
  facebook: 'https://www.facebook.com/106856725249110',
  usuario: '@konoharamenysushi',
};

export type Categoria = 'Ramen' | 'Makis y rolls' | 'Torta de makis' | 'Alitas y hamburguesas' | 'Cerveza artesanal';
export const CATEGORIAS: Categoria[] = ['Ramen', 'Makis y rolls', 'Torta de makis', 'Alitas y hamburguesas', 'Cerveza artesanal'];

export interface Tarjeta {
  id: string;
  categoria: Categoria;
  sello: string;
  titulo: string;
  descripcion: string;
  foto?: { src: string; w: number; h: number; alt: string; posicion?: string };
}

/** Categorías que Konoha muestra en sus redes. Nombres exactos y precios: consultar. */
export const TARJETAS: Tarjeta[] = [
  {
    id: 'ramen',
    categoria: 'Ramen',
    sello: '壱',
    titulo: 'Ramen',
    descripcion: 'El plato que da nombre a la casa.',
    foto: { src: asset('img/card-ramen.webp'), w: 1140, h: 599, alt: 'Tazón de ramen en una mesa de Konoha, junto a un cucharón de madera.' },
  },
  {
    id: 'acevichados',
    categoria: 'Makis y rolls',
    sello: '弐',
    titulo: 'Makis acevichados',
    descripcion: 'Los makis con toque acevichado que comparten en sus redes.',
    foto: { src: asset('img/card-acev.webp'), w: 1140, h: 599, alt: 'Makis acevichados en primer plano, en una mesa del local.' },
  },
  {
    id: 'combos',
    categoria: 'Makis y rolls',
    sello: '参',
    titulo: 'Combos y rolls',
    descripcion: 'Combos y rolls para compartir en mesa.',
    foto: { src: asset('img/card-plate.webp'), w: 1140, h: 600, alt: 'Rolls dorados alineados en una fuente blanca alargada.' },
  },
  {
    id: 'torta',
    categoria: 'Torta de makis',
    sello: '四',
    titulo: 'Torta de makis',
    descripcion: 'Una torta de makis para celebrar tu cumpleaños.',
    foto: { src: asset('img/card-torta.webp'), w: 1140, h: 599, alt: 'Torta de makis decorada con flores y hojuelas de bonito.' },
  },
];

export const MAS_CARTA: { id: string; categoria: Categoria; titulo: string; descripcion: string }[] = [
  { id: 'alitas', categoria: 'Alitas y hamburguesas', titulo: 'Alitas y hamburguesas', descripcion: 'Para acompañar la mesa.' },
  { id: 'cerveza', categoria: 'Cerveza artesanal', titulo: 'Cerveza artesanal', descripcion: 'Cerveza artesanal en la carta.' },
];

export const AMBIENTE = [
  { n: '01', titulo: 'Manteles para pintar', texto: 'Mientras esperas tu pedido, la mesa también forma parte de la experiencia.' },
  { n: '02', titulo: 'Noches temáticas', texto: 'Como las «Noches de terror en Konoha» que armaron en octubre.' },
  { n: '03', titulo: 'Torta de makis', texto: 'Para celebrar tu cumpleaños en Konoha.' },
];

export const NAV = [
  { id: 'carta', label: 'La carta' },
  { id: 'ambiente', label: 'Ambiente' },
  { id: 'pedir', label: 'Pedir' },
  { id: 'ubicacion', label: 'Ubicación' },
];

/** Opciones del armador de pedido: solo lo que Konoha muestra en sus redes. Sin precios. */
export const OPCIONES_PEDIDO = [
  { id: 'ramen', nombre: 'Ramen', nota: 'El plato que da nombre a la casa.' },
  { id: 'acevichados', nombre: 'Makis acevichados', nota: 'Los makis con toque acevichado.' },
  { id: 'combos', nombre: 'Combos y rolls', nota: 'Para compartir en mesa.' },
  { id: 'torta', nombre: 'Torta de makis', nota: 'Para celebrar un cumpleaños.' },
  { id: 'alitas', nombre: 'Alitas', nota: 'Para acompañar la mesa.' },
  { id: 'hamburguesas', nombre: 'Hamburguesas', nota: 'Para acompañar la mesa.' },
  { id: 'cerveza', nombre: 'Cerveza artesanal', nota: 'Cerveza artesanal en la carta.' },
];
