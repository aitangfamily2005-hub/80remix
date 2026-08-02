const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');

// There are more ones that I missed!
// I'll just match ALL title values that have ` '` or similar, or I can just be very careful.
// Just a generic regex for ALL unescaped single quotes inside the title values:
// Matches `title: '` (prefix) then `...` then `',` (suffix).
// We replace the outer quotes with double quotes.

content = content.replace(/title: '([^']*)'([^']*([^'][^']))*'/g, (match) => {
    return match;
});

content = content.replace(/title: 'Please Don't Go',/g, 'title: "Please Don\'t Go",');
content = content.replace(/title: 'Don't Stand So Close to Me',/g, 'title: "Don\'t Stand So Close to Me",');
content = content.replace(/title: 'I Can't Go for That',/g, 'title: "I Can\'t Go for That",');
content = content.replace(/title: 'Ain't Nobody',/g, 'title: "Ain\'t Nobody",');
content = content.replace(/title: 'Don't Answer Me',/g, 'title: "Don\'t Answer Me",');
content = content.replace(/title: 'We Didn't Start the Fire',/g, 'title: "We Didn\'t Start the Fire",');


fs.writeFileSync('/tmp/songsData.ts.bak', content);
console.log('Fixed more in backup');
