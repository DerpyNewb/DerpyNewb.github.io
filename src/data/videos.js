const PAGE = 'https://derpynewb.github.io/programmatic-video-editing/';
const FREESOUND = 'https://freesound.org/people/';
const demo = (file, name, label, caption, credit, credits) => ({ src: `video/${file}.mp4`, poster: `img/${file}.webp`, name, label, caption, credit, credits });

export const DEMOS = [
  demo('style-demo', 'Tabletop map', 'a paper map of Bataan rises into a cardboard model, and wooden blocks move across it',
    'A paper map of Bataan rises into a cardboard model.',
    'Music: “Cinematic Crime Suspense” by tyops, CC BY 4.0, trimmed. Elevation: Terrain Tiles on AWS (Mapzen), with data courtesy of the U.S. Geological Survey and NOAA.',
    [['Music source', `${FREESOUND}tyops/sounds/440897`]]),
  demo('demo-collage', 'Paper collage', 'a ship cut from an old map sails over paper waves, and the camera pulls back to show a toy theatre',
    'Magellan’s ship Victoria sails through a toy theatre.',
    'Ship: cut from a 1589 map by Abraham Ortelius, public domain. Music: “Epic_Heroic_Orchestral_Dramatic” by SoundFlakes, CC BY 4.0, trimmed.',
    [['Map source', 'https://commons.wikimedia.org/?curid=2061644'], ['Music source', `${FREESOUND}SoundFlakes/sounds/423499`]]),
  demo('demo-product', 'Exploded product', 'a wireless speaker comes apart into labelled parts, turns, and closes again',
    'A made-up speaker comes apart, shows its parts and closes.',
    'Music: “Dramatic Action” by tyops, CC BY 4.0, trimmed.',
    [['Music source', `${FREESOUND}tyops/sounds/588709`]]),
  demo('demo-city', 'Data as a city', 'seven towers show the Philippine census population growing from 27.1 million in 1960 to 109.0 million in 2020',
    'Philippine census counts from 1960 to 2020, one floor for each million people.',
    'Music: “Epic Drone Shots 001” by Sascha Ende, CC BY 4.0, trimmed.',
    [['Census figures', 'https://en.wikipedia.org/wiki/Census_in_the_Philippines'], ['Music source', 'https://commons.wikimedia.org/?curid=200679461']]),
  demo('demo-photo', 'Photo into 3D', 'a printed photo of a Jollibee opens into a 3D model of the same building, and the lights come on as evening falls',
    'A printed photo opens into a 3D model as day turns to evening.',
    'Photo: “Jollibee in Intramuros” by Wide Awake!, CC BY 4.0, levelled and cropped. Music: “Epic_Heroic_Orchestral_Dramatic” by SoundFlakes, CC BY 4.0, trimmed.',
    [['Photo source', 'https://commons.wikimedia.org/wiki/File:Jollibee_in_Intramuros_(2026-01-15).jpg'], ['Music source', `${FREESOUND}SoundFlakes/sounds/423499`]]),
  demo('demo-layers', 'Layered 2.5D', 'three vertical videos side by side show a sunset over mountains, boats on a bay, and an island map, each drawn in layers',
    'Flat pictures stand at different depths while the camera drifts past them.',
    'Music: “Epic Drone Shots 001” by Sascha Ende, CC BY 4.0, trimmed.',
    [['Irisan video', `${PAGE}#irisan`], ['Bangkusay video', `${PAGE}#bangkusay`], ['Corregidor video', `${PAGE}#corregidor`], ['Music source', 'https://commons.wikimedia.org/?curid=200679461']]),
  demo('demo-maps', '3D battle maps', 'three vertical videos side by side show the coast of Leyte, the volcanoes of Bataan, and the walled city of Manila, each in 3D',
    'Fronts and units move over real terrain and real city streets.',
    'Music: “Dramatic Action” by tyops, CC BY 4.0, trimmed.',
    [['Leyte video', `${PAGE}#leyte`], ['Bataan video', `${PAGE}#bataan`], ['Manila video', `${PAGE}#manila`], ['Music source', `${FREESOUND}tyops/sounds/588709`]]),
  demo('demo-people', 'Low-poly people', 'low-poly people in a street and a bank in 1852, a plaza in 1912, and a street in Makati today',
    'People built in code walk through Manila in 1852 and 1912, and through Makati today.',
    'Music: “Ambient Piano Music #4” by benpm, CC BY 4.0, trimmed.',
    [['BPI video', `${PAGE}#bpi`], ['Music source', `${FREESOUND}benpm/sounds/320603`]]),
  demo('demo-flat', 'Flat infographic', 'a timeline of Magellan’s voyage, then a diagram of the landing at Mactan with one dot for every ten men',
    'The Battle of Mactan told with dates, dots and old pictures.',
    'Music: “Where is the enemy?!” by code_box, CC0, trimmed.',
    [['Mactan video', `${PAGE}#mactan`], ['Music source', `${FREESOUND}code_box/sounds/521374`]]),
  demo('demo-footage', 'Real footage with graphics', 'clips of the pyramids at Giza with large numbers on screen say that nobody built anything taller for more than 3,700 years',
    'Openly licensed clips and photos, with numbers that land on the cuts.',
    'Music: “Cinematic Documentary Ambient” by UNIVERSFIELD, CC BY 4.0, trimmed.',
    [['Great Pyramid video', `${PAGE}#giza`], ['Music source', `${FREESOUND}UNIVERSFIELD/sounds/711635`]])
];

const tall = (file, name, anchor = file) => ({ src: `${PAGE}media/${file}.mp4`, poster: `${PAGE}media/${file}.jpg`, name, href: `${PAGE}#${anchor}` });

export const VERTICAL = [
  tall('bangkusay', 'The Battle of Bangkusay Channel'),
  tall('manila', 'The Battle of Manila'),
  tall('baguio', 'The Battle of Baguio'),
  tall('leyte', 'The Battle of Leyte'),
  tall('bataan', 'The Battle of Bataan'),
  tall('manila1570', 'The Battle of Manila, 1570'),
  tall('dalton', 'The Battle of Balete Pass'),
  tall('lamitan', 'Lamitan, 1637'),
  tall('corregidor', 'The Battle of Corregidor'),
  tall('irisan', 'The Battle of Irisan'),
  tall('pal-portrait', 'The history of Philippine Airlines', 'pal'),
  tall('bpi-portrait', 'The history of BPI', 'bpi'),
  tall('sm-portrait', 'The history of SM', 'sm'),
  tall('jollibee-portrait', 'The history of Jollibee', 'jollibee'),
  tall('mactan-portrait', 'The Battle of Mactan', 'mactan')
];
