// Copies each app's public/privacy.html here and rebuilds the front page.
// Run it after a policy changes: node update.mjs [folder that holds the app repositories]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const appsFolder = resolve(process.argv[2] ?? join(here, ".."));

const APPS = [
  ["qabl-ma-temdi", "قبل ما تمضي"],
  ["gameyety", "جمعيتي"],
  ["nos-meshwar", "نص مشوار"],
  ["brova", "بروفة"],
  ["omr-el-haga", "عمر الحاجة"],
  ["saet-gar", "ساعة جار"],
  ["motargem-el-doktor", "مترجم الدكتور"],
];
const GAMES = [
  ["akher-microbus", "آخر ميكروباص"],
  ["el-kedba-el-gamaeya", "الكدبة الجماعية"],
  ["zellak-adowak", "ظلّك عدوك"],
  ["madina-betensa", "مدينة بتنسى"],
  ["el-mathaf-bel-leil", "المتحف بالليل"],
  ["sotak-selahak", "صوتك سلاحك"],
  ["mohamy-el-shitan", "محامي الشيطان"],
  ["beit-el-eila", "بيت العيلة"],
  ["resala-men-bokra", "رسالة من بكرة"],
  ["harb-el-astoh", "حرب الأسطح"],
];

/** Inside an app the first link leads back to it. On the web it leads to the list of all apps. */
function forTheWeb(html, slug) {
  return html
    .replace(/<a\b[^>]*href="(?:\.\/|\/|\.\/index\.html)"[^>]*>[^<]*<\/a>/, '<a href="../">كل تطبيقات MegTech</a>')
    .replace(/<link rel="icon"[^>]*>/, "")
    .replace(/<script\b[\s\S]*?<\/script>\s*/g, "")
    .replace("</head>", `  <link rel="icon" href="../icons/${slug}.png" />\n  </head>`);
}

for (const [slug] of [...APPS, ...GAMES]) {
  const source = join(appsFolder, slug, "public/privacy.html");
  if (!existsSync(source)) {
    console.log(`kept as it is, app not found: ${slug}`);
    continue;
  }
  mkdirSync(join(here, slug), { recursive: true });
  writeFileSync(join(here, slug, "index.html"), forTheWeb(readFileSync(source, "utf8"), slug));
}

const list = (apps) =>
  apps
    .map(([slug, name]) => `        <li><a href="${slug}/"><img src="icons/${slug}.png" alt="" width="48" height="48" />${name}</a></li>`)
    .join("\n");

writeFileSync(
  join(here, "index.html"),
  `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>سياسات الخصوصية لتطبيقات MegTech</title>
    <meta name="description" content="سياسة الخصوصية لكل تطبيق ولعبة من MegTech. Privacy policies for MegTech apps and games." />
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; background: #fff; color: #14181f; font: 17px/1.7 "Segoe UI", Tahoma, "Noto Sans Arabic", sans-serif; }
      main { max-width: 880px; margin: 0 auto; padding: 40px 20px 64px; }
      h1 { margin: 0 0 8px; font-size: clamp(26px, 6vw, 38px); line-height: 1.3; }
      h2 { margin: 36px 0 12px; font-size: 21px; }
      p { margin: 0; }
      ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 4px 20px; margin: 0; padding: 0; list-style: none; }
      li a { display: flex; align-items: center; gap: 14px; min-height: 64px; color: inherit; text-decoration: none; }
      li a:hover, li a:focus-visible { text-decoration: underline; }
      img { flex: none; border-radius: 11px; }
      footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #d5d9e0; }
      footer a { color: #0b57c2; }
    </style>
  </head>
  <body>
    <main>
      <h1>سياسات الخصوصية لتطبيقات MegTech</h1>
      <p>اختار التطبيق عشان تعرف بيحفظ إيه وفين.</p>
      <p lang="en" dir="ltr" style="text-align: right">Each page also has an English version.</p>
      <h2>التطبيقات</h2>
      <ul>
${list(APPS)}
      </ul>
      <h2>الألعاب</h2>
      <ul>
${list(GAMES)}
      </ul>
      <footer>للأسئلة: <a href="mailto:mohammedmagdy823@gmail.com">mohammedmagdy823@gmail.com</a></footer>
    </main>
  </body>
</html>
`,
);
