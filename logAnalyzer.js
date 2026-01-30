const fs = require("fs");

const logData = fs.readFileSync("app.log", "utf8");
const lines = logData.split("\n");

let errorCount = 0;
let infoCount = 0;

lines.forEach(line => {
  if (line.includes("ERROR")) errorCount++;
  if (line.includes("INFO")) infoCount++;
});

console.log("Log Summary Report");
console.log("Errors:", errorCount);
console.log("Info:", infoCount);
console.log("Total Lines:", lines.length);
