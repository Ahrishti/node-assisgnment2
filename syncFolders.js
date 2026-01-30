const fs = require("fs");
const path = require("path");

const src = "source";
const dest = "backup";

if (!fs.existsSync(dest)) {
  fs.mkdirSync(dest);
}

fs.readdirSync(src).forEach(file => {
  const srcFile = path.join(src, file);
  const destFile = path.join(dest, file);

  if (!fs.existsSync(destFile)) {
    fs.copyFileSync(srcFile, destFile);
    console.log("Copied:", file);
  }
});
