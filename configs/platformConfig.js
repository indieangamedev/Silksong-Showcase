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
    "title": "Mount Fay",
    "time": "15-20 min",
    "desc": "I expected it to be much bigger like white palace.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFCCgmGAY0hh8lfBS-sefd_s9Q5gJHLRBwAUQHmKutgVQgZT7tEq29V9s&s=10"
  },
  {
    "title": "Cogworks Cork",
    "time": "30 min",
    "desc": "I love the music and the asthetics. And it was harder than Mount Fay atleast.",
    "image": "https://i.ytimg.com/vi/xnFCF4OrGQs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD6qYsEMbMHQ1CiYMuqM9l1B2nCUQ"
  },
  {
    "title": "Abyss Escape",
    "time": "4 attempts",
    "desc": "The pressure of lava rising got me. Peak platforming section btw.",
    "image": "https://preview.redd.it/abyss-floor-is-literally-lava-escape-room-v0-plakujyq5puf1.png?width=1919&format=png&auto=webp&s=7c60addcead429aed533ffc523adc9745e77ef9e"
  },
  {
    "title": "Nameless Town",
    "time": "30 min",
    "desc": "People compare this to path of pain. It isn't even close to even White Palace. It was a little hard though just not as much.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx7yJbdf5jKn1MZeWCilUyfv4X1fQm6CEsz3-VsJfJgFqRDI-Y-O2IlIk&s=10"
  }
];

export default platformData;