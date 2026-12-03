import type { AnchorHTMLAttributes, ReactNode } from 'react';

/** Flecha del sistema (Icon/Arrow), 16×16, trazo 1 px. Hereda color. */
export function Flecha({ className = '' }: { className?: string }) {
  return (
    <svg className={`flecha ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M1.5 8H14M9.5 12.5L14 8L9.5 3.5" stroke="currentColor" strokeLinecap="square" />
    </svg>
  );
}

/** Hanko · sello 28×28 con borde y kanji en ámbar. */
export function Hanko({ sello = '木', className = '' }: { sello?: string; className?: string }) {
  return (
    <span className={`hanko ${className}`} aria-hidden="true">
      {sello}
    </span>
  );
}

/** Etiqueta con sello (eyebrow + hanko). */
export function Etiqueta({ children, sello }: { children: ReactNode; sello?: string }) {
  return (
    <p className="etiqueta">
      <Hanko sello={sello} />
      <span>{children}</span>
    </p>
  );
}

type BotonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variante?: 'primario' | 'secundario' | 'texto';
  flecha?: boolean;
  bloque?: boolean;
};

/** Botón del sistema: primario (marfil), secundario (borde) y texto (subrayado). */
export function Boton({ variante = 'primario', flecha = true, bloque = false, className = '', children, ...rest }: BotonProps) {
  return (
    <a className={`btn btn--${variante}${bloque ? ' btn--bloque' : ''} ${className}`} {...rest}>
      <span>{children}</span>
      {flecha && <Flecha />}
    </a>
  );
}
