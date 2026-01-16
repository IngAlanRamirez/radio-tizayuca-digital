export interface Show {
  id: string;
  name: string;
  host: string;
  schedule: string;
  description: string;
  image?: string;
}

export const shows: Show[] = [
  {
    id: '1',
    name: 'Despertar Tizayuca',
    host: 'María González',
    schedule: 'Lun - Vie 6:00 AM - 10:00 AM',
    description: 'El mejor inicio de día con noticias, música y buena energía',
  },
  {
    id: '2',
    name: 'Tarde Musical',
    host: 'Carlos Ramírez',
    schedule: 'Lun - Vie 2:00 PM - 6:00 PM',
    description: 'Los mejores éxitos y la música que te gusta',
  },
  {
    id: '3',
    name: 'Noche Digital',
    host: 'Ana Martínez',
    schedule: 'Lun - Vie 8:00 PM - 12:00 AM',
    description: 'La mejor música electrónica y ambiente nocturno',
  },
  {
    id: '4',
    name: 'Weekend Vibes',
    host: 'DJ Tizayuca',
    schedule: 'Sáb - Dom 10:00 AM - 2:00 PM',
    description: 'El mejor ambiente para tus fines de semana',
  },
];
