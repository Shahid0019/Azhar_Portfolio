// Azhar's own work: videos from youtube.com/@azharehmed, stills cut from the same footage.
// Image names refer to public/work/<name>.jpg.

export const categories = [
  {
    slug: 'mountains-and-treks',
    name: 'Mountains & Treks',
    thumbnailUrl: 'tulian-glacier',
    description: 'High passes, alpine lakes and the long walks between them, filmed on foot across Kashmir.',
  },
  {
    slug: 'lakes-and-golden-hour',
    name: 'Lakes & Golden Hour',
    thumbnailUrl: 'dal-boatman',
    description: 'Still water, low sun and the people who move through both.',
  },
  {
    slug: 'timelapse',
    name: 'Timelapse',
    thumbnailUrl: 'lidwas-blue-hour',
    description: 'Hours of weather and light, held in a single frame.',
  },
  {
    slug: 'winter-stories',
    name: 'Winter Stories',
    thumbnailUrl: 'stillness-in-snow',
    description: 'Portraits and moving images from the quietest season in the valley.',
  },
  {
    slug: 'travel-films',
    name: 'Travel Films',
    thumbnailUrl: 'gulmarg-road',
    description: 'Gulmarg, Sonamarg and the roads in between, told from the inside of the journey.',
  },
  {
    slug: 'heritage',
    name: 'Heritage',
    thumbnailUrl: 'hazratbal-arch',
    description: 'Shrines, gardens and the architecture that shapes Srinagar.',
  },
];

type Film = {
  youtubeId: string;
  category: string;
  title: string;
  type: 'landscape' | 'portrate';
  image: string;
  description: string;
  featured?: boolean;
};

export const films: Film[] = [
  // Timelapse
  { youtubeId: 'n_-fJrCDdiI', category: 'timelapse', title: 'Tulian Valley', type: 'landscape', image: 'tulian-valley-camp', featured: true,
    description: 'Clouds spill over the ridgeline while a small camp settles in below. A timelapse study of light and scale in the Tulian Valley, Kashmir.' },
  { youtubeId: 'rrKvbjaMfaU', category: 'timelapse', title: 'Blue Hour at Lidwas', type: 'landscape', image: 'lidwas-blue-hour',
    description: 'The last colour leaves the sky above a camp at Lidwas. Silhouettes, moving cloud and a slow fade into night.' },

  // Mountains & Treks
  { youtubeId: 'mvTn4t5tWSc', category: 'mountains-and-treks', title: 'The Life I Chose', type: 'portrate', image: 'tulian-glacier',
    description: 'Glacier, granite and turquoise water: a personal film from the shore of Tulian Lake.' },
  { youtubeId: 'BoBA0lS_j0g', category: 'mountains-and-treks', title: 'A Date with the Mountains', type: 'portrate', image: 'date-with-mountains',
    description: 'One figure, a boulder field and a wall of snow-covered peaks.' },
  { youtubeId: 'rS84D9gTIQA', category: 'mountains-and-treks', title: 'Summer Morning, Gangbal', type: 'portrate', image: 'gangbal-mirror',
    description: 'Gangbal Lake before the wind arrives, with the whole mountain resting on the water.' },
  { youtubeId: 'bac-Ko3yd70', category: 'mountains-and-treks', title: 'On Top of the World', type: 'portrate', image: 'top-of-the-world',
    description: 'A quiet look over the valley from the ridge above the city.' },
  { youtubeId: 'XpNENc1LJds', category: 'mountains-and-treks', title: 'Gangbal Trek', type: 'landscape', image: 'gangbal-trek',
    description: 'A short film from the trail to Gangbal: open meadows, changing weather and the company you keep on the way up.' },

  // Lakes & Golden Hour
  { youtubeId: '3KME_SgeWJE', category: 'lakes-and-golden-hour', title: 'The Boatman', type: 'portrate', image: 'dal-boatman',
    description: 'A portrait on Dal Lake. One man, one oar and a morning without colour.' },
  { youtubeId: 'yZgkRsPu-Qs', category: 'lakes-and-golden-hour', title: 'Winter Dusk', type: 'portrate', image: 'winter-shikara',
    description: 'A boat crosses pink water between snow-covered banks as the day closes.' },
  { youtubeId: 'wna7rs6-F9k', category: 'lakes-and-golden-hour', title: 'Some Moments Are Gold', type: 'portrate', image: 'houseboat-light',
    description: 'Carved wood, long shadows and the last warm light on the water.' },
  { youtubeId: 'yvIBOlVOLrw', category: 'lakes-and-golden-hour', title: 'Versova Beach, Mumbai', type: 'portrate', image: 'versova-sun',
    description: 'Away from the mountains: an evening walk along the Arabian Sea.' },

  // Winter Stories
  { youtubeId: 'jb8XTVK4Kh0', category: 'winter-stories', title: 'Aaftab: Yawar Abdal', type: 'landscape', image: 'stillness-in-snow',
    description: 'A portrait piece in fog and fresh snow, cut to "Aaftab" by Yawar Abdal.' },
  { youtubeId: 'kevce2fWCLw', category: 'winter-stories', title: 'The Joy of Exploring', type: 'portrate', image: 'joy-of-exploring',
    description: 'A red jacket against a white hillside, climbing for the view.' },
  { youtubeId: 'fa2Py5uL7rw', category: 'winter-stories', title: 'Walking into the New Year', type: 'portrate', image: 'winter-walk',
    description: 'First steps of the year on an open field of snow.' },

  // Travel Films
  { youtubeId: 'cwWLIrogLls', category: 'travel-films', title: 'Road to Heaven', type: 'portrate', image: 'gulmarg-road',
    description: 'The climb to Gulmarg, seen from the passenger window.' },
  { youtubeId: 'JP7mgJAVP9o', category: 'travel-films', title: 'Gulmarg, Overnight', type: 'landscape', image: 'gulmarg-pines',
    description: 'A night out with friends under the pines of Gulmarg.' },
  { youtubeId: '9ZVeDcVxXV4', category: 'travel-films', title: 'Sonamarg: Meadow of Gold', type: 'landscape', image: 'sonamarg-meadow',
    description: 'Horses, snowmelt and green slopes in the meadow that gives Sonamarg its name.' },
  { youtubeId: 'EVdgR7YVJQA', category: 'travel-films', title: 'Astan Marg', type: 'landscape', image: 'astan-marg-ridge',
    description: 'A viewpoint above the valley, and the drive that leads to it.' },
  { youtubeId: 'JqkOMEMFnFU', category: 'travel-films', title: 'Road to Dachigam', type: 'landscape', image: 'srinagar-boulevard',
    description: 'A day trip to Dachigam National Park.' },

  // Heritage
  { youtubeId: '9IujeB_s17A', category: 'heritage', title: 'Hazratbal, Srinagar', type: 'portrate', image: 'hazratbal-arch',
    description: 'Carved arches, open courtyards and birds over the Hazratbal shrine.' },
  { youtubeId: 'T6HDPTHNZ8k', category: 'heritage', title: 'Nishat Bagh', type: 'landscape', image: 'nishat-bagh-dusk',
    description: 'A walk through the Mughal garden: flowers, fountains and heavy evening sky.' },
];

// The grid repeats every 5 photos; the 1st and 5th tiles are wide, so they get landscape frames.
export const photos: [name: string, image: string][] = [
  ['Tulian Lake', 'tulian-lake'],
  ['The Boatman, Dal Lake', 'dal-boatman'],
  ['Winter Dusk', 'winter-shikara'],
  ['Hazratbal', 'hazratbal-arch'],
  ['Gangbal, Mirrored', 'gangbal-mirror'],

  ['Tulian Valley Camp', 'tulian-valley-camp'],
  ['Boardwalk at Sundown', 'golden-boardwalk'],
  ['Glacier Water', 'tulian-glacier'],
  ['Versova', 'versova-sun'],
  ['Blue Hour, Lidwas', 'lidwas-blue-hour'],

  ['Stillness in Snow', 'stillness-in-snow'],
  ['Above the Valley', 'top-of-the-world'],
  ['Last Light', 'houseboat-light'],
  ['Winter Walk', 'winter-walk'],
  ['Clouds over Astan Marg', 'astan-marg-ridge'],
];
