import { ABOUT, CASE_STUDIES, EXPERIENCES, GUIDES, KPI_METRICS, PROJECTS, SKILLS } from '../data/portfolioData';

export interface QueryResult {
  columns: string[];
  rows: Record<string, string | number | boolean>[];
  executionTimeMs: number;
  logicalReads: number;
  messages: string[];
  planSummary: string;
  error?: string;
}

export interface PresetQuery {
  id: string;
  label: string;
  description: string;
  sql: string;
}

export const PRESET_QUERIES: PresetQuery[] = [
  {
    id: 'q-experience',
    label: 'Career Timeline',
    description: 'Query dbo.Experience ordered by most recent role',
    sql: `SELECT id, company, role, period, erpFocus, keyImpact
FROM dbo.Experience
ORDER BY id ASC;`,
  },
  {
    id: 'q-join-cases',
    label: 'JOIN: Cases & Roles',
    description: 'INNER JOIN dbo.ERP_CaseStudies with dbo.Experience',
    sql: `SELECT c.code, c.module, c.improvementPct, e.company, e.role
FROM dbo.ERP_CaseStudies c
INNER JOIN dbo.Experience e ON c.company = e.company
ORDER BY c.code ASC;`,
  },
  {
    id: 'q-group-proj',
    label: 'GROUP BY: Projects',
    description: 'Count projects grouped by category',
    sql: `SELECT category, COUNT(*) AS ProjectCount
FROM dbo.Projects
GROUP BY category
ORDER BY ProjectCount DESC;`,
  },
  {
    id: 'q-benchmarks',
    label: 'Performance Benchmarks',
    description: 'Inspect production SQL optimization wins',
    sql: `SELECT code, module, beforeMetric, afterMetric, improvementPct
FROM dbo.ERP_CaseStudies;`,
  },
  {
    id: 'q-sp-career',
    label: 'EXEC sp_GetPerformanceWins',
    description: 'Run read-only stored procedure for top SQL tuning metrics',
    sql: `EXEC dbo.sp_GetPerformanceWins;`,
  },
];

type TableRow = Record<string, string | number | boolean>;

const TABLE_MAP: Record<string, TableRow[]> = {
  'dbo.experience': EXPERIENCES.map((e) => ({
    id: e.id,
    company: e.company,
    role: e.role,
    location: e.location,
    period: e.period,
    isCurrent: e.isCurrent,
    erpFocus: e.erpFocus,
    keyImpact: e.keyImpact,
  })),
  experience: EXPERIENCES.map((e) => ({
    id: e.id,
    company: e.company,
    role: e.role,
    location: e.location,
    period: e.period,
    isCurrent: e.isCurrent,
    erpFocus: e.erpFocus,
    keyImpact: e.keyImpact,
  })),
  'dbo.projects': PROJECTS.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    status: p.status,
    stack: p.stack,
    impact: p.impact,
    company: p.name.includes('OpenLogic') || p.name.includes('DB Monitoring') ? 'Axone Infotech' : p.name.includes('Cosmos') ? 'Arastu Systems' : 'Independent',
  })),
  projects: PROJECTS.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    status: p.status,
    stack: p.stack,
    impact: p.impact,
    company: p.name.includes('OpenLogic') || p.name.includes('DB Monitoring') ? 'Axone Infotech' : p.name.includes('Cosmos') ? 'Arastu Systems' : 'Independent',
  })),
  'dbo.erp_casestudies': CASE_STUDIES.map((c) => ({
    code: c.code,
    title: c.title,
    erpSystem: c.erpSystem,
    module: c.module,
    beforeMetric: c.beforeMetric,
    afterMetric: c.afterMetric,
    improvementPct: c.improvementPct,
    company: c.employer || 'Axone Infotech',
  })),
  erp_casestudies: CASE_STUDIES.map((c) => ({
    code: c.code,
    title: c.title,
    erpSystem: c.erpSystem,
    module: c.module,
    beforeMetric: c.beforeMetric,
    afterMetric: c.afterMetric,
    improvementPct: c.improvementPct,
    company: c.employer || 'Axone Infotech',
  })),
  'dbo.guides': GUIDES.map((g) => ({
    id: g.id,
    slug: g.slug,
    title: g.title,
    question: g.question,
    summary: g.summary,
    stepCount: g.steps.length,
  })),
  guides: GUIDES.map((g) => ({
    id: g.id,
    slug: g.slug,
    title: g.title,
    question: g.question,
    summary: g.summary,
    stepCount: g.steps.length,
  })),
  'dbo.skills_matrix': SKILLS.map((s) => ({
    id: s.id,
    domain: s.domain,
    technology: s.technology,
    proficiency: s.proficiency,
    appliedIn: s.appliedIn,
  })),
  skills_matrix: SKILLS.map((s) => ({
    id: s.id,
    domain: s.domain,
    technology: s.technology,
    proficiency: s.proficiency,
    appliedIn: s.appliedIn,
  })),
  'dbo.about_facts': [
    ...ABOUT.factsAtGlance.map((f, idx) => ({ id: idx + 1, category: 'Fact', label: f.label, value: f.value })),
    ...ABOUT.focusAreas.map((f, idx) => ({ id: ABOUT.factsAtGlance.length + idx + 1, category: 'FocusArea', label: `Focus ${idx + 1}`, value: f })),
    ...ABOUT.industries.map((ind, idx) => ({ id: ABOUT.factsAtGlance.length + ABOUT.focusAreas.length + idx + 1, category: 'Industry', label: `Industry ${idx + 1}`, value: ind })),
  ],
  about_facts: [
    ...ABOUT.factsAtGlance.map((f, idx) => ({ id: idx + 1, category: 'Fact', label: f.label, value: f.value })),
    ...ABOUT.focusAreas.map((f, idx) => ({ id: ABOUT.factsAtGlance.length + idx + 1, category: 'FocusArea', label: `Focus ${idx + 1}`, value: f })),
    ...ABOUT.industries.map((ind, idx) => ({ id: ABOUT.factsAtGlance.length + ABOUT.focusAreas.length + idx + 1, category: 'Industry', label: `Industry ${idx + 1}`, value: ind })),
  ],
  'dbo.kpi_benchmarks': KPI_METRICS.map((k, idx) => ({
    id: idx + 1,
    metric: k.label,
    result: k.value,
    highlight: k.sub,
  })),
  kpi_benchmarks: KPI_METRICS.map((k, idx) => ({
    id: idx + 1,
    metric: k.label,
    result: k.value,
    highlight: k.sub,
  })),
  'dbo.casestudy_executionplans': CASE_STUDIES.flatMap((c) =>
    c.executionPlanComparison.map((ep, idx) => ({
      caseCode: c.code,
      module: c.module,
      stepOrder: idx + 1,
      stage: ep.step,
      beforeOptimization: ep.before,
      afterOptimization: ep.after,
    }))
  ),
  casestudy_executionplans: CASE_STUDIES.flatMap((c) =>
    c.executionPlanComparison.map((ep, idx) => ({
      caseCode: c.code,
      module: c.module,
      stepOrder: idx + 1,
      stage: ep.step,
      beforeOptimization: ep.before,
      afterOptimization: ep.after,
    }))
  ),
};

const BLOCKED_KEYWORDS = [
  'INSERT',
  'UPDATE',
  'DELETE',
  'DROP',
  'ALTER',
  'CREATE',
  'TRUNCATE',
  'MERGE',
  'REPLACE',
  'GRANT',
  'REVOKE',
  'DENY',
  'DBCC',
  'BACKUP',
  'RESTORE',
  'SHUTDOWN',
  'KILL',
  'INTO',
];

function stripCommentsAndStrings(sql: string): string {
  return sql
    .replace(/--.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/'[^']*'/g, "''");
}

function detectBlockedMutation(sql: string): string | null {
  const sanitized = stripCommentsAndStrings(sql);
  for (const kw of BLOCKED_KEYWORDS) {
    const regex = new RegExp(`\\b${kw}\\b`, 'i');
    if (regex.test(sanitized)) {
      return kw;
    }
  }
  return null;
}

function resolveField(row: TableRow, expr: string): string | number | boolean {
  const clean = expr.trim();
  const keys = Object.keys(row);
  // Exact match (e.g., "e.company" or "company")
  const exact = keys.find((k) => k.toLowerCase() === clean.toLowerCase());
  if (exact !== undefined) return row[exact];

  // Unqualified match if expr has no dot
  if (!clean.includes('.')) {
    const suffix = keys.find((k) => k.toLowerCase().endsWith(`.${clean.toLowerCase()}`));
    if (suffix !== undefined) return row[suffix];
  }
  return 'NULL';
}

function evaluateCondition(row: TableRow, cond: string): boolean {
  const trimmed = cond.trim();

  // Handle IN (...)
  const inMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s+in\s*\(([^)]+)\)$/i);
  if (inMatch) {
    const [, col, listStr] = inMatch;
    const cell = String(resolveField(row, col)).toLowerCase();
    const items = listStr.split(',').map((v) => v.trim().replace(/^['"]|['"]$/g, '').toLowerCase());
    return items.includes(cell);
  }

  // Handle IS NULL / IS NOT NULL
  const nullMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s+is\s+(not\s+)?null$/i);
  if (nullMatch) {
    const [, col, isNot] = nullMatch;
    const val = resolveField(row, col);
    const isNull = val === 'NULL' || val === '' || val === null || val === undefined;
    return isNot ? !isNull : isNull;
  }

  // Handle =, !=, <>, >=, <=, >, <, LIKE
  const opMatch = trimmed.match(/^([a-zA-Z0-9_.]+)\s*(=|!=|<>|>=|<=|>|<|like)\s*['"]?(.+?)['"]?$/i);
  if (!opMatch) return true;

  const [, col, op, rawVal] = opMatch;
  const cellVal = resolveField(row, col);
  const numCell = Number(cellVal);
  const numTarget = Number(rawVal);
  const bothNumeric = !Number.isNaN(numCell) && !Number.isNaN(numTarget) && rawVal.trim() !== '';

  switch (op.toLowerCase()) {
    case 'like': {
      const needle = rawVal.replace(/%/g, '').toLowerCase();
      return String(cellVal).toLowerCase().includes(needle);
    }
    case '=':
      return bothNumeric ? numCell === numTarget : String(cellVal).toLowerCase() === rawVal.toLowerCase();
    case '!=':
    case '<>':
      return bothNumeric ? numCell !== numTarget : String(cellVal).toLowerCase() !== rawVal.toLowerCase();
    case '>':
      return bothNumeric ? numCell > numTarget : String(cellVal) > rawVal;
    case '<':
      return bothNumeric ? numCell < numTarget : String(cellVal) < rawVal;
    case '>=':
      return bothNumeric ? numCell >= numTarget : String(cellVal) >= rawVal;
    case '<=':
      return bothNumeric ? numCell <= numTarget : String(cellVal) <= rawVal;
    default:
      return true;
  }
}

function evaluateWhere(row: TableRow, whereClause: string): boolean {
  // Split by OR at top level, then AND
  const orParts = whereClause.split(/\s+or\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart.split(/\s+and\s+/i);
    return andParts.every((cond) => evaluateCondition(row, cond));
  });
}

function prefixRow(rows: TableRow[], alias: string): TableRow[] {
  return rows.map((r) => {
    const out: TableRow = {};
    for (const [k, v] of Object.entries(r)) {
      out[`${alias}.${k}`] = v;
      if (!(k in out)) out[k] = v;
    }
    return out;
  });
}

export function executeSimulatedSql(rawSql: string): QueryResult {
  const cleaned = rawSql
    .replace(/--.*$/gm, '')
    .trim()
    .replace(/;+$/, '')
    .trim();

  if (!cleaned) {
    return {
      columns: [],
      rows: [],
      executionTimeMs: 1,
      logicalReads: 0,
      messages: ['Query window is empty. Select a preset or type a SELECT / EXEC command.'],
      planSummary: 'No execution plan generated.',
      error: 'Empty query buffer.',
    };
  }

  // Enforce strict read-only sandbox
  const blockedKw = detectBlockedMutation(cleaned);
  if (blockedKw) {
    return {
      columns: [],
      rows: [],
      executionTimeMs: 1,
      logicalReads: 0,
      messages: [
        `Msg 229, Level 14, State 5, Line 1`,
        `The ${blockedKw} permission was denied on database 'Prince_Portfolio_ERP', schema 'dbo'.`,
        `Read-Only Sandbox Policy: Only SELECT, HELP, SHOW TABLES, and read-only portfolio SPs are permitted.`,
      ],
      planSummary: 'Blocked by Read-Only Security Guard.',
      error: `Permission denied: '${blockedKw}' statements are disabled in this read-only portfolio simulation.`,
    };
  }

  const lower = cleaned.toLowerCase();

  if (lower === 'help' || lower === 'show tables') {
    const rows = [
      { Schema: 'dbo', TableName: 'Experience', RowCount: EXPERIENCES.length },
      { Schema: 'dbo', TableName: 'Projects', RowCount: PROJECTS.length },
      { Schema: 'dbo', TableName: 'ERP_CaseStudies', RowCount: CASE_STUDIES.length },
      { Schema: 'dbo', TableName: 'CaseStudy_ExecutionPlans', RowCount: TABLE_MAP['dbo.casestudy_executionplans'].length },
      { Schema: 'dbo', TableName: 'KPI_Benchmarks', RowCount: KPI_METRICS.length },
      { Schema: 'dbo', TableName: 'About_Facts', RowCount: TABLE_MAP['dbo.about_facts'].length },
      { Schema: 'dbo', TableName: 'Guides', RowCount: GUIDES.length },
      { Schema: 'dbo', TableName: 'Skills_Matrix', RowCount: SKILLS.length },
    ];
    return {
      columns: ['Schema', 'TableName', 'RowCount'],
      rows,
      executionTimeMs: 4,
      logicalReads: 2,
      messages: [`(${rows.length} rows affected)`, 'SQL Server execution times: CPU time = 0 ms, elapsed time = 4 ms.'],
      planSummary: 'System Catalog Metadata Seek (sys.tables)',
    };
  }

  if (lower.startsWith('exec ')) {
    if (lower.includes('sp_getperformancewins')) {
      const rows = CASE_STUDIES.map((c) => ({
        CaseCode: c.code,
        Module: c.module,
        Before: c.beforeMetric,
        After: c.afterMetric,
        NetGain: c.improvementPct,
      }));
      return {
        columns: ['CaseCode', 'Module', 'Before', 'After', 'NetGain'],
        rows,
        executionTimeMs: 9,
        logicalReads: 14,
        messages: [
          `Executing dbo.sp_GetPerformanceWins...`,
          `(${rows.length} rows affected)`,
          `SQL Server execution times: CPU time = 6 ms, elapsed time = 9 ms.`,
        ],
        planSummary: 'Clustered Index Seek (PK_ERP_CaseStudies) -> Stream Aggregate',
      };
    }

    if (lower.includes('sp_getcareertimeline')) {
      const rows = TABLE_MAP['dbo.experience'];
      const cols = Object.keys(rows[0]);
      return {
        columns: cols,
        rows,
        executionTimeMs: 7,
        logicalReads: 8,
        messages: [
          `Executing dbo.sp_GetCareerTimeline...`,
          `(${rows.length} rows affected)`,
          `SQL Server execution times: CPU time = 4 ms, elapsed time = 7 ms.`,
        ],
        planSummary: 'Clustered Index Seek (PK_Experience)',
      };
    }

    return {
      columns: [],
      rows: [],
      executionTimeMs: 2,
      logicalReads: 0,
      messages: [`Msg 2812, Level 16, State 62: Could not find read-only stored procedure '${cleaned.slice(5).trim()}'.`],
      planSummary: 'Procedure cache miss.',
      error: `Stored procedure not found. Available read-only SPs: sp_GetPerformanceWins, sp_GetCareerTimeline`,
    };
  }

  // Full SELECT parser supporting TOP, DISTINCT, JOINs, WHERE, GROUP BY, ORDER BY
  const selectRegex =
    /^select\s+(?:(distinct)\s+)?(?:top\s+(\d+)\s+)?([\s\S]+?)\s+from\s+([\s\S]+?)(?:\s+where\s+([\s\S]+?))?(?:\s+group\s+by\s+([\s\S]+?))?(?:\s+order\s+by\s+([\s\S]+?))?$/i;

  const match = cleaned.match(selectRegex);
  if (!match) {
    return {
      columns: [],
      rows: [],
      executionTimeMs: 2,
      logicalReads: 0,
      messages: [
        'Msg 102, Level 15, State 1: Incorrect syntax near SELECT.',
        'Supported: SELECT [DISTINCT] [TOP N] <cols|aggregates> FROM <table> [JOIN <table> ON <cond>] [WHERE ...] [GROUP BY ...] [ORDER BY ...]',
      ],
      planSummary: 'Parse failed.',
      error: 'Syntax error: Check your SELECT / JOIN / WHERE / ORDER BY clause.',
    };
  }

  const [, distinctKw, topStr, rawCols, fromAndJoins, rawWhere, rawGroupBy, rawOrder] = match;

  // Parse base table + optional JOINs
  const joinParts = fromAndJoins.split(
    /\s+(?=(?:(?:inner|left(?:\s+outer)?|right(?:\s+outer)?|full(?:\s+outer)?|cross)\s+join)\b)/i
  );
  const baseMatch = joinParts[0].trim().match(/^([a-zA-Z0-9_.]+)(?:\s+(?:as\s+)?([a-zA-Z0-9_]+))?$/i);
  if (!baseMatch) {
    return {
      columns: [],
      rows: [],
      executionTimeMs: 2,
      logicalReads: 0,
      messages: [`Msg 102: Invalid FROM clause '${joinParts[0]}'.`],
      planSummary: 'Parse failed.',
      error: `Invalid FROM clause '${joinParts[0]}'.`,
    };
  }

  const [, baseTableRaw, baseAliasRaw] = baseMatch;
  const baseRows = TABLE_MAP[baseTableRaw.toLowerCase()];
  if (!baseRows) {
    return {
      columns: [],
      rows: [],
      executionTimeMs: 3,
      logicalReads: 0,
      messages: [
        `Msg 208, Level 16, State 1: Invalid object name '${baseTableRaw}'.`,
        'Available tables: dbo.Experience, dbo.Projects, dbo.ERP_CaseStudies, dbo.Skills_Matrix',
      ],
      planSummary: 'Object resolution failed.',
      error: `Invalid object name '${baseTableRaw}'.`,
    };
  }

  const baseAlias = baseAliasRaw || baseTableRaw.split('.').pop()!;
  let workingRows = prefixRow(baseRows, baseAlias);
  const joinDescriptions: string[] = [`Scan (${baseTableRaw})`];

  // Execute JOINs

  // Execute JOINs
  const joinRegex =
    /^(?:(inner|left(?:\s+outer)?|right(?:\s+outer)?|full(?:\s+outer)?|cross)\s+)?join\s+([a-zA-Z0-9_.]+)(?:\s+(?:as\s+)?([a-zA-Z_][a-zA-Z0-9_]*))?(?:\s+on\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+))?$/i;

  for (let i = 1; i < joinParts.length; i++) {
    const joinText = joinParts[i].trim();
    const jMatch = joinText.match(joinRegex);

    console.log('JOIN TEXT:', joinText);
    console.log('JOIN MATCH:', jMatch);

    if (!jMatch) {
      return {
        columns: [],
        rows: [],
        executionTimeMs: 2,
        logicalReads: 0,
        messages: [`Msg 102: Invalid JOIN syntax '${joinText}'.`],
        planSummary: 'JOIN parse failed.',
        error: `Invalid JOIN syntax '${joinText}'.`,
      };
    }

    const [, joinTypeRaw = 'inner', rightTableRaw, rightAliasRaw, onLeft, onRight] = jMatch;

    // Normalize JOIN type
    const joinType = joinTypeRaw.toLowerCase().replace(/\s+outer$/, '');

    const rightSource = TABLE_MAP[rightTableRaw.toLowerCase()];

    if (!rightSource) {
      return {
        columns: [],
        rows: [],
        executionTimeMs: 2,
        logicalReads: 0,
        messages: [`Msg 208: Invalid joined object name '${rightTableRaw}'.`],
        planSummary: 'Object resolution failed.',
        error: `Invalid object name '${rightTableRaw}'.`,
      };
    }

    const rightAlias = rightAliasRaw || rightTableRaw.split('.').pop()!;
    const rightPrefixed = prefixRow(rightSource, rightAlias);
    const nextRows: TableRow[] = [];

    for (const lRow of workingRows) {
      let matchedAny = false;

      for (const rRow of rightPrefixed) {
        const combined: TableRow = { ...lRow, ...rRow };

        if (joinType === 'cross' || !onLeft || !onRight) {
          nextRows.push(combined);
          matchedAny = true;
        } else {
          const lv = String(resolveField(lRow, onLeft)).toLowerCase();
          const rv = String(resolveField(rRow, onRight)).toLowerCase();

          if (lv === rv && lv !== 'null') {
            nextRows.push(combined);
            matchedAny = true;
          }
        }
      }

      if (!matchedAny && joinType === 'left') {
        nextRows.push({ ...lRow });
      }
    }

    workingRows = nextRows;
    joinDescriptions.push(`${joinType.toUpperCase()} Hash Join (${rightTableRaw})`);
  }


  // Apply WHERE
  if (rawWhere) {
    workingRows = workingRows.filter((row) => evaluateWhere(row, rawWhere));
  }

  // Parse projection expressions
  const rawSelectList =
    rawCols.trim() === '*'
      ? Object.keys(workingRows[0] || baseRows[0] || {}).filter((k) => !k.includes('.'))
      : rawCols.split(',').map((s) => s.trim());

  const colSpecs = rawSelectList.map((expr) => {
    const aliasMatch = expr.match(/^([\s\S]+?)\s+as\s+([a-zA-Z0-9_]+)$/i);
    if (aliasMatch) {
      return { expr: aliasMatch[1].trim(), label: aliasMatch[2].trim() };
    }
    return { expr: expr.trim(), label: expr.trim() };
  });

  // Handle GROUP BY / Aggregates
  const hasAgg = colSpecs.some((c) => /^(count|sum|min|max)\s*\(/i.test(c.expr));
  let projected: TableRow[] = [];

  if (rawGroupBy || hasAgg) {
    const groupCols = rawGroupBy ? rawGroupBy.split(',').map((g) => g.trim()) : [];
    const groups = new Map<string, TableRow[]>();

    for (const row of workingRows) {
      const key = groupCols.map((g) => String(resolveField(row, g))).join('||');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(row);
    }

    for (const [, grpRows] of groups.entries()) {
      const out: TableRow = {};
      for (const spec of colSpecs) {
        const aggMatch = spec.expr.match(/^(count|sum|min|max)\s*\(\s*([^)]+)\s*\)$/i);
        if (aggMatch) {
          const [, fn, arg] = aggMatch;
          const fnLower = fn.toLowerCase();
          if (fnLower === 'count') {
            out[spec.label] = arg === '*' ? grpRows.length : grpRows.filter((r) => resolveField(r, arg) !== 'NULL').length;
          } else {
            const vals = grpRows.map((r) => Number(resolveField(r, arg))).filter((n) => !Number.isNaN(n));
            if (fnLower === 'sum') out[spec.label] = vals.reduce((a, b) => a + b, 0);
            if (fnLower === 'min') out[spec.label] = vals.length ? Math.min(...vals) : 0;
            if (fnLower === 'max') out[spec.label] = vals.length ? Math.max(...vals) : 0;
          }
        } else {
          out[spec.label] = resolveField(grpRows[0], spec.expr);
        }
      }
      projected.push(out);
    }
  } else {
    projected = workingRows.map((row) => {
      const out: TableRow = {};
      for (const spec of colSpecs) {
        out[spec.label] = resolveField(row, spec.expr);
      }
      return out;
    });
  }

  // DISTINCT
  if (distinctKw) {
    const seen = new Set<string>();
    projected = projected.filter((row) => {
      const sig = JSON.stringify(row);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
  }

  // ORDER BY
  if (rawOrder) {
    const orderClauses = rawOrder.split(',').map((o) => o.trim());
    projected.sort((a, b) => {
      for (const clause of orderClauses) {
        const om = clause.match(/^([a-zA-Z0-9_.]+)(?:\s+(asc|desc))?$/i);
        if (!om) continue;
        const [, col, dir] = om;
        const factor = dir?.toLowerCase() === 'desc' ? -1 : 1;
        const av = resolveField(a, col);
        const bv = resolveField(b, col);
        if (typeof av === 'number' && typeof bv === 'number') {
          if (av !== bv) return (av - bv) * factor;
        } else {
          const cmp = String(av).localeCompare(String(bv));
          if (cmp !== 0) return cmp * factor;
        }
      }
      return 0;
    });
  }

  // TOP N
  if (topStr) {
    const limit = Math.max(0, parseInt(topStr, 10));
    projected = projected.slice(0, limit);
  }

  const columns = colSpecs.map((c) => c.label);
  const elapsed = Math.max(5, Math.min(34, 4 + projected.length * 2 + (joinParts.length - 1) * 4));

  return {
    columns,
    rows: projected,
    executionTimeMs: elapsed,
    logicalReads: Math.max(2, projected.length * 3 * joinParts.length),
    messages: [
      `(${projected.length} row${projected.length === 1 ? '' : 's'} affected)`,
      `Read-Only Sandbox: ${joinDescriptions.join(' -> ')}`,
      `SQL Server Execution Times: CPU time = ${Math.max(1, elapsed - 3)} ms, elapsed time = ${elapsed} ms.`,
    ],
    planSummary: `${joinDescriptions.join(' → ')} → Projection (${columns.length} cols) [Cost: 0.0041]`,
  };
}
