import { withBase } from '../routing/paths';

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  /** Caminho opcional da capa do álbum (ex.: withBase('/audio/covers/track-01.jpg')) */
  cover?: string;
  durationHint: string;
}

/**
 * Playlist nativa do portfólio.
 * Para usar suas próprias músicas, substitua os arquivos em `public/audio/`
 * (.mp3, .ogg ou .m4a), adicione capas opcionais em `public/audio/covers/`
 * e atualize os metadados abaixo.
 */
export const playlist: AudioTrack[] = [
  {
    id: 'headline',
    title: 'HEADLINE FEAT. CISE STAR',
    artist: 'RE:PLUS',
    src: withBase('/audio/headline.mp3'),
    cover: withBase('/audio/covers/headline.jpg'),
    durationHint: '03:42',
  },
  {
    id: 'aruarian-dance',
    title: 'ARUARIAN DANCE',
    artist: 'NUJABES',
    src: withBase('/audio/aruarian-dance.mp3'),
    cover: withBase('/audio/covers/aruarian-dance.jpg'),
    durationHint: '04:10',
  },
  {
    id: 'doomsday',
    title: 'DOOMSDAY',
    artist: 'MF DOOM',
    src: withBase('/audio/doomsday.mp3'),
    cover: withBase('/audio/covers/doomsday.jpg'),
    durationHint: '04:58',
  },
  {
    id: 'souls-refrain',
    title: "SOUL'S REFRAIN",
    artist: 'YOKO TAKAHASHI',
    src: withBase('/audio/souls-refrain.mp3'),
    cover: withBase('/audio/covers/souls-refrain.jpg'),
    durationHint: '05:19',
  },
  {
    id: 'the-red',
    title: 'THE RED',
    artist: 'CHEVELLE',
    src: withBase('/audio/the-red.mp3'),
    cover: withBase('/audio/covers/the-red.jpg'),
    durationHint: '03:58',
  },
  {
    id: 'rosemary',
    title: 'ROSEMARY',
    artist: 'DEFTONES',
    src: withBase('/audio/rosemary.mp3'),
    cover: withBase('/audio/covers/rosemary.jpg'),
    durationHint: '06:53',
  },
  {
    id: 'taking-over-me',
    title: 'TAKING OVER ME',
    artist: 'EVANESCENCE',
    src: withBase('/audio/taking-over-me.mp3'),
    cover: withBase('/audio/covers/taking-over-me.jpg'),
    durationHint: '03:48',
  },
  {
    id: 'tempo-perdido',
    title: 'TEMPO PERDIDO',
    artist: 'LEGIÃO URBANA',
    src: withBase('/audio/tempo-perdido.mp3'),
    cover: withBase('/audio/covers/tempo-perdido.jpg'),
    durationHint: '05:02',
  },
];
