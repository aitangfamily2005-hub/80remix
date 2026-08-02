const fs = require('fs');

let content = fs.readFileSync('src/data/songsData.ts', 'utf8');

// I am just going to write a proper regex to fix the unescaped single quotes inside single quotes
// Like: title: 'It's Still Rock and Roll to Me', 
// Since they always have the format `key: 'value'`, I can just replace `'It's` with `'It\'s` etc.
// Better yet: just parse it as an array if I can, but I can't.

// Let's do a replace for the specific broken titles.
// wait, we can just replace `'It's` with `"It's"` etc.
content = content.replace(/title: 'It's Still Rock and Roll to Me',/g, 'title: "It\'s Still Rock and Roll to Me",');
content = content.replace(/title: 'Don't Fall in Love with a Dreamer',/g, 'title: "Don\'t Fall in Love with a Dreamer",');
content = content.replace(/title: 'Don't Do Me Like That',/g, 'title: "Don\'t Do Me Like That",');
content = content.replace(/title: 'He's So Shy',/g, 'title: "He\'s So Shy",');
content = content.replace(/title: 'I'm Coming Out',/g, 'title: "I\'m Coming Out",');
content = content.replace(/title: 'Don't You Want Me',/g, 'title: "Don\'t You Want Me",');
content = content.replace(/title: 'Let's Groove',/g, 'title: "Let\'s Groove",');
content = content.replace(/title: 'Don't Talk to Strangers',/g, 'title: "Don\'t Talk to Strangers",');
content = content.replace(/title: 'I Can't Go for That \(No Can Do\)',/g, 'title: "I Can\'t Go for That (No Can Do)",');
content = content.replace(/title: 'Let's Dance',/g, 'title: "Let\'s Dance",');
content = content.replace(/title: 'You Can't Hurry Love',/g, 'title: "You Can\'t Hurry Love",');
content = content.replace(/title: 'Don't Let It End',/g, 'title: "Don\'t Let It End",');
content = content.replace(/title: 'What's Love Got to Do with It',/g, 'title: "What\'s Love Got to Do with It",');
content = content.replace(/title: 'Let's Hear It for the Boy',/g, 'title: "Let\'s Hear It for the Boy",');
content = content.replace(/title: 'That's All',/g, 'title: "That\'s All",');
content = content.replace(/title: 'Can't Fight This Feeling',/g, 'title: "Can\'t Fight This Feeling",');
content = content.replace(/title: 'Everything She Wants',/g, 'title: "Everything She Wants",');
content = content.replace(/title: 'Don't You \(Forget About Me\)',/g, 'title: "Don\'t You (Forget About Me)",');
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
content = content.replace(/title: 'St. Elmo's Fire \(Man in Motion\)',/g, 'title: "St. Elmo\'s Fire (Man in Motion)",');
content = content.replace(/title: 'Sweet Child o' Mine',/g, 'title: "Sweet Child o\' Mine",');


fs.writeFileSync('src/data/songsData.ts', content);
