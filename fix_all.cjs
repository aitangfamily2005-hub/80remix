const fs = require('fs');

let content = fs.readFileSync('/tmp/songsData.ts.bak', 'utf8');

// The backup is broken! It has `title: 'It's Still Rock and Roll to Me',` in it!
// Let's fix the backup.

// Regex to fix unescaped single quotes inside single-quoted property values.
// Matches: key: 'value with ' in it'
// Replace with: key: "value with ' in it"
// We'll replace all property wrappers from single quotes to double quotes.

content = content.replace(/title: '([^']*)'([^']*([^'][^']))*'/g, (match) => {
    // This is hard to do with regex because it might match multiple things.
    // Let's just fix the specific titles that are broken in the backup.
    return match;
});

// simpler way: just replace specific known broken strings
content = content.replace(/title: 'It's Still Rock and Roll to Me',/g, 'title: "It\'s Still Rock and Roll to Me",');
content = content.replace(/title: 'Don't Fall in Love with a Dreamer',/g, 'title: "Don\'t Fall in Love with a Dreamer",');
content = content.replace(/title: 'Don't Do Me Like That',/g, 'title: "Don\'t Do Me Like That",');
content = content.replace(/title: 'He's So Shy',/g, 'title: "He\'s So Shy",');
content = content.replace(/title: 'I'm Coming Out',/g, 'title: "I\'m Coming Out",');
content = content.replace(/title: 'Don't You Want Me',/g, 'title: "Don\'t You Want Me",');
content = content.replace(/title: 'Let's Groove',/g, 'title: "Let\'s Groove",');
content = content.replace(/title: 'Don't Talk to Strangers',/g, 'title: "Don\'t Talk to Strangers",');
content = content.replace(/title: 'I Can't Go for That \\(No Can Do\\)',/g, 'title: "I Can\'t Go for That (No Can Do)",');
content = content.replace(/title: 'Let's Dance',/g, 'title: "Let\'s Dance",');
content = content.replace(/title: 'You Can't Hurry Love',/g, 'title: "You Can\'t Hurry Love",');
content = content.replace(/title: 'Don't Let It End',/g, 'title: "Don\'t Let It End",');
content = content.replace(/title: 'What's Love Got to Do with It',/g, 'title: "What\'s Love Got to Do with It",');
content = content.replace(/title: 'Let's Hear It for the Boy',/g, 'title: "Let\'s Hear It for the Boy",');
content = content.replace(/title: 'That's All',/g, 'title: "That\'s All",');
content = content.replace(/title: 'Can't Fight This Feeling',/g, 'title: "Can\'t Fight This Feeling",');
content = content.replace(/title: 'Everything She Wants',/g, 'title: "Everything She Wants",');
content = content.replace(/title: 'Don't You \\(Forget About Me\\)',/g, 'title: "Don\'t You (Forget About Me)",');
content = content.replace(/title: 'That's What Friends Are For',/g, 'title: "That\'s What Friends Are For",');
content = content.replace(/title: 'I Can't Wait',/g, 'title: "I Can\'t Wait",');
content = content.replace(/title: 'Here I Go Again',/g, 'title: "Here I Go Again",');
content = content.replace(/title: 'Don't Dream It's Over',/g, 'title: "Don\'t Dream It\'s Over",');
content = content.replace(/title: 'Let's Wait Awhile',/g, 'title: "Let\'s Wait Awhile",');
content = content.replace(/title: 'I Think We're Alone Now',/g, 'title: "I Think We\'re Alone Now",');
content = content.replace(/title: 'Don't Worry, Be Happy',/g, 'title: "Don\'t Worry, Be Happy",');
content = content.replace(/title: 'I Don't Wanna Go on with You Like That',/g, 'title: "I Don\'t Wanna Go on with You Like That",');
content = content.replace(/title: 'I'll Always Love You',/g, 'title: "I\'ll Always Love You",');
content = content.replace(/title: 'Don't Wanna Lose You',/g, 'title: "Don\'t Wanna Lose You",');
content = content.replace(/title: 'It's No Crime',/g, 'title: "It\'s No Crime",');
content = content.replace(/title: 'Don't Know Much',/g, 'title: "Don\'t Know Much",');
content = content.replace(/title: 'St. Elmo's Fire \\(Man in Motion\\)',/g, 'title: "St. Elmo\'s Fire (Man in Motion)",');
content = content.replace(/title: 'Sweet Child o' Mine',/g, 'title: "Sweet Child o\' Mine",');

fs.writeFileSync('/tmp/songsData.ts.bak', content);
console.log('Fixed backup file');
