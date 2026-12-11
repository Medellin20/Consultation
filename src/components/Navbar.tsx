import { useLanguage } from '../contexts/LanguageContext';
import { brand } from '../brand';
import { Link } from 'react-router-dom';
import { Eye, Languages, Menu, X } from 'lucide-react';
import { isLanguage, languages } from '../languages';
import { useState } from 'react';

export function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-midnight/90 backdrop-blur-md border-b border-gold/20 sticky top-0 z-50 animate-fade-in-down">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 min-h-16">
          <Link to="/" className="flex min-w-0 flex-1 items-center gap-2 text-gold lg:flex-none hover:text-gold transition-colors">
            <Eye className="h-8 w-8 shrink-0 animate-glow" />
            <span className="text-base leading-tight sm:text-xl font-bold bg-gradient-to-r from-gold to-gold bg-clip-text text-transparent">
              {brand.name}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <label className="flex items-center gap-2 rounded-lg border border-gold/30 px-2 text-gold focus-within:ring-2 focus-within:ring-gold">
              <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">{t('Elegir el idioma del sitio')}</span>
              <select
                className="min-h-11 max-w-28 bg-midnight text-sm text-lavender"
                value={language}
                onChange={event => {
                  if (isLanguage(event.target.value)) setLanguage(event.target.value);
                }}
              >
                {Object.entries(languages).map(([code, label]) => <option key={code} value={code} lang={code}>{label}</option>)}
              </select>
            </label>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gold/30 text-gold lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              aria-label={menuOpen ? t('Cerrar el menú') : t('Abrir el menú')}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
          <div id="main-navigation" className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col items-stretch gap-1 border-t border-gold/15 pt-3 lg:flex lg:w-auto lg:flex-row lg:flex-wrap lg:items-center lg:gap-5 lg:border-0 lg:pt-0`}
            onClick={event => { if ((event.target as Element).closest('a')) setMenuOpen(false); }}
            onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="main-navigation"]')?.focus(); } }}
          >
            <Link to="/" className="rounded-lg px-2 py-3 text-lavender hover:text-gold transition-colors lg:px-0 lg:py-2">
              {t("Inicio")}
            </Link>
            <Link to="/#services" className="rounded-lg px-2 py-3 text-lavender hover:text-gold transition-colors lg:px-0 lg:py-2">
              {t("Nuestros servicios")}
            </Link>
            <Link to="/reservation" className="rounded-lg px-2 py-3 text-gold hover:text-lavender lg:px-0 lg:py-2">{t("Reservar")}</Link>
            <Link to="/contact" className="rounded-lg px-2 py-3 text-lavender hover:text-gold transition-colors lg:px-0 lg:py-2">
              {t("Contacto")}
            </Link>
            <Link to="/avis" className="rounded-lg px-2 py-3 text-lavender hover:text-gold transition-colors lg:px-0 lg:py-2">{t("Opiniones y sugerencias")}</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
