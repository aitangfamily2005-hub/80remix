const fs = require('fs');
let content = fs.readFileSync('src/data/songsData.ts', 'utf8');

// I will just use a generic regex to fix ALL properties that have unescaped quotes!
// Match: word: 'something with ' inside',
// A better way: just replace ANY ` '` or `' ` or `, '` inside the string. Actually no.

// The issue was I used JSON.stringify and then replaced double quotes with single quotes blindly.
// But the keys were correct! So I'll just use the JSON representation for the objects entirely!

let original = fs.readFileSync('scraped_billboard.json', 'utf8');
const scraped = JSON.parse(original);

let backup = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');
const endOfOriginalArray = backup.indexOf('  youtubeId: \'SLaAbXMRxwI\'\n},');
let cleanContent = backup.substring(0, endOfOriginalArray + '  youtubeId: \'SLaAbXMRxwI\'\n},'.length) + '\n';

// THIS TIME I WILL EXPLICITLY BUILD THE STRING CAREFULLY!
let newSongsStr = '';
for (const song of scraped.songs) {
  if (!cleanContent.includes(`id: '${song.id}'`) && !cleanContent.includes(`id: "${song.id}"`)) {
     // Write key: "value",
     newSongsStr += `  {
    id: ${JSON.stringify(song.id)},
    title: ${JSON.stringify(song.title)},
    artist: ${JSON.stringify(song.artist)},
    artistId: ${JSON.stringify(song.artistId)},
    year: ${song.year},
    album: ${JSON.stringify(song.album)},
    duration: ${song.duration},
    genre: ${JSON.stringify(song.genre)},
    coverUrl: ${JSON.stringify(song.coverUrl)},
    billboardPeak: ${song.billboardPeak},
    billboardYear: ${song.billboardYear},
    votes: ${song.votes},
    bioTrivia: ${JSON.stringify(song.bioTrivia)},
    lyrics: ${JSON.stringify(song.lyrics)},
    synthMelody: ${JSON.stringify(song.synthMelody)},
    youtubeId: ${JSON.stringify(song.youtubeId || '')}
  },
`;
  }
}

cleanContent += newSongsStr + '];\n';
fs.writeFileSync('src/data/songsData.ts', cleanContent);
console.log('Fixed properly using JSON.stringify for values!');
