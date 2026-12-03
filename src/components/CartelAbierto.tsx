import { useEffect, useState } from 'react';
import { estaAbiertoReferencial } from '../data/horario-referencial';

/** Cartel abierto/cerrado REFERENCIAL (hora de Lima). Nunca afirma horas ni días: siempre «por confirmar». */
export function CartelAbierto() {
  const [abierto, setAbierto] = useState(() => estaAbiertoReferencial());
  useEffect(() => {
    const id = window.setInterval(() => setAbierto(estaAbiertoReferencial()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className={`cartel${abierto ? ' is-abierto' : ''}`}>
      <span className="cartel__punto" aria-hidden="true" />
      <span className="cartel__estado">{abierto ? 'Abierto ahora' : 'Cerrado ahora'}</span>
      <span className="cartel__nota">horario referencial · por confirmar</span>
    </p>
  );
}
