import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CATEGORIAS, INFO, MAS_CARTA, TARJETAS, type Categoria, type Tarjeta } from '../data/konoha';
import { EASE, prefersReducedMotion } from '../lib/motion';
import { Etiqueta, Flecha, Hanko } from './ui';

type Filtro = 'Todos' | Categoria;
const FILTROS: Filtro[] = ['Todos', ...CATEGORIAS];

function TarjetaCarta({ t, i }: { t: Tarjeta; i: number }) {
  return (
    <article className="tarjeta" data-reveal data-delay={String((i % 2) * 0.08)}>
      <div className="tarjeta__foto">
        {t.foto && <img src={t.foto.src} width={t.foto.w} height={t.foto.h} alt={t.foto.alt} loading="lazy" decoding="async" />}
        <span className="tarjeta__scrim" aria-hidden="true" />
        <Hanko sello={t.sello} className="tarjeta__sello" />
      </div>
      <div className="tarjeta__contenido">
        <h3 className="t-card">{t.titulo}</h3>
        <p className="body-s secundario">{t.descripcion}</p>
        <a className="tarjeta__precio" href={INFO.telHref} aria-label={`Consultar precio de ${t.titulo} por teléfono`}>
          <span>Consultar</span>
          <Flecha />
        </a>
      </div>
    </article>
  );
}

export function Carta() {
  const [filtro, setFiltro] = useState<Filtro>('Todos');
  const raiz = useRef<HTMLDivElement>(null);
  const ocupado = useRef(false);
  const primera = useRef(true);

  const visible = (c: Categoria) => filtro === 'Todos' || filtro === c;
  const hayTarjetas = TARJETAS.some((t) => visible(t.categoria));
  const hayFilas = MAS_CARTA.some((f) => visible(f.categoria));

  const elegir = (f: Filtro) => {
    if (f === filtro || ocupado.current) return;
    const actuales = raiz.current?.querySelectorAll<HTMLElement>('[data-filtro-item]:not([hidden])');
    if (prefersReducedMotion() || !actuales?.length) {
      setFiltro(f);
      return;
    }
    ocupado.current = true;
    gsap.to(actuales, {
      autoAlpha: 0,
      y: 8,
      overwrite: 'auto',
      duration: 0.22,
      ease: 'power2.in',
      stagger: 0.02,
      onComplete: () => {
        setFiltro(f);
      },
    });
  };

  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    ocupado.current = false;
    const nuevos = raiz.current?.querySelectorAll<HTMLElement>('[data-filtro-item]:not([hidden])');
    if (!nuevos) return;
    gsap.fromTo(
      nuevos,
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: EASE,
        stagger: 0.07,
        clearProps: 'transform',
        onComplete: () => ScrollTrigger.refresh(),
      },
    );
  }, [filtro]);

  return (
    <section className="carta" id="carta" aria-labelledby="carta-titulo">
      <div className="contenedor" ref={raiz}>
        <header className="carta__enc">
          <div data-reveal>
            <Etiqueta>La carta</Etiqueta>
            <h2 id="carta-titulo" className="t-h2">
              Del ramen a la torta de makis.
            </h2>
          </div>
          <p className="body-l secundario carta__intro" data-reveal data-delay="0.08">
            Los precios se consultan por teléfono. Llámanos y te contamos qué hay disponible.
          </p>
        </header>

        <div className="filtros" role="group" aria-label="Filtrar la carta por categoría" data-reveal>
          {FILTROS.map((f) => (
            <button key={f} type="button" className="chip chip--filtro" aria-pressed={filtro === f} onClick={() => elegir(f)}>
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {filtro === 'Todos' ? 'Mostrando toda la carta' : `Mostrando: ${filtro}`}
        </p>

        <div className="carta__grid" hidden={!hayTarjetas}>
          {TARJETAS.map((t, i) => (
            <div className="filtro-item" key={t.id} data-filtro-item hidden={!visible(t.categoria)}>
              <TarjetaCarta t={t} i={i} />
            </div>
          ))}
        </div>

        <div className="mas-carta" hidden={!hayFilas}>
          <p className="eyebrow">Más de la carta</p>
          <div className="mas-carta__filas">
            {MAS_CARTA.map((f, i) => (
              <div className="filtro-item" key={f.id} data-filtro-item hidden={!visible(f.categoria)}>
                <a className="fila-carta" href={INFO.telHref} data-reveal data-delay={String(i * 0.08)} aria-label={`${f.titulo}: consultar por teléfono`}>
                  <span className="fila-carta__texto">
                    <span className="t-h3">{f.titulo}</span>
                    <span className="body-s secundario">{f.descripcion}</span>
                  </span>
                  <span className="fila-carta__precio">
                    Consultar <Flecha />
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
