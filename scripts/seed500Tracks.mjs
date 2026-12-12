const RTDB_URL = 'https://orbitone-music-default-rtdb.firebaseio.com/tracks.json';

const CATEGORIES = [
  {
    category: 'Pop',
    language: 'English',
    genre: 'synth',
    bpmRange: [108, 126],
    artists: ['Klangwerk', 'Aria Vance', 'Luna Waves', 'Neon Skyline', 'Sora & Kai'],
    covers: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=85',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Midnight Horizon', 'Velvet Starlight', 'Silver Echo', 'Neon Pulse', 'Electric Mirage', 'Afterglow', 'City Lights', 'Golden Hourglass', 'Starlight Drive', 'Crystal Heart']
  },
  {
    category: 'K-Pop',
    language: 'Korean',
    genre: 'synth',
    bpmRange: [122, 136],
    artists: ['Jisoo & NOVA', 'Hana & EXO-V', 'SEOUL9', 'Valkyrie-K', 'Mina & Pulse'],
    covers: [
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=85',
      'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Seoul Electric', 'DYNAMITE RUSH', 'Han River Lights', 'Hyper Stage', 'Starlight Fever', 'Neon Gangnam', 'Zero Latency', 'Crown & Fire', 'Moonlight Dance', 'Velocity']
  },
  {
    category: 'Bollywood',
    language: 'Hindi',
    genre: 'acoustic',
    bpmRange: [86, 108],
    artists: ['Aarav & Sora', 'Raghav & Kiara', 'Kabir Sen', 'Meera & Dev', 'Zoya Khan'],
    covers: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=85',
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Raat Ki Khamoshi', 'Kesariya Chandni', 'Dakhini Echoes', 'Mumbai Monsoons', 'Tere Bina', 'Chaandni Raatein', 'Dil Ka Safar', 'Sitaron Ke Paar', 'Baarish Ki Dhun', 'Khwaab']
  },
  {
    category: 'Phonk',
    language: 'English',
    genre: 'phonk',
    bpmRange: [134, 152],
    artists: ['KORDHELLION', 'DRIFT_X', 'SHADØW 808', 'TOKYO_GHOST', 'PHONK_LORD'],
    covers: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['SHADOW DRIFT', 'WANGAN 808', 'NIGHT EXPRESSWAY', 'COWBELL OVERDRIVE', 'TOKYO TUNNEL', 'DARK TURBO', 'MEMPHIS TAPE', 'GHOST DRIFT', 'SUBWOOFER RAGE', 'MIDNIGHT NITRO']
  },
  {
    category: 'Hip-Hop',
    language: 'English',
    genre: 'phonk',
    bpmRange: [88, 102],
    artists: ['Vektor & Kaze', 'Metro Zero', '808 Syndicate', 'Kilo & Dre', 'Apex Flow'],
    covers: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Concrete Crown', 'Studio 4AM', 'Heavy Bars', 'Gold & Static', 'Skyline Cipher', 'Nocturne 808', 'Streetlights', 'Iron Tempo', 'Late Night Master', 'Crown Heavy']
  },
  {
    category: 'Electronic',
    language: 'English',
    genre: 'synth',
    bpmRange: [118, 130],
    artists: ['Vektor Null', 'Anirudh & Maya', 'Cyberia', 'Monolith', 'Aether'],
    covers: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=85',
      'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Obsidian Pulse', 'Kadal Alai', 'Monolith Sessions', 'Marina Breeze', 'Sub-Bass Horizon', 'Kinetic', 'Circuit', 'Signal Wave', 'Deep Space', 'Resonance']
  },
  {
    category: 'Lo-Fi',
    language: 'English',
    genre: 'lofi',
    bpmRange: [72, 86],
    artists: ['Nori Beats', 'Rainy Tape', 'Kyoto Study', 'Warm Rhodes', 'Lo-Fi Cloud'],
    covers: [
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Paper Lanterns', 'Quiet Study', 'Midnight Coffee', 'Rain on Glass', 'Dusty Vinyl', 'Soft Focus', 'Window Frame', 'Late Library', 'Warm Chords', 'Calm Tape']
  },
  {
    category: 'Indie',
    language: 'Telugu',
    genre: 'acoustic',
    bpmRange: [80, 96],
    artists: ['Karthik & Riya', 'Elena Rostova', 'Deccan Folk', 'Acoustic Soul', 'Vennela'],
    covers: [
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=85',
      'https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=600&q=85'
    ],
    titles: ['Vennela Neeli', 'Chiaroscuro', 'Deccan Nights', 'Contrast', 'Moonlight Acoustic', 'Quiet Room', 'Oceanic', 'Silver Strings', 'Horizon Folk', 'Stillness']
  }
];

function build500Tracks() {
  const tracks = [];
  for (let i = 1; i <= 500; i++) {
    const cat = CATEGORIES[(i - 1) % CATEGORIES.length];
    const titleBase = cat.titles[Math.floor((i - 1) / CATEGORIES.length) % cat.titles.length];
    const artistIdx = (i - 1) % cat.artists.length;
    const artist = cat.artists[artistIdx];
    const cover = cat.covers[(i - 1) % cat.covers.length];
    const bpm = cat.bpmRange[0] + ((i * 7) % (cat.bpmRange[1] - cat.bpmRange[0] + 1));
    const duration = 155 + ((i * 13) % 95);
    const id = `trk-seed-${String(i).padStart(3, '0')}`;
    const album = `${titleBase} — ${artist} (${cat.category})`;

    tracks.push({
      id,
      title: titleBase,
      artist,
      album,
      language: cat.language,
      category: cat.category,
      genre: cat.genre,
      duration,
      bpm,
      isNew: i <= 40,
      cover,
      synthProfile: {
        root: 160 + ((i * 19) % 140),
        scale: [0, 3, 7, 10, 14],
        tempo: Number((60 / bpm / 2).toFixed(2)),
        wave: cat.genre === 'phonk' ? 'sawtooth' : cat.genre === 'lofi' ? 'sine' : 'triangle',
        isPhonk: cat.category === 'Phonk'
      },
      lyrics: `${titleBase} by ${artist} — ${cat.category} (${cat.language}) at ${bpm} BPM.`,
      syncedLyrics: [
        { time: 0, text: `[Intro — ${cat.category} @ ${bpm} BPM]` },
        { time: 15, text: `${titleBase} playing in spatial stereo` },
        { time: 45, text: `Crafted by ${artist}` },
        { time: 90, text: `Pure ${cat.category} vibes...` }
      ]
    });
  }
  return tracks;
}

async function seed() {
  const tracks = build500Tracks();
  const payload = {};
  for (const track of tracks) {
    payload[track.id] = track;
  }
  console.log(`Uploading ${tracks.length} tracks to Firebase Realtime Database...`);
  const res = await fetch(RTDB_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText}`);
  }
  console.log('Successfully uploaded 500 tracks to Firebase Realtime Database!');
}

seed().catch((err) => {
  console.error('Failed to seed Firestore:', err.message || err);
  process.exit(1);
});
