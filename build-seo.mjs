#!/usr/bin/env node
/**
 * build-seo.mjs — generates the whole SEO + AEO layer from src/data/portfolio.ts
 *
 * Usage (Node ≥ 22.18, no install needed):
 *   SITE_URL=https://your-domain.com node build-seo.mjs
 *   node build-seo.mjs --data src/data/portfolio.ts --out public --index index.html
 * Older Node:  npx tsx build-seo.mjs
 *
 * Outputs
 *   <out>/robots.txt, sitemap.xml, llms.txt, llms-full.txt
 *   <out>/case-studies/<slug>/index.html   (static, crawlable, JSON-LD, one per case study)
 *   <index.html>  head tags + JSON-LD + crawlable body content injected between SEO markers
 *   ./seo-generated/head.html, body.html   (same fragments, if you prefer to paste manually)
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import config from './seo.config.mjs';

// ── CLI ──────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const dataPath = resolve(arg('data', './src/data/portfolio.ts'));
const outDir = resolve(arg('out', './public'));
const indexPath = resolve(arg('index', './index.html'));
const SITE = (process.env.SITE_URL || config.siteUrl).replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

if (/YOUR-DOMAIN/i.test(SITE)) {
  console.warn('\n⚠  siteUrl is still the placeholder. Set it in seo.config.mjs or run with SITE_URL=https://your-domain.com\n');
}

let data;
try {
  data = await import(pathToFileURL(dataPath).href);
} catch (e) {
  console.error(`Could not import ${dataPath}.\nNode must support TypeScript type-stripping (Node ≥ 22.18) or run: npx tsx build-seo.mjs\n`, e.message);
  process.exit(1);
}
const { PROFILE, EXPERIENCES, CASE_STUDIES, PROJECTS, SKILLS, KPI_METRICS } = data;

// ── helpers ──────────────────────────────────────────────────
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const firstSentence = (s) => (s.match(/^.*?[.!?](\s|$)/) || [s])[0].trim();
const write = (p, c) => { mkdirSync(resolve(p, '..'), { recursive: true }); writeFileSync(p, c); };

const URL_HOME = `${SITE}/`;
const ID = { person: `${SITE}/#person`, site: `${SITE}/#website`, profile: `${SITE}/#profilepage` };
const ogImageUrl = `${SITE}${config.ogImage}`;
const current = EXPERIENCES.find((e) => e.isCurrent) || EXPERIENCES[0];
const [instName, instCity] = (() => {
  const i = PROFILE.education.institution.lastIndexOf(',');
  return i > 0 ? [PROFILE.education.institution.slice(0, i).trim(), PROFILE.education.institution.slice(i + 1).trim()] : [PROFILE.education.institution, ''];
})();

const cases = CASE_STUDIES.map((cs) => {
  const c = config.caseStudies?.[cs.id] || {};
  const slug = c.slug || slugify(cs.title);
  return { ...cs, slug, url: `${SITE}/case-studies/${slug}/`, seoTitle: c.title || `${clip(cs.title, 50)} | ${PROFILE.name}` };
});

// ── JSON-LD entities ─────────────────────────────────────────
const personNode = {
  '@type': 'Person',
  '@id': ID.person,
  name: PROFILE.name,
  alternateName: config.alternateNames,
  url: URL_HOME,
  image: ogImageUrl,
  jobTitle: PROFILE.title,
  description: PROFILE.summary,
  email: `mailto:${PROFILE.email}`,
  ...(config.includePhoneInStructuredData ? { telephone: PROFILE.phone } : {}),
  address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
  sameAs: [PROFILE.github, PROFILE.linkedin],
  alumniOf: { '@type': 'CollegeOrUniversity', name: instName, address: { '@type': 'PostalAddress', addressLocality: instCity, addressCountry: 'IN' } },
  worksFor: { '@type': 'Organization', name: current.company, address: { '@type': 'PostalAddress', addressLocality: current.location.split(',')[0].trim(), addressRegion: 'Gujarat', addressCountry: 'IN' } },
  knowsAbout: config.knowsAbout,
  hasOccupation: {
    '@type': 'Occupation',
    name: 'SQL Server Developer',
    description: PROFILE.subtitle,
    skills: SKILLS.map((s) => s.technology).join(', '),
    occupationLocation: { '@type': 'Country', name: 'India' },
  },
};

const websiteNode = {
  '@type': 'WebSite', '@id': ID.site, url: URL_HOME, name: config.siteName,
  description: config.homeDescription, inLanguage: config.locale, publisher: { '@id': ID.person },
};

const profilePageNode = {
  '@type': 'ProfilePage', '@id': ID.profile, url: URL_HOME, name: config.homeTitle,
  isPartOf: { '@id': ID.site }, mainEntity: { '@id': ID.person },
  dateModified: TODAY, inLanguage: config.locale, about: { '@id': ID.person },
};

const faqNode = {
  '@type': 'FAQPage', '@id': `${SITE}/#faq`, url: `${SITE}/#faq`, isPartOf: { '@id': ID.site },
  mainEntity: config.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const caseListNode = {
  '@type': 'ItemList', '@id': `${SITE}/#case-studies`, name: `${PROFILE.name} — ERP & SQL Server case studies`,
  itemListElement: cases.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: c.url, name: c.title })),
};

const projectNodes = PROJECTS.map((p) => p.githubUrl
  ? { '@type': 'SoftwareSourceCode', name: p.name, description: p.summary, codeRepository: p.githubUrl, url: p.githubUrl, author: { '@id': ID.person } }
  : { '@type': 'CreativeWork', name: p.name, description: p.summary, author: { '@id': ID.person }, genre: p.category });

const homeGraph = { '@context': 'https://schema.org', '@graph': [personNode, websiteNode, profilePageNode, faqNode, caseListNode, ...projectNodes] };

// ── shared <head> builder ────────────────────────────────────
function headTags({ title, description, canonical, type = 'website', extraLd = [], published }) {
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `<meta name="author" content="${esc(PROFILE.name)}" />`,
    `<meta name="keywords" content="${esc(config.keywords.join(', '))}" />`,
    `<meta name="theme-color" content="#0b1220" />`,
    `<link rel="alternate" hreflang="${config.locale}" href="${canonical}" />`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}" />`,
    `<link rel="me" href="${PROFILE.github}" />`,
    `<link rel="me" href="${PROFILE.linkedin}" />`,
    `<link rel="alternate" type="text/markdown" href="${SITE}/llms.txt" title="llms.txt" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${esc(config.siteName)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:locale" content="${config.locale.replace('-', '_')}" />`,
    `<meta property="og:image" content="${ogImageUrl}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(PROFILE.name)} — ${esc(PROFILE.title)}" />`,
    ...(type === 'article' ? [`<meta property="article:author" content="${PROFILE.linkedin}" />`, `<meta property="article:modified_time" content="${TODAY}" />`, ...(published ? [`<meta property="article:published_time" content="${published}" />`] : [])] : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${ogImageUrl}" />`,
    ...extraLd.map(ld),
  ].join('\n');
}

// ── Home: crawlable body content ─────────────────────────────
const homeBody = `
<div id="seo-static-content">
  <header>
    <h1>${esc(PROFILE.name)} — ${esc(PROFILE.title)}</h1>
    <p>${esc(PROFILE.subtitle)} · ${esc(PROFILE.location)}</p>
    <p>${esc(PROFILE.summary)}</p>
    <nav aria-label="Profile links"><a href="${PROFILE.github}" rel="me">GitHub</a> · <a href="${PROFILE.linkedin}" rel="me">LinkedIn</a> · <a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></nav>
  </header>
  <main>
    <section id="impact"><h2>Key results</h2><ul>
${KPI_METRICS.map((k) => `      <li><strong>${esc(k.label)}:</strong> ${esc(k.value)} — ${esc(k.sub)}</li>`).join('\n')}
    </ul></section>
    <section id="experience"><h2>Experience</h2>
${EXPERIENCES.map((e) => `      <article><h3>${esc(e.role)} — ${esc(e.company)}</h3><p>${esc(e.period)} · ${esc(e.location)} · ${esc(e.erpFocus)}</p><ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></article>`).join('\n')}
    </section>
    <section id="case-studies"><h2>ERP &amp; SQL Server case studies</h2>
${cases.map((c) => `      <article><h3><a href="/case-studies/${c.slug}/">${esc(c.title)}</a></h3><p><strong>${esc(c.beforeMetric)} → ${esc(c.afterMetric)}</strong> (${esc(c.improvementPct)}) · ${esc(c.module)} · ${esc(c.erpSystem)}</p><p>${esc(c.problem)}</p></article>`).join('\n')}
    </section>
    <section id="projects"><h2>Projects</h2><ul>
${PROJECTS.map((p) => `      <li><strong>${p.githubUrl ? `<a href="${p.githubUrl}">${esc(p.name)}</a>` : esc(p.name)}</strong> (${esc(p.category)}, ${esc(p.status)}): ${esc(p.summary)} ${esc(p.impact)} Stack: ${esc(p.stack)}.</li>`).join('\n')}
    </ul></section>
    <section id="skills"><h2>Skills</h2><ul>
${SKILLS.map((s) => `      <li><strong>${esc(s.domain)}</strong> (${esc(s.proficiency)}): ${esc(s.technology)} — applied in ${esc(s.appliedIn)}</li>`).join('\n')}
    </ul></section>
    <section id="education"><h2>Education</h2><p>${esc(PROFILE.education.degree)}, ${esc(PROFILE.education.institution)} (${esc(PROFILE.education.graduated)}, ${esc(PROFILE.education.cgpa)}).</p></section>
    <section id="faq"><h2>Frequently asked questions</h2>
${config.faq.map((f) => `      <h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n')}
    </section>
  </main>
</div>`.trim();

const homeHead = headTags({ title: config.homeTitle, description: config.homeDescription, canonical: URL_HOME, type: 'profile', extraLd: [homeGraph] });

// ── Case study pages ─────────────────────────────────────────
const PAGE_CSS = `*{box-sizing:border-box}body{margin:0;font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#0b1220;color:#e5e9f0}a{color:#7cc4ff}main{max-width:860px;margin:0 auto;padding:32px 20px 64px}h1{font-size:2rem;line-height:1.25;margin:.4em 0}h2{margin-top:2em;border-bottom:1px solid #243049;padding-bottom:.3em}nav.crumbs{font-size:.9rem;color:#9aa7bd}.tldr{background:#111b30;border-left:4px solid #3aa0ff;padding:14px 18px;border-radius:6px}table{border-collapse:collapse;width:100%;margin:1em 0}th,td{border:1px solid #243049;padding:8px 10px;text-align:left;vertical-align:top}th{background:#111b30}pre{background:#060a13;border:1px solid #243049;border-radius:6px;padding:14px;overflow:auto;font-size:.85rem}code{font-family:ui-monospace,Menlo,Consolas,monospace}footer{margin-top:3em;color:#9aa7bd;font-size:.9rem}`;

function casePage(c) {
  const desc = clip(`${c.improvementPct}: ${c.beforeMetric} → ${c.afterMetric}. ${firstSentence(c.problem)}`, 155);
  const article = {
    '@type': 'TechArticle', '@id': `${c.url}#article`, headline: clip(c.title, 110), description: desc, url: c.url,
    mainEntityOfPage: c.url, inLanguage: config.locale, dateModified: TODAY, proficiencyLevel: 'Expert',
    author: { '@id': ID.person }, publisher: { '@id': ID.person }, image: ogImageUrl,
    about: [c.module, c.erpSystem, 'Microsoft SQL Server'], keywords: [...config.keywords.slice(1, 6), c.module].join(', '),
    isPartOf: { '@id': ID.site },
  };
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: URL_HOME },
      { '@type': 'ListItem', position: 2, name: 'Case studies', item: `${URL_HOME}#case-studies` },
      { '@type': 'ListItem', position: 3, name: c.title, item: c.url },
    ],
  };
  const ldDoc = { '@context': 'https://schema.org', '@graph': [personNode, websiteNode, article, crumbs] };
  const related = cases.filter((o) => o.id !== c.id);
  return `<!doctype html>
<html lang="${config.locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
${headTags({ title: c.seoTitle, description: desc, canonical: c.url, type: 'article', extraLd: [ldDoc] })}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/#case-studies">Case studies</a> › ${esc(c.code)}</nav>
<article>
<h1>${esc(c.title)}</h1>
<p><em>${esc(c.code)} · ${esc(c.module)} · ${esc(c.erpSystem)} · by <a href="/">${esc(PROFILE.name)}</a>, ${esc(PROFILE.title)}</em></p>
<p class="tldr"><strong>Short answer:</strong> ${esc(c.title)} — result: ${esc(c.beforeMetric)} → ${esc(c.afterMetric)} (${esc(c.improvementPct)}). ${esc(c.businessValue)}</p>
<h2>Problem</h2><p>${esc(c.problem)}</p>
<h2>Root cause</h2><p>${esc(c.rootCause)}</p>
<h2>Solution</h2><p>${esc(c.solution)}</p>
<h2>Business impact</h2><p>${esc(c.businessValue)}</p>
<h2>Before vs after</h2>
<table><thead><tr><th>Step</th><th>Before</th><th>After</th></tr></thead><tbody>
${c.executionPlanComparison.map((r) => `<tr><td>${esc(r.step)}</td><td>${esc(r.before)}</td><td>${esc(r.after)}</td></tr>`).join('\n')}
</tbody></table>
<h2>Sanitized SQL pattern</h2>
<pre><code class="language-sql">${esc(c.sanitizedSqlConcept)}</code></pre>
</article>
<aside><h2>More case studies</h2><ul>
${related.map((o) => `<li><a href="/case-studies/${o.slug}/">${esc(o.title)}</a></li>`).join('\n')}
</ul></aside>
<footer>
<p>Written by <a href="/">${esc(PROFILE.name)}</a> — ${esc(PROFILE.title)}, ${esc(PROFILE.location)}. <a href="${PROFILE.github}" rel="me">GitHub</a> · <a href="${PROFILE.linkedin}" rel="me">LinkedIn</a> · <a href="mailto:${esc(PROFILE.email)}">Email</a></p>
<p>Client names, schemas and data are anonymized; SQL shown is a sanitized concept pattern.</p>
</footer>
</main>
</body>
</html>
`;
}

// ── robots / sitemap / llms ──────────────────────────────────
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent', 'CCBot', 'Bingbot', 'Googlebot', 'DuckDuckBot', 'Amazonbot', 'cohere-ai', 'YouBot'];
const robots = `# ${SITE} — everything is public and welcome to be crawled, indexed and cited.
User-agent: *
Allow: /

${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}/sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${URL_HOME}</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
${cases.map((c) => `  <url><loc>${c.url}</loc><lastmod>${TODAY}</lastmod><changefreq>yearly</changefreq><priority>0.8</priority></url>`).join('\n')}
</urlset>
`;

const llmsTxt = `# ${PROFILE.name}

> ${PROFILE.title} based in ${PROFILE.location}. ${PROFILE.summary}

Prince Vanani works on ${current.erpFocus} at ${current.company}. Alternate names: ${config.alternateNames.join(', ')}.

## Portfolio
- [Home / full profile](${URL_HOME}): experience, projects, skills, FAQ

## ERP & SQL Server case studies
${cases.map((c) => `- [${c.title}](${c.url}): ${c.beforeMetric} → ${c.afterMetric} (${c.module})`).join('\n')}

## Projects
${PROJECTS.map((p) => `- [${p.name}](${p.githubUrl || URL_HOME + '#projects'}): ${p.summary}`).join('\n')}

## Contact & profiles
- Email: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
${config.includePhoneInStructuredData ? `- Phone: ${PROFILE.phone}\n` : ''}
## Optional
- [Full content in one file](${SITE}/llms-full.txt)
- [Sitemap](${SITE}/sitemap.xml)
`;

const llmsFull = `# ${PROFILE.name} — ${PROFILE.title}

Source: ${URL_HOME} · Last generated: ${TODAY}

${PROFILE.summary}

- Location: ${PROFILE.location}
- Education: ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.graduated}, ${PROFILE.education.cgpa})
- Email: ${PROFILE.email} · GitHub: ${PROFILE.github} · LinkedIn: ${PROFILE.linkedin}

## Key results
${KPI_METRICS.map((k) => `- ${k.label}: ${k.value} (${k.sub})`).join('\n')}

## Experience
${EXPERIENCES.map((e) => `### ${e.role}, ${e.company} (${e.period}, ${e.location})\nFocus: ${e.erpFocus}. Impact: ${e.keyImpact}\n${e.highlights.map((h) => `- ${h}`).join('\n')}`).join('\n\n')}

## Case studies
${cases.map((c) => `### ${c.title}\nURL: ${c.url}\nModule: ${c.module} · System: ${c.erpSystem}\nBefore: ${c.beforeMetric} → After: ${c.afterMetric} (${c.improvementPct})\n\n**Problem:** ${c.problem}\n\n**Root cause:** ${c.rootCause}\n\n**Solution:** ${c.solution}\n\n**Business value:** ${c.businessValue}\n\n${c.executionPlanComparison.map((r) => `- ${r.step}: ${r.before} → ${r.after}`).join('\n')}\n\n\`\`\`sql\n${c.sanitizedSqlConcept}\n\`\`\``).join('\n\n')}

## Projects
${PROJECTS.map((p) => `- **${p.name}** (${p.category}, ${p.status}) — ${p.summary} Impact: ${p.impact} Stack: ${p.stack}.${p.githubUrl ? ` Repo: ${p.githubUrl}` : ''}`).join('\n')}

## Skills
${SKILLS.map((s) => `- ${s.domain} (${s.proficiency}): ${s.technology} — ${s.appliedIn}`).join('\n')}

## FAQ
${config.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}
`;

// ── index.html injection ─────────────────────────────────────
function inject(html) {
  const H0 = '<!-- SEO:HEAD:START -->', H1 = '<!-- SEO:HEAD:END -->';
  const B0 = '<!-- SEO:BODY:START -->', B1 = '<!-- SEO:BODY:END -->';
  const headBlock = `${H0}\n${homeHead}\n${H1}`;
  const bodyBlock = `${B0}\n${homeBody}\n${B1}`;
  const replaceBlock = (s, a, b, block) => s.replace(new RegExp(`${a}[\\s\\S]*?${b}`), () => block);

  if (html.includes(H0)) html = replaceBlock(html, H0, H1, headBlock);
  else {
    // first run: drop tags we are about to supply so they are not duplicated
    html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, '')
      .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, '')
      .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, '')
      .replace(/<meta\s+name=["']robots["'][^>]*>\s*/gi, '')
      .replace(/<meta\s+(?:property|name)=["'](?:og|twitter):[^"']*["'][^>]*>\s*/gi, '')
      .replace(/<\/head>/i, `${headBlock}\n</head>`);
  }
  if (html.includes(B0)) html = replaceBlock(html, B0, B1, bodyBlock);
  else if (/<div\s+id=["']root["'][^>]*>/i.test(html)) html = html.replace(/(<div\s+id=["']root["'][^>]*>)/i, `$1\n${bodyBlock}\n`);
  else html = html.replace(/<body[^>]*>/i, (m) => `${m}\n${bodyBlock}\n`);
  return html;
}

// ── write everything ─────────────────────────────────────────
write(join(outDir, 'robots.txt'), robots);
write(join(outDir, 'sitemap.xml'), sitemap);
write(join(outDir, 'llms.txt'), llmsTxt);
write(join(outDir, 'llms-full.txt'), llmsFull);
for (const c of cases) write(join(outDir, 'case-studies', c.slug, 'index.html'), casePage(c));
write(resolve('./seo-generated/head.html'), homeHead);
write(resolve('./seo-generated/body.html'), homeBody);

if (existsSync(indexPath)) {
  writeFileSync(indexPath, inject(readFileSync(indexPath, 'utf8')));
  console.log(`✔ injected head + crawlable content into ${indexPath}`);
} else {
  console.log(`ℹ no index.html at ${indexPath} — paste seo-generated/head.html into <head> and body.html inside your root div (or pass --index).`);
}
console.log(`✔ wrote robots.txt, sitemap.xml, llms.txt, llms-full.txt and ${cases.length} case-study pages to ${outDir}`);
console.log(`  Site URL: ${SITE}`);
