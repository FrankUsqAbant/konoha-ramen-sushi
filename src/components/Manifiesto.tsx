import { INFO } from '../data/konoha';
import { Etiqueta } from './ui';

export function Manifiesto() {
  return (
    <section className="manifiesto" aria-label="La casa">
      <div className="contenedor manifiesto__grid">
        <div className="manifiesto__marca" data-reveal>
          <Etiqueta>La casa</Etiqueta>
          <p className="numerales solo-escritorio" aria-hidden="true">
            <span>壱</span>
            <span>弐</span>
            <span>参</span>
          </p>
        </div>
        <figure className="manifiesto__lema">
          <span className="filete-acento" data-filete aria-hidden="true" />
          <blockquote className="t-quote" data-reveal>
            <p>{INFO.lema}</p>
          </blockquote>
          <figcaption className="caption" data-reveal data-delay="0.08">
            {INFO.lemaFuente}
          </figcaption>
          <p className="numerales solo-movil" aria-hidden="true">
            <span>壱</span>
            <span>弐</span>
            <span>参</span>
          </p>
        </figure>
      </div>
    </section>
  );
}
