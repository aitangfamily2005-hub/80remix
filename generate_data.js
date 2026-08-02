import * as cheerio from 'cheerio';
import ytSearch from 'yt-search';
import fs from 'fs';
import { fileURLToPath } from 'url';

const delay = (ms) => new Promise(res => setTimeout(res, ms));

function generateId(title, artist) {
  return `${title}-${artist}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

async function scrapeAll() {
  const allYears = [];
  const songsMap = new Map();
  
  for (let year = 1980; year <= 1990; year++) {
    console.log(`Scraping year ${year}...`);
    try {
      const url = `https://en.wikipedia.org/wiki/Billboard_Year-End_Hot_100_singles_of_${year}`;
      const res = await fetch(url);
      const html = await res.text();
      const $ = cheerio.load(html);
      
      const topSongs = [];
      $('table.wikitable tr').each((i, el) => {
        const tds = $(el).find('td, th');
        if (tds.length >= 3) {
          const rankText = $(tds[0]).text().trim();
          const rank = parseInt(rankText);
          if (!isNaN(rank) && rank >= 1 && rank <= 20) {
            const title = $(tds[1]).text().trim().replace(/"/g, '');
            const artist = $(tds[2]).text().trim();
            const songId = generateId(title, artist);
            
            topSongs.push({
              rank,
              songId,
              title,
              artist,
              impact: `Ranked #${rank} on Billboard Year-End ${year}`
            });
            
            if (!songsMap.has(songId)) {
              songsMap.set(songId, {
                id: songId,
                title,
                artist,
                artistId: generateId(artist, ''),
                year,
                album: 'Unknown Album',
                duration: 210, // Default 3:30
                genre: 'Pop / Rock / R&B',
                coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
                billboardPeak: rank,
                billboardYear: year,
                votes: Math.floor(Math.random() * 5000) + 1000,
                bioTrivia: `A major hit from ${year}, charting at number ${rank}.`,
                lyrics: ['(Instrumental or Lyrics not available)'],
                synthMelody: [329.63, 392.00, 440.00, 523.25],
              });
            }
          }
        }
      });
      
      allYears.push({
        year,
        theme: `${year} Billboard Top 20`,
        summary: `The top 20 Billboard Year-End Hot 100 singles of ${year}.`,
        topSongs: topSongs.map(s => ({ rank: s.rank, songId: s.songId, weeksAtNumberOne: 0, impact: s.impact }))
      });
    } catch(err) {
      console.log(`Failed to scrape ${year}: ${err.message}`);
    }
  }
  
  // Try finding YouTube IDs for songs
  console.log(`Finding YouTube IDs for ${songsMap.size} songs...`);
  const songsList = Array.from(songsMap.values());
  // Process in batches to not overwhelm
  const batchSize = 10;
  for (let i = 0; i < songsList.length; i += batchSize) {
    const batch = songsList.slice(i, i + batchSize);
    console.log(`Processing batch ${i/batchSize + 1} of ${Math.ceil(songsList.length/batchSize)}...`);
    await Promise.all(batch.map(async (song) => {
      try {
        const r = await ytSearch(`${song.title} ${song.artist} official audio`);
        if (r.videos && r.videos.length > 0) {
          song.youtubeId = r.videos[0].videoId;
        }
      } catch (e) {
        console.error(`Error searching YT for ${song.title}: ${e.message}`);
      }
    }));
    await delay(1500); // More delay
  }
  
  fs.writeFileSync('scraped_billboard.json', JSON.stringify({ years: allYears, songs: songsList }, null, 2));
  console.log('Done!');
}

scrapeAll();
