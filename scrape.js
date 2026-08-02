import * as cheerio from 'cheerio';

async function scrapeYear(year) {
  const url = `https://en.wikipedia.org/wiki/Billboard_Year-End_Hot_100_singles_of_${year}`;
  const res = await fetch(url);
  const html = await res.text();
  const $ = cheerio.load(html);
  
  const songs = [];
  $('table.wikitable tr').each((i, el) => {
    if (i === 0) return;
    const tds = $(el).find('td, th');
    if (tds.length >= 3) {
      const rank = $(tds[0]).text().trim();
      const title = $(tds[1]).text().trim().replace(/"/g, '');
      const artist = $(tds[2]).text().trim();
      
      if (!isNaN(parseInt(rank)) && parseInt(rank) <= 20) {
        songs.push({ rank: parseInt(rank), title, artist });
      }
    }
  });
  console.log(`Year ${year}: found ${songs.length} top 20 songs.`);
  if (songs.length > 0) console.log(songs[0]);
}

scrapeYear(1980);
