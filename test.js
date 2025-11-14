//אחמד זוביידאת -313536633
//לרה חורי211565445
//50-2

const fs = require("fs");
const path = require("path");

function writeRandomLinesToFiles() {
  const filesDir = path.join(__dirname, "files");

  
  if (!fs.existsSync(filesDir)) {
    fs.mkdirSync(filesDir, { recursive: true });
  }

  
  for (let i = 1; i <= 3; i++) {
    const randomLines = Math.floor(Math.random() * 10) + 1; // 1-10 random lines
    const filepath = path.join(filesDir, `file${i}.txt`);

    let content = "";
    for (let j = 1; j <= randomLines; j++) {
      content += `File${i} Line ${j}: ${j}\n`;
    }

    fs.writeFileSync(filepath, content);
    console.log(`Created ${filepath} with ${randomLines} lines`);
  }
}

function mergeFilesWithPattern() {
  const filedir = path.join(__dirname, "files");
  const outputPath = path.join(filedir, "output.txt");

  
  const files = ["file1.txt", "file2.txt", "file3.txt"];
  const fileContents = {};
  const fileLines = {};
  const currentLineIndex = { file1: 0, file2: 0, file3: 0 };

  files.forEach((file, index) => {
    const filePath = path.join(filedir, file);
    const content = fs.readFileSync(filePath, "utf-8");
    fileLines[`file${index + 1}`] = content
      .split("\n")
      .filter((line) => line.trim());
  });

  let output = "";
  let lineIncrement = 1;
  let hasContent = true;

  while (hasContent) {
    hasContent = false;

    
    for (let i = 1; i <= 3; i++) {
      const filenum = `file${i}`;
      const startIndex = currentLineIndex[filenum];
      const endIndex = startIndex + lineIncrement;

      
      const linesToAdd = fileLines[filenum].slice(startIndex, endIndex);

      if (linesToAdd.length > 0) {
        output += linesToAdd.join("\n") + "\n";
        currentLineIndex[filenum] = endIndex;
        hasContent = true;
      }
    }

    if (hasContent) {
      lineIncrement++;
    }
  }

  fs.writeFileSync(outputPath, output);
  console.log(`output file created at ${outputPath}`);
}


writeRandomLinesToFiles();
mergeFilesWithPattern();
