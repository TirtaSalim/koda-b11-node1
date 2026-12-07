const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "generated-music");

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
  },
  {
    artist: "The Beatles",
    songs: [
        "Here comes the sun",
        "let it be",
        "come together",
        " Hey jude",
        "yesterday",

    ]
  },
  {
    artist: "Oasis",
    songs: [
        "Wonderwall",
        "Dont look back in anger",
        "champagne suvernova",
        "stand by me",
        "Supersonic"
    ]
  }
];

function generateMusicFiles(catalog, targetDir) {
  fs.mkdirSync(targetDir, { recursive: true });

  const fileEntries = catalog.flatMap((entry) =>
    entry.songs.map((song) => ({
      fileName: `${entry.artist} - ${song}.mp3`,
      content: `Dummy MP3 file | Artist: ${entry.artist} | Title: ${song}\n`
    }))
  );

  fileEntries.forEach((item) => {
    const filePath = path.join(targetDir, item.fileName);
    fs.writeFileSync(filePath, item.content, "utf8");
  });

  return fileEntries.map((item) => item.fileName);
}

const createdFiles = generateMusicFiles(musicCatalog, outputDir);
console.log(`Total generated files: ${createdFiles.length}`);
console.log(createdFiles);