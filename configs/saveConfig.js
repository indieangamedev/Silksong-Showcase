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
    "path": "5_Before lost lace",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV-pkSCtWDhl8ANt-BxnGX8agRJGoemoLDJkVkRShuqw&s=10"
  },
  {
    "title": "100%",
    "path": "6_100 Percent",
    "image": "https://res.cloudinary.com/rodlgosj/image/upload/v1787233425/Home_sweet_home.png"
  },
  {
    "title": "Broken ship escape",
    "path": "7_Broken ship escape",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_WMx7xaymry5ldDOS0Ga4VwQW_DC_u9vmmNDaCI0uAA&s=10"
  },
  {
    "title": "Captain Blueblood",
    "path": "8_Captain Blueblood",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSid8rqzvMkiXVQJ8GNUElxT0sOEIVOIr1fMaxNk_lvrQ&s=10"
  },
  {
    "title": "After captain Blueblood defeated",
    "path": "9_After captain Blueblood defeated",
    "image": "https://res.cloudinary.com/rodlgosj/image/upload/v1797701444/Screenshot_2026-12-18_144422.png"
  },
  {
    "title": "Plasmidia fight",
    "path": "10_Plasmidia fight",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMe03Whh5L1bUA7eh2kiwMoIH3bdfYHnRsZbp6Dj7B2g&s=10"
  },
  {
    "title": "107%",
    "path": "11_107 Percent",
    "image": "https://res.cloudinary.com/rodlgosj/image/upload/v1797701407/Screenshot_2026-12-19_223759.png"
  }
];

saveData.forEach((val) => {
  val.path = pref + val.path + suff;
});

export default saveData;
