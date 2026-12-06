export interface Question {
  id: string;
  label: string;
  options?: string[];
  required?: boolean;
}

const topicOptions = ['Amour et relations', 'Travail et finances', 'Famille et entourage', 'Bien-être et état intérieur', 'Parcours et choix de vie', 'Spiritualité et sens'];

export const commonQuestions: Question[] = [
  { id: 'reason', label: '¿Qué te trae hoy aquí?', required: true },
  { id: 'experience', label: '¿Has consultado antes a una vidente o un médium?', options: ['Oui', 'Non', 'Je préfère ne pas répondre'] },
];

export const serviceQuestions: Record<string, Question[]> = {
  "pendule": [
    {"id": "pendulumQuestion", "label": "¿Qué pregunta concreta deseas hacerle al péndulo?", "required": true},
    {"id": "context", "label": "¿Qué contexto ayudaría a entender tu pregunta?"},
    {"id": "choices", "label": "¿Qué posibilidades o decisiones deseas explorar?"},
  ],
  "ressenti-photo": [
    {"id": "photoSubject", "label": "¿Quieres una lectura sobre ti o sobre una situación personal?", "required": true},
    {"id": "photoContext", "label": "¿De cuándo es la foto y en qué contexto se tomó?"},
    {"id": "photoFocus", "label": "¿Qué aspectos quieres explorar a partir de esta foto?"},
  ],
  "magnetisme": [
    {"id": "currentEnergy", "label": "¿Cómo describirías tu energía y cómo te sientes en este momento?", "required": true},
    {"id": "relaxationGoal", "label": "¿Qué te gustaría priorizar durante esta sesión de relajación?"},
    {"id": "energyExperience", "label": "¿Has participado antes en una sesión de magnetismo?"},
  ],
  "lithotherapie": [
    {"id": "stoneIntention", "label": "¿Qué intención te gustaría asociar a las piedras?", "required": true},
    {"id": "stones", "label": "¿Ya utilizas piedras? Si es así, ¿cuáles?"},
    {"id": "stoneUse", "label": "¿Cómo te gustaría incorporarlas a tu vida cotidiana?"},
  ],
  "eveil-spirituel": [
    {"id": "awakening", "label": "¿Qué experiencias te llevan a hablar de un despertar espiritual?", "required": true},
    {"id": "innerQuestions", "label": "¿Qué preguntas surgen en tu camino interior?"},
    {"id": "practices", "label": "¿Qué prácticas espirituales forman parte de tu vida actualmente?"},
  ],
  "travailleurs-lumiere": [
    {"id": "calling", "label": "¿Qué significa para ti ser trabajador de la luz?", "required": true},
    {"id": "supportOthers", "label": "¿Cómo quieres poner tu sensibilidad al servicio de los demás?"},
    {"id": "boundaries", "label": "¿Qué límites personales te gustaría aprender a respetar?"},
  ],
  "messages-guides": [
    {"id": "guidesQuestion", "label": "¿Qué pregunta quieres explorar a través de los mensajes de tus guías?", "required": true},
    {"id": "guideSigns", "label": "¿Qué señales, símbolos o sensaciones te han marcado?"},
    {"id": "guidePractice", "label": "¿Tienes alguna práctica para conectar con tus guías espirituales?"},
  ],
  "nettoyage-energetique": [
    {"id": "cleansingTarget", "label": "¿Quieres dedicar esta sesión a ti o a un lugar?", "required": true},
    {"id": "atmosphere", "label": "¿Cómo describirías lo que sientes o el ambiente de ese lugar?"},
    {"id": "cleansingIntention", "label": "¿Qué ambiente o estado interior te gustaría recuperar?"},
  ],
  "protection-spirituelle": [
    {"id": "protectionNeed", "label": "¿En qué situaciones sientes la necesidad de volver a centrarte?", "required": true},
    {"id": "personalLimits", "label": "¿Qué límites quieres establecer en tu vida cotidiana?"},
    {"id": "protectionPractice", "label": "¿Qué prácticas te ayudan a sentir serenidad?"},
  ],
  "chakras": [
    {"id": "balance", "label": "¿Cómo describirías tu equilibrio emocional actual?", "required": true},
    {"id": "chakraFocus", "label": "¿Hay algún chakra o alguna intención en la que te quieras centrar?"},
    {"id": "visualisation", "label": "¿Has practicado antes la meditación o la visualización de los chakras?"},
  ],
  "rituels-amour-abondance": [
    {"id": "ritualIntention", "label": "¿Qué intención quieres definir: amor, abundancia o ambas?", "required": true},
    {"id": "personalGoal", "label": "¿Qué cambio personal quieres acompañar con este ritual?"},
    {"id": "ritualPreferences", "label": "¿Tienes alguna preferencia o hay prácticas que quieras evitar?"},
  ],
  "numerologie": [
    {"id": "birthDate", "label": "¿Cuál es tu fecha de nacimiento (día, mes y año)?", "required": true},
    {"id": "birthName", "label": "¿Cuáles son tu nombre y apellidos de nacimiento?"},
    {"id": "numerologyFocus", "label": "¿Qué aspecto de tu camino de vida te gustaría explorar?"},
  ],
  "reves": [
    {"id": "dreamStory", "label": "Cuenta el sueño que quieres explorar con los detalles que recuerdes.", "required": true},
    {"id": "dreamEmotions", "label": "¿Qué emociones sentiste durante el sueño y al despertar?"},
    {"id": "dreamRecurrence", "label": "¿Es un sueño recurrente? ¿Lo relacionas con alguna situación actual?"},
  ],
  "meditation": [
    {"id": "wellbeingGoal", "label": "¿Qué objetivo de bienestar tienes para esta sesión?", "required": true},
    {"id": "meditationExperience", "label": "¿Has practicado meditación antes?"},
    {"id": "meditationPreferences", "label": "¿Qué duración y tipo de práctica te vendrían mejor?"},
  ],
  "guidance-spirituelle": [
    {"id": "spiritualQuestion", "label": "¿En qué pregunta quieres profundizar durante esta sesión de orientación?", "required": true},
    {"id": "lifeStage", "label": "¿Qué etapa de la vida estás atravesando ahora?"},
    {"id": "spiritualValues", "label": "¿Qué creencias o valores te gustaría que se respetaran durante esta conversación?"},
  ],
  parentalite: [
    { id: 'familyProject', label: '¿Qué proyecto de parentalidad deseas explorar?' },
    { id: 'parenthoodQuestions', label: '¿Qué preguntas tienes sobre tu camino hacia la parentalidad?' },
    { id: 'aspirations', label: '¿Cuáles son tus aspiraciones para tu futuro familiar?' },
  ],
  mediumnite: [
    { id: 'connection', label: '¿Has perdido a un ser querido con quien te gustaría mantener un vínculo?' },
    { id: 'family', label: '¿Hay tensiones o asuntos no dichos en tu familia?' },
    { id: 'support', label: '¿Te sientes apoyado por quienes te rodean?' },
    { id: 'signs', label: '¿Has vivido señales, coincidencias o intuiciones que te hayan marcado?' },
  ],
  amour: [
    { id: 'relationship', label: '¿Estás en pareja o buscando una relación?', options: ['En couple', 'En recherche', 'Situation compliquée', 'Je préfère ne pas répondre'] },
    { id: 'concern', label: '¿Hay una relación o un proyecto de matrimonio que te genere dudas?' },
    { id: 'separation', label: '¿Todavía te pesa una ruptura o separación?' },
    { id: 'wish', label: '¿Qué buscas más en una relación?' },
  ],
  carriere: [
    { id: 'work', label: '¿Estás satisfecho con tu situación profesional?' },
    { id: 'change', label: '¿Te planteas un cambio de puesto, profesión o proyecto?' },
    { id: 'finances', label: '¿Te espera una decisión financiera importante?' },
    { id: 'future', label: '¿Dónde te ves dentro de uno o dos años?' },
  ],
  tarot: [
    { id: 'topic', label: '¿Hay un tema concreto que te preocupe?', options: topicOptions, required: true },
    { id: 'decision', label: '¿Qué decisión importante debes tomar pronto?' },
    { id: 'block', label: '¿Sientes un bloqueo, cansancio o estancamiento?' },
    { id: 'change', label: '¿Qué te gustaría cambiar en tu vida si pudieras?' },
  ],
  voyance: [
    { id: 'topic', label: '¿Hay un tema concreto que te preocupe?', options: topicOptions, required: true },
    { id: 'decision', label: '¿Qué decisión importante debes tomar pronto?' },
    { id: 'past', label: '¿Hay un acontecimiento del pasado que aún no has asimilado?' },
    { id: 'future', label: '¿Dónde te ves dentro de uno o dos años?' },
  ],
  astrologie: [
    { id: 'topic', label: '¿Hay un tema concreto que te preocupe?', options: topicOptions, required: true },
    { id: 'spirituality', label: '¿Tienes creencias o prácticas espirituales?' },
    { id: 'dreams', label: '¿Duermes bien? ¿Tienes sueños llamativos o recurrentes?' },
    { id: 'change', label: '¿Qué te gustaría cambiar en tu vida si pudieras?' },
  ],
};

export const closingQuestions: Question[] = [
  { id: 'expectations', label: '¿Qué esperas de esta consulta?', options: ['Des réponses', 'Du réconfort', 'Une orientation', 'Autre'] },
  { id: 'additional', label: '¿Hay una pregunta que no te hayas atrevido a hacer o un punto que profundizar?' },
];

export const reservationQuestions: Question[] = [
  { id: 'preferredDate', label: 'Fecha deseada (opcional)' },
  { id: 'preferredTime', label: 'Hora deseada (opcional)' },
  { id: 'preferredDuration', label: 'Duración deseada (opcional)' },
];
