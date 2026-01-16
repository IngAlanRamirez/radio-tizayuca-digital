export interface ScheduleItem {
  time: string;
  show: string;
  host: string;
}

export const weeklySchedule: ScheduleItem[] = [
  { time: '6:00 AM - 10:00 AM', show: 'Despertar Tizayuca', host: 'María González' },
  { time: '10:00 AM - 2:00 PM', show: 'Mañana Activa', host: 'Roberto Sánchez' },
  { time: '2:00 PM - 6:00 PM', show: 'Tarde Musical', host: 'Carlos Ramírez' },
  { time: '6:00 PM - 8:00 PM', show: 'Noticias Tizayuca', host: 'Laura Fernández' },
  { time: '8:00 PM - 12:00 AM', show: 'Noche Digital', host: 'Ana Martínez' },
  { time: '12:00 AM - 6:00 AM', show: 'Música Continua', host: 'Automático' },
];
