import type { ConsultationRecord, VoyantProfile } from './platform-types';

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, { ...options, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...options.headers } });
  } catch { throw new ApiError(0, 'No se pudo conectar. Tus respuestas siguen en el formulario. Inténtalo de nuevo.'); }
  let data;
  try { data = await response.json(); }
  catch { throw new ApiError(response.status, 'El servicio no está disponible. Inténtalo de nuevo.'); }
  if (!response.ok) throw new ApiError(response.status, data.error || 'No se pudo completar la solicitud.');
  return data as T;
}
export const saveConsultation = (entry: Omit<ConsultationRecord, 'createdAt'>) => api<{ saved: boolean; checked: boolean; occupied: boolean }>('/consultations', { method: 'POST', body: JSON.stringify(entry) });
export const getProfile = () => api<VoyantProfile>('/profile');
