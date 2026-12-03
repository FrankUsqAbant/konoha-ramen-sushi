import { useEffect, useRef, useState } from 'react';
import { INFO, OPCIONES_PEDIDO } from '../data/konoha';
import { Etiqueta, Flecha } from './ui';

const MAX = 20;

function resumenTexto(cant: Record<string, number>) {
  const lineas = OPCIONES_PEDIDO.filter((o) => (cant[o.id] ?? 0) > 0).map((o) => `• ${cant[o.id]} × ${o.nombre}`);
  const total = lineas.length ? OPCIONES_PEDIDO.reduce((a, o) => a + (cant[o.id] ?? 0), 0) : 0;
  return {
    total,
    lineas,
    texto: `Hola, quisiera consultar este pedido en Konoha Ramen & Sushi:\n${lineas.join('\n')}\nTotal: ${total} ${total === 1 ? 'ítem' : 'ítems'} · precios por consultar.`,
  };
}

export function Armador() {
  const [cant, setCant] = useState<Record<string, number>>({});
  const [aviso, setAviso] = useState('');
  const temporizador = useRef<number | undefined>(undefined);
  const { total, texto } = resumenTexto(cant);

  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  const cambiar = (id: string, d: number) => setCant((c) => ({ ...c, [id]: Math.max(0, Math.min(MAX, (c[id] ?? 0) + d)) }));

  const avisar = (m: string) => {
    setAviso(m);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => setAviso(''), 3200);
  };

  const pedir = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const tactil = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    // El resumen se copia siempre que haya ítems. En móvil el enlace tel: sigue su curso; en escritorio no hay a quién llamar.
    if (total > 0) {
      navigator.clipboard?.writeText(texto).then(
        () => avisar(tactil ? 'Resumen copiado. Pégalo al conversar con el local.' : 'Resumen copiado. Llama al +51 953 053 815 y pégalo para pedir.'),
        () => avisar('No se pudo copiar el resumen. Anótalo antes de llamar.'),
      );
    } else if (!tactil) {
      avisar('Elige al menos un ítem para armar tu resumen.');
    }
    if (!tactil) e.preventDefault();
  };

  return (
    <section className="armador" id="armador" aria-labelledby="armador-titulo">
      <div className="contenedor armador__grid">
        <div className="armador__izq">
          <div className="armador__enc" data-reveal>
            <Etiqueta>Tu pedido</Etiqueta>
            <h2 id="armador-titulo" className="t-h2">
              Arma tu pedido antes de llamar.
            </h2>
            <p className="body-l secundario">Elige lo que se te antoja. Los precios, variedades y combinaciones se confirman con el local.</p>
          </div>
          <ul className="opciones" aria-label="Opciones del pedido">
            {OPCIONES_PEDIDO.map((o, i) => {
              const n = cant[o.id] ?? 0;
              return (
                <li key={o.id} className={`opcion${n > 0 ? ' is-activa' : ''}`} data-reveal data-delay={String(Math.min(i, 3) * 0.04)}>
                  <div className="opcion__texto">
                    <h3 className="t-h3">{o.nombre}</h3>
                    <p className="body-s secundario">{o.nota}</p>
                  </div>
                  <div className="paso" role="group" aria-label={`Cantidad de ${o.nombre}`}>
                    <button type="button" className="paso__btn" onClick={() => cambiar(o.id, -1)} disabled={n === 0} aria-label={`Quitar una unidad de ${o.nombre}`}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13" stroke="currentColor" /></svg>
                    </button>
                    <output className="paso__n" aria-live="polite">{n}</output>
                    <button type="button" className="paso__btn" onClick={() => cambiar(o.id, 1)} disabled={n >= MAX} aria-label={`Agregar una unidad de ${o.nombre}`}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13M8 3V13" stroke="currentColor" /></svg>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="resumen" aria-labelledby="resumen-titulo" data-reveal>
          <p id="resumen-titulo" className="eyebrow">Tu resumen</p>
          {total === 0 ? (
            <p className="resumen__vacio body-s secundario">Aún no eliges nada. Usa + para sumar ítems.</p>
          ) : (
            <ul className="resumen__lista">
              {OPCIONES_PEDIDO.filter((o) => (cant[o.id] ?? 0) > 0).map((o) => (
                <li key={o.id}>
                  <span className="numeral">{cant[o.id]}</span>
                  <span className="resumen__nombre">{o.nombre}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="resumen__total">
            <span className="eyebrow">Total</span>
            <span className="resumen__cifra">
              {total} {total === 1 ? 'ítem' : 'ítems'}
            </span>
          </div>
          <p className="caption">Precios: consultar. Sin costos añadidos en este resumen.</p>
          <div className="resumen__acciones">
            <a className="btn btn--primario btn--bloque" href={INFO.telHref} onClick={pedir}>
              <span>Pedir por teléfono</span>
              <Flecha />
            </a>
            <button type="button" className="btn btn--texto resumen__vaciar" onClick={() => setCant({})} disabled={total === 0}>
              <span>Vaciar resumen</span>
            </button>
          </div>
          <p className="resumen__aviso caption" role="status" aria-live="polite">
            {aviso}
          </p>
        </aside>
      </div>
    </section>
  );
}
