"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Locale = "es" | "en";

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

const STORAGE_KEY = "cubo-recap-locale";

const translations: Record<Locale, Record<string, string>> = {
  es: {
    // Nav
    "nav.timeline": "Timeline",
    "nav.about": "Acerca de",
    // Hero
    "hero.headline": "Domina lo aprendido.",
    "hero.headline.accent": "No memorices, interactúa.",
    "hero.subtitle": "Recapitulaciones interactivas de cada masterclass. Quizzes, flashcards y simuladores para consolidar tu conocimiento.",
    "hero.cta": "Explorar recaps",
    // Landing
    "landing.timeline": "Timeline",
    "landing.masterclasses": "Masterclasses",
    "landing.features": "Características",
    "landing.features.interactive": "Interactivo",
    "landing.features.interactive.desc": "Simuladores, quizzes y flashcards para aprender haciendo.",
    "landing.features.progress": "Progreso",
    "landing.features.progress.desc": "Rastrea tu avance sección por sección con guardado automático.",
    "landing.features.open": "Abierto",
    "landing.features.open.desc": "Contenido basado en el curriculum de Plan B Network, libre y accesible.",
    // Timeline
    "timeline.completed": "Completado",
    "timeline.not_started": "No iniciado",
    "timeline.in_progress": "En progreso",
    // Progress
    "progress.label": "Progreso",
    // Theme
    "theme.light": "Claro",
    "theme.dark": "Oscuro",
    // Recap
    "recap.back": "Volver al timeline",
    "recap.reset": "Reiniciar progreso",
    "recap.complete": "Marcar recap como completado",
    "recap.completed": "Recap completado!",
    // FlashCard
    "flashcard.reveal": "Click para revelar",
    // Masterclass 1
    "mc1.title": "Foundations of Bitcoin: Why Bitcoin?",
    "mc1.date": "05 Febrero 2025",
    "mc1.description": "De las conchas al código soberano. La evolución del dinero a través de sus cuatro funciones: reserva de valor, medio de intercambio, unidad de cuenta y sistema de control.",
  },
  en: {
    // Nav
    "nav.timeline": "Timeline",
    "nav.about": "About",
    // Hero
    "hero.headline": "Master what you learn.",
    "hero.headline.accent": "Don't memorize, interact.",
    "hero.subtitle": "Interactive recaps of each masterclass. Quizzes, flashcards and simulators to consolidate your knowledge.",
    "hero.cta": "Explore recaps",
    // Landing
    "landing.timeline": "Timeline",
    "landing.masterclasses": "Masterclasses",
    "landing.features": "Features",
    "landing.features.interactive": "Interactive",
    "landing.features.interactive.desc": "Simulators, quizzes and flashcards to learn by doing.",
    "landing.features.progress": "Progress",
    "landing.features.progress.desc": "Track your progress section by section with auto-save.",
    "landing.features.open": "Open",
    "landing.features.open.desc": "Content based on the Plan B Network curriculum, free and accessible.",
    // Timeline
    "timeline.completed": "Completed",
    "timeline.not_started": "Not started",
    "timeline.in_progress": "In progress",
    // Progress
    "progress.label": "Progress",
    // Theme
    "theme.light": "Light",
    "theme.dark": "Dark",
    // Recap
    "recap.back": "Back to timeline",
    "recap.reset": "Reset progress",
    "recap.complete": "Mark recap as completed",
    "recap.completed": "Recap completed!",
    // FlashCard
    "flashcard.reveal": "Click to reveal",
    // Masterclass 1
    "mc1.title": "Foundations of Bitcoin: Why Bitcoin?",
    "mc1.date": "February 5, 2025",
    "mc1.description": "From shells to sovereign code. The evolution of money through its four functions: store of value, medium of exchange, unit of account, and system of control.",
  },
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && (saved === "es" || saved === "en")) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const t = useCallback(
    (key: string) => {
      return translations[locale][key] ?? key;
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

const defaultI18nContext: I18nContextType = {
  locale: "es",
  setLocale: () => {},
  t: (key: string) => translations.es[key] ?? key,
};

export function useI18n() {
  const ctx = useContext(I18nContext);
  return ctx ?? defaultI18nContext;
}
