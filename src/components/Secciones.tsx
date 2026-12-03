import { useState } from 'react';
import { AMBIENTE, INFO } from '../data/konoha';
import { CartelAbierto } from './CartelAbierto';
import { Boton, Etiqueta, Flecha, Hanko } from './ui';
import { asset } from '../lib/asset';

export function Ambiente() {
  return (
    <section className="ambiente" id="ambiente" aria-labelledby="ambiente-titulo">
      <div className="contenedor ambiente__grid">
        <div className="ambiente__foto" data-reveal-foto aria-hidden="true">
          <div className="ambiente__marca">
            <Hanko />
            <div className="ambiente__marca-centro">
              <span className="ambiente__kanji" lang="ja">木</span>
              <span className="filete-acento" />
              <span className="jp-mark" lang="ja">木ノ葉</span>
              <span className="ambiente__wordmark">Konoha</span>
              <span className="eyebrow">Ramen &amp; Sushi · Cajamarca</span>
              <span className="numerales">
                <span>壱</span>
                <span>弐</span>
                <span>参</span>
              </span>
            </div>
          </div>
        </div>
        <div className="ambiente__texto">
          <div className="ambiente__enc" data-reveal>
            <Etiqueta>Ambiente</Etiqueta>
            <h2 id="ambiente-titulo" className="t-h2">
              La espera también es parte de la experiencia.
            </h2>
            <p className="caption">Publicación de Facebook · 11 de julio de 2026</p>
          </div>
          <ol className="lista-amb">
            {AMBIENTE.map((it, i) => (
              <li key={it.n} data-reveal data-delay={String(i * 0.06)}>
                <span className="numeral">{it.n}</span>
                <div>
                  <h3 className="t-h3">{it.titulo}</h3>
                  <p className="body-m secundario">{it.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Cumple() {
  return (
    <section className="cumple" aria-labelledby="cumple-titulo">
      <div className="cumple__foto">
        <img
          src={asset('img/tall-torta.webp')}
          width={800}
          height={979}
          alt="Torta de makis decorada con flores para un cumpleaños."
          loading="lazy"
          decoding="async"
        />
        <span className="cumple__scrim" aria-hidden="true" />
        <span className="grano" aria-hidden="true" />
      </div>
      <div className="contenedor cumple__in">
        <div className="cumple__contenido" data-reveal>
          <Etiqueta>Cumpleaños</Etiqueta>
          <h2 id="cumple-titulo" className="t-h2">
            Celebra tu cumple en Konoha.
          </h2>
          <p className="body-l secundario">Consulta por la torta de makis por teléfono.</p>
          <Boton variante="secundario" href={INFO.telHref}>
            Consultar la torta
          </Boton>
        </div>
      </div>
    </section>
  );
}

function Secundario({ bloque = false }: { bloque?: boolean }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(INFO.telPlano);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2400);
    } catch {
      window.location.href = INFO.telHref;
    }
  };
  return (
    <>
      {/* Puntero fino (escritorio): copiar. Táctil (móvil): enlace tel:. */}
      <button type="button" className={`btn btn--secundario solo-puntero${bloque ? ' btn--bloque' : ''}`} onClick={copiar} aria-live="polite">
        <span>{copiado ? 'Número copiado' : 'Copiar número'}</span>
        <Flecha />
      </button>
      <a className={`btn btn--secundario solo-tactil${bloque ? ' btn--bloque' : ''}`} href={INFO.telHref}>
        <span>Llamar</span>
        <Flecha />
      </a>
    </>
  );
}

export function Pedido() {
  return (
    <section className="pedido" id="pedir" aria-labelledby="pedido-titulo">
      <div className="contenedor pedido__grid">
        <div className="pedido__texto" data-reveal>
          <Etiqueta>Delivery</Etiqueta>
          <h2 id="pedido-titulo" className="t-h2">
            Pide tu delivery por teléfono.
          </h2>
          <p className="body-l secundario">Llámanos para hacer tu pedido y consultar precios, combos y la torta de makis.</p>
          <div className="pedido__acciones solo-escritorio-flex">
            <Boton href={INFO.telHref}>Pedir por teléfono</Boton>
            <Secundario />
          </div>
        </div>
        <div className="pedido__datos">
          <div className="dato" data-reveal>
            <p className="eyebrow">Teléfono</p>
            <a className="dato__valor enlace-sutil" href={INFO.telHref}>
              {INFO.telVisible}
            </a>
          </div>
          <div className="dato solo-escritorio" data-reveal data-delay="0.08">
            <p className="eyebrow">Instagram</p>
            <a className="dato__valor enlace-sutil" href={INFO.instagram} target="_blank" rel="noopener">
              {INFO.usuario}
            </a>
          </div>
          <div className="pedido__acciones solo-movil-flex">
            <Boton href={INFO.telHref} bloque>
              Pedir por teléfono
            </Boton>
            <Secundario bloque />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Ubicacion() {
  return (
    <section className="ubicacion" id="ubicacion" aria-labelledby="ubicacion-titulo">
      <div className="contenedor ubicacion__grid">
        <div className="ubicacion__enc" data-reveal>
          <Etiqueta>Ubicación</Etiqueta>
          <h2 id="ubicacion-titulo" className="t-h2">
            Visítanos en Cajamarca.
          </h2>
        </div>
        <figure className="croquis" data-reveal>
          <img src={asset('img/croquis.svg')} width={640} height={460} alt="" aria-hidden="true" />
          <span className="croquis__pulso" aria-hidden="true" />
          <figcaption>
            <span className="croquis__etiqueta">{INFO.direccion}</span>
            <span className="croquis__nota">Croquis ilustrativo · no es un mapa real</span>
          </figcaption>
        </figure>
        <div className="ubicacion__datos">
          <div className="dato dato--borde" data-reveal>
            <p className="eyebrow">Dirección</p>
            <p className="dato__valor">{INFO.direccionCompleta}</p>
          </div>
          <div className="dato dato--borde" data-reveal>
            <p className="eyebrow">Horario</p>
            <p className="dato__valor secundario">{INFO.horario}</p>
            <span className="chip">Por confirmar</span>
            <CartelAbierto />
          </div>
          <div data-reveal>
            <Boton variante="secundario" href={INFO.maps} target="_blank" rel="noopener" className="ubicacion__maps">
              Abrir en Google Maps
            </Boton>
          </div>
        </div>
      </div>
    </section>
  );
}
