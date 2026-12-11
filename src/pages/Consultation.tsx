import { useLanguage } from '../contexts/LanguageContext';
import { answerInSpanish } from '../spanish';
import { api, saveConsultation } from '../api';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { services } from '../data';
import { commonQuestions, serviceQuestions, closingQuestions, reservationQuestions } from '../consultation-data';

const inputClass = 'w-full rounded-lg border border-gold/30 bg-midnight/60 px-4 py-3 text-lavender focus:outline-none focus:ring-2 focus:ring-gold';

export function Consultation() {
  const { t } = useLanguage();
  const { serviceId } = useParams();
  const service = services.find((item) => item.id === (serviceId ?? services[0].id));
  if (!service) return (
    <div className="bg-midnight text-lavender px-4 py-20 text-center">
      <h1 className="text-3xl mb-6">{t("Servicio no encontrado")}</h1>
      <Link to="/#services" className="text-gold underline">{t("Volver a los servicios")}</Link>
    </div>
  );
  return <ConsultationForm key={service.id} service={service} />;
}

function ConsultationForm({ service }: { service: (typeof services)[number] }) {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const requestId = useRef(crypto.randomUUID());
  const submitting = useRef(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [availability, setAvailability] = useState<'idle' | 'checking' | 'occupied' | 'clear' | 'error'>('idle');
  const preferredDate = answers.preferredDate ?? '';
  const preferredTime = answers.preferredTime ?? '';
  const preferredDuration = answers.preferredDuration ?? '';
  useEffect(() => {
    if (!preferredDate || !preferredTime) { setAvailability('idle'); return; }
    let active = true;
    setAvailability('checking');
    const check = async () => {
      setAvailability('checking');
      try {
        const result = await api<{ checked: boolean; occupied: boolean }>('/slot-check', { method: 'POST', body: JSON.stringify({ preferredDate, preferredTime, preferredDuration }) });
        if (active) setAvailability(!result.checked ? 'idle' : result.occupied ? 'occupied' : 'clear');
      } catch { if (active) setAvailability('error'); }
    };
    const timeout = window.setTimeout(() => void check(), 400);
    const interval = window.setInterval(() => void check(), 30000);
    return () => { active = false; clearTimeout(timeout); clearInterval(interval); };
  }, [preferredDate, preferredTime, preferredDuration]);
  const [review, setReview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const questions = [...commonQuestions, ...serviceQuestions[service.id], ...closingQuestions];
  const identity = [
    { id: 'lastName', label: 'Apellidos', type: 'text', autoComplete: 'family-name' },
    { id: 'firstName', label: 'Nombre', type: 'text', autoComplete: 'given-name' },
    { id: 'age', label: 'Edad', type: 'number', autoComplete: 'off' },
    { id: 'email', label: 'Correo electrónico', type: 'email', autoComplete: 'email' },
  ];
  const update = (id: string, value: string) => setAnswers((previous) => ({ ...previous, [id]: value }));
  const fields = [...reservationQuestions, ...identity, ...questions];

  function showReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReview(true);
    requestAnimationFrame(() => heading.current?.focus());
  }

  async function submit() {
    if (submitting.current) return;
    submitting.current = true;
    setSaving(true);
    setError('');
    try {
      const result = await saveConsultation({ id: requestId.current, serviceId: service.id, language, answers });
      if (!result.saved) throw new Error('No se pudo confirmar el registro. Inténtalo de nuevo.');
      navigate('/contact', { replace: true, state: { consultationSaved: true, slotOccupied: result.occupied } });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No se pudo guardar la solicitud. Inténtalo de nuevo.');
    } finally { submitting.current = false; setSaving(false); }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-midnight via-midnight to-royal py-10 sm:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/#services" className="inline-flex items-center gap-2 text-gold hover:text-lavender mb-8">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />{t("Nuestros servicios")}
        </Link>
        <p className="text-gold mb-3 text-sm">{review ? t('Paso 2 de 2 · Resumen') : t('Paso 1 de 2 · Tu consulta')}</p>
        <h1 ref={heading} tabIndex={-1} className="text-3xl sm:text-4xl font-bold text-gold mb-4 focus:outline-none">{t(service.title)}</h1>
        <p className="text-lavender whitespace-pre-line leading-relaxed mb-8">{t(service.description)}</p>
        {error && !review && <p role="alert" className="p-4 mb-4 border border-gold/40 rounded-lg">{t(error)}</p>}
        {review ? (
          <section aria-label={t('Resumen')} className="bg-midnight/50 border border-gold/20 p-5 sm:p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gold mb-6">{t("Revisa tus respuestas")}</h2>
            {availability === 'occupied' && <p role="status" className="slot-notice mb-6 rounded-xl border border-gold/60 bg-gold/10 p-4">{t("Esa hora ya está reservada o solicitada. Puedes cambiarla o enviar la solicitud para hablarlo con la vidente.")}</p>}
            <dl className="space-y-5">
              {fields.filter((field) => answers[field.id]?.trim()).map((field) => (
                <div key={field.id}><dt className="text-gold font-semibold mb-1">{t(field.label)}</dt><dd className="text-lavender whitespace-pre-wrap break-words">{('options' in field && field.options?.includes(answers[field.id]) ? t(answerInSpanish(answers[field.id], field.options)) : answers[field.id])}</dd></div>
              ))}
            </dl>
            <p className="text-sm text-lavender my-6">{t("Guardaremos tu solicitud y enviaremos tus preferencias a la vidente.")}</p>
            {error && <p role="alert" className="border border-gold/50 rounded-lg p-4 my-4">{t(error)}</p>}
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" disabled={saving} onClick={() => setReview(false)} className="border border-gold/40 rounded-lg px-5 py-3 text-lavender disabled:opacity-50">{t("Modificar mis respuestas")}</button>
              <button type="button" disabled={saving} onClick={() => void submit()} className="inline-flex justify-center items-center gap-2 rounded-lg bg-orchid text-lavender font-bold px-5 py-3 hover:bg-royal disabled:opacity-50"><Check aria-hidden="true" className="h-5 w-5" />{saving ? t('Registrando...') : t('Enviar mi solicitud')}</button>
            </div>
          </section>
        ) : (
          <form onSubmit={showReview} className="bg-midnight/50 border border-gold/20 p-5 sm:p-8 rounded-2xl space-y-8">
            <p className="text-lavender text-sm">{t("Los campos con * son obligatorios. Las demás respuestas son opcionales.")}</p>
            <fieldset className="space-y-5">
              <legend className="text-xl font-semibold text-gold mb-5">{t("Tu reserva")}</legend>
              <label className="block">{t("Elige un servicio")}<select className={`${inputClass} mt-2`} value={service.id} onChange={event => navigate(`/consultation/${event.target.value}`)}>{services.map(item => <option key={item.id} value={item.id}>{t(item.title)}</option>)}</select></label>
              <p className="text-sm text-lavender">{t("Indica tus preferencias si lo deseas o deja estos campos en blanco.")}</p>
              {reservationQuestions.map(question => <label key={question.id} htmlFor={question.id} className="block">{t(question.label)}<input id={question.id} name={question.id} type={question.id === 'preferredDate' ? 'date' : question.id === 'preferredTime' ? 'time' : 'text'} placeholder={question.id === 'preferredDuration' ? t('P. ej., 45 min') : undefined} maxLength={500} value={answers[question.id] ?? ''} onChange={event => update(question.id, event.target.value)} className={`${inputClass} mt-2`} /></label>)}
              <div aria-live="polite" aria-atomic="true">
                {availability === 'checking' && <p className="text-sm animate-pulse">{t("Comprobando la disponibilidad…")}</p>}
                {availability === 'occupied' && <p className="slot-notice rounded-xl border border-gold/60 bg-gold/10 p-4">{t("Esa hora ya está reservada o solicitada. Puedes elegir otra o enviar la solicitud para hablarlo con la vidente.")}</p>}
                {availability === 'clear' && <p className="text-sm text-gold">{t("Por ahora, la hora está disponible. Confírmala con la vidente.")}</p>}
                {availability === 'error' && <p className="text-sm">{t("La disponibilidad no se puede comprobar en este momento. Puedes enviar tu solicitud igualmente.")}</p>}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-xl font-semibold text-gold mb-5">{t("Tus datos")}</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {identity.map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block text-lavender mb-2">{t(field.label)} *</label>
                    <input id={field.id} name={field.id} type={field.type} autoComplete={field.autoComplete} required min={field.id === 'age' ? 1 : undefined} max={field.id === 'age' ? 120 : undefined} step={field.id === 'age' ? 1 : undefined} maxLength={field.id === 'email' ? 254 : 80} pattern={field.type === 'text' ? t('.*\\S.*') : undefined} value={answers[field.id] ?? ''} onChange={(event) => update(field.id, event.target.value)} className={inputClass} />
                  </div>
                ))}
              </div>
            </fieldset>
            <fieldset className="space-y-5">
              <legend className="text-xl font-semibold text-gold mb-5">{t("Prepara tu consulta")}</legend>
              {questions.map((question) => (
                <div key={question.id}>
                  <label htmlFor={question.id} className="block text-lavender mb-2">{t(question.label)}{question.required ? ' *' : ''}</label>
                  {question.options ? (
                    <select id={question.id} name={question.id} required={question.required} value={answers[question.id] ?? ''} onChange={(event) => update(question.id, event.target.value)} className={inputClass}>
                      <option value="">{t("Selecciona una respuesta")}</option>
                      {question.options.map((option) => <option key={option} value={option}>{t(answerInSpanish(option, question.options))}</option>)}
                    </select>
                  ) : (
                    <textarea id={question.id} name={question.id} rows={3} maxLength={500} required={question.required} value={answers[question.id] ?? ''} onChange={(event) => update(question.id, event.target.value)} onBlur={(event) => update(question.id, event.target.value.trim())} className={`${inputClass} resize-y`} />
                  )}
                </div>
              ))}
            </fieldset>
            <button type="submit" className="disabled:opacity-50 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-orchid text-lavender font-bold px-5 py-4 hover:bg-royal">{t("Revisar mis respuestas")}<ArrowRight aria-hidden="true" className="h-5 w-5 rtl:rotate-180" /></button>
          </form>
        )}
      </div>
    </div>
  );
}
