// Temporary helper: extract the module script from index.html and
// syntax-check it (imports removed, since we only parse).
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const m = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!m) { console.log("no module script found"); process.exit(1); }
let code = m[1].replace(/^import .*$/gm, "");
try {
  new Function(code);
  console.log("syntax OK, " + code.split("\n").length + " lines");
} catch (e) {
  console.log("SYNTAX ERROR: " + e.message);
  process.exit(1);
}
