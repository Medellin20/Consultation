export interface VoyantProfile {
  name: string;
  description: string;
  email: string;
  hours: string;
}
export interface ConsultationRecord {
  id: string;
  serviceId: string;
  booking?: import('./booking-data').BookingSlot;
  createdAt: string;
  language: string;
  answers: Record<string, string>;
}
export const defaultProfile: VoyantProfile = {
  name: 'Madame Luna',
  description: 'Una sola vidente te acompaña en todos los servicios de Consultation Orialune.',
  email: 'natachboyer88@gmail.com',
  hours: '',
};

export interface FeedbackRecord {
  id: string;
  kind: 'review' | 'suggestion';
  name: string;
  email: string;
  message: string;
  rating: number | null;
  createdAt: string;
}
