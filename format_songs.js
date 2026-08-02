const fs = require('fs');
let dataStr = fs.readFileSync('src/data/songsData.ts', 'utf8');

// I will write a simple script that just parses and re-formats the entire file
// The file has a bunch of typescript code in it.
// Wait, is it failing on line 663? What is on line 663? Let's check!
