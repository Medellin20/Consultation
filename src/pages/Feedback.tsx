import { useLanguage } from '../contexts/LanguageContext';
import { useRef, useState, type FormEvent } from 'react';
import { MessageSquare } from 'lucide-react';
import { api } from '../api';

const inputClass = 'w-full rounded-lg border border-gold/30 bg-midnight p-3 text-lavender focus:outline-none focus:ring-2 focus:ring-gold';
export function Feedback() {
  const { t } = useLanguage();
  const [kind, setKind] = useState('review');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const id = useRef(crypto.randomUUID());
  const submitting = useRef(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true; setBusy(true); setError('');
    try {
      const result = await api<{ saved: boolean }>('/feedback', { method: 'POST', body: JSON.stringify({ id: id.current, kind, name, email, message, rating: kind === 'review' ? Number(rating) : null }) });
      if (!result.saved) throw new Error('No se confirmó el guardado. Inténtalo de nuevo.');
      setSaved(true);
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'No se pudo enviar. Inténtalo de nuevo.'); }
    finally { submitting.current = false; setBusy(false); }
  }
  return <div className="min-h-screen bg-gradient-to-br from-midnight to-royal px-4 py-12 text-lavender">
    <div className="max-w-2xl mx-auto">
      <MessageSquare aria-hidden="true" className="h-12 w-12 text-gold mb-5" />
      <h1 className="text-3xl sm:text-4xl font-bold text-gold mb-4">{t("Opiniones y sugerencias")}</h1>
      <p className="mb-8">{t("Comparte tu experiencia o ideas para mejorar Consultation Orialune.")}</p>
      {saved ? <section role="status" className="border border-gold/30 rounded-2xl p-6 space-y-5">
        <p>{t("¡Gracias! Tu mensaje se ha guardado y nuestro equipo lo leerá.")}</p>
        <button onClick={() => { id.current = crypto.randomUUID(); setSaved(false); setMessage(''); setRating(''); }} className="rounded-lg bg-orchid px-5 py-3 font-semibold hover:bg-royal">{t("Escribir otro mensaje")}</button>
      </section> : <form onSubmit={submit} className="border border-gold/30 rounded-2xl p-5 sm:p-8 space-y-5">
        <p className="text-sm">{t("Tu mensaje se envía a nuestro equipo y no se publicará automáticamente. Tu correo permanece privado.")}</p>
        <fieldset disabled={busy} className="space-y-5">
          <div><label htmlFor="feedback-kind" className="block mb-2">{t("Tipo de mensaje")}</label><select id="feedback-kind" className={inputClass} value={kind} onChange={e => setKind(e.target.value)}><option value="review">{t("Dejar una opinión")}</option><option value="suggestion">{t("Hacer una sugerencia")}</option></select></div>
          <div><label htmlFor="feedback-name" className="block mb-2">{t("Nombre o seudónimo *")}</label><input id="feedback-name" required maxLength={80} pattern=".*\S.*" autoComplete="name" value={name} onChange={e => setName(e.target.value)} className={inputClass} /></div>
          <div><label htmlFor="feedback-email" className="block mb-2">{t("Correo (opcional, para responderte)")}</label><input id="feedback-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={e => setEmail(e.target.value)} className={inputClass} /></div>
          {kind === 'review' && <div><label htmlFor="feedback-rating" className="block mb-2">{t("Tu puntuación *")}</label><select id="feedback-rating" required value={rating} onChange={e => setRating(e.target.value)} className={inputClass}><option value="">{t("Elige una puntuación")}</option>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} / 5</option>)}</select></div>}
          <div><label htmlFor="feedback-message" className="block mb-2">{t("Tu mensaje *")}</label><textarea id="feedback-message" required maxLength={3000} rows={7} value={message} onChange={e => setMessage(e.target.value)} onBlur={e => setMessage(e.target.value.trim())} className={inputClass} /><p className="text-sm mt-1">{message.length} / 3000</p></div>
        </fieldset>
        {error && <p role="alert" className="border border-gold/50 rounded-lg p-4">{t(error)}</p>}
        <button disabled={busy} className="rounded-lg bg-orchid px-5 py-3 font-semibold hover:bg-royal disabled:opacity-50">{busy ? t('Enviando...') : t('Enviar mi mensaje')}</button>
      </form>}
    </div>
  </div>;
}
