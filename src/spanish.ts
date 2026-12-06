import { defaultProfile } from './platform-types';

const answerLabels = new Map<string, string>([
  ["Amour et relations", "Amor y relaciones"],
  ["Travail et finances", "Trabajo y finanzas"],
  ["Famille et entourage", "Familia y entorno"],
  ["Bien-être et état intérieur", "Bienestar y estado interior"],
  ["Parcours et choix de vie", "Trayectoria y decisiones de vida"],
  ["Spiritualité et sens", "Espiritualidad y sentido"],
  ["Oui", "Sí"],
  ["Non", "No"],
  ["Je préfère ne pas répondre", "Prefiero no responder"],
  ["En couple", "En pareja"],
  ["En recherche", "Buscando pareja"],
  ["Situation compliquée", "Situación complicada"],
  ["Des réponses", "Respuestas"],
  ["Du réconfort", "Consuelo"],
  ["Une orientation", "Orientación"],
  ["Autre", "Otro"],
]);

export function answerInSpanish(value: string, options?: readonly string[]) {
  return options?.includes(value) ? answerLabels.get(value) ?? value : value;
}

export function profileDescriptionInSpanish(description: string) {
  return description === 'Une seule voyante vous accompagne pour tous les services Consultation Orialune.'
    ? defaultProfile.description
    : description;
}
