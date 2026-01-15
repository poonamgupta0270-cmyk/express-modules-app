const fs = require("fs");

function readDataFile() {
  return new Promise((resolve, reject) => {
    fs.readFile("Data.txt", "utf-8", (err, data) => {
      if (err) {
        reject("Error reading file");
      } else {
        resolve(data);
      }
    });
  });
}

module.exports = readDataFile;
