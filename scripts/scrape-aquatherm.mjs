import axios from "axios";
import * as cheerio from "cheerio";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const baseUrl = "http://aquatherm-mj.al/";
const origin = new URL(baseUrl).origin;
const contentDir = path.join(rootDir, "data", "content");
const assetsDir = path.join(rootDir, "public", "assets");

const client = axios.create({
  timeout: 20000,
  maxRedirects: 5,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (compatible; AquathermMJModernRedesign/1.0; +https://aquatherm-mj.al)",
  },
});

async function fetchHtml(pageUrl) {
  const response = await client.get(pageUrl, {
    responseType: "arraybuffer",
    responseEncoding: "binary",
  });

  return Buffer.from(response.data).toString("utf8");
}

const repairMojibake = (value = "") =>
  /Ã|Â|â/.test(value) ? Buffer.from(value, "latin1").toString("utf8") : value;

const cleanText = (value = "") =>
  repairMojibake(value)
    .replace(/\s+/g, " ")
    .replace(/\u00a0/g, " ")
    .trim();

const slugify = (value = "") =>
  cleanText(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ë/g, "e")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const unique = (items) => [...new Set(items.filter(Boolean))];

function absoluteUrl(value, pageUrl = baseUrl) {
  if (
    !value ||
    value.startsWith("data:") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:")
  ) {
    return null;
  }

  try {
    return new URL(value, pageUrl).toString();
  } catch {
    return null;
  }
}

function extFromContentType(contentType = "", imageUrl = "") {
  if (contentType.includes("png")) return ".png";
  if (contentType.includes("webp")) return ".webp";
  if (contentType.includes("svg")) return ".svg";
  if (contentType.includes("gif")) return ".gif";

  const ext = path.extname(new URL(imageUrl).pathname).toLowerCase();
  return ext && ext.length <= 5 ? ext : ".jpg";
}

async function downloadImage(imageUrl, index) {
  try {
    const response = await client.get(imageUrl, {
      responseType: "arraybuffer",
    });
    const type = response.headers["content-type"] || "";
    if (!type.startsWith("image/")) return null;

    const hash = crypto
      .createHash("sha1")
      .update(imageUrl)
      .digest("hex")
      .slice(0, 10);
    const ext = extFromContentType(type, imageUrl);
    const fileName = `${String(index).padStart(2, "0")}-${hash}${ext}`;
    const filePath = path.join(assetsDir, fileName);
    await fs.writeFile(filePath, response.data);

    return {
      source: imageUrl,
      local: `/assets/${fileName}`,
      contentType: type,
      bytes: response.data.byteLength,
    };
  } catch (error) {
    return {
      source: imageUrl,
      local: null,
      error: error.message,
    };
  }
}

function extractSections($) {
  return $("section")
    .map((_, section) => {
      const $section = $(section);
      const id = $section.attr("id") || "";
      const heading = cleanText(
        $section.find("h1, h2, h3").first().text() || id.replace(/-/g, " "),
      );
      const paragraphs = $section
        .find("p")
        .map((__, p) => cleanText($(p).text()))
        .get()
        .filter((text) => text.length > 20);
      const bullets = $section
        .find("li")
        .map((__, li) => cleanText($(li).text()))
        .get()
        .filter((text) => text.length > 2);

      return {
        id: id || slugify(heading) || `section-${$section.index()}`,
        title: heading,
        text: unique(paragraphs),
        bullets: unique(bullets),
      };
    })
    .get()
    .filter(
      (section) =>
        section.title || section.text.length || section.bullets.length,
    );
}

function extractCards($, selector) {
  return $(selector)
    .map((_, card) => {
      const $card = $(card);
      const title = cleanText($card.find("h3, h4, h2").first().text());
      const description = cleanText($card.find("p").first().text());
      const image = absoluteUrl($card.find("img").first().attr("src"));
      const href = absoluteUrl($card.find("a[href]").first().attr("href"));

      return { title, slug: slugify(title), description, image, href };
    })
    .get()
    .filter((item) => item.title || item.description || item.image);
}

function inferProducts($) {
  const productsFromNamedSections = $("#products, #solutions")
    .find(".grid > div, .swiper-slide, article")
    .toArray();
  const source = productsFromNamedSections.length
    ? productsFromNamedSections
    : $("img")
        .filter((_, img) =>
          /pipe|aquatherm|faser|product|green|blue/i.test(
            $(img).attr("src") || "",
          ),
        )
        .toArray();

  return source
    .map((node, index) => {
      const $node = $(node);
      const $scope = $node.is("img") ? $node.parent() : $node;
      const rawTitle =
        cleanText($scope.find("h3, h4, h2").first().text()) ||
        cleanText($node.attr?.("alt")) ||
        `Aquatherm produkt ${index + 1}`;
      const description = cleanText($scope.find("p").first().text());
      const image = absoluteUrl(
        $scope.find("img").first().attr("src") || $node.attr?.("src"),
      );
      const category =
        /green/i.test(rawTitle) || /green/i.test(image || "")
          ? "Aquatherm Green Pipe"
          : /blue/i.test(rawTitle) || /blue/i.test(image || "")
            ? "Aquatherm Blue Pipe"
            : "Sisteme tubacionesh";

      return {
        title: rawTitle,
        slug: slugify(rawTitle) || `produkt-${index + 1}`,
        category,
        description,
        image,
        specs: [],
      };
    })
    .filter(
      (product, index, list) =>
        list.findIndex((item) => item.slug === product.slug) === index,
    );
}

function extractContact($, text) {
  return {
    phones: unique(text.match(/(?:\+355|00355)?\s?6[0-9][\d\s-]{6,}/g) || []),
    emails: unique(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []),
    addresses: unique(
      $("*:contains('Tiran'), *:contains('Rruga'), *:contains('CONDOR')")
        .map((_, el) => cleanText($(el).text()))
        .get()
        .filter((value) => value.length > 8 && value.length < 180),
    ).slice(0, 6),
  };
}

async function crawl() {
  await fs.mkdir(contentDir, { recursive: true });
  await fs.mkdir(assetsDir, { recursive: true });

  const queue = [baseUrl];
  const visited = new Set();
  const pages = [];
  const allImageUrls = [];

  while (queue.length && visited.size < 30) {
    const pageUrl = queue.shift();
    if (!pageUrl || visited.has(pageUrl)) continue;
    visited.add(pageUrl);

    const html = await fetchHtml(pageUrl);
    const $ = cheerio.load(html);

    $("script, style, noscript").remove();
    const title = cleanText($("title").first().text()) || "Aquatherm";
    const description =
      cleanText($("meta[name='description']").attr("content")) ||
      cleanText($("p").first().text()).slice(0, 180);
    const text = cleanText($("body").text());

    const links = $("a[href]")
      .map((_, a) => absoluteUrl($(a).attr("href"), pageUrl))
      .get()
      .filter((href) => href && href.startsWith(origin) && !href.includes("#"));

    for (const link of unique(links)) {
      if (!visited.has(link)) queue.push(link);
    }

    const images = $("img")
      .map((_, img) => absoluteUrl($(img).attr("src"), pageUrl))
      .get();
    allImageUrls.push(...images);

    pages.push({
      url: pageUrl,
      path: new URL(pageUrl).pathname,
      title,
      description,
      headings: $("h1, h2, h3")
        .map((_, h) => cleanText($(h).text()))
        .get()
        .filter(Boolean),
      sections: extractSections($),
      links: unique(links),
      images: unique(images),
      text,
    });
  }

  const main = pages[0];
  const $ = cheerio.load(await fetchHtml(baseUrl));
  const fullText = cleanText($("body").text());
  const rawImages = unique(allImageUrls);
  const downloadedImages = [];

  for (const [index, imageUrl] of rawImages.entries()) {
    const downloaded = await downloadImage(imageUrl, index + 1);
    if (downloaded) downloadedImages.push(downloaded);
  }

  const products = inferProducts($).map((product, index) => {
    const downloaded = downloadedImages.find(
      (image) => image.source === product.image,
    );
    const fallback =
      downloadedImages[index % Math.max(downloadedImages.length, 1)];
    return {
      ...product,
      image: downloaded?.local || fallback?.local || product.image,
      sourceImage: product.image,
    };
  });

  const categories = unique(products.map((product) => product.category)).map(
    (title) => ({
      title,
      slug: slugify(title),
      description:
        title === "Aquatherm Green Pipe"
          ? "Sisteme tubacionesh premium per uje te pijshem, ngrohje, ftohje dhe aplikime industriale."
          : title === "Aquatherm Blue Pipe"
            ? "Zgjidhje efikase per ngrohje/ftohje, teknologji ndertimi dhe rrjete energjie."
            : "Produkte dhe zgjidhje Aquatherm per instalime profesionale.",
    }),
  );

  const sections = main.sections;
  const services = extractCards(
    $,
    "#solutions .grid > div, #services .grid > div",
  ).slice(0, 8);
  const navigation = $("header a[href], nav a[href]")
    .map((_, a) => ({
      label: cleanText($(a).text()),
      href: $(a).attr("href"),
    }))
    .get()
    .filter((item) => item.label && item.href);

  const content = {
    importedAt: new Date().toISOString(),
    source: baseUrl,
    site: {
      name: "Aquatherm MJ",
      legalName: "Aquatherm MJ",
      tagline: "LIDER GLOBAL NE INDUSTRINE E TUBACIONEVE",
      description:
        main.description ||
        "Sisteme tubacionesh Aquatherm me cilesi gjermane per ndertim, industri, ngrohje dhe ftohje.",
      locale: "sq_AL",
    },
    contact: extractContact($, fullText),
    navigation,
    pages: pages.map(({ text, ...page }) => ({
      ...page,
      excerpt: text.slice(0, 700),
    })),
    sections,
    categories,
    products,
    services,
    images: downloadedImages,
    stats: [
      { label: "Vite eksperience", value: "25+" },
      { label: "Vite garanci", value: "15" },
      { label: "Projekte", value: "500+" },
    ],
  };

  await fs.writeFile(
    path.join(contentDir, "site.json"),
    `${JSON.stringify(content, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(contentDir, "products.json"),
    `${JSON.stringify(products, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(contentDir, "categories.json"),
    `${JSON.stringify(categories, null, 2)}\n`,
  );
  await fs.writeFile(
    path.join(contentDir, "pages.json"),
    `${JSON.stringify(content.pages, null, 2)}\n`,
  );

  console.log(
    `Imported ${pages.length} page(s), ${products.length} product candidate(s), ${downloadedImages.length} image(s).`,
  );
}

crawl().catch((error) => {
  console.error(error);
  process.exit(1);
});
