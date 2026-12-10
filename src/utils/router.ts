
import { CASE_STUDIES, GUIDES, PROJECTS } from '../data/portfolioData';
import seoConfig from '../../seo.config.mjs';
import { WorkspaceTab } from '../components/ObjectExplorer';

export interface RouteMatch {
  mode: 'studio' | 'recruiter' | 'about';
  tab: WorkspaceTab;
  nodeId: string;
  caseId?: string;
  projectId?: number;
  guideId?: string;
  requestedPath?: string;
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

function decodeToken(token: string): string {
  try {
    return decodeURIComponent(token).trim().toLowerCase();
  } catch {
    return '';
  }
}

export function findCaseStudyId(token: string): string | undefined {
  const clean = decodeToken(token);
  if (!clean) return undefined;

  // 1. Exact case-study ID or code.
  const byIdOrCode = CASE_STUDIES.find(
    (c) =>
      c.id.toLowerCase() === clean ||
      c.code.toLowerCase() === clean
  );

  if (byIdOrCode) return byIdOrCode.id;

  // 2. Numeric URL means 1-based position in CASE_STUDIES.
  if (/^\d+$/.test(clean)) {
    const position = Number(clean) - 1;

    if (
      Number.isSafeInteger(position) &&
      position >= 0 &&
      position < CASE_STUDIES.length
    ) {
      return CASE_STUDIES[position].id;
    }

    return undefined;
  }

  // 3. Exact SEO-configured slug.
  const seoMap = (
    seoConfig as {
      caseStudies?: Record<string, { slug?: string }>;
    }
  ).caseStudies || {};

  for (const [id, meta] of Object.entries(seoMap)) {
    if (meta?.slug?.toLowerCase() === clean) {
      const exists = CASE_STUDIES.find((c) => c.id === id);
      if (exists) return exists.id;
    }
  }

  // 4. Exact title slug.
  const byTitleSlug = CASE_STUDIES.find(
    (c) => slugify(c.title) === clean
  );

  return byTitleSlug?.id;
}

function normalizePath(rawPath: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

  let path = rawPath.split('?')[0];

  if (
    base &&
    base !== '/' &&
    path.toLowerCase().startsWith(`${base.toLowerCase()}/`)
  ) {
    path = path.slice(base.length);
  } else if (
    base &&
    base !== '/' &&
    path.toLowerCase() === base.toLowerCase()
  ) {
    path = '';
  }

  const cleaned = path.replace(/^\/+|\/+$/g, '').toLowerCase();

  return cleaned === 'index.html' ? '' : cleaned;
}

function notFound(target: string): RouteMatch {
  return {
    mode: 'studio',
    tab: 'not-found',
    nodeId: 'mod-home',
    requestedPath: target,
  };
}

export function resolveRoute(
  pathname: string,
  hash: string
): RouteMatch | null {
  const cleanHash = hash
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .toLowerCase();

  const cleanPath = normalizePath(pathname);
  const target = cleanHash || cleanPath;

  // Root URL is the ERP Overview.
  if (!target) return null;

  const parts = target.split('/').filter(Boolean);

  const head = parts[0];
  const sub = parts[1];

  // Reject unexpected nested paths.
  if (parts.length > 2) {
    return notFound(target);
  }

  // CASE STUDIES
  if (
    head === 'case-studies' ||
    head === 'case-study' ||
    head === 'cases'
  ) {
    if (!sub) {
      const firstCase = CASE_STUDIES[0];

      return {
        mode: 'studio',
        tab: 'case-studies',
        nodeId: firstCase ? `mod-${firstCase.id}` : 'mod-home',
        caseId: firstCase?.id,
      };
    }

    const matchedCaseId = findCaseStudyId(sub);

    if (!matchedCaseId) return notFound(target);

    return {
      mode: 'studio',
      tab: 'case-studies',
      nodeId: `mod-${matchedCaseId}`,
      caseId: matchedCaseId,
    };
  }

  // PROJECTS
  if (head === 'projects' || head === 'project') {
    if (!sub) {
      return {
        mode: 'studio',
        tab: 'projects',
        nodeId: 'mod-proj',
      };
    }

    const clean = decodeToken(sub);
    if (!clean) return notFound(target);

    // Exact numeric project ID.
    const project = /^\d+$/.test(clean)
      ? PROJECTS.find((p) => p.id === Number(clean))
      : PROJECTS.find(
        (p) =>
          p.slug?.toLowerCase() === clean ||
          slugify(p.name) === clean
      );

    if (!project) return notFound(target);

    return {
      mode: 'studio',
      tab: 'projects',
      nodeId: 'mod-proj',
      projectId: project.id,
    };
  }

  // GUIDES: listing only, no individual guide routes.
  // GUIDES
  if (
    head === 'guides' ||
    head === 'guide' ||
    head === 'playbooks'
  ) {
    if (!sub) {
      return {
        mode: 'studio',
        tab: 'guides',
        nodeId: 'mod-guides',
        guideId: GUIDES[0]?.id,
      };
    }

    const clean = decodeToken(sub);
    if (!clean) return notFound(target);

    const guide = GUIDES.find(
      (g) =>
        g.id.toLowerCase() === clean ||
        g.slug.toLowerCase() === clean
    );

    if (!guide) return notFound(target);

    return {
      mode: 'studio',
      tab: 'guides',
      nodeId: 'mod-guides',
      guideId: guide.id,
    };
  }

  // SQL STUDIO
  if (
    head === 'sql-studio' ||
    head === 'sql' ||
    head === 'query'
  ) {
    if (sub) return notFound(target);

    return {
      mode: 'studio',
      tab: 'sql-studio',
      nodeId: 'tbl-exp',
    };
  }

  // RECRUITER VIEW
  if (head === 'recruiter' || head === 'resume') {
    if (sub) return notFound(target);

    return {
      mode: 'recruiter',
      tab: 'erp-home',
      nodeId: 'mod-home',
    };
  }

  // ABOUT PAGE
  if (
    head === 'about' ||
    head === 'experience' ||
    head === 'impact'
  ) {
    if (sub) return notFound(target);

    return {
      mode: 'about',
      tab: 'erp-home',
      nodeId: 'mod-home',
    };
  }

  // Explicit home alias.
  if (head === 'home') {
    if (sub) return notFound(target);

    return {
      mode: 'studio',
      tab: 'erp-home',
      nodeId: 'mod-home',
    };
  }

  return notFound(target);
}
