import fs from 'fs';

let content = fs.readFileSync('src/data/playlistsData.ts', 'utf8');
let newPlaylist = `  {
    id: 'new-romantics',
    title: 'New Romantics (Synth-Pop & New Wave)',
    description: 'A celebration of the New Romantics era featuring Depeche Mode, Duran Duran, Spandau Ballet, Culture Club, Europe, and Tears for Fears.',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    gradient: 'from-pink-600 to-indigo-600',
    songIds: ['just-cant-get-enough-depeche-mode', 'enjoy-the-silence-depeche-mode', 'hungry-like-the-wolf-duran-duran', 'the-reflex-duran-duran', 'true-spandau-ballet', 'karma-chameleon-culture-club', 'do-you-really-want-to-hurt-me-culture-club', 'the-final-countdown', 'everybody-wants-to-rule-the-world-tears-for-fears'],
    mood: '浪漫、時尚、合成器'
  }`;

// Find the last `]` and append it there.
let lastBracket = content.lastIndexOf(']');
let newContent = content.substring(0, lastBracket).trim();
if (!newContent.endsWith(',')) {
   newContent += ',';
}
newContent += '\n' + newPlaylist + '\n];\n';

fs.writeFileSync('src/data/playlistsData.ts', newContent);
console.log('Playlist added!');
