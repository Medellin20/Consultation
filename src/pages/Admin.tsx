import { answerInSpanish } from '../spanish';
import { brand } from '../brand';
import { formatBooking } from '../booking-data';
import { useEffect, useState, type FormEvent } from 'react';
import { Lock, LogOut, RefreshCw, Save, Inbox } from 'lucide-react';
import { api, ApiError } from '../api';
import { useProfile } from '../contexts/ProfileContext';
import { defaultProfile, type ConsultationRecord, type FeedbackRecord, type VoyantProfile } from '../platform-types';
import { services } from '../data';
import { commonQuestions, serviceQuestions, closingQuestions, reservationQuestions } from '../consultation-data';

const inputClass = 'w-full rounded-lg border border-gold/30 bg-midnight p-3 text-lavender focus:outline-none focus:ring-2 focus:ring-gold';
const buttonClass = 'inline-flex items-center justify-center gap-2 rounded-lg bg-orchid px-5 py-3 font-semibold hover:bg-royal disabled:opacity-50';
const profileLabels: Record<keyof VoyantProfile, string> = { name: 'Nombre de la vidente', description: 'Presentación', email: 'Correo electrónico de contacto', hours: 'Horarios' };
const serviceName = (id: string) => services.find(service => service.id === id)?.title ?? id;
const languageNames = new Intl.DisplayNames('es', { type: 'language' });
const date = (value: string) => new Date(value).toLocaleString('es-ES');

export function Admin() {
  const { setProfile } = useProfile();
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [feedback, setFeedback] = useState<FeedbackRecord[]>([]);
  const [entries, setEntries] = useState<ConsultationRecord[]>([]);
  const [profileDraft, setProfileDraft] = useState(defaultProfile);
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'requests' | 'profile' | 'feedback'>('requests');
  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await api('/admin/session');
        const [records, contact, messages] = await Promise.all([api<ConsultationRecord[]>('/admin/consultations'), api<VoyantProfile>('/profile'), api<FeedbackRecord[]>('/admin/feedback')]);
        if (active) { setEntries(records); setFeedback(messages); setProfileDraft(contact); setAuthenticated(true); }
      } catch (caught) {
        if (active && (!(caught instanceof ApiError) || caught.status !== 401)) setError(caught instanceof Error ? caught.message : 'No se pudieron cargar los datos.');
      } finally { if (active) setChecking(false); }
    })();
    return () => { active = false; };
  }, []);

  function report(caught: unknown) {
    if (caught instanceof ApiError && caught.status === 401) { setAuthenticated(false); setEntries([]); setFeedback([]); setSelected(null); }
    setError(caught instanceof Error ? caught.message : 'Se produjo un error.');
  }
  async function login(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      await api('/admin/login', { method: 'POST', body: JSON.stringify({ password }) });
      setPassword('');
      const [records, contact, messages] = await Promise.all([api<ConsultationRecord[]>('/admin/consultations'), api<VoyantProfile>('/profile'), api<FeedbackRecord[]>('/admin/feedback')]);
      setEntries(records); setFeedback(messages); setProfileDraft(contact); setAuthenticated(true);
    } catch (caught) { report(caught); }
    finally { setBusy(false); }
  }
  async function logout() {
    setBusy(true); setError('');
    try { await api('/admin/logout', { method: 'POST', body: '{}' }); setAuthenticated(false); setEntries([]); setFeedback([]); setSelected(null); setNotice(''); }
    catch (caught) { report(caught); }
    finally { setBusy(false); }
  }
  async function refresh() {
    setBusy(true); setError(''); setNotice('');
    try {
      if (tab === 'feedback') setFeedback(await api<FeedbackRecord[]>('/admin/feedback'));
      else setEntries(await api<ConsultationRecord[]>('/admin/consultations'));
    }
    catch (caught) { report(caught); }
    finally { setBusy(false); }
  }
  async function saveProfile(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('');
    try {
      const updated = await api<VoyantProfile>('/admin/profile', { method: 'PUT', body: JSON.stringify(profileDraft) });
      setProfileDraft(updated); setProfile(updated); setNotice('Los datos de contacto se guardaron y se actualizaron en el sitio.');
    } catch (caught) { report(caught); }
    finally { setBusy(false); }
  }
  const filtered = entries.filter(entry => `${entry.answers.lastName} ${entry.answers.firstName} ${entry.answers.email} ${serviceName(entry.serviceId)}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
  const current = entries.find(entry => entry.id === selected);
  const questions = current ? [...reservationQuestions, ...commonQuestions, ...(serviceQuestions[current.serviceId] ?? []), ...closingQuestions] : [];
  const fields = new Map(questions.map(question => [question.id, question]));
  const identityLabels: Record<string, string> = { lastName: 'Apellidos', firstName: 'Nombre', age: 'Edad', email: 'Correo electrónico' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-midnight to-royal px-4 py-10 text-lavender">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-gold">Administración de {brand.name}</h1>
          {authenticated && <button onClick={() => void logout()} disabled={busy} className={buttonClass}><LogOut className="w-4 h-4" aria-hidden="true" />Cerrar sesión</button>}
        </header>
        {error && <p role="alert" className="border border-gold/50 rounded-xl p-4 mb-6">{error}</p>}
        {notice && <p role="status" className="border border-gold/30 rounded-xl p-4 mb-6">{notice}</p>}
        {checking ? <p role="status">Cargando…</p> : !authenticated ? (
          <form onSubmit={login} className="max-w-md mx-auto bg-royal/40 border border-gold/30 rounded-2xl p-6 sm:p-8 space-y-5">
            <Lock className="text-gold w-10 h-10" aria-hidden="true" />
            <h2 className="text-2xl text-gold font-semibold">Acceso de administración</h2>
            <label htmlFor="admin-password" className="block">Contraseña</label>
            <input id="admin-password" type="password" autoComplete="current-password" maxLength={256} required value={password} onChange={event => setPassword(event.target.value)} className={inputClass} />
            <button disabled={busy} className={`${buttonClass} w-full`}>{busy ? 'Iniciando sesión…' : 'Iniciar sesión'}</button>
          </form>
        ) : (
          <>
            <nav aria-label="Secciones de administración" className="flex flex-wrap gap-3 mb-8">
              <button onClick={() => { setTab('requests'); setNotice(''); }} aria-pressed={tab === 'requests'} className={`${buttonClass} ${tab === 'requests' ? 'ring-1 ring-gold' : ''}`}><Inbox className="w-4 h-4" aria-hidden="true" />Solicitudes ({entries.length})</button>
              <button onClick={() => { setTab('profile'); setNotice(''); }} aria-pressed={tab === 'profile'} className={`${buttonClass} ${tab === 'profile' ? 'ring-1 ring-gold' : ''}`}>Datos de contacto de la vidente</button>
              <button onClick={() => { setTab('feedback'); setNotice(''); }} aria-pressed={tab === 'feedback'} className={`${buttonClass} ${tab === 'feedback' ? 'ring-1 ring-gold' : ''}`}>Opiniones y sugerencias ({feedback.length})</button>
            </nav>
            {tab === 'feedback' ? (
              <section aria-label="Opiniones y sugerencias" className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl text-gold font-semibold">Opiniones y sugerencias</h2><button onClick={() => void refresh()} disabled={busy} className={buttonClass}><RefreshCw className="w-4 h-4" aria-hidden="true" />Actualizar</button></div>
                {!feedback.length && <p>Todavía no hay mensajes.</p>}
                {feedback.map(item => <article key={item.id} className="border border-gold/30 rounded-xl p-5 space-y-3">
                  <p className="text-gold font-semibold break-words">{item.name} · {item.kind === 'review' ? 'Opinión' : 'Sugerencia'}{item.rating !== null ? ` · ${item.rating} / 5` : ''}</p>
                  <time dateTime={item.createdAt} className="block text-sm">{date(item.createdAt)}</time>
                  {item.email && <a href={`mailto:${item.email}`} className="block break-all underline">{item.email}</a>}
                  <p className="whitespace-pre-wrap break-words">{item.message}</p>
                </article>)}
              </section>
            ) : tab === 'profile' ? (
              <form onSubmit={saveProfile} className="max-w-2xl border border-gold/30 rounded-2xl p-5 sm:p-8 space-y-5">
                <h2 className="text-2xl font-semibold text-gold">Una vidente para todos los servicios</h2>
                <p className="text-sm">El correo electrónico y los demás datos del perfil aparecen en la página de contacto y en el pie de página.</p>
                {(Object.keys(profileLabels) as (keyof VoyantProfile)[]).map(key => (
                  <div key={key}>
                    <label htmlFor={`profile-${key}`} className="block mb-2">{profileLabels[key]}{key === 'name' ? ' *' : ''}</label>
                    {key === 'description' ? <textarea id={`profile-${key}`} maxLength={1000} lang="es" rows={4} value={profileDraft[key]} onChange={event => setProfileDraft({ ...profileDraft, [key]: event.target.value })} className={inputClass} /> :
                      <input id={`profile-${key}`} required={key === 'name'} type={key === 'email' ? 'email' : 'text'} maxLength={254} value={profileDraft[key]} onChange={event => setProfileDraft({ ...profileDraft, [key]: event.target.value })} className={inputClass} />}
                  </div>
                ))}
                <button disabled={busy} className={buttonClass}><Save className="w-4 h-4" aria-hidden="true" />{busy ? 'Guardando…' : 'Guardar datos de contacto'}</button>
              </form>
            ) : (
              <>
                <div className="flex flex-wrap gap-3 mb-6">
                  <label className="flex-1 min-w-0"><span className="sr-only">Buscar una solicitud</span><input type="search" placeholder="Buscar por nombre, correo electrónico o servicio" value={search} onChange={event => { setSearch(event.target.value); setVisibleCount(20); }} className={inputClass} /></label>
                  <button onClick={() => void refresh()} disabled={busy} className={buttonClass}><RefreshCw className="w-4 h-4" aria-hidden="true" />Actualizar</button>
                </div>
                <div className="grid lg:grid-cols-2 gap-6">
                  <section aria-label="Solicitudes recibidas" className="space-y-3">
                    {!filtered.length && <p className="p-6 border border-gold/20 rounded-xl">{entries.length ? 'No se encontraron resultados.' : 'Todavía no hay solicitudes.'}</p>}
                    {filtered.slice(0, visibleCount).map(entry => <button key={entry.id} onClick={() => setSelected(entry.id)} aria-pressed={entry.id === selected} className={`w-full text-start border rounded-xl p-5 hover:bg-royal/70 ${selected === entry.id ? 'border-gold bg-royal/50' : 'border-gold/20'}`}><span className="block font-semibold text-gold break-words">{entry.answers.firstName} {entry.answers.lastName}</span><span className="block my-1">{serviceName(entry.serviceId)}</span><span className="block text-sm break-all">{entry.answers.email}</span>{entry.booking && <span className="block text-gold mt-2">{formatBooking(entry.booking)}</span>}<time dateTime={entry.createdAt} className="block text-sm mt-2">{date(entry.createdAt)}</time></button>)}
                    {filtered.length > visibleCount && <button onClick={() => setVisibleCount(count => count + 20)} className={buttonClass}>Mostrar más</button>}
                  </section>
                  <section aria-label="Detalles de la solicitud" className="min-w-0 rounded-2xl border border-gold/30 p-5 sm:p-8 self-start">
                    {current ? <><h2 className="text-2xl font-semibold text-gold mb-2">{serviceName(current.serviceId)}</h2><p className="text-sm mb-6">Recibida el {date(current.createdAt)} · Idioma: {/^[a-z]{2}$/i.test(current.language) ? languageNames.of(current.language) : current.language}</p>{current.booking && <p className="mb-6 text-gold">Reserva: {formatBooking(current.booking)}</p>}<dl className="space-y-5">{Object.entries(current.answers).filter(([, value]) => value).map(([key, value]) => <div key={key}><dt className="text-gold font-semibold mb-1">{fields.get(key)?.label ?? identityLabels[key] ?? key}</dt><dd className="whitespace-pre-wrap break-words">{answerInSpanish(value, fields.get(key)?.options)}</dd></div>)}</dl></> : <p>Selecciona una solicitud para ver todas las respuestas.</p>}
                  </section>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
