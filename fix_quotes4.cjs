const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');
const original = fs.readFileSync('scraped_billboard.json', 'utf8');
const scraped = JSON.parse(original);

const endOfOriginalArray = content.indexOf('  youtubeId: \'SLaAbXMRxwI\'\n},');
let cleanContent = content.substring(0, endOfOriginalArray + '  youtubeId: \'SLaAbXMRxwI\'\n},'.length) + '\n';

// TS complains about JSON.stringify output directly? No, TS complains because of quotes inside strings not being escaped maybe? 
// No, the error is Unterminated string literal.
// This happens if a string contains a newline character and is wrapped in single or double quotes, NOT backticks!
// Wait! I need to ensure `\n` characters in JSON strings are printed as actual `\n` literals in the file, NOT actual newlines in the file if they are in normal strings!
// BUT JSON.stringify takes care of that! It produces valid literal strings with \n in them.
// Ah, `JSON.stringify` produces JSON, which IS valid JavaScript syntax.
// What if some song title contains something that breaks the TypeScript parser?

let newSongs = [];
for (const song of scraped.songs) {
  if (!cleanContent.includes(`id: '${song.id}'`) && !cleanContent.includes(`id: "${song.id}"`)) {
     newSongs.push(song);
  }
}

let newSongsStr = '';
for (const song of newSongs) {
  // Let's use backticks for strings to avoid ALL quote issues!
  // No, that's complex. Let's just output it carefully.
  const escapeStr = (s) => (s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\r/g, '');
  newSongsStr += `  {
    id: '${escapeStr(song.id)}',
    title: '${escapeStr(song.title)}',
    artist: '${escapeStr(song.artist)}',
    artistId: '${escapeStr(song.artistId)}',
    year: ${song.year},
    album: '${escapeStr(song.album)}',
    duration: ${song.duration},
    genre: '${escapeStr(song.genre)}',
    coverUrl: '${escapeStr(song.coverUrl)}',
    billboardPeak: ${song.billboardPeak},
    billboardYear: ${song.billboardYear},
    votes: ${song.votes},
    bioTrivia: '${escapeStr(song.bioTrivia)}',
    lyrics: ${JSON.stringify(song.lyrics)},
    synthMelody: ${JSON.stringify(song.synthMelody)},
    youtubeId: '${escapeStr(song.youtubeId || '')}'
  },
`;
}

cleanContent += newSongsStr + '];\n';
fs.writeFileSync('src/data/songsData.ts', cleanContent);
console.log('Fixed songsData.ts again 6');
