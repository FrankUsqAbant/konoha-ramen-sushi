import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const EASE = 'power3.out';

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Movimiento discreto: Lenis (scroll suave) + GSAP/ScrollTrigger.
 * - [data-hero-in]: entrada escalonada del hero al cargar.
 * - [data-reveal]: aparece subiendo 18 px al entrar en pantalla (data-delay opcional).
 * - [data-filete]: filete de acento que se dibuja de izquierda a derecha.
 * - [data-reveal-foto]: la foto se descubre con un recorte vertical suave.
 * - [data-parallax]: desplazamiento leve con scrub, solo en escritorio.
 * Con prefers-reduced-motion no se inicia nada y todo queda visible.
 */
export function initMotion() {
  const reduced = prefersReducedMotion();
  document.documentElement.classList.toggle('reduce-motion', reduced);
  if (reduced) return () => undefined;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion-on');

  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, autoRaf: false, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    // Hero
    const heroImg = document.querySelector('.hero__foto img');
    if (heroImg) gsap.fromTo(heroImg, { scale: 1.06 }, { scale: 1, duration: 2.2, ease: 'power2.out' });
    gsap.fromTo(
      '[data-hero-in]',
      { autoAlpha: 0, y: 22 },
      { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.09, delay: 0.15 },
    );
    gsap.fromTo('.hero__vertical', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, delay: 0.7, ease: 'power1.out' });

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          delay: Number(el.dataset.delay || 0),
          ease: EASE,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-filete]').forEach((el) => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal-foto]').forEach((el) => {
      const img = el.querySelector('img');
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      tl.fromTo(el, { clipPath: 'inset(12% 0% 12% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut' });
      if (img) tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.6, ease: 'power3.out' }, 0);
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 960px)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax || -6),
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        });
      });
    });
  });

  return () => {
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
    document.documentElement.classList.remove('motion-on');
  };
}
