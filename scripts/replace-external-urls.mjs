import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, extname } from "path";

const root = join(import.meta.dirname, "..", "src");

const replacements = [
  [/https:\/\/images\.unsplash\.com[^"']+/g, "/images/hero-bg.jpg"],
  [/https:\/\/picsum\.photos[^"']+/g, "/images/hero-bg.jpg"],
  [/https:\/\/vizualgraphics\.com\/uploads\/photographer\.webp/g, "/images/sections/photographer.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/model-smile\.webp/g, "/images/sections/model-smile.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/f2\.jpg/g, "/images/sections/f2.jpg"],
  [/https:\/\/vizualgraphics\.com\/uploads\/friends\.webp/g, "/images/sections/friends.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/color-correction-1\.webp/g, "/images/sections/color-correction.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/girl\.webp/g, "/images/sections/girl.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/before14\.webp/g, "/images/sections/before14.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/ecommerce-retouching-1\.webp/g, "/images/sections/ecommerce-retouching-1.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/ecommerce-retouching-2\.webp/g, "/images/sections/ecommerce-retouching-2.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/picss\.webp/g, "/images/sections/picss.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/before(\d+)\.webp/g, "/images/sections/before$1.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/h24-imgb12\.webp/g, "/images/sections/video-thumb.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/image-editing-pricing_2_r6bake\.webp/g, "/images/sections/image-editing-pricing.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/solution-partner-banner_f6gxn0\.webp/g, "/images/sections/solution-partner.webp"],
  [/https:\/\/vizualgraphics\.com\/uploads\/beauty-products_binnzv\.mp4/g, "/images/hero/hero-video.mp4"],
  [/info@vizualgraphics\.com/g, "hello@yourdomain.com"],
  [/\+8801799586088/g, "+1 (555) 123-4567"],
  [/8801799586088/g, "15551234567"],
];

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, files);
    else if ([".ts", ".tsx"].includes(extname(p))) files.push(p);
  }
  return files;
}

for (const file of walk(root)) {
  let content = readFileSync(file, "utf8");
  const original = content;
  for (const [pattern, replacement] of replacements) {
    content = content.replace(pattern, replacement);
  }
  if (content !== original) {
    writeFileSync(file, content);
    console.log("Updated:", file);
  }
}
