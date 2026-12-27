import { withBase } from '../routing/paths';

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover?: string;
  durationHint: string;
}

export const playlist: AudioTrack[] = [
  {
    id: 'doomsday',
    title: 'DOOMSDAY',
    artist: 'MF DOOM',
    src: withBase('/audio/doomsday.mp3'),
    cover: withBase('/audio/covers/doomsday.jpg'),
    durationHint: '04:58',
  },
  {
    id: 'dancin-ibiza',
    title: 'DANCIN',
    artist: 'AARON SMITH FEAT. KRONO',
    src: withBase('/audio/dancin-ibiza.mp3'),
    cover: withBase('/audio/covers/dancin-ibiza.jpg'),
    durationHint: '04:17',
  },
  {
    id: 'arrow-root',
    title: 'ARROW ROOT',
    artist: 'MF DOOM',
    src: withBase('/audio/arrow-root.mp3'),
    cover: withBase('/audio/covers/arrow-root.jpg'),
    durationHint: '03:46',
  },
  {
    id: 'more-the-victim',
    title: 'MORE THE VICTIM',
    artist: 'LINKIN PARK',
    src: withBase('/audio/more-the-victim.mp3'),
    cover: withBase('/audio/covers/more-the-victim.jpg'),
    durationHint: '02:41',
  },
  {
    id: 'human-memory',
    title: 'HUMAN MEMORY',
    artist: 'HARSH SYMMETRY',
    src: withBase('/audio/human-memory.mp3'),
    cover: withBase('/audio/covers/human-memory.jpg'),
    durationHint: '02:33',
  },
  {
    id: 'tell-me',
    title: 'TELL ME',
    artist: 'MOTORAMA',
    src: withBase('/audio/tell-me.mp3'),
    cover: withBase('/audio/covers/tell-me.jpg'),
    durationHint: '02:45',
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
    id: 'fine-again',
    title: 'FINE AGAIN',
    artist: 'SEETHER',
    src: withBase('/audio/fine-again.mp3'),
    cover: withBase('/audio/covers/fine-again.jpg'),
    durationHint: '04:05',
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
    id: 'rosemary',
    title: 'ROSEMARY',
    artist: 'DEFTONES',
    src: withBase('/audio/rosemary.mp3'),
    cover: withBase('/audio/covers/rosemary.jpg'),
    durationHint: '06:53',
  },
  {
    id: 'tempo-perdido',
    title: 'TEMPO PERDIDO',
    artist: 'LEGIÃO URBANA',
    src: withBase('/audio/tempo-perdido.mp3'),
    cover: withBase('/audio/covers/tempo-perdido.jpg'),
    durationHint: '05:02',
  },
  {
    id: 'headline',
    title: 'HEADLINE FEAT. CISE STAR',
    artist: 'RE:PLUS',
    src: withBase('/audio/headline.mp3'),
    cover: withBase('/audio/covers/headline.jpg'),
    durationHint: '03:42',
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
    id: 'gone-with-the-sadness',
    title: 'GONE WITH THE SADNESS',
    artist: 'ANRI',
    src: withBase('/audio/gone-with-the-sadness.mp3'),
    cover: withBase('/audio/covers/gone-with-the-sadness.jpg'),
    durationHint: '03:11',
  },
  {
    id: 'show-me-how',
    title: 'SHOW ME HOW (INSTRUMENTAL)',
    artist: 'MEN I TRUST',
    src: withBase('/audio/show-me-how.mp3'),
    cover: withBase('/audio/covers/show-me-how.jpg'),
    durationHint: '03:32',
  },
];
