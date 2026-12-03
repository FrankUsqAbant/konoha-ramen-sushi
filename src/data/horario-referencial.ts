/**
 * Ventana REFERENCIAL de atención, solo para el cartel abierto/cerrado.
 * No está confirmada por el local (Facebook, Maps e Instagram se contradicen): nunca se muestra como dato,
 * y el cartel siempre lleva «horario referencial · por confirmar». Cambiarla aquí basta.
 */
export const ZONA = 'America/Lima';
export const VENTANA_REFERENCIAL = {
  dias: [1, 2, 3, 4, 5, 6], // lunes (1) a sábado (6); domingo (0) fuera
  desde: 18 * 60, // 18:00
  hasta: 22 * 60, // 22:00
};

const DIA: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function estaAbiertoReferencial(ahora: Date = new Date()): boolean {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: ZONA, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(ahora);
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? '0';
  const dia = DIA[get('weekday')] ?? 0;
  const min = Number(get('hour')) * 60 + Number(get('minute'));
  return VENTANA_REFERENCIAL.dias.includes(dia) && min >= VENTANA_REFERENCIAL.desde && min < VENTANA_REFERENCIAL.hasta;
}
