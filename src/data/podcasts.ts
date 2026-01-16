export interface Podcast {
  id: string;
  title: string;
  host: string;
  date: string;
  duration: string;
  description: string;
}

export const podcasts: Podcast[] = [
  {
    id: '1',
    title: 'Entrevista con el Alcalde',
    host: 'María González',
    date: '2024-01-15',
    duration: '45 min',
    description: 'Conversación sobre los proyectos municipales',
  },
  {
    id: '2',
    title: 'Historia de Tizayuca',
    host: 'Carlos Ramírez',
    date: '2024-01-10',
    duration: '30 min',
    description: 'Un recorrido por la historia de nuestra ciudad',
  },
  {
    id: '3',
    title: 'Música Local',
    host: 'Ana Martínez',
    date: '2024-01-08',
    duration: '60 min',
    description: 'Los mejores artistas locales de la región',
  },
];
