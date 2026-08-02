const fs = require('fs');

const youtubeIds = {
  'billie-jean': 'Zi_XLOBDo_Y',
  'take-on-me': 'djV11Xbc914',
  'sweet-child-o-mine': '1w7OgIMMRc4',
  'like-a-virgin': 's__rX_WL100',
  'careless-whisper': 'izGwDsrQ1eQ',
  'livin-on-a-prayer': 'lDK9QqIzhwk',
  'every-breath-you-take': 'OMP-Ua1vEa4',
  'purple-rain': 'TvnYmWpD_T8',
  'everybody-wants-to-rule-the-world': 'aGCdLKXNF3i',
  'girls-just-want-to-have-fun': 'PIb6AZdTr-A',
  'never-gonna-give-you-up': 'dQw4w9WgXcQ',
  'i-wanna-dance-with-somebody': 'eH3giaIzONA',
  'radio-ga-ga': 'azdwsXLmrKI',
  'sweet-dreams': 'qeMFqkcPYcg',
  'in-the-air-tonight': 'YkADj0TPrJA',
  'hungry-like-the-wolf': 'oOg5VxrRTi0',
  'the-final-countdown': '9jK-NcRmVcw',
  'eye-of-the-tiger': 'btPJPFnesV4'
};

const file = './src/data/songsData.ts';
let content = fs.readFileSync(file, 'utf8');

for (const [id, ytId] of Object.entries(youtubeIds)) {
  const regex = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?)(synthMelody:)`);
  content = content.replace(regex, `$1youtubeId: '${ytId}',\n    $2`);
}

fs.writeFileSync(file, content);
console.log('Updated songsData.ts with youtubeId');
