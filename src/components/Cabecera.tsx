import { useEffect, useState } from 'react';
import { INFO, NAV } from '../data/konoha';
import { Boton } from './ui';

function Wordmark() {
  return (
    <a className="wordmark" href="#inicio" aria-label="Konoha Ramen & Sushi, ir al inicio">
      <span className="wordmark__nombre">Konoha</span>
      <span className="wordmark__filete" aria-hidden="true" />
      <span className="wordmark__sub">Ramen &amp; Sushi</span>
    </a>
  );
}

export function Cabecera() {
  const [scrolled, setScrolled] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActivo(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const hero = document.getElementById('inicio-hero');
    [hero, ...NAV.map((n) => document.getElementById(n.id))].forEach((el) => el && io.observe(el));
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', abierto);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierto]);

  return (
    <header className={`barra-sup${scrolled ? ' is-scrolled' : ''}${abierto ? ' is-open' : ''}`}>
      <div className="barra-sup__in">
        <Wordmark />
        <nav className="nav" aria-label="Secciones">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`nav__link${activo === n.id ? ' is-active' : ''}`} aria-current={activo === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <Boton variante="secundario" href={INFO.telHref} className="barra-sup__cta">
          Pedir por teléfono
        </Boton>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path className="menu-btn__l1" d="M3 8H21" stroke="currentColor" />
            <path className="menu-btn__l2" d="M3 16H15" stroke="currentColor" />
          </svg>
        </button>
      </div>
      <div id="menu-movil" className="menu-movil" hidden={!abierto}>
        <nav aria-label="Secciones (móvil)">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setAbierto(false)} style={{ transitionDelay: `${80 + i * 50}ms` }}>
              <span className="menu-movil__n">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="menu-movil__pie">
          <p className="eyebrow">Pedidos</p>
          <a href={INFO.telHref} className="menu-movil__tel">{INFO.telVisible}</a>
        </div>
      </div>
    </header>
  );
}
