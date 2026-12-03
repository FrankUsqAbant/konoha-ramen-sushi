import { INFO } from '../data/konoha';
import { Boton, Etiqueta } from './ui';
import { asset } from '../lib/asset';

export function Hero() {
  return (
    <section className="hero" id="inicio-hero" aria-labelledby="hero-titulo">
      <div className="hero__foto">
        <div className="hero__foto-in">
          <picture>
            <source media="(min-width: 960px)" srcSet={asset('img/hero-d.webp')} width={1440} height={860} />
            <img
              src={asset('img/hero-m.webp')}
              width={648}
              height={1350}
              alt="Mesa de Konoha vista desde arriba: makis, ramen, alitas con papas y bebidas sobre madera."
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <span className="hero__scrim hero__scrim--lat" aria-hidden="true" />
        <span className="hero__scrim hero__scrim--inf" aria-hidden="true" />
        <span className="hero__scrim hero__scrim--sup" aria-hidden="true" />
        <span className="grano" aria-hidden="true" />
      </div>

      <p className="hero__vertical" aria-hidden="true">
        <span>木</span>
        <span>ノ</span>
        <span>葉</span>
      </p>

      <div className="hero__contenido">
        <div data-hero-in>
          <Etiqueta>Ramen &amp; Sushi · Cajamarca</Etiqueta>
        </div>
        <h1 id="hero-titulo" className="t-display hero__titulo" data-hero-in>
          Ramen, makis y una noche en <em>Konoha</em>.
        </h1>
        <p className="hero__sub" data-hero-in>
          Ramen, makis acevichados, alitas y cerveza artesanal en {INFO.direccion}
          <span className="solo-escritorio">, Cajamarca</span>.
        </p>
        <div className="hero__acciones" data-hero-in>
          <Boton href={INFO.telHref} className="solo-escritorio-flex">
            Pedir por teléfono
          </Boton>
          <Boton variante="texto" href="#carta">
            Ver la carta
          </Boton>
        </div>
      </div>

      <dl className="hero__datos" data-hero-in>
        <div>
          <dt className="eyebrow">Dirección</dt>
          <dd>{INFO.direccionCompleta}</dd>
        </div>
        <div>
          <dt className="eyebrow">Atención</dt>
          <dd>{INFO.horario}</dd>
        </div>
        <div>
          <dt className="eyebrow">Pedidos</dt>
          <dd>
            <a href={INFO.telHref} className="enlace-sutil">{INFO.telVisible}</a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
