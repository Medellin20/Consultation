import { defaultProfile } from '../platform-types';
import { useLanguage } from '../contexts/LanguageContext';
import { formatBooking } from '../booking-data';
import { Mail, Clock, CheckCircle, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import { services } from '../data';

export function Contact() {
  const { t, language } = useLanguage();
  const { profile, loading, error, refresh } = useProfile();
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-midnight to-royal py-12 sm:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {location.state?.consultationSaved && <div role="status" className="mb-8 rounded-xl border border-gold/40 bg-royal/50 p-5 flex gap-3"><CheckCircle aria-hidden="true" className="text-gold shrink-0" /><div><p className="font-bold text-gold">{location.state?.booking ? t('¡Reserva confirmada!') : t('¡Solicitud registrada!')}</p>{location.state?.booking && <p className="my-2 text-gold">{formatBooking(location.state.booking, language)}</p>}<p>{t("Hemos enviado tu solicitud a la vidente. Puedes ponerte en contacto con ella para hablar sobre tu consulta.")}</p></div></div>}
        {location.state?.slotOccupied && <p role="alert" className="slot-notice mb-6 rounded-xl border border-gold/50 p-5">{t("Hemos guardado tu solicitud. La hora que elegiste ya está reservada o solicitada. Ponte en contacto con la vidente para acordar otra.")}</p>}
        <div className="text-center mb-10">
          <Sparkles aria-hidden="true" className="h-12 w-12 text-gold mx-auto mb-4" />
          <h1 className="text-3xl sm:text-5xl font-bold text-gold mb-4">{t("Tu vidente")}</h1>
          <p className="text-lavender/90">{t("Una sola vidente te acompaña en todos los servicios de Consultation Orialune.")}</p>
        </div>
        {loading ? <p role="status">{t("Cargando...")}</p> : error ? <div role="alert" className="rounded-xl border border-gold/40 p-6"><p>{t(error)}</p><button onClick={() => void refresh()} className="mt-4 underline text-gold">{t("Reintentar")}</button></div> : (
          <article className="rounded-2xl border border-gold/30 bg-gradient-to-br from-royal/80 to-midnight/80 p-6 sm:p-10">
            <div className="text-center">
              <div className="w-20 h-20 bg-orchid rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-5" aria-hidden="true">{profile.name.charAt(0)}</div>
              <h2 className="text-2xl font-bold text-gold mb-3">{profile.name}</h2>
              <p className="whitespace-pre-wrap text-lavender/90">{profile.description === defaultProfile.description ? t(profile.description) : profile.description}</p>
              {profile.hours && <p className="flex justify-center items-center gap-2 mt-4"><Clock className="w-4 h-4 text-gold" aria-hidden="true" />{profile.hours}</p>}
            </div>
            <div className="flex flex-wrap justify-center gap-2 my-8">{services.map(service => <span key={service.id} className="rounded-full border border-gold/20 px-3 py-2 text-sm">{t(service.title)}</span>)}</div>
            <div className="grid gap-3">
              {profile.email && <a href={`mailto:${profile.email}`} className="flex justify-center items-center gap-2 rounded-lg border border-gold/40 p-4 font-semibold break-all"><Mail aria-hidden="true" className="shrink-0" />{profile.email}</a>}
            </div>
            {!profile.email && <p className="text-center">{t("Los datos de contacto estarán disponibles pronto.")}</p>}
          </article>
        )}
        <Link to="/#services" className="inline-block mt-8 text-gold underline">{t("Nuestros servicios")}</Link>
      </div>
    </div>
  );
}
