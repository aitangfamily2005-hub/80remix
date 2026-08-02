import fs from 'fs';

const scraped = JSON.parse(fs.readFileSync('scraped_billboard.json', 'utf8'));

let billboardContent = `import { BillboardYearData } from '../types';

export const BILLBOARD_YEARS_DATA: BillboardYearData[] = ${JSON.stringify(scraped.years, null, 2)};
`;

fs.writeFileSync('src/data/billboardData.ts', billboardContent);

// Add the songs to songsData.ts
let currentSongsContent = fs.readFileSync('src/data/songsData.ts', 'utf8');

// We need to merge them.
// Let's just insert them into the array.
// Find the end of the array `];`
const endOfArrayMatch = currentSongsContent.lastIndexOf('];');
if (endOfArrayMatch !== -1) {
  // Check if we need a comma
  const beforeEnd = currentSongsContent.substring(0, endOfArrayMatch).trim();
  const needsComma = !beforeEnd.endsWith(',');
  
  let newSongsStr = '';
  for (const song of scraped.songs) {
    // Only add if it doesn't already exist (rough check by ID)
    if (!currentSongsContent.includes(`id: '${song.id}'`)) {
      newSongsStr += `  ${JSON.stringify(song, null, 2)},\n`;
    }
  }
  
  // Format the strings to match TS format (remove quotes from keys)
  newSongsStr = newSongsStr.replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'");
  
  const mergedContent = currentSongsContent.substring(0, endOfArrayMatch) + 
                       (needsComma && newSongsStr ? ',\n' : '\n') + 
                       newSongsStr + 
                       '];\n';
                       
  fs.writeFileSync('src/data/songsData.ts', mergedContent);
  console.log('Songs integrated!');
} else {
  console.log('Could not find end of songs array.');
}
