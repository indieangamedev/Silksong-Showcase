// platformConfig.js
// Keep this file in the SAME folder as platforming.html.
// Edit title, time, desc, and image here. Add or remove entries freely.
// platforming.html imports this file automatically.
// Schema: { title, time, desc, image }
//   title -> name of the platforming section/challenge
//   time  -> how long it took you (e.g. "3:12", "45s", "12 tries")
//   desc  -> your notes on the section
//   image -> a URL or relative path to an image for the card

const platformData = [
  {
    "title": "Bilewater Ropes",
    "time": "3:12",
    "desc": "Tricky rope swings above the acid, replace this with your own note.",
    "image": "https://placehold.co/600x400?text=Platform+1"
  },
  {
    "title": "Underworks Vertical Climb",
    "time": "5:40",
    "desc": "Long climb with rot lash timing. Replace with your own note.",
    "image": "https://placehold.co/600x400?text=Platform+2"
  },
  {
    "title": "Choral Chambers Gauntlet",
    "time": "2:05",
    "desc": "Fast platforming gauntlet before the boss door. Replace with your own note.",
    "image": "https://placehold.co/600x400?text=Platform+3"
  }
];

export default platformData;