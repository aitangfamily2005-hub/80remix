const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');

// I will just use regex to replace all `title: '.*',` where the title string has a single quote in it.
// e.g. `title: 'Ain't No Mountain High Enough',`
// Let's match line by line.

let lines = content.split('\n');
for (let i = 0; i < lines.length; i++) {
   if (lines[i].includes("title: '") && lines[i].endsWith("',") && lines[i].indexOf("'", lines[i].indexOf("title: '") + 8) !== lines[i].length - 2) {
       // It has an internal quote!
       let val = lines[i].substring(lines[i].indexOf("title: '") + 8, lines[i].length - 2);
       // val is the string content
       // We can just output it with double quotes!
       val = val.replace(/"/g, '\\"'); // escape double quotes just in case
       lines[i] = lines[i].substring(0, lines[i].indexOf("title: '")) + 'title: "' + val + '",';
   }
}

fs.writeFileSync('/tmp/songsData.ts.bak', lines.join('\n'));
console.log('Fixed ALL titles in backup');
