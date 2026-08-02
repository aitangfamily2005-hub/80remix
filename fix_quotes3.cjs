const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');
const original = fs.readFileSync('scraped_billboard.json', 'utf8');
const scraped = JSON.parse(original);

const endOfOriginalArray = content.indexOf('  youtubeId: \'SLaAbXMRxwI\'\n},');
let cleanContent = content.substring(0, endOfOriginalArray + '  youtubeId: \'SLaAbXMRxwI\'\n},'.length) + '\n';

// THIS TIME I WILL JUST USE JSON FORMAT AND NOT REPLACE ANYTHING.
// A TS file can have an array of objects where the objects are pure JSON!
// e.g.
// export const SONGS: Song[] = [
//   {"id": "foo", "title": "It's fine"}
// ];

let newSongs = [];
for (const song of scraped.songs) {
  if (!cleanContent.includes(`id: '${song.id}'`) && !cleanContent.includes(`id: "${song.id}"`)) {
     newSongs.push(song);
  }
}

// Write it as pure JSON objects without touching ANY QUOTES
let newSongsStr = '';
for (const song of newSongs) {
  newSongsStr += JSON.stringify(song, null, 2) + ',\n';
}

cleanContent += newSongsStr + '];\n';
fs.writeFileSync('src/data/songsData.ts', cleanContent);
console.log('Fixed using pure JSON syntax for the appended items');
