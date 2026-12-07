const fs = require("fs");
const path = require("path");

const musicCatalog = [
  {
    artist: "The Midnight Echo",
    songs: [
      "Neon Horizon",
      "City After Rain",
      "Velvet Satellite",
      "Glass Passenger",
      "Midnight Compass"
    ]
  },
  {
    artist: "Clara Vance",
    songs: [
      "Paper Lanterns",
      "Quiet Harbor",
      "Golden Hour Drift",
      "Echoes in Blue",
      "Sunday Letter"
    ]
  },
  {
    artist: "Solaris Collective",
    songs: [
      "Static Pulse",
      "Orbiting Slow",
      "Amber Frequency",
      "Parallel Dawn",
      "Deep Current"
    ]
  }
];

function generateMusicFiles(catalog) {
  const createdFiles = [];

  catalog.forEach((entry) => {
    entry.songs.forEach((song) => {
      const fileName = `${entry.artist} - ${song}.mp3`;
      const filePath = path.join(__dirname, fileName);
      const content = `Dummy MP3 file | Artist: ${entry.artist} | Title: ${song}\n`;

      fs.writeFileSync(filePath, content, "utf8");
      createdFiles.push(fileName);
    });
  });

  return createdFiles;
}

const files = generateMusicFiles(musicCatalog);
console.log(`Total generated files: ${files.length}`);
console.log(files);