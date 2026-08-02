const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');

// I am just going to write a script that does a very simple thing.
// Restore the backup, and this time, do NOT append dynamically using any fancy string parsing.
// Just write a generic js file that REQUIRES the json, builds the array, and outputs it properly.

const original = fs.readFileSync('scraped_billboard.json', 'utf8');
const scraped = JSON.parse(original);

// Find the index to append
const endOfOriginalArray = content.indexOf('  youtubeId: \'SLaAbXMRxwI\'\n},');
let cleanContent = content.substring(0, endOfOriginalArray + '  youtubeId: \'SLaAbXMRxwI\'\n},'.length) + '\n';

// We can stringify the JSON array, then just strip the wrapping []
// Wait, TS lint error is exactly at 663, which means it's ALREADY broken in the backup!
// YES! The backup itself has the lint error!
