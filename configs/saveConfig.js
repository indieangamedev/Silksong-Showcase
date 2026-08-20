// saveConfig.js
// Keep this file in the SAME folder as saves.html.
// Put the actual save files inside the "saves" folder next to this file,
// then point "path" at them. Edit title, path, and image here.
// saves.html imports this file automatically.
// Schema: { title, path, image }
//   title -> name/label for this save
//   path  -> relative path to the save file, e.g. "./saves/act1-clear.dat"
//   image -> a URL or relative path to a thumbnail image for the card

const pref = "./saves/";
const suff = "/user1.dat";

const saveData = [
  {
    "title": "Lace (Cursed)",
    "path": "1_Twisted bud before lace",
    "image": "https://external-preview.redd.it/the-spoiler-interacts-strangely-with-lace-v0-OTZ4ZGFuZnhidDVnMZSkO0EjlPgqghPwX5L_IUxmPQTUaeyTDAwa6MXhlTai.png?format=pjpg&auto=webp&s=d5836054e523d59e639546a2b0c8ed5f73e3f89c"
  },
  {
    "title": "Grandmother Silk (Cursed)",
    "path": "2_Twisted bud grandma silk",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWGL7ON5BSu8p4l6O6wf1Z7uKFUsOOey7AilK6vmQjuPMYJa52IpSuSb8&s=10"
  },
  {
    "title": "Grandmother Silk (Normal)",
    "path": "3_Normal Grandmother silk",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8aX3lkL318bepL8zNyOz2hRcbdDNH31wq_YYXAO7eJkrj1hpIO-fCl3o&s=10"
  },
  {
    "title": "Act 3 Starting",
    "path": "4_Act3 start",
    "image": "https://assetsio.gnwcdn.com/silksong-act-3-abyss.jpg?width=2048&height=2048&fit=bounds&quality=85&format=jpg&auto=webp"
  },
  {
    "title": "Lost Lace",
    "path": "5_Before lost lace 100%",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV-pkSCtWDhl8ANt-BxnGX8agRJGoemoLDJkVkRShuqw&s=10"
  },
];

saveData.forEach((val) => {
  val.path = pref + val.path + suff;
});

export default saveData;
