const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');
const original = fs.readFileSync('scraped_billboard.json', 'utf8');
const scraped = JSON.parse(original);

const endOfOriginalArray = content.indexOf('  youtubeId: \'SLaAbXMRxwI\'\n},');
let cleanContent = content.substring(0, endOfOriginalArray + '  youtubeId: \'SLaAbXMRxwI\'\n},'.length) + '\n';

// THIS TIME I WILL JUST USE JSON FORMAT AND REPLACE " WITH ' CAREFULLY!
// No, I'll just leave it as JSON inside TS. Double quotes are 100% fine in TS arrays.
// The problem earlier was replacing quotes incorrectly.
// Let's just stringify and trim brackets.
let newSongs = [];
for (const song of scraped.songs) {
  if (!cleanContent.includes(`id: '${song.id}'`) && !cleanContent.includes(`id: "${song.id}"`)) {
     newSongs.push(song); // Just push the original JS object
  }
}

// Convert to string using JSON.stringify.
let tsArrayStr = JSON.stringify(newSongs, null, 2);

// Let's manually replace the outer brackets.
tsArrayStr = tsArrayStr.substring(2, tsArrayStr.length - 2); 
cleanContent += tsArrayStr + '\n];\n';

fs.writeFileSync('src/data/songsData.ts', cleanContent);
console.log('Fixed songsData.ts again 5');
