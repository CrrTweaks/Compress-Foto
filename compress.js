import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputFolder = "./input";
const outputFolder = "./output";

if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder);
}

fs.readdirSync(inputFolder).forEach((file) => {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) return;

  sharp(`${inputFolder}/${file}`)
    .webp({ quality: 70 })
    .toFile(`${outputFolder}/${path.parse(file).name}.jpeg`)
    .then(() => console.log(`✔ Compresso: ${file}`))
    .catch((err) => console.error(err));
});
