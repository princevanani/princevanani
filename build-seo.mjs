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
 *   <index.html>  head tags + JSON-LD + crawlable body content injected outside the React mount point
 *   ./seo-generated/head.html, body.html   (same fragments, if you prefer to paste manually)
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import config from './seo.config.mjs';

// ── CLI ──────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const dataPath = resolve(arg('data', './src/data/portfolioData.ts'));
const outDir = resolve(arg('out', './public'));
const indexPath = resolve(arg('index', './index.html'));
const SITE = (process.env.SITE_URL || config.siteUrl).replace(/\/+$/, '');
const BASE_PATH = (() => {
  try {
    return new URL(SITE).pathname.replace(/\/+$/, '');
  } catch {
    return '';
  }
})();
const route = (p = '/') => `${BASE_PATH}${p.startsWith('/') ? p : `/${p}`}`;
const TODAY = new Date().toISOString().slice(0, 10);

if (/YOUR-DOMAIN/i.test(SITE)) {
  console.warn('\n⚠  siteUrl is still the placeholder. Set it in seo.config.mjs or run with SITE_URL=https://princevanani.github.io/princevanani\n');
}

let data;
try {
  data = await import(pathToFileURL(dataPath).href);
} catch (e) {
  console.error(`Could not import ${dataPath}.\nNode must support TypeScript type-stripping (Node ≥ 22.18) or run: npx tsx build-seo.mjs\n`, e.message);
  process.exit(1);
}
const { PROFILE, EXPERIENCES, CASE_STUDIES, PROJECTS, SKILLS, KPI_METRICS, ABOUT, GUIDES = [] } = data;

// ── helpers ──────────────────────────────────────────────────
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const firstSentence = (s = '') => (s.match(/^.*?[.!?](?:\s|$)/) || [s])[0].trim();
const write = (p, c) => { mkdirSync(resolve(p, '..'), { recursive: true }); writeFileSync(p, c); };

function requireDate(value, field) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`${field} must have an explicit date in YYYY-MM-DD format. Received: ${value}`);
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error(`${field} contains an invalid calendar date: ${value}`);
  }

  return value;
}

function optionalDate(value, field) {
  return value ? requireDate(value, field) : undefined;
}

function validateDateOrder(publishedDate, lastModified, field) {
  if (publishedDate && publishedDate > lastModified) {
    throw new Error(
      `${field}: publishedDate cannot be later than lastModified.`
    );
  }
}
const URL_HOME = `${SITE}/`;
const ID = { person: `${SITE}/#person`, site: `${SITE}/#website`, profile: `${SITE}/#profilepage` };
const ogImageUrl = `${SITE}${config.ogImage}`;
const current = EXPERIENCES.find((e) => e.isCurrent) || EXPERIENCES[0];
const [instName, instCity] = (() => {
  const i = PROFILE.education.institution.lastIndexOf(',');
  return i > 0 ? [PROFILE.education.institution.slice(0, i).trim(), PROFILE.education.institution.slice(i + 1).trim()] : [PROFILE.education.institution, ''];
})();

const MONTHS = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };

const cases = CASE_STUDIES.map((cs) => {
  const c = config.caseStudies?.[cs.id] || {};
  const slug = c.slug || slugify(cs.title);

  const lastModified = requireDate(
    cs.lastModified,
    `CASE_STUDIES.${cs.id}.lastModified`
  );

  const publishedDate = optionalDate(
    cs.publishedDate,
    `CASE_STUDIES.${cs.id}.publishedDate`
  );

  validateDateOrder(
    publishedDate,
    lastModified,
    `CASE_STUDIES.${cs.id}`
  );

  return {
    ...cs,
    slug,
    url: `${SITE}/case-studies/${slug}/`,
    seoTitle: c.title || `${clip(cs.title, 50)} | ${PROFILE.name}`,
    lastModified,
    publishedDate,
  };
});

// Use as CASE_STUDIES[].employer for work built on your own, not for an employer.
const INDEPENDENT = 'Independent project';
const deliveredLabel = (c) => (c.employer === INDEPENDENT ? 'Built as' : 'Delivered at');
// 'May 2025 – Aug 2026' -> '2025-05/2026-08'; 'Aug 2026 – Present' -> '2026-08/<today's month>'
const isoPeriod = (p) => {
  const m = [...(p || '').matchAll(/([A-Z][a-z]{2})\s+(\d{4})/g)];
  if (!m.length) return undefined;
  const a = `${m[0][2]}-${MONTHS[m[0][1]]}`;
  if (m.length === 1 && !/Present|[–-]/.test(p)) return a; // single month, e.g. 'May 2026'
  return `${a}/${m[1] ? `${m[1][2]}-${MONTHS[m[1][1]]}` : TODAY.slice(0, 7)}`;
};

const HOME_DATE = requireDate(PROFILE.lastModified, 'PROFILE.lastModified');
const ABOUT_DATE = requireDate(ABOUT.lastModified, 'ABOUT.lastModified');

const HOME_PUBLISHED_DATE = optionalDate(
  PROFILE.publishedDate,
  'PROFILE.publishedDate'
);

const ABOUT_PUBLISHED_DATE = optionalDate(
  ABOUT.publishedDate,
  'ABOUT.publishedDate'
);

validateDateOrder(
  HOME_PUBLISHED_DATE,
  HOME_DATE,
  'PROFILE'
);

validateDateOrder(
  ABOUT_PUBLISHED_DATE,
  ABOUT_DATE,
  'ABOUT'
);

const guides = GUIDES.map((g) => {
  const lastModified = requireDate(
    g.lastModified,
    `GUIDES.${g.id}.lastModified`
  );

  const publishedDate = optionalDate(
    g.publishedDate,
    `GUIDES.${g.id}.publishedDate`
  );

  validateDateOrder(
    publishedDate,
    lastModified,
    `GUIDES.${g.id}`
  );

  const slug = g.slug || slugify(g.title);

  return {
    ...g,
    slug,
    url: `${SITE}/guides/${slug}/`,
    seoTitle:
      config.guides?.[g.id]?.title ||
      `${clip(g.title, 42)} | ${PROFILE.name}`,
    lastModified,
    publishedDate,
  };
});

// Project detail pages: one per PROJECTS[] entry. No pseudo-dates are generated for them.
const projects = PROJECTS.map((p) => {
  const slug = p.slug || slugify(p.name);
  return { ...p, slug, url: `${SITE}/projects/${slug}/`, seoTitle: config.projects?.[p.id]?.title || `${clip(p.name, 42)} | ${PROFILE.name}` };
});
const APP_CATEGORY = { 'ERP & Finance': 'BusinessApplication', 'DBA & Automation': 'DeveloperApplication', 'AI & Productivity': 'UtilitiesApplication', 'Industrial & IoT': 'BusinessApplication' };

// FAQ = intro entries + one entry per case study (question/summary fields) + outro entries.
// Case-study answers come from portfolio.ts so the numbers can never drift out of sync.
const faqItems = [
  ...(config.faqIntro || []),
  ...cases.filter((c) => c.question && c.summary).map((c) => ({ q: c.question, a: c.summary })),
  ...guides.filter((g) => g.question && g.summary).map((g) => ({ q: g.question, a: g.summary })),
  ...(config.faqOutro || []),
];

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
    name: 'Database Developer',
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
  ...(HOME_PUBLISHED_DATE ? { datePublished: HOME_PUBLISHED_DATE } : {}),
  dateModified: HOME_DATE,
  inLanguage: config.locale,
  about: { '@id': ID.person },
};

const faqNode = {
  '@type': 'FAQPage', '@id': `${SITE}/#faq`, url: `${SITE}/#faq`, isPartOf: { '@id': ID.site },
  mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const caseListNode = {
  '@type': 'ItemList', '@id': `${SITE}/#case-studies`, name: `${PROFILE.name} — ERP & SQL Server case studies`,
  itemListElement: cases.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: c.url, name: c.title })),
};

const projectNodes = projects.map((p) => ({
  '@type': p.githubUrl ? ['SoftwareApplication', 'SoftwareSourceCode'] : 'SoftwareApplication',
  '@id': `${p.url}#software`, name: p.name, description: p.overview || p.summary, url: p.url,
  applicationCategory: APP_CATEGORY[p.category] || 'BusinessApplication', author: { '@id': ID.person },
  ...(p.githubUrl ? { codeRepository: p.githubUrl, sameAs: p.githubUrl } : {}),
}));

const homeGraph = { '@context': 'https://schema.org', '@graph': [personNode, websiteNode, profilePageNode, faqNode, caseListNode, ...projectNodes] };

// ── shared <head> builder ────────────────────────────────────
function headTags({
  title,
  description,
  canonical,
  type = 'website',
  extraLd = [],
  published,
  modified,
}) {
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
    ...(type === 'article' ? [`<meta property="article:author" content="${PROFILE.linkedin}" />`, ...(modified ? [`<meta property="article:modified_time" content="${modified}" />`] : []), ...(published ? [`<meta property="article:published_time" content="${published}" />`] : [])] : []),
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
    <section id="about"><h2>About ${esc(PROFILE.name)}</h2>
      <p><strong>${esc(ABOUT.headline)}</strong></p>
${ABOUT.paragraphs.map((p) => `      <p>${esc(p)}</p>`).join('\n')}
      <p><a href="${route('/about/')}">Read the full About page</a></p>
    </section>
    <section id="impact"><h2>Key results</h2><ul>
${KPI_METRICS.map((k) => `      <li><strong>${esc(k.label)}:</strong> ${esc(k.value)} — ${esc(k.sub)}</li>`).join('\n')}
    </ul></section>
    <section id="experience"><h2>Experience</h2>
${EXPERIENCES.map((e) => `      <article><h3>${esc(e.role)} — ${esc(e.company)}</h3><p>${esc(e.period)} · ${esc(e.location)} · ${esc(e.erpFocus)}</p><ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></article>`).join('\n')}
    </section>
    <section id="case-studies"><h2>ERP &amp; SQL Server case studies</h2>
${cases.map((c) => `      <article><h3><a href="${route(`/case-studies/${c.slug}/`)}">${esc(c.title)}</a></h3><p><strong>${esc(c.beforeMetric)} → ${esc(c.afterMetric)}</strong> (${esc(c.improvementPct)}) · ${esc(c.module)} · ${esc(c.erpSystem)}${c.employer ? ` · ${esc(c.employer)}${c.period ? `, ${esc(c.period)}` : ''}` : ''}${c.client ? ` · Client: ${esc(c.client)}` : ''}</p><p>${esc(c.problem)}</p></article>`).join('\n')}
    </section>
${guides.length ? `
    <section id="guides">
      <h2>Guides and technical playbooks</h2>
      <ul>
        ${guides.map((g) => `
          <li>
            <strong>${esc(g.title)}</strong>: ${esc(g.summary)}
          </li>`).join('\n')}
      </ul>
      <p><a href="${route('/guides/')}">Explore all guides</a></p>
    </section>
` : ''}    <section id="projects"><h2>Projects</h2><ul>
${projects.map((p) => `      <li><strong><a href="${route(`/projects/${p.slug}/`)}">${esc(p.name)}</a></strong> (${esc(p.category)}, ${esc(p.status)}): ${esc(p.tagline || p.summary)} ${esc(p.impact)} Stack: ${esc(p.stack)}.${p.githubUrl ? ` <a href="${p.githubUrl}">Source</a>.` : ''}</li>`).join('\n')}
    </ul></section>
    <section id="skills"><h2>Skills</h2><ul>
${SKILLS.map((s) => `      <li><strong>${esc(s.domain)}</strong> (${esc(s.proficiency)}): ${esc(s.technology)} — applied in ${esc(s.appliedIn)}</li>`).join('\n')}
    </ul></section>
    <section id="education"><h2>Education</h2><p>${esc(PROFILE.education.degree)}, ${esc(PROFILE.education.institution)} (${esc(PROFILE.education.graduated)}, ${esc(PROFILE.education.cgpa)}).</p></section>
    <section id="faq"><h2>Frequently asked questions</h2>
${faqItems.map((f) => `      <h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n')}
    </section>
  </main>
</div>`.trim();

const homeHead = headTags({ title: config.homeTitle, description: config.homeDescription, canonical: URL_HOME, type: 'profile', extraLd: [homeGraph] });

// ── Case study pages ─────────────────────────────────────────
const siteNav = (here = '') => `<nav class="site" aria-label="Site"><a href="${route('/')}"${here === 'home' ? ' aria-current="page"' : ''}>Home</a> · <a href="${route('/about/')}"${here === 'about' ? ' aria-current="page"' : ''}>About</a> · <a href="${route('/#case-studies')}">Case studies</a> · <a href="${route('/#projects')}">Projects</a> · <a href="${PROFILE.github}" rel="me">GitHub</a> · <a href="${PROFILE.linkedin}" rel="me">LinkedIn</a></nav>`;
const footerHtml = `<footer>
<p>Written by <a href="${route('/about/')}">${esc(PROFILE.name)}</a> — ${esc(PROFILE.title)}, ${esc(PROFILE.location)}. <a href="${PROFILE.github}" rel="me">GitHub</a> · <a href="${PROFILE.linkedin}" rel="me">LinkedIn</a> · <a href="mailto:${esc(PROFILE.email)}">Email</a></p>
<p>Client data, schemas and records are anonymized; SQL shown is a sanitized concept pattern.</p>
</footer>`;
const pageShell = ({
  title,
  description,
  canonical,
  type,
  ld: ldDocs,
  body,
  published,
  modified,
}) => `<!doctype html>
<html lang="${config.locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
${headTags({
  title,
  description,
  canonical,
  type,
  extraLd: ldDocs,
  published,
  modified,
})}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
${body}
${footerHtml}
</main>
</body>
</html>
`;

const PAGE_CSS = `*{box-sizing:border-box}body{margin:0;font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#0b1220;color:#e5e9f0}a{color:#7cc4ff}main{max-width:860px;margin:0 auto;padding:32px 20px 64px}h1{font-size:2rem;line-height:1.25;margin:.4em 0}h2{margin-top:2em;border-bottom:1px solid #243049;padding-bottom:.3em}nav.crumbs{font-size:.9rem;color:#9aa7bd}.tldr{background:#111b30;border-left:4px solid #3aa0ff;padding:14px 18px;border-radius:6px}table{border-collapse:collapse;width:100%;margin:1em 0}th,td{border:1px solid #243049;padding:8px 10px;text-align:left;vertical-align:top}th{background:#111b30}pre{background:#060a13;border:1px solid #243049;border-radius:6px;padding:14px;overflow:auto;font-size:.85rem}code{font-family:ui-monospace,Menlo,Consolas,monospace}footer{margin-top:3em;color:#9aa7bd;font-size:.9rem}nav.site{font-size:.9rem;color:#9aa7bd;margin-bottom:1rem}dl.facts dt{font-weight:600;margin-top:.8em}dl.facts dd{margin:0}`;

function casePage(c) {
  const desc = clip(c.summary ? c.summary.replace(/^Prince Vanani\s+/, '') : `${c.improvementPct}: ${c.beforeMetric} → ${c.afterMetric}. ${firstSentence(c.problem)}`, 155);
  const article = {
    '@type': 'TechArticle', '@id': `${c.url}#article`, headline: clip(c.title, 110), description: desc, url: c.url,
    mainEntityOfPage: c.url, inLanguage: config.locale, ...(c.publishedDate ? { datePublished: c.publishedDate } : {}), dateModified: c.lastModified, proficiencyLevel: 'Expert',
    author: { '@id': ID.person }, publisher: { '@id': ID.person }, image: ogImageUrl,
    about: [c.module, c.erpSystem, ...(c.industry ? [c.industry] : []), 'Microsoft SQL Server'], keywords: [...(c.tools || config.keywords.slice(1, 6)), c.module, ...(c.client ? [c.client] : [])].join(', '),
    ...(c.client ? { mentions: c.client.split(/,\s*/).map((n) => ({ '@type': 'Organization', name: n })) } : {}),
    isPartOf: { '@id': ID.site },
    ...(isoPeriod(c.period) ? { temporalCoverage: isoPeriod(c.period) } : {}),
    ...(c.employer && c.employer !== INDEPENDENT ? { sourceOrganization: { '@type': 'Organization', name: c.employer } } : {}),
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
${headTags({
    title: c.seoTitle, description: desc, canonical: c.url, type: 'article', extraLd: [ldDoc], published: c.publishedDate, modified: c.lastModified,
  })}
<style>${PAGE_CSS}</style>
</head>
<body>
<main>
${siteNav()}
<nav class="crumbs" aria-label="Breadcrumb"><a href="${route('/')}">Home</a> › <a href="${route('/#case-studies')}">Case studies</a> › ${esc(c.code)}</nav>
<article>
<h1>${esc(c.title)}</h1>
<p><em>${esc(c.code)} · ${esc(c.module)} · ${esc(c.erpSystem)} · by <a href="${route('/about/')}">${esc(PROFILE.name)}</a>, ${esc(PROFILE.title)}</em></p>
${c.employer ? `<p><strong>${deliveredLabel(c)}:</strong> ${esc(c.employer)}${c.period ? ` · ${esc(c.period)}` : ''}${c.client ? ` · <strong>Client:</strong> ${esc(c.client)}` : ''}</p>` : ''}
${c.question ? `<h2>${esc(c.question)}</h2>` : ''}
<p class="tldr"><strong>Short answer:</strong> ${esc(c.summary || `${c.title} — result: ${c.beforeMetric} → ${c.afterMetric} (${c.improvementPct}). ${c.businessValue}`)}</p>
${c.industry || c.tools ? `<p><strong>Industry:</strong> ${esc(c.industry || '')}${c.tools ? ` · <strong>Techniques:</strong> ${esc(c.tools.join(', '))}` : ''}</p>` : ''}
<h2>Problem</h2><p>${esc(c.problem)}</p>
<h2>Root cause</h2><p>${esc(c.rootCause)}</p>
<h2>Solution</h2><p>${esc(c.solution)}</p>
<h2>Business impact</h2><p>${esc(c.businessValue)}</p>
<h2>Before vs after</h2>
<table><thead><tr><th>Step</th><th>Before</th><th>After</th></tr></thead><tbody>
${c.executionPlanComparison.map((r) => `<tr><td>${esc(r.step)}</td><td>${esc(r.before)}</td><td>${esc(r.after)}</td></tr>`).join('\n')}
</tbody></table>
${c.sanitizedSqlConcept ? `<h2>Sanitized SQL pattern</h2>
<pre><code class="language-sql">${esc(c.sanitizedSqlConcept)}</code></pre>` : ''}
</article>
<aside><h2>More case studies</h2><ul>
${related.map((o) => `<li><a href="${route(`/case-studies/${o.slug}/`)}">${esc(o.title)}</a></li>`).join('\n')}
</ul>
${guides.some((g) => g.relatedCaseIds?.includes(c.id))
      ? `<p>Related technical guidance: <a href="${route('/guides/')}">Browse the guides and playbooks</a>.</p>`
      : ''}
<footer>
<p>Written by <a href="${route('/')}">${esc(PROFILE.name)}</a> — ${esc(PROFILE.title)}, ${esc(PROFILE.location)}. <a href="${PROFILE.github}" rel="me">GitHub</a> · <a href="${PROFILE.linkedin}" rel="me">LinkedIn</a> · <a href="mailto:${esc(PROFILE.email)}">Email</a></p>
<p>Client data, schemas and records are anonymized; SQL shown is a sanitized concept pattern.</p>
</footer>
</main>
</body>
</html>
`;
}


// ── About page ───────────────────────────────────────────────
// ── About route: redirect to the main portfolio ──────────────

// ── About page: independent, indexable page ─────────────────
function aboutPage() {
  const aboutUrl = `${SITE}/about/`;
  const description = clip(
    ABOUT.paragraphs.join(' '),
    155
  );

  const aboutNode = {
    '@type': 'AboutPage',
    '@id': `${aboutUrl}#about`,
    url: aboutUrl,
    name: `About ${PROFILE.name}`,
    description,
    isPartOf: { '@id': ID.site },
    mainEntity: { '@id': ID.person },
    inLanguage: config.locale,
    ...(ABOUT_PUBLISHED_DATE
      ? { datePublished: ABOUT_PUBLISHED_DATE }
      : {}),
    dateModified: ABOUT_DATE,
  };

  const body = `
${siteNav('about')}
<nav class="crumbs" aria-label="Breadcrumb">
  <a href="${route('/')}">Home</a> › About
</nav>

<article>
  <h1>${esc(ABOUT.headline)}</h1>

  ${ABOUT.paragraphs.map((p) => `
  <p>${esc(p)}</p>`).join('\n')}

  <h2>Facts at a glance</h2>
  <dl class="facts">
    ${ABOUT.factsAtGlance.map((f) => `
    <dt>${esc(f.label)}</dt>
    <dd>${esc(f.value)}</dd>`).join('\n')}
  </dl>

  <h2>Focus areas</h2>
  <ul>
    ${ABOUT.focusAreas.map((f) => `<li>${esc(f)}</li>`).join('\n')}
  </ul>

  <h2>Industries</h2>
  <ul>
    ${ABOUT.industries.map((i) => `<li>${esc(i)}</li>`).join('\n')}
  </ul>

  ${(ABOUT.clients || []).length ? `
  <h2>Clients and business domains</h2>
  <ul>
    ${ABOUT.clients.map((c) => `<li>${esc(c)}</li>`).join('\n')}
  </ul>` : ''}

  <h2>Professional experience</h2>
  ${EXPERIENCES.map((e) => `
  <section>
    <h3>${esc(e.role)} — ${esc(e.company)}</h3>
    <p>${esc(e.period)} · ${esc(e.location)}</p>
    <p>${esc(e.keyImpact)}</p>
    <ul>
      ${e.highlights.map((h) => `<li>${esc(h)}</li>`).join('\n')}
    </ul>
  </section>`).join('\n')}

  <h2>Key results</h2>
  <ul>
    ${KPI_METRICS.map((k) => `
    <li><strong>${esc(k.label)}:</strong> ${esc(k.value)} — ${esc(k.sub)}</li>`).join('\n')}
  </ul>

  <h2>Explore my work</h2>
  <ul>
    <li><a href="${route('/projects/')}">Projects</a></li>
    <li><a href="${route('/case-studies/')}">ERP and SQL Server case studies</a></li>
    <li><a href="${route('/guides/')}">Technical guides</a></li>
    <li><a href="${route('/recruiter/')}">Recruiter view and resume</a></li>
  </ul>
</article>
`;

  return pageShell({
    title: config.aboutTitle || `About ${PROFILE.name} | ${PROFILE.title}`,
    description,
    canonical: aboutUrl,
    type: 'profile',
    modified: ABOUT_DATE,
    published: ABOUT_PUBLISHED_DATE,
    ld: [{
      '@context': 'https://schema.org',
      '@graph': [personNode, websiteNode, aboutNode],
    }],
    body,
  });
}

// ── Guide pages ──────────────────────────────────────────────

function guidePage(g) {
  const desc = clip(g.summary, 155);

  const howto = {
    '@type': 'HowTo',
    '@id': `${g.url}#howto`,
    name: g.title,
    description: g.summary,
    step: g.steps.map((st, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: st.name,
      text: st.detail,
    })),
  };

  const article = {
    '@type': 'TechArticle',
    '@id': `${g.url}#article`,
    headline: clip(g.title, 110),
    description: desc,
    url: g.url,
    mainEntityOfPage: g.url,
    inLanguage: config.locale,
    ...(g.publishedDate ? { datePublished: g.publishedDate } : {}),
    dateModified: g.lastModified,
    proficiencyLevel: 'Expert',
    author: { '@id': ID.person },
    publisher: { '@id': ID.person },
    image: ogImageUrl,
    isPartOf: { '@id': ID.site },
    about: ['Microsoft SQL Server', 'Stored procedure optimization'],
  };

  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: URL_HOME },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${SITE}/guides/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: g.title,
        item: g.url,
      },
    ],
  };

  return headTags({
    title: g.seoTitle,
    description: desc,
    canonical: g.url,
    type: 'article',
    published: g.publishedDate,
    modified: g.lastModified,
    extraLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [personNode, websiteNode, article, howto, crumbs],
      },
    ],
  });
}



function guideSpaPage(g, appHtml) {
  const headStart = '<!-- SEO:HEAD:START -->';
  const headEnd = '<!-- SEO:HEAD:END -->';

  if (!appHtml.includes(headStart) || !appHtml.includes(headEnd)) {
    throw new Error(
      `SEO head markers are missing. Cannot generate guide page: ${g.slug}`
    );
  }

  const guideHead = `${headStart}
${guidePage(g)}
${headEnd}`;

  let html = appHtml.replace(
    /<!-- SEO:HEAD:START -->[\s\S]*?<!-- SEO:HEAD:END -->/,
    guideHead
  );

  // Remove homepage-only crawlable content.
  html = html.replace(
    /<!-- SEO:BODY:START -->[\s\S]*?<!-- SEO:BODY:END -->\s*/,
    ''
  );

  return html;
}




// ── Project detail pages ─────────────────────────────────────
function projectPage(p) {
  const desc = clip(p.overview || p.summary, 155);
  const software = {
    '@type': p.githubUrl ? ['SoftwareApplication', 'SoftwareSourceCode'] : 'SoftwareApplication',
    '@id': `${p.url}#software`, name: p.name, description: p.overview || p.summary, url: p.url, mainEntityOfPage: p.url,
    applicationCategory: APP_CATEGORY[p.category] || 'BusinessApplication', inLanguage: config.locale,
    author: { '@id': ID.person }, creator: { '@id': ID.person }, image: ogImageUrl, isPartOf: { '@id': ID.site },
    keywords: [p.category, ...p.stack.split(/,\s*|\s\/\s/).map((x) => x.trim()).filter(Boolean)].join(', '),
    ...(p.features?.length ? { featureList: p.features } : {}),
    ...(p.githubUrl ? { codeRepository: p.githubUrl, sameAs: p.githubUrl } : {}),
    ...(isoPeriod(p.period) ? { temporalCoverage: isoPeriod(p.period) } : {}),
    ...(p.builtAt && p.builtAt !== INDEPENDENT ? { sourceOrganization: { '@type': 'Organization', name: p.builtAt } } : {}),
    ...(p.clients?.length ? { mentions: p.clients.map((n) => ({ '@type': 'Organization', name: n })) } : {}),
  };
  const crumbs = {
    '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: URL_HOME },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${URL_HOME}#projects` },
      { '@type': 'ListItem', position: 3, name: p.name, item: p.url },
    ]
  };
  const related = cases.filter((c) => p.relatedCaseIds?.includes(c.id));
  const others = projects.filter((o) => o.id !== p.id);
  return pageShell({
    title: p.seoTitle, description: desc, canonical: p.url, type: 'article',
    ld: [{ '@context': 'https://schema.org', '@graph': [personNode, websiteNode, software, crumbs] }],
    body: `${siteNav()}
<nav class="crumbs" aria-label="Breadcrumb"><a href="${route('/')}">Home</a> › <a href="${route('/#projects')}">Projects</a> › ${esc(p.name)}</nav>
<article>
<h1>${esc(p.name)}</h1>
<p><em>${esc(p.category)} · ${esc(p.status)} · by <a href="${route('/about/')}">${esc(PROFILE.name)}</a>, ${esc(PROFILE.title)}</em></p>
${p.builtAt ? `<p><strong>${p.builtAt === INDEPENDENT ? 'Built as' : 'Built at'}:</strong> ${esc(p.builtAt)}${p.period ? ` · ${esc(p.period)}` : ''}</p>` : ''}
${p.tagline ? `<h2>${esc(p.tagline)}</h2>` : ''}
<p class="tldr"><strong>Overview:</strong> ${esc(p.overview || p.summary)}</p>
${p.problem ? `<h2>Problem it solves</h2><p>${esc(p.problem)}</p>` : ''}
${p.audience ? `<h2>Who it is for</h2><p>${esc(p.audience)}</p>` : ''}
${p.features?.length ? `<h2>Key features</h2><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
${p.outcomes?.length ? `<h2>Outcomes</h2><ul>${p.outcomes.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
<h2>Tech stack</h2><p>${esc(p.stack)}</p>
${p.clients?.length ? `<p><strong>Clients:</strong> ${esc(p.clients.join(', '))}</p>` : ''}
${p.githubUrl ? `<p><a href="${p.githubUrl}" rel="me">View the source on GitHub</a></p>` : ''}
${related.length ? `<h2>Related case studies</h2><ul>${related.map((c) => `<li><a href="${route(`/case-studies/${c.slug}/`)}">${esc(c.title)}</a>: ${esc(c.beforeMetric)} → ${esc(c.afterMetric)}</li>`).join('')}</ul>` : ''}
</article>
<aside><h2>More projects</h2><ul>
${others.map((o) => `<li><a href="${route(`/projects/${o.slug}/`)}">${esc(o.name)}</a></li>`).join('\n')}
</ul></aside>`,
  });
}

// ── robots / sitemap / llms ──────────────────────────────────
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent', 'CCBot', 'Bingbot', 'Googlebot', 'DuckDuckBot', 'Amazonbot', 'cohere-ai', 'YouBot'];
const robots = `# ${SITE} — everything is public and welcome to be crawled, indexed and cited.
User-agent: *
Allow: /

${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}/sitemap.xml
`;

const GUIDES_DATE = guides.reduce(
  (latest, g) => g.lastModified > latest ? g.lastModified : latest,
  HOME_DATE
);


const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${URL_HOME}</loc>
    <lastmod>${HOME_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE}/about/</loc>
    <lastmod>${ABOUT_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${SITE}/guides/</loc>
    <lastmod>${GUIDES_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  ${guides.map((g) => `  <url>
    <loc>${g.url}</loc>
    <lastmod>${g.lastModified}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n')}
${cases.map((c) => `  <url>
    <loc>${c.url}</loc>
    <lastmod>${c.lastModified}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n')}
${projects.map((p) => `  <url>
    <loc>${p.url}</loc>
    <changefreq>yearly</changefreq>
    <priority>0.7</priority>
  </url>`).join('\n')}
</urlset>
`;


const llmsTxt = `# ${PROFILE.name}

> ${PROFILE.shortBio || `${PROFILE.title} based in ${PROFILE.location}.`}

${PROFILE.summary}

Prince Vanani works as ${current.role} at ${current.company}. Alternate names: ${config.alternateNames.join(', ')}.

## Portfolio
- [Home / full profile](${URL_HOME}): experience, projects, skills, FAQ
- [About Prince Vanani](${SITE}/about/): bio, facts at a glance, focus areas, industries

## ERP & SQL Server case studies
${cases.map((c) => `- [${c.title}](${c.url}): ${c.beforeMetric} → ${c.afterMetric} (${c.module}${c.employer ? `; ${c.employer}${c.period ? `, ${c.period}` : ''}` : ''}${c.client ? `; client: ${c.client}` : ''})`).join('\n')}

## Guides
Browse the technical guides and playbooks:
${SITE}/guides/

${guides.map((g) => `- ${g.title}: ${g.summary}`).join('\n')}

## Projects
${projects.map((p) => `- [${p.name}](${p.url}): ${p.tagline || p.summary}`).join('\n')}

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

## About
${ABOUT.paragraphs.join('\n\n')}

${ABOUT.factsAtGlance.map((f) => `- ${f.label}: ${f.value}`).join('\n')}

Focus areas: ${ABOUT.focusAreas.join('; ')}.
Industries: ${ABOUT.industries.join('; ')}.
${(ABOUT.clients || []).length ? `Clients worked with: ${ABOUT.clients.join(', ')}.` : ''}

## Key results
${KPI_METRICS.map((k) => `- ${k.label}: ${k.value} (${k.sub})`).join('\n')}

## Experience
${EXPERIENCES.map((e) => `### ${e.role}, ${e.company} (${e.period}, ${e.location})\nFocus: ${e.erpFocus}. Impact: ${e.keyImpact}\n${e.highlights.map((h) => `- ${h}`).join('\n')}`).join('\n\n')}

## Case studies
${cases.map((c) => `### ${c.title}\nURL: ${c.url}\n${c.employer ? `${deliveredLabel(c)}: ${c.employer}${c.period ? ` (${c.period})` : ''}\n` : ''}${c.client ? `Client: ${c.client}\n` : ''}Module: ${c.module} · System: ${c.erpSystem}\nBefore: ${c.beforeMetric} → After: ${c.afterMetric} (${c.improvementPct})\n\n**Problem:** ${c.problem}\n\n**Root cause:** ${c.rootCause}\n\n**Solution:** ${c.solution}\n\n**Business value:** ${c.businessValue}\n\n${c.executionPlanComparison.map((r) => `- ${r.step}: ${r.before} → ${r.after}`).join('\n')}${c.sanitizedSqlConcept ? `\n\n\`\`\`sql\n${c.sanitizedSqlConcept}\n\`\`\`` : ''}`).join('\n\n')}

## Guides
${guides.map((g) => `### ${g.title}\nQuestion: ${g.question}\n${g.summary}\n${g.steps.map((st, i) => `${i + 1}. ${st.name}: ${st.detail}`).join('\n')}`).join('\n\n')}

## Projects
${projects.map((p) => `### ${p.name}\nURL: ${p.url}\n${p.category} · ${p.status}${p.builtAt ? ` · ${p.builtAt === INDEPENDENT ? 'Independent project' : p.builtAt}${p.period ? ` (${p.period})` : ''}` : ''}\n${p.overview || p.summary}\n${p.problem ? `Problem: ${p.problem}\n` : ''}${p.audience ? `Who it is for: ${p.audience}\n` : ''}${p.features?.length ? `Features:\n${p.features.map((f) => `- ${f}`).join('\n')}\n` : ''}${p.outcomes?.length ? `Outcomes:\n${p.outcomes.map((f) => `- ${f}`).join('\n')}\n` : ''}Impact: ${p.impact} Stack: ${p.stack}.${p.githubUrl ? ` Repo: ${p.githubUrl}` : ''}`).join('\n\n')}

## Skills
${SKILLS.map((s) => `- ${s.domain} (${s.proficiency}): ${s.technology} — ${s.appliedIn}`).join('\n')}

## FAQ
${faqItems.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}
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
  else if (/<div\s+id=["']root["'][^>]*>/i.test(html)) {
    html = html.replace(
      /(<div\s+id=["']root["'][^>]*>)/i,
      `${bodyBlock}\n$1`
    );
  }
  else html = html.replace(/<body[^>]*>/i, (m) => `${m}\n${bodyBlock}\n`);
  return html;
}

// ── write everything ─────────────────────────────────────────
write(join(outDir, 'robots.txt'), robots);
write(join(outDir, 'sitemap.xml'), sitemap);
write(join(outDir, 'llms.txt'), llmsTxt);
write(join(outDir, 'llms-full.txt'), llmsFull);
for (const c of cases) write(join(outDir, 'case-studies', c.slug, 'index.html'), casePage(c));
write(join(outDir, 'about', 'index.html'), aboutPage());



if (argv.includes('--guide-spa')) {
  if (!existsSync(indexPath)) {
    throw new Error(`Built application HTML not found: ${indexPath}`);
  }

  const guideAppHtml = inject(readFileSync(indexPath, 'utf8'));

  for (const g of guides) {
    write(
      join(outDir, 'guides', g.slug, 'index.html'),
      guideSpaPage(g, guideAppHtml)
    );
  }

  console.log(`✔ generated ${guides.length} React-based guide pages`);
}



for (const p of projects) write(join(outDir, 'projects', p.slug, 'index.html'), projectPage(p));
write(resolve('./seo-generated/head.html'), homeHead);
write(resolve('./seo-generated/body.html'), homeBody);

if (existsSync(indexPath)) {
  writeFileSync(indexPath, inject(readFileSync(indexPath, 'utf8')));
  console.log(`✔ injected head + crawlable content into ${indexPath}`);
} else {
  console.log(`ℹ no index.html at ${indexPath} — paste seo-generated/head.html into <head> and body.html outside the React mount point (or pass --index).`);
}
console.log(
  `✔ wrote robots.txt, sitemap.xml, llms.txt, llms-full.txt, ` +
  `${cases.length} case-study pages, ${guides.length} guide pages, ` +
  `${projects.length} project pages and the About page to ${outDir}`
);
console.log(`  Site URL: ${SITE}`);