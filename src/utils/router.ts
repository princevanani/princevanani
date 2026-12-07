import { CASE_STUDIES, GUIDES } from '../data/portfolioData';
import seoConfig from '../../seo.config.mjs';
import { WorkspaceTab } from '../components/ObjectExplorer';

export interface RouteMatch {
  mode: 'studio' | 'recruiter';
  tab: WorkspaceTab;
  nodeId: string;
  caseId?: string;
  requestedPath?: string;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export function findCaseStudyId(token: string): string | undefined {
  const clean = decodeURIComponent(token).trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (!clean) return undefined;

  const byIdOrCode = CASE_STUDIES.find(
    (c) => c.id.toLowerCase() === clean || c.code.toLowerCase() === clean
  );
  if (byIdOrCode) return byIdOrCode.id;

  const seoMap = (seoConfig as { caseStudies?: Record<string, { slug?: string }> }).caseStudies || {};
  for (const [id, meta] of Object.entries(seoMap)) {
    if (meta?.slug?.toLowerCase() === clean) {
      return id;
    }
  }

  const byTitleSlug = CASE_STUDIES.find((c) => slugify(c.title) === clean);
  if (byTitleSlug) return byTitleSlug.id;

  const byPartial = CASE_STUDIES.find(
    (c) =>
      c.id.toLowerCase().includes(clean) ||
      slugify(c.title).includes(clean) ||
      c.module.toLowerCase().includes(clean)
  );
  return byPartial?.id;
}

function normalizePath(rawPath: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  let path = rawPath.split('?')[0];
  if (base && base !== '/' && path.toLowerCase().startsWith(base.toLowerCase())) {
    path = path.slice(base.length);
  }
  const cleaned = path.replace(/^\/+|\/+$/g, '').toLowerCase();
  return cleaned === 'index.html' ? '' : cleaned;
}

export function resolveRoute(pathname: string, hash: string): RouteMatch | null {
  const cleanHash = hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  const cleanPath = normalizePath(pathname);

  const target = cleanHash || cleanPath;
  if (!target) return null;

  const parts = target.split('/').filter(Boolean);
  const head = parts[0];
  const sub = parts[1];

  if (head === 'case-studies' || head === 'case-study' || head === 'cases') {
    if (sub) {
      const matchedCaseId = findCaseStudyId(sub);
      if (!matchedCaseId) {
        return {
          mode: 'studio',
          tab: 'not-found',
          nodeId: 'mod-home',
          requestedPath: target,
        };
      }
      return {
        mode: 'studio',
        tab: 'case-studies',
        nodeId: `mod-${matchedCaseId}`,
        caseId: matchedCaseId,
      };
    }
    const defaultId = CASE_STUDIES[0]?.id;
    return {
      mode: 'studio',
      tab: 'case-studies',
      nodeId: defaultId ? `mod-${defaultId}` : 'mod-home',
      caseId: defaultId,
    };
  }

  if (head === 'projects' || head === 'project') {
    if (sub) {
      return { mode: 'studio', tab: 'not-found', nodeId: 'mod-home', requestedPath: target };
    }
    return { mode: 'studio', tab: 'projects', nodeId: 'mod-proj' };
  }

  if (head === 'guides' || head === 'guide' || head === 'playbooks') {
    if (sub) {
      const foundGuide = GUIDES.find(
        (g) => g.id.toLowerCase() === sub || g.slug.toLowerCase() === sub || slugify(g.title) === sub
      );
      if (!foundGuide) {
        return { mode: 'studio', tab: 'not-found', nodeId: 'mod-home', requestedPath: target };
      }
    }
    return { mode: 'studio', tab: 'guides', nodeId: 'mod-guides' };
  }

  if (head === 'sql-studio' || head === 'sql' || head === 'query') {
    if (sub) {
      return { mode: 'studio', tab: 'not-found', nodeId: 'mod-home', requestedPath: target };
    }
    return { mode: 'studio', tab: 'sql-studio', nodeId: 'tbl-exp' };
  }

  if (head === 'recruiter' || head === 'resume') {
    if (sub) {
      return { mode: 'studio', tab: 'not-found', nodeId: 'mod-home', requestedPath: target };
    }
    return { mode: 'recruiter', tab: 'erp-home', nodeId: 'mod-home' };
  }

  if (head === 'about' || head === 'experience' || head === 'impact' || head === 'home') {
    if (sub) {
      return { mode: 'studio', tab: 'not-found', nodeId: 'mod-home', requestedPath: target };
    }
    return { mode: 'studio', tab: 'erp-home', nodeId: 'mod-home' };
  }

  return {
    mode: 'studio',
    tab: 'not-found',
    nodeId: 'mod-home',
    requestedPath: target,
  };
}
