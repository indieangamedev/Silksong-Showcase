// screenshotConfig.js
// Keep this file in the SAME folder as screenshots.html.
// Put the actual screenshot images inside the "screenshots" folder next to
// this file, then point "path" at them. Edit title and path here.
// screenshots.html imports this file automatically.
// Schema: { title, path }
//   title -> caption for the screenshot
//   path  -> relative path to the image, e.g. "./screenshots/lace-fight.png"

const screenshotData = [
  {
    "title": "First Lace Encounter",
    "path": "./screenshots/lace-encounter.png"
  },
  {
    "title": "Bell Beast Down",
    "path": "./screenshots/bell-beast-down.png"
  },
  {
    "title": "Pharloom Overlook",
    "path": "./screenshots/pharloom-overlook.png"
  }
];

export default screenshotData;
