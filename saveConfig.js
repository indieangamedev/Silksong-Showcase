// saveConfig.js
// Keep this file in the SAME folder as saves.html.
// Put the actual save files inside the "saves" folder next to this file,
// then point "path" at them. Edit title, path, and image here.
// saves.html imports this file automatically.
// Schema: { title, path, image }
//   title -> name/label for this save
//   path  -> relative path to the save file, e.g. "./saves/act1-clear.dat"
//   image -> a URL or relative path to a thumbnail image for the card

const saveData = [
  {
    "title": "Act 1 Clear - Pre Lace",
    "path": "./saves/act1-clear.dat",
    "image": "https://placehold.co/300x300?text=Save+1"
  },
  {
    "title": "Post Cursed Lace",
    "path": "./saves/post-cursed-lace.dat",
    "image": "https://placehold.co/300x300?text=Save+2"
  },
  {
    "title": "Pre Final Boss",
    "path": "./saves/pre-final-boss.dat",
    "image": "https://placehold.co/300x300?text=Save+3"
  }
];

export default saveData;
