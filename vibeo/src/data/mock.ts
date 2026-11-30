// Dados de exemplo. Trocar por Supabase (ver supabase/migrations).
export type Video = {
  id: string;
  author: string;
  caption: string;
  likes: number;
  comments: number;
  roomId: string;
  roomName: string;
  viewers: number;
  live?: boolean;
  color: string;
};

export type Room = {
  id: string;
  name: string;
  topic: string;
  emoji: string;
  viewers: number;
  live: boolean;
};

export type Chat = {
  id: string;
  name: string;
  last: string;
  time: string;
  unread: number;
};

export const videos: Video[] = [
  { id: 'v1', author: '@mundodaresenha', caption: 'Só quem tem amigos assim vai entender 😂', likes: 12400, comments: 380, roomId: 'r1', roomName: 'Sala da resenha', viewers: 128, live: true, color: '#3B1D8F' },
  { id: 'v2', author: '@golaco.fc', caption: 'Esse gol aos 48 do segundo tempo… ⚽', likes: 33100, comments: 1290, roomId: 'r2', roomName: 'Futebol 24h', viewers: 842, color: '#0F5C6E' },
  { id: 'v3', author: '@empreende.bora', caption: '3 erros que quebram sua primeira empresa', likes: 8700, comments: 214, roomId: 'r3', roomName: 'Negócios e grana', viewers: 56, color: '#6E4A0F' },
  { id: 'v4', author: '@gamer.nox', caption: 'Clutch impossível no último round 🎮', likes: 21050, comments: 760, roomId: 'r4', roomName: 'Games e desafios', viewers: 301, live: true, color: '#8F1D5B' },
];

export const rooms: Room[] = [
  { id: 'r1', name: 'Resenha e humor', topic: 'Memes e papo furado', emoji: '😂', viewers: 128, live: true },
  { id: 'r2', name: 'Futebol e esportes', topic: 'Jogos, lances e debate', emoji: '⚽', viewers: 842, live: true },
  { id: 'r3', name: 'Negócios e empreendedorismo', topic: 'Networking e dicas', emoji: '💼', viewers: 56, live: false },
  { id: 'r4', name: 'Games e desafios', topic: 'Clipes e torneios', emoji: '🎮', viewers: 301, live: true },
  { id: 'r5', name: 'Música e entretenimento', topic: 'Playlist coletiva', emoji: '🎵', viewers: 97, live: false },
  { id: 'r6', name: 'Amizades e relacionamentos', topic: 'Conheça gente nova', emoji: '💬', viewers: 214, live: false },
];

export const chats: Chat[] = [
  { id: 'c1', name: 'Mari 🌸', last: 'Viu aquele vídeo? kkkk', time: '21:40', unread: 2 },
  { id: 'c2', name: 'Time da Resenha', last: 'Bora entrar na sala hoje?', time: '20:15', unread: 0 },
  { id: 'c3', name: 'João Pedro', last: 'Áudio (0:12)', time: 'Ontem', unread: 0 },
];

export const seedMessages = [
  { id: 'm1', author: 'Lu', text: 'kkkkkk essa parte 💀' },
  { id: 'm2', author: 'Theo', text: 'quem aí é de SP?' },
  { id: 'm3', author: 'Ana', text: 'salva esse vídeo!' },
  { id: 'm4', author: 'Davi', text: 'Bora marcar a próxima sala' },
];

export function fmt(n: number) {
  return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + ' mil' : String(n);
}
