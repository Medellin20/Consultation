import { SiteMotion } from './components/SiteMotion';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Feedback } from './pages/Feedback';
import { Home } from './pages/Home';
import { Consultation } from './pages/Consultation';
import { useEffect, type FormEvent } from 'react';
import { Admin } from './pages/Admin';
import { ProfileProvider } from './contexts/ProfileContext';
import { Contact } from './pages/Contact';

function ScrollToPage() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function localizeValidation(event: FormEvent<HTMLElement>) {
  const field = event.target;
  if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;

  if (event.type === 'input') {
    field.setCustomValidity('');
    return;
  }

  const { validity } = field;
  if (validity.customError) return;
  if (validity.valueMissing) {
    field.setCustomValidity(field instanceof HTMLSelectElement ? 'Selecciona una opción.' : 'Completa este campo.');
  } else if (validity.typeMismatch && field instanceof HTMLInputElement && field.type === 'email') {
    field.setCustomValidity('Introduce un correo electrónico válido.');
  } else if (validity.rangeUnderflow || validity.rangeOverflow) {
    const input = field as HTMLInputElement;
    field.setCustomValidity(`Introduce un valor entre ${input.min} y ${input.max}.`);
  } else {
    field.setCustomValidity('Comprueba el valor de este campo.');
  }
}

function App() {
  return (
      <ProfileProvider>
      <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <SiteMotion />
        <ScrollToPage />
        <Navbar />
        <main className="flex-grow" onInvalid={localizeValidation} onInput={localizeValidation}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reservation" element={<Consultation />} />
            <Route path="/consultation/:serviceId" element={<Consultation />} />
            <Route path="/packs" element={<Navigate to="/#services" replace />} />
            <Route path="/payment" element={<Navigate to="/#services" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/avis" element={<Feedback />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
      </BrowserRouter>
      </ProfileProvider>
  );
}

export default App;
