import sharp from "sharp";
import { writeFileSync } from "node:fs";

const flower = `
  <g fill="#241F1C" transform="translate(16 16)">
    <ellipse cx="0" cy="-7.2" rx="2.7" ry="5.4"/>
    <ellipse cx="0" cy="-7.2" rx="2.7" ry="5.4" transform="rotate(45)"/>
    <ellipse cx="0" cy="-7.2" rx="2.7" ry="5.4" transform="rotate(90)"/>
    <ellipse cx="0" cy="-7.2" rx="2.7" ry="5.4" transform="rotate(135)"/>
  </g>
  <circle cx="16" cy="16" r="2.7" fill="#A68456"/>
`;

const icon = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#F4EFE8"/>
  ${flower}
</svg>`;

function pngToIco(png) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

const png32 = await sharp(Buffer.from(icon)).png().toBuffer();
writeFileSync("public/favicon.ico", pngToIco(png32));

console.log("assets written");
