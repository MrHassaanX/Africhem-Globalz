import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ts = createRequire(import.meta.url)("typescript");

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const editsFile = join(root, "app/products/review-edits.json");
const imageSlotsFile = join(root, "lib/site-image-slots.json");
const imageEditsFile = join(root, "lib/site-image-edits.json");
const imagePositionsFile = join(root, "lib/site-image-positions.json");
const publicDir = join(root, "public");
const uploadDir = join(publicDir, "review-images");
const panelFile = join(root, "tools/review-panel/index.html");
const port = Number(process.env.REVIEW_PANEL_PORT || 3182);
const sitePort = Number(process.env.REVIEW_SITE_PORT || 3101);
if (!Number.isInteger(port) || port < 1 || port > 65535 || !Number.isInteger(sitePort) || sitePort < 1 || sitePort > 65535) throw new Error("Invalid local port.");
const token = randomBytes(24).toString("hex");
const source = await readFile(join(root, "app/products/product-presentations.ts"), "utf8");
const names = [...source.matchAll(/^  ("(?:[^"\\]|\\.)+"|[A-Za-z][A-Za-z0-9]*): \{ description:/gm)]
  .map(match => match[1].startsWith('"') ? JSON.parse(match[1]) : match[1]);
const defaults = Object.fromEntries([...source.matchAll(/^  ("(?:[^"\\]|\\.)+"|[A-Za-z][A-Za-z0-9]*): \{ description: ("(?:[^"\\]|\\.)+"), image: (\w+) \},?$/gm)]
  .map(match => [match[1].startsWith('"') ? JSON.parse(match[1]) : match[1], { description: JSON.parse(match[2]), image: ({ polymers: "/materials/mineral-crystal.webp", fuels: "/stock/industrial-tanks-sunset.webp", coatings: "/materials/chemical-transfer.webp", solvents: "/materials/liquid-glass.webp", industrial: "/materials/industrial-fluid.webp", transfer: "/materials/chemical-transfer.webp", refinery: "/stock/industrial-refinery.webp", port: "/stock/port-logistics.webp" })[match[3]] }]));
if (names.length !== Object.keys(defaults).length) throw new Error("Could not load all product cards.");
const catalogue = ts.createSourceFile("catalogue.ts", await readFile(join(root, "app/products/catalogue.ts"), "utf8"), ts.ScriptTarget.Latest, true);
const declaration = catalogue.statements.filter(ts.isVariableStatement).flatMap(statement => [...statement.declarationList.declarations]).find(item => item.name.getText(catalogue) === "documentCategories");
const categories = ts.isAsExpression(declaration?.initializer) ? declaration.initializer.expression : declaration?.initializer;
if (!categories || !ts.isArrayLiteralExpression(categories)) throw new Error("Could not read product catalogue.");
const productPages = new Map();
const solventDetailPages = new Map([
  ["Acetone", "/products/solvents/acetone"], ["IPA", "/products/solvents/ipa"],
  ["Methanol", "/products/solvents/methanol"], ["Ethyl Acetate", "/products/solvents/ethyl-acetate"],
  ["White Spirit", "/products/solvents/white-spirit"], ["Thinners", "/products/solvents/thinner"],
]);
for (const category of categories.elements) {
  if (!ts.isObjectLiteralExpression(category)) throw new Error("Invalid product catalogue category.");
  const property = key => category.properties.find(item => ts.isPropertyAssignment(item) && item.name.getText(catalogue) === key)?.initializer;
  const slug = property("slug"), products = property("products");
  if (!slug || !ts.isStringLiteral(slug) || !products || !ts.isArrayLiteralExpression(products)) throw new Error("Invalid product catalogue category.");
  products.elements.forEach((item, index) => {
    if (!ts.isStringLiteral(item) || productPages.has(item.text)) throw new Error("Duplicate or invalid catalogue product.");
    productPages.set(item.text, `/products/${slug.text}#product-${index + 1}`);
  });
}
if (productPages.size !== 33 || names.length !== 33 || names.some(name => !productPages.has(name))) throw new Error("Catalogue and presentations must match all 33 products.");
const imageSlots = JSON.parse(await readFile(imageSlotsFile, "utf8"));
const validImage = path => typeof path === "string" && /^\/(materials|stock|operations|review-images)\/[a-zA-Z0-9._-]+\.(webp|png|jpe?g)$/.test(path);
const validDisplayName = value => typeof value === "string" && value.trim().length > 0 && value.length <= 120;
const validDescription = value => typeof value === "string" && value.trim().length >= 8 && value.length <= 300;
const validPosition = value => typeof value === "string" && /^(?:100|[1-9]?\d)% (?:100|[1-9]?\d)%$/.test(value);
const defaultPosition = key => key === "home-hero" ? "51% 56%" : "50% 50%";
const uniqueDisplayNames = current => new Set(names.map(name => (current[name]?.displayName ?? name).trim().toLocaleLowerCase())).size === names.length;
async function imageExists(path) { await readFile(join(publicDir, path)); }

async function edits() { return JSON.parse(await readFile(editsFile, "utf8")); }
function send(res, status, value) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  res.end(JSON.stringify(value));
}
async function body(req, max = 5_000_000) {
  const chunks = []; let size = 0;
  for await (const chunk of req) { size += chunk.length; if (size > max) throw new Error("File or request is too large."); chunks.push(chunk); }
  return Buffer.concat(chunks);
}
const server = createServer(async (req, res) => {
  try {
    const host = req.headers.host;
    if (![`127.0.0.1:${port}`, `localhost:${port}`].includes(host)) return send(res, 403, { error: "Local access only." });
    const url = new URL(req.url, `http://${host}`);
    if (req.method === "GET" && url.pathname === "/") {
      const html = (await readFile(panelFile, "utf8")).replace("__PANEL_TOKEN__", token).replace("__SITE_PORT__", String(sitePort));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'" });
      return res.end(html);
    }
    if (req.method === "GET" && url.pathname === "/api/products") { const current = await edits(); return send(res, 200, { products: names.map(name => ({ name, ...defaults[name], ...current[name], displayName: current[name]?.displayName ?? name, position: current[name]?.position ?? "50% 50%", defaultImage: defaults[name].image, page: productPages.get(name), imageVisible: !/^\/products\/(solvents|thinners-and-white-spirit)#/.test(productPages.get(name)) || solventDetailPages.has(name), imagePage: solventDetailPages.get(name) ?? null })) }); }
    if (req.method === "GET" && url.pathname === "/api/images") { const current = JSON.parse(await readFile(imageEditsFile, "utf8")); const positions = JSON.parse(await readFile(imagePositionsFile, "utf8")); return send(res, 200, { images: imageSlots.map(slot => ({ ...slot, defaultImage: slot.image, image: current[slot.key] ?? slot.image, position: positions[slot.key] ?? defaultPosition(slot.key), defaultPosition: defaultPosition(slot.key) })) }); }
    if (req.method === "GET" && url.pathname.startsWith("/image/")) {
      const path = url.pathname.slice(6);
      if (!validImage(path)) return send(res, 404, { error: "Image not found." });
      const file = await readFile(join(publicDir, path));
      res.writeHead(200, { "Content-Type": path.endsWith(".svg") ? "image/svg+xml" : path.endsWith(".png") ? "image/png" : path.endsWith(".webp") ? "image/webp" : "image/jpeg", "Cache-Control": "no-store" }); return res.end(file);
    }
    if (req.method === "POST" && ["/api/products", "/api/images", "/api/upload", "/api/save-all"].includes(url.pathname)) {
      if (req.headers.origin !== `http://${host}` || req.headers["x-panel-token"] !== token) return send(res, 403, { error: "Invalid panel request." });
      if (url.pathname === "/api/save-all") {
        const data = JSON.parse((await body(req, 200_000)).toString());
        if (!Array.isArray(data.images) || !Array.isArray(data.products)) return send(res, 400, { error: "Supply image and product lists." });
        const nextImages = JSON.parse(await readFile(imageEditsFile, "utf8"));
        const nextPositions = JSON.parse(await readFile(imagePositionsFile, "utf8"));
        const nextProducts = await edits();
        const imageKeys = new Set(), productKeys = new Set();
        for (const item of data.images) {
          if (!item || !imageSlots.some(slot => slot.key === item.key) || imageKeys.has(item.key) || !validImage(item.image) || !validPosition(item.position)) return send(res, 400, { error: "Invalid or duplicate image placement." });
          imageKeys.add(item.key);
          await imageExists(item.image);
          nextImages[item.key] = item.image;
          nextPositions[item.key] = item.position;
        }
        for (const item of data.products) {
          if (!item || !names.includes(item.name) || productKeys.has(item.name) || !validDisplayName(item.displayName) || !validDescription(item.description) || !validImage(item.image) || !validPosition(item.position)) return send(res, 400, { error: "Invalid or duplicate product." });
          productKeys.add(item.name);
          await imageExists(item.image);
          nextProducts[item.name] = { displayName: item.displayName.trim(), description: item.description.trim(), image: item.image, position: item.position };
        }
        if (!uniqueDisplayNames(nextProducts)) return send(res, 400, { error: "Product display names must be unique." });
        await writeFile(imageEditsFile, JSON.stringify(nextImages, null, 2) + "\n");
        await writeFile(imagePositionsFile, JSON.stringify(nextPositions, null, 2) + "\n");
        await writeFile(editsFile, JSON.stringify(nextProducts, null, 2) + "\n");
        return send(res, 200, { saved: true });
      }
      if (url.pathname === "/api/products") {
        const data = JSON.parse((await body(req, 100_000)).toString());
        if (!names.includes(data.name)) return send(res, 400, { error: "Select a listed product." });
        const current = await edits();
        if (data.restoreImage === true) {
          const description = current[data.name]?.description ?? defaults[data.name].description;
          const displayName = current[data.name]?.displayName ?? data.name;
          current[data.name] = { displayName, description, image: defaults[data.name].image, position: "50% 50%" };
          await writeFile(editsFile, JSON.stringify(current, null, 2) + "\n");
          return send(res, 200, { saved: true, image: defaults[data.name].image, description, displayName });
        }
        if (!validDisplayName(data.displayName) || !validDescription(data.description) || !validImage(data.image) || !validPosition(data.position)) return send(res, 400, { error: "Enter a valid display name, description, image and position." });
        await imageExists(data.image);
        current[data.name] = { displayName: data.displayName.trim(), description: data.description.trim(), image: data.image, position: data.position };
        if (!uniqueDisplayNames(current)) return send(res, 400, { error: "Product display names must be unique." });
        await writeFile(editsFile, JSON.stringify(current, null, 2) + "\n");
        return send(res, 200, { saved: true });
      }
      if (url.pathname === "/api/images") {
        const data = JSON.parse((await body(req, 20_000)).toString());
        const slot = imageSlots.find(slot => slot.key === data.key);
        if (!slot) return send(res, 400, { error: "Select a listed image placement." });
        const current = JSON.parse(await readFile(imageEditsFile, "utf8"));
        const positions = JSON.parse(await readFile(imagePositionsFile, "utf8"));
        if (data.restoreImage === true) {
          delete current[data.key];
          delete positions[data.key];
          await writeFile(imageEditsFile, JSON.stringify(current, null, 2) + "\n");
          await writeFile(imagePositionsFile, JSON.stringify(positions, null, 2) + "\n");
          return send(res, 200, { saved: true, image: slot.image });
        }
        if (!validImage(data.image) || !validPosition(data.position)) return send(res, 400, { error: "Select a valid image and position." });
        await readFile(join(publicDir, data.image));
        current[data.key] = data.image;
        positions[data.key] = data.position;
        await writeFile(imageEditsFile, JSON.stringify(current, null, 2) + "\n");
        await writeFile(imagePositionsFile, JSON.stringify(positions, null, 2) + "\n");
        return send(res, 200, { saved: true });
      }
      const type = req.headers["content-type"];
      const ext = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }[type];
      if (!ext) return send(res, 400, { error: "Use PNG, JPEG, or WebP." });
      const file = await body(req);
      const valid = ext === "png" ? file.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) : ext === "jpg" ? file[0] === 255 && file[1] === 216 : file.toString("ascii", 0, 4) === "RIFF" && file.toString("ascii", 8, 12) === "WEBP";
      if (!valid) return send(res, 400, { error: "Invalid image file." });
      await mkdir(uploadDir, { recursive: true });
      const name = `${randomBytes(10).toString("hex")}.${ext}`;
      await writeFile(join(uploadDir, name), file, { flag: "wx" });
      return send(res, 200, { image: `/review-images/${name}` });
    }
    send(res, 404, { error: "Not found." });
  } catch (error) { send(res, error.code === "ENOENT" ? 404 : 400, { error: error.message }); }
});
server.listen(port, "127.0.0.1", () => console.log(`Review panel: http://127.0.0.1:${port}`));
