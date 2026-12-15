import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const masterPath = process.argv[2];
if (!masterPath || process.env.VERCEL) {
  throw new Error("Run locally with the path to the approved Heathrow-Master.");
}

const source = resolve(masterPath, "site");
const publicRoot = resolve("public/heathrow-runtime");
const files = [
  ...("app arrival BufferGeometryUtils encounter farm field GLTFLoader hounds house interiors lessons lighting mesh notes optics plan primary quarters residence SkeletonUtils sound three.core three.module workshop world".split(" ").map((name) => name + ".js")),
  "style.css", "cover.png", "empty.webp", "study-room.webp", "study.webp", "THREE-LICENSE.txt",
  ...("oak split clay earth iron leaf boll flax sprig grove crown bark fiber cotton hull".split(" ").map((name) => "maps/" + name + ".webp")),
  "HEATHROW_Canine_Desktop.glb", "HEATHROW_Canine_Mobile.glb", "HEATHROW_Iron_Chain.glb",
  "BARK_B_Heavy_Hound.wav", "02_Hound_Aggressive_Snarl.wav", "03_Kennel_Chain_Impact.wav", "04_Floorboard_Creak.wav",
  "05_Footsteps_Approaching.wav", "05A_Footstep_Close.wav", "06_Cotton_Field_Ambience.wav", "07_Historic_Interior_Ambience.wav",
];

const manifest = await readFile(join(source, "..", "SHA256.txt"), "utf8");
const approved = new Map(manifest.split(/\r?\n/).map((line) => {
  const [hash, path] = line.split("  ");
  return [path?.replaceAll("\\", "/"), hash.toLowerCase()];
}));
const digest = createHash("sha256");
const assets = new Map();
for (const name of [...files, "index.html"]) {
  const bytes = await readFile(join(source, name));
  const hash = createHash("sha256").update(bytes).digest("hex");
  if (approved.get("site/" + name) !== hash) throw new Error("Approved checksum mismatch for " + name);
  assets.set(name, bytes);
  digest.update(name + "=" + hash + "\n");
}

const title = "Heathrow: An Immersive Historical Experience";
const socialTitle = "Before it was Briar Glen, it was Heathrow.";
const description = "Enter a Virginia plantation in the early 1830s. Explore its grounds, examine its records and discover the disturbing origins of The First Resident of Briar Glen. Free to explore.";
const canonical = "https://www.thefirstresident.com/heathrow";
const socialImage = "https://www.thefirstresident.com/images/heathrow-cotton-field.jpg";
const guidance = '<p id="orientation-advice" role="note">For more room to move and read, turn your phone sideways.</p>';
const css = '#orientation-advice{display:none}@media(pointer:coarse) and (orientation:portrait){#orientation-advice{display:block;font-size:14px}}';
const version = digest.update(css).digest("hex").slice(0, 20);

let html = assets.get("index.html").toString("utf8")
  .replace("<head>", '<head><base href="/heathrow-runtime/' + version + '/">')
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${socialTitle}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${socialImage}">
<meta property="og:image:alt" content="Cotton rows and the quarters in the Heathrow experience">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${socialTitle}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${socialImage}">`)
  .replace('<label class="option"><input type="checkbox" id="quiet">', guidance + '<label class="option"><input type="checkbox" id="quiet">');
if (!html.includes(guidance)) throw new Error("Expected approved entry controls");
const dest = join(publicRoot, version);
await mkdir(join(dest, "maps"), { recursive: true });
for (const name of files) {
  if (name === "style.css") await writeFile(join(dest, name), assets.get(name).toString("utf8") + "\n" + css + "\n");
  else await copyFile(join(source, name), join(dest, name));
}
await writeFile(join(publicRoot, "index.html"), html);
const total = files.reduce((sum, name) => sum + assets.get(name).length, 0) + Buffer.byteLength(html) + Buffer.byteLength(css) + 2;
console.log(JSON.stringify({ version, files: files.length + 1, bytes: total }));
