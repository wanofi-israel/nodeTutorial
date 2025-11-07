const path = require("path");

console.log(path.sep);
console.log(path.join("content", "subfolder"));
console.log(path.basename(path.join("content", "subfolder")));
console.log(path.resolve(__dirname));
