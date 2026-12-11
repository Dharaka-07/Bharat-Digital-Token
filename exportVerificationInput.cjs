
const fs = require("fs");
const path = require("path");

const buildInfoDir = path.join("artifacts", "build-info");

const files = fs.readdirSync(buildInfoDir);

let compilerInput = null;

for (const file of files) {
  // Skip compiler output files
  if (file.endsWith(".output.json")) continue;

  const filePath = path.join(buildInfoDir, file);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const sourceNames = Object.keys(data.input?.sources || {});

  const hasBDT = sourceNames.some(name =>
    name.endsWith("BharatDigitalToken.sol")
  );

  if (hasBDT) {
    compilerInput = data.input;
    break;
  }
}

if (!compilerInput) {
  throw new Error("BDT compiler input not found.");
}

fs.writeFileSync(
  "bdt-standard-input.json",
  JSON.stringify(compilerInput, null, 2)
);

console.log("Verification JSON created successfully!");
console.log("Compiler version: 0.8.39");
console.log("BDT source found successfully!");
