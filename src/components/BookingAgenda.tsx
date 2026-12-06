import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../api';
import { bookingDurations, defaultSchedule, type BookingSchedule } from '../booking-data';

export function BookingAgenda() {
  const [schedule, setSchedule] = useState(defaultSchedule);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  useEffect(() => {
    let active = true;
    setError('');
    api<BookingSchedule>('/admin/agenda').then(value => { if (active) { setSchedule(value); setLoaded(true); } })
      .catch(caught => { if (active) setError(caught instanceof Error ? caught.message : 'No se pudieron cargar los horarios.'); });
    return () => { active = false; };
  }, [reload]);
  async function save(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      const result = await api<BookingSchedule>('/admin/agenda', { method: 'PUT', body: JSON.stringify(schedule) });
      setSchedule(result);
      setMessage('Se guardaron los horarios para todos los días. Las citas existentes siguen confirmadas.');
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'No se pudieron guardar los horarios.'); }
    finally { setBusy(false); }
  }
  const input = 'block w-full mt-2 rounded-lg border border-gold/30 bg-midnight p-3';
  return <form onSubmit={save} className="border border-gold/30 rounded-2xl p-6 space-y-5 max-w-2xl">
    <h2 className="text-2xl text-gold font-semibold">Horarios de reserva</h2>
    <p>El mismo horario se aplica todos los días, de lunes a domingo. Puedes cambiarlo en cualquier momento. Las citas existentes siguen confirmadas.</p>
    <p className="text-sm">Los clientes pueden reservar para los próximos 30 días. Las horas ocupadas se ocultan automáticamente.</p>
    {!loaded && !error && <p role="status">Cargando…</p>}
    <fieldset disabled={!loaded || busy} className="space-y-5 disabled:opacity-50">
      <label className="flex items-center gap-3"><input type="checkbox" checked={schedule.enabled} onChange={event => setSchedule({ ...schedule, enabled: event.target.checked })} />Aceptar reservas</label>
      <div className="grid sm:grid-cols-2 gap-4"><label>Hora de inicio<input required type="time" className={input} value={schedule.start} onChange={event => setSchedule({ ...schedule, start: event.target.value })} /></label><label>Hora de fin<input required type="time" className={input} value={schedule.end} onChange={event => setSchedule({ ...schedule, end: event.target.value })} /></label></div>
      <label className="block">Duración de las consultas<select className={input} value={schedule.duration} onChange={event => setSchedule({ ...schedule, duration: Number(event.target.value) })}>{bookingDurations.map(value => <option key={value} value={value}>{value} minutos</option>)}</select></label>
      <button className="rounded-lg bg-orchid px-5 py-3">{busy ? 'Guardando…' : 'Guardar horarios'}</button>
    </fieldset>
    {message && <p role="status">{message}</p>}{error && <div role="alert"><p>{error}</p>{!loaded && <button type="button" className="underline mt-2" onClick={() => setReload(value => value + 1)}>Reintentar</button>}</div>}
  </form>;
}
