const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');

// There are more ones that I missed!
content = content.replace(/title: 'I Can't Tell You Why',/g, 'title: "I Can\'t Tell You Why",');
content = content.replace(/title: 'I Didn't Mean to Turn You On',/g, 'title: "I Didn\'t Mean to Turn You On",');
content = content.replace(/title: 'Don't Forget Me \\(When I'm Gone\\)',/g, 'title: "Don\'t Forget Me (When I\'m Gone)",');
content = content.replace(/title: 'Don't Be Cruel',/g, 'title: "Don\'t Be Cruel",');
content = content.replace(/title: 'I Don't Have the Heart',/g, 'title: "I Don\'t Have the Heart",');
content = content.replace(/title: 'Can't Stop',/g, 'title: "Can\'t Stop",');


fs.writeFileSync('/tmp/songsData.ts.bak', content);
console.log('Fixed more in backup');
