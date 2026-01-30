const fs = require("fs");

const command = process.argv[2];
const file = process.argv[3];
const data = process.argv[4];

switch (command) {
  case "read":
    console.log(fs.readFileSync(file, "utf8"));
    break;

  case "write":
    fs.writeFileSync(file, data || "Hello World");
    console.log("File written successfully");
    break;

  case "copy":
    fs.copyFileSync(file, data);
    console.log("File copied");
    break;

  case "delete":
    fs.unlinkSync(file);
    console.log("File deleted");
    break;

  case "list":
    console.log(fs.readdirSync(file));
    break;

  default:
    console.log("Invalid command");
}
