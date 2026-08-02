import ytSearch from 'yt-search';
import fs from 'fs';

async function addSongs() {
  const songsToAdd = [
    {
      id: 'just-cant-get-enough-depeche-mode',
      title: 'Just Can\'t Get Enough',
      artist: 'Depeche Mode',
      artistId: 'depeche-mode',
      year: 1981,
      album: 'Speak & Spell',
      duration: 221,
      genre: 'New Wave / Synth-pop',
      coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      billboardPeak: 8,
      billboardYear: 1981,
      votes: 3500,
      bioTrivia: 'A foundational track of the early New Romantics and synth-pop movement.',
      lyrics: ['(Instrumental or Lyrics not available)'],
      synthMelody: [329.63, 392.00, 440.00, 523.25]
    },
    {
      id: 'enjoy-the-silence-depeche-mode',
      title: 'Enjoy the Silence',
      artist: 'Depeche Mode',
      artistId: 'depeche-mode',
      year: 1990,
      album: 'Violator',
      duration: 255,
      genre: 'New Wave / Synth-pop',
      coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      billboardPeak: 8,
      billboardYear: 1990,
      votes: 4200,
      bioTrivia: 'Depeche Mode\'s signature song that transcended the 80s into the 90s.',
      lyrics: ['(Instrumental or Lyrics not available)'],
      synthMelody: [329.63, 392.00, 440.00, 523.25]
    },
    {
      id: 'true-spandau-ballet',
      title: 'True',
      artist: 'Spandau Ballet',
      artistId: 'spandau-ballet',
      year: 1983,
      album: 'True',
      duration: 330,
      genre: 'New Wave / Pop',
      coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      billboardPeak: 4,
      billboardYear: 1983,
      votes: 3800,
      bioTrivia: 'One of the defining ballads of the New Romantics era.',
      lyrics: ['(Instrumental or Lyrics not available)'],
      synthMelody: [329.63, 392.00, 440.00, 523.25]
    }
  ];

  for (const song of songsToAdd) {
     try {
        const r = await ytSearch(`${song.title} ${song.artist} official audio`);
        if (r.videos && r.videos.length > 0) {
          song.youtubeId = r.videos[0].videoId;
        }
     } catch(e) {}
  }
  
  let content = fs.readFileSync('src/data/songsData.ts', 'utf8');
  let cleanContent = content.substring(0, content.lastIndexOf('];'));
  
  let newSongsStr = '';
  for (const song of songsToAdd) {
    newSongsStr += JSON.stringify(song, null, 2) + ',\n';
  }
  
  cleanContent += newSongsStr + '];\n';
  fs.writeFileSync('src/data/songsData.ts', cleanContent);
  console.log('Added ' + songsToAdd.length + ' songs.');
}

addSongs();
