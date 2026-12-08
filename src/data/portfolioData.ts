export interface ExperienceRow {
  id: number;
  company: string;
  role: string;
  location: string;
  period: string;
  isCurrent: boolean;
  erpFocus: string;
  keyImpact: string;
  highlights: string[];
}

export interface ProjectRow {
  id: number;
  name: string;
  alias?: string;
  category: 'ERP & Finance' | 'DBA & Automation' | 'AI & Productivity' | 'Industrial & IoT';
  stack: string;
  status: 'Production' | 'Active' | 'Shipped';
  summary: string;
  impact: string;
  githubUrl?: string;
  // ── Detail view (optional). Used by the project detail page and the SEO generator ──
  /** URL slug for the project page, e.g. 'easybooks-openlogic-erp'. */
  slug?: string;
  /** One line: what it is and who it is for. */
  tagline?: string;
  /** 2–4 self-contained sentences. */
  overview?: string;
  /** The problem it solves. */
  problem?: string;
  /** Who uses it. */
  audience?: string;
  /** Key capabilities, one short line each. */
  features?: string[];
  /** Outcomes you can stand behind; skip anything you cannot back up. */
  outcomes?: string[];
  /** Employer, or 'Independent project'. */
  builtAt?: string;
  /** e.g. 'May 2026' or 'Oct 2024 – Apr 2025'. Leave empty if unknown. */
  period?: string;
  /** Clients you may name publicly. */
  clients?: string[];
  /** CASE_STUDIES ids to link from this project. */
  relatedCaseIds?: string[];
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  erpSystem: string;
  module:
  | 'Inventory & Costing'
  | 'Intercompany Accounting'
  | 'Receivables & Ledger'
  | 'Production & QC'
  | 'Database Performance'
  | 'High Availability & DR'
  | 'ERP Architecture'
  | 'DBA Automation'
  | 'Supply & Distribution'
  | 'Web Automation'
  | 'Industrial IoT & Reporting';
  beforeMetric: string;
  afterMetric: string;
  improvementPct: string;
  problem: string;
  rootCause: string;
  solution: string;
  businessValue: string;
  /** May be an empty string if there is no code to show; the page then skips the SQL section. */
  sanitizedSqlConcept: string;
  executionPlanComparison: {
    step: string;
    before: string;
    after: string;
  }[];
  // ── Optional discoverability fields (the SEO generator uses them; your UI can ignore them) ──
  /** Employer where the work was delivered. Must match an EXPERIENCES[].company. */
  employer?: string;
  /** Employer period, copied from EXPERIENCES (e.g. 'May 2025 – Aug 2026'). Give exact months only if you know them. */
  period?: string;
  /** The real question a person or AI would type. Becomes an FAQ entry and the page's lead question. */
  question?: string;
  /** 2-sentence, self-contained answer: what was done, what changed, with the numbers. */
  summary?: string;
  /** Client the work was done for, when it may be named (e.g. 'Ecoplast'). Remove or blank it if you do not have permission to name the client. */
  client?: string;
  /** Industry / business context. */
  industry?: string;
  /** Technologies and techniques used (shown as keywords). */
  tools?: string[];
  lastModified: string;
}

export interface SkillRow {
  id: number;
  domain: string;
  technology: string;
  proficiency: 'Expert' | 'Advanced' | 'Proficient';
  appliedIn: string;
}

export interface Guide {
  id: string;
  slug: string;
  title: string;
  question: string;
  summary: string;
  steps: { name: string; detail: string }[];
  relatedCaseIds: string[];
  lastModified: string;
}

export interface AboutSection {
  headline: string;
  /** ~50 words. Used in meta descriptions and answer snippets. */
  short: string;
  /** Full bio, 3 short paragraphs. */
  paragraphs: string[];
  factsAtGlance: { label: string; value: string }[];
  focusAreas: string[];
  industries: string[];
  /** Clients you may name publicly. */
  clients: string[];
  approach: string[];
  lastModified?: string;
}

export const PROFILE = {
  name: 'Prince Vanani',
  initials: 'PV',
  title: 'Database Developer & ERP Systems Architect',
  subtitle: 'Database Development | SQL Server Performance Tuning | ERP Database Design | FIFO & Intercompany Accounting | Backend Systems',
  location: 'Ahmedabad, Gujarat, India',
  email: 'vananiprince820@gmail.com',
  phone: '+919510829576',
  github: 'https://github.com/princevanani',
  linkedin: 'https://www.linkedin.com/in/princevanani/',
  education: {
    degree: 'Bachelor of Engineering — Computer Engineering',
    institution: 'L.J. Institute of Engineering and Technology, Ahmedabad',
    graduated: 'Aug 2023',
    cgpa: '8.15 CGPA',
  },
  serverInstance: 'PRINCE-SQL01\\ERP_PROD',
  databaseName: 'Prince_Portfolio_ERP',
  sqlVersion: 'SQL Server 2022 Enterprise',
  /** One sentence. Used for meta descriptions, llms.txt and answer snippets. */
  shortBio:
    'Prince Vanani is a database developer and ERP systems architect in Ahmedabad, Gujarat, India, specializing in SQL Server performance tuning, stored procedure optimization, FIFO inventory costing, intercompany accounting and SQL Server Database Mirroring for high-volume ERP systems.',
  summary:
    'Prince Vanani is a database developer and ERP systems architect based in Ahmedabad, Gujarat, India. He designs, fixes and tunes high-volume ERP databases on Microsoft SQL Server: stored procedure and query optimization, FIFO inventory costing, multi-company (intercompany) accounting, receivables reconciliation and SQL Server Database Mirroring. In production he has cut a nightly inventory-sync stored procedure from 3 hours 50 minutes to 9–18 minutes and a live ERP query from 2.5 minutes to 300 ms, and corrected an 8-year inventory mismatch of more than 100 million in value and 50,000 in quantity to 100% FIFO accuracy. He also builds backend APIs in Python, FastAPI and Node.js. For clients of Safal Infosoft he developed customized ERP systems (all modules for Ecoplast, a trading ERP for AAA Hydraulics) and fixed costing and reconciliation problems at Narayan Powertech and others.',
  lastModified: '2026-12-07',
};

export const ABOUT: AboutSection = {
  headline: 'I make large ERP databases fast, correct and safe to run in production.',
  short:
    'Prince Vanani is a Database Developer and ERP Systems Architect from Ahmedabad, India. He builds customized ERP systems for manufacturing and trading clients, tunes stored procedures, and fixes costing and accounting logic such as FIFO, intercompany postings and outstanding reconciliation.',
  paragraphs: [
    'Prince Vanani is a Database Developer and ERP Systems Architect based in Ahmedabad, Gujarat, India. He holds a B.E. in Computer Engineering from L.J. Institute of Engineering and Technology (2023) and has worked in software and database engineering since January 2023: industrial monitoring, data logging and a production reporting system for Banas Dairy at Arastu Systems; a supply-management solution for the unorganized water-capsule industry and REST APIs at Digiflutters; client ERP systems at Safal Infosoft; and production SQL Server performance and high availability at Axone Infotech.',
    'At Safal Infosoft he developed customized ERP systems on the OpenLogic ERP (DataNote and FormEzy) for clients, including all modules for Ecoplast, a plastic-film manufacturer, a trading ERP for AAA Hydraulics and a customized ERP for Elite Electronics. For Ecoplast he also solved roll-packing tracking, intercompany and outstanding-reconciliation problems. For Narayan Powertech he diagnosed an 8-year inventory mismatch of more than 100 million in value and 50,000 in quantity, caused by backdated entries, cursor loops and zero-rate transactions, and re-ran FIFO across all Vouchers to 100% accuracy, then added overhead and variable costing, sales-order-wise opening stock and entry validations. He also resolved issues for Ethical Energies, Annkoot Agrofoods and Starpipes.',
    'His work centers on the problems that make ERP systems slow or untrustworthy: procedures that run for hours, FIFO stock rates that drift from real purchase batches, supplier invoices booked in one company and paid by another, outstanding balances that never reconcile, and stock that goes missing when earlier entries are edited. He fixes these in production, without altering permanent table structures, and measures every change with execution plans and before/after numbers. Alongside client work he builds tools such as a SQL Server monitoring suite, form-automation products and a configurable ERP platform.',
  ],
  factsAtGlance: [
    { label: 'Name', value: 'Prince Vanani' },
    { label: 'Role', value: 'Database Developer & ERP Systems Architect' },
    { label: 'Based in', value: 'Ahmedabad, Gujarat, India' },
    { label: 'Current employer', value: 'Axone Infotech, Surat (since Aug 2026)' },
    { label: 'Previous', value: 'Safal Infosoft (May 2025 – Aug 2026), Digiflutters (Oct 2024 – Apr 2025), Arastu Systems (Jan 2023 – Oct 2024)' },
    { label: 'Client ERP work (via Safal Infosoft)', value: 'Ecoplast, AAA Hydraulics, Elite Electronics, Narayan Powertech, Ethical Energies, Annkoot Agrofoods, Starpipes' },
    { label: 'Primary stack', value: 'Microsoft SQL Server, T-SQL; Python, FastAPI, Node.js, ASP.NET Core; React, TypeScript' },
    { label: 'Education', value: 'B.E. Computer Engineering, L.J. Institute of Engineering and Technology (2023, 8.15 CGPA)' },
    { label: 'Contact', value: 'vananiprince820@gmail.com' },
  ],
  focusAreas: [
    'SQL Server performance tuning and stored procedure optimization',
    'Customized ERP development on the OpenLogic ERP (DataNote, FormEzy)',
    'FIFO inventory costing, valuation, overhead and variable costing',
    'Intercompany (multi-company) accounting and GST/tax ledgers',
    'Receivables and payables reconciliation',
    'Roll-packing, production, QC and dispatch tracking',
    'Industrial IoT, data logging and production reporting',
    'High availability and disaster recovery (Database Mirroring)',
  ],
  industries: [
    'Plastic-film manufacturing and roll packing',
    'Electrical and electronic components manufacturing',
    'Trading',
    'Dairy production reporting',
    'Industrial monitoring and IoT',
    'Water-capsule supply',
  ],
  clients: ['Ecoplast', 'AAA Hydraulics', 'Elite Electronics', 'Narayan Powertech', 'Ethical Energies', 'Annkoot Agrofoods', 'Starpipes', 'Banas Dairy'],
  approach: [
    'Make changes production-safe: optimize and fix live systems without altering permanent production table structures.',
    'Measure first and last: use execution plans and record before/after numbers for every optimization.',
    'Share what was learned: sanitized SQL patterns and written case studies; client data and schemas are always anonymized.',
  ],
  lastModified: '2026-12-07',
};

export const KPI_METRICS = [
  {
    label: 'Nightly Inventory Sync',
    value: '3h 50m → 9–18m',
    sub: 'Up to 96% faster, ~13–25x on a multi-million-row ledger',
  },
  {
    label: 'Critical Query Tuning',
    value: '2.5m → 300ms',
    sub: '500x faster live ERP response',
  },
  {
    label: 'Inventory Valuation',
    value: '100M+ mismatch → 100% FIFO',
    sub: '8 years of stock and value mismatch corrected on all Vouchers',
  },
  {
    label: 'High Availability',
    value: 'SQL Mirroring',
    sub: 'Disaster recovery for a production ERP',
  },
];

export const EXPERIENCES: ExperienceRow[] = [
  {
    id: 1,
    company: 'Axone Infotech',
    role: 'SQL Developer',
    location: 'Surat, Gujarat',
    period: 'Aug 2026 – Present',
    isCurrent: true,
    erpFocus: 'Production SQL Server databases: performance optimization, inventory sync and high availability',
    keyImpact: '3h50m → 9–18m inventory sync, 2.5m → 300ms query fix, SQL Mirroring',
    highlights: [
      'Reduced a nightly inventory-sync stored procedure from 3 hours 50 minutes to 9–18 minutes by replacing row-by-row cursor logic with set-based SQL.',
      'Reduced another critical ERP procedure from 2.5 minutes to 300 milliseconds through query and index optimization.',
      'Designed and implemented SQL Server Database Mirroring for high availability, data synchronization and disaster recovery.',
      'Delivered production-safe optimizations under live-environment constraints, without altering permanent production table structures.',
    ],
  },
  {
    id: 2,
    company: 'Safal Infosoft',
    role: 'SQL Developer',
    location: 'Ahmedabad, Gujarat',
    period: 'May 2025 – Aug 2026',
    isCurrent: false,
    erpFocus: 'Client ERP implementations on OpenLogic ERP (DataNote & FormEzy): SQL Server & backend integration',
    keyImpact: 'Customized ERPs for Ecoplast, AAA Hydraulics and Elite Electronics; 8-year stock-valuation mismatch fixed at Narayan Powertech; query runtime down 30–45%, ~25% fewer production data incidents',
    highlights: [
      'Developed a customized ERP covering all modules for Ecoplast, a plastic-film manufacturer, a customized trading ERP for AAA Hydraulics and a customized ERP for Elite Electronics, each built to the client’s requirements on Safal’s DataNote and FormEzy products.',
      'Ecoplast: built roll-packing missing-roll detection and safe rollback tracking, intercompany stock, billing and tax posting, and a reconciliation engine for years of unorganized outstanding balances.',
      'Narayan Powertech: found and corrected an 8-year inventory mismatch (100 million+ in value, 50,000+ in quantity) to 100% FIFO accuracy by re-running FIFO across all Vouchers, then added overhead and variable costs to finished-goods rates, proper raw-material and job-work rates, sales-order-wise opening stock and validations.',
      'Resolved ERP and database issues for clients including Ethical Energies, Annkoot Agrofoods and Starpipes.',
      'Optimized complex SQL queries and stored procedures using execution plan analysis and indexing strategies, reducing runtime by 30–45%.',
      'Added validation and transactional-integrity checks, reaching near 100% data accuracy and about 25% fewer production data incidents.',
      'Built reusable stored procedures and modular database components, reducing development effort by about 20%.',
    ],
  },
  {
    id: 3,
    company: 'Digiflutters',
    role: 'Software Engineer',
    location: 'Remote',
    period: 'Oct 2024 – Apr 2025',
    isCurrent: false,
    erpFocus: 'AquaDrop water-capsule supply solution, REST APIs & database bottleneck resolution',
    keyImpact: 'AquaDrop supply management for the unorganized water-capsule industry; 25–35% faster API response times under concurrent usage',
    highlights: [
      'Developed AquaDrop, a supply-management solution for the unorganized water-capsule supply industry covering inventory, orders and delivery tracking with real-time stock consistency.',
      'Designed and built scalable REST APIs with optimized database access, improving response times by 25–35% under concurrent load.',
      'Found and resolved backend and database bottlenecks to keep production stable.',
    ],
  },
  {
    id: 4,
    company: 'Arastu Systems',
    role: 'Software Engineer',
    location: 'Ahmedabad, Gujarat',
    period: 'Jan 2023 – Oct 2024',
    isCurrent: false,
    erpFocus: 'Industrial monitoring (Cosmos), APRS production reporting for Banas Dairy, data logger and marketing publishing workflow',
    keyImpact: '~99% uptime, 20–30% operational cost reduction via custom Data Logger, no-deploy case-study publishing for marketing',
    highlights: [
      'Built a workflow that lets the marketing team publish case studies without developers: they fill in a form, the fields are saved to the database and the live site updates instantly, replacing manual page creation, app builds and deployments.',
      'Worked on APRS (Automated Production Reporting System) for Banas Dairy, which measures machine, production and material-consumption data, calculates required stock, power and water, and supports predictive analysis.',
      'Built Cosmos, an industrial monitoring system, and contributed to APRS.',
      'Designed and implemented a custom Data Logger that reduced operational costs by 20–30%.',
      'Reduced latency in IoT workflows through backend and database optimization.',
    ],
  },
];

// Ordered newest → oldest so the list reads as a work trail.
export const CASE_STUDIES: CaseStudy[] = [
  // ───────────────────────── Axone Infotech (Aug 2026 – Present) ─────────────────────────
  {
    id: 'cs-inventory-sync',
    code: 'ERP-CASE-01',
    title: 'Cutting a Nightly ERP Inventory Sync from 3h50m to 9–18 Minutes in SQL Server',
    question: 'How do you speed up a nightly inventory sync that runs for hours on a multi-million-row stock ledger?',
    summary:
      'Prince Vanani replaced nested cursors with set-based window functions and an indexed temp stock ledger, cutting a nightly inventory-sync stored procedure from 3 hours 50 minutes to 9–18 minutes (roughly 13–25x faster) on a multi-million-row stock ledger.',
    industry: 'Inventory-driven ERP (production SQL Server)',
    tools: ['SQL Server', 'T-SQL', 'Window functions', 'Temp-table indexing', 'Execution plans'],
    employer: 'Axone Infotech',
    period: 'Aug 2026 – Present',
    erpSystem: 'Production ERP (SQL Server)',
    module: 'Inventory & Costing',
    beforeMetric: '3h 50m nightly sync',
    afterMetric: '9–18m nightly sync',
    improvementPct: 'Up to 96% Faster',
    problem:
      'The nightly inventory sync took 3 hours 50 minutes because FIFO layer matching and running stock balances were calculated row by row with cursors across millions of stock-ledger rows.',
    rootCause:
      'Row-by-row nested cursors recalculated running balances across millions of ledger rows, with no temp-table indexing and no deterministic batch ordering.',
    solution:
      'Replaced the nested cursors with set-based window functions (SUM() OVER for running balances and batch allocation) and indexed #TempStockLedger on (ItemId, WarehouseId, TxnDate, TxnId), without altering base table schemas.',
    businessValue: 'Freed more than 3.5 hours of the nightly batch window.',
    sanitizedSqlConcept: `-- Set-based running balance replacing a row-by-row cursor (sanitized concept)
CREATE TABLE #TempStockLedger (
    ItemId INT NOT NULL,
    WarehouseId INT NOT NULL,
    TxnDate DATETIME2 NOT NULL,
    TxnId BIGINT NOT NULL,
    QtyDelta DECIMAL(18,4) NOT NULL,
    PRIMARY KEY CLUSTERED (ItemId, WarehouseId, TxnDate, TxnId)
);

SELECT ItemId, WarehouseId, TxnId,
       SUM(QtyDelta) OVER (PARTITION BY ItemId, WarehouseId
                           ORDER BY TxnDate, TxnId
                           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RunningQty
FROM #TempStockLedger;`,
    executionPlanComparison: [
      { step: 'Stock Ledger Scan', before: 'Clustered Index Scan + Key Lookup (8.4M rows)', after: 'Indexed #Temp Seek (Covering)' },
      { step: 'FIFO Layer Matching', before: 'Nested Cursor (O(N²) row-by-row)', after: 'Window Aggregate + Merge Join (O(N log N))' },
      { step: 'Total Elapsed Time', before: '3 hours 50 minutes', after: '9–18 minutes' },
    ],
    lastModified: '2026-10-24',
  },
  {
    id: 'cs-sp-tuning',
    code: 'ERP-CASE-02',
    title: 'Tuning a Live SQL Server ERP Query from 2.5 Minutes to 300 ms: SARGable Predicates and Scalar UDF Removal',
    question: 'How do you speed up a slow SQL Server query that scans multi-million-row tables and calls scalar functions?',
    summary:
      'Prince Vanani rewrote predicates to be SARGable, removed scalar UDFs from WHERE clauses, indexed temp tables and eliminated redundant subqueries, taking a live ERP query from 2.5 minutes to 300 ms (about 500x faster) without changing base table schemas.',
    industry: 'Enterprise ERP (production SQL Server)',
    tools: ['SQL Server', 'T-SQL', 'SARGable predicates', 'Execution plans', 'Temp-table indexing'],
    employer: 'Axone Infotech',
    period: 'Aug 2026 – Present',
    erpSystem: 'Enterprise SQL Server Production',
    module: 'Database Performance',
    beforeMetric: '2.5 min live query',
    afterMetric: '300 ms live query',
    improvementPct: '500x Faster',
    problem:
      'Critical ERP reporting and transactional stored procedures, including a live query that took 2.5 minutes, suffered from heavy blocking, parameter sniffing and redundant table scans on multi-million-row tables.',
    rootCause:
      'Non-SARGable predicates, scalar UDFs in WHERE clauses, unindexed temp tables, and repeated joins against large transaction tables.',
    solution:
      'Restructured queries with SARGable predicates, added clustered and non-clustered indexes on temp tables, and removed redundant subqueries without touching base schemas.',
    businessValue: 'Sub-second ERP screen loads (300 ms) instead of a 2.5-minute wait.',
    sanitizedSqlConcept: `-- Replacing scalar UDF + non-SARGable filter with SARGable range + #Temp index
CREATE INDEX IX_TempSales_DateParty ON #SalesFiltered (TxnDate, PartyId) INCLUDE (NetAmt);
SELECT PartyId, SUM(NetAmt) AS TotalSales
FROM #SalesFiltered
WHERE TxnDate >= @StartDate AND TxnDate < DATEADD(DAY, 1, @EndDate)
GROUP BY PartyId;`,
    executionPlanComparison: [
      { step: 'Live ERP Query', before: '2.5 minutes (Table Scan + Scalar UDF)', after: '300 milliseconds (Index Seek)' },
    ],
    lastModified: '2026-09-13',
  },
  {
    id: 'cs-mirroring',
    code: 'ERP-CASE-03',
    title: 'Implementing SQL Server Database Mirroring for High Availability and Disaster Recovery on a Production ERP',
    question: 'How do you add high availability and disaster recovery to a live SQL Server ERP database?',
    summary:
      'Prince Vanani designed and implemented SQL Server Database Mirroring on a production ERP database, replacing a single-node setup that had no automated disaster-recovery failover with a synchronized mirror copy for high availability and disaster recovery.',
    industry: 'Enterprise ERP (production SQL Server)',
    tools: ['SQL Server', 'Database Mirroring', 'High availability', 'Disaster recovery'],
    employer: 'Axone Infotech',
    period: 'Aug 2026 – Present',
    erpSystem: 'Enterprise SQL Server Production',
    module: 'High Availability & DR',
    beforeMetric: 'Single-node risk, no automated DR failover',
    afterMetric: 'Mirrored database for HA & DR',
    improvementPct: 'HA & DR Enabled',
    problem:
      'The production ERP database ran on a single node with no automated disaster-recovery failover, so a server failure put availability and data at risk.',
    rootCause: 'High availability and disaster recovery had not been designed into the production database architecture.',
    solution:
      'Designed and implemented SQL Server Database Mirroring between a principal and a mirror server so a synchronized copy of the production database is kept ready for failover, delivered under live-environment constraints.',
    businessValue: 'Resilient business continuity and a synchronized disaster-recovery copy of the production database.',
    sanitizedSqlConcept: `-- Database Mirroring setup outline (sanitized concept; server names are placeholders)
-- 1) Restore a full + log backup on the mirror server WITH NORECOVERY
-- 2) Create a mirroring endpoint on each server
-- 3) On the mirror server:
ALTER DATABASE ERP_DB SET PARTNER = 'TCP://principal.example.local:5022';
-- 4) On the principal server:
ALTER DATABASE ERP_DB SET PARTNER = 'TCP://mirror.example.local:5022';
-- Note: Microsoft has deprecated Database Mirroring in favour of Always On Availability Groups.`,
    executionPlanComparison: [
      { step: 'High availability', before: 'Single-node risk', after: 'Principal + mirror pair' },
      { step: 'Disaster recovery', before: 'No automated DR failover', after: 'Synchronized mirror copy ready for failover' },
    ],
    lastModified: '2026-10-06',
  },

  // ───────────────────────── Safal Infosoft (May 2025 – Aug 2026) ─────────────────────────
  {
    id: 'cs-roll-tracking',
    code: 'ERP-CASE-04',
    title: 'Roll-Packing ERP for a Plastic-Film Manufacturer: Detecting Missing Rolls and Making Edits and Rollbacks Safe',
    question: 'How do you detect missing rolls and make edits safe in a roll-packing plastic-film manufacturing ERP?',
    summary:
      'For Ecoplast, a plastic-film manufacturer, Prince Vanani designed an immutable roll-state ledger across Store, Production, QC and Dispatch. Any edit or rollback of an issue entry validates downstream receipt, QC and dispatch states, safely reverses dependent ledger impacts, and flags missing or unaccounted roll IDs in real time.',
    industry: 'Plastic-film manufacturing (roll packing)',
    tools: ['SQL Server', 'T-SQL', 'State-transition ledger', 'Lineage tracking', 'Exception reports'],
    client: 'Ecoplast',
    employer: 'Safal Infosoft',
    period: 'May 2025 – Aug 2026',
    erpSystem: 'Custom OpenLogic ERP for Ecoplast',
    module: 'Production & QC',
    beforeMetric: 'Silent roll mismatches on edits',
    afterMetric: 'Full lineage & rollback audit',
    improvementPct: 'Zero Ghost Stock',
    problem:
      'In a roll-packing plant, operators issued raw rolls to production, logged receipts, and later edited earlier issue entries. Downstream roll IDs then went missing or were double-counted in QC and Dispatch.',
    rootCause:
      'Issue and receipt records were mutable, with no state-transition guards and no roll-level lineage tracking across Store → Production → QC → Dispatch.',
    solution:
      'Designed an immutable roll-state ledger with dependency checks: any edit or rollback of an Issue validates the downstream Receipt, QC and Dispatch states, safely reverses dependent ledger impacts, and flags missing or unaccounted roll IDs in real time.',
    businessValue:
      'Prevented inventory shrinkage, stopped wrong stock calculations at dispatch, and gave plant managers instant roll traceability.',
    sanitizedSqlConcept: `-- Roll lineage & missing roll detector (sanitized concept)
SELECT r.RollBarcode,
       r.CurrentStage, -- Store | Production | QC | Dispatch
       CASE WHEN d.RollId IS NULL AND r.CurrentStage <> 'DISPATCHED'
            THEN 'MISSING_OR_UNACCOUNTED' ELSE 'OK' END AS AuditStatus
FROM dbo.RollMaster r
LEFT JOIN dbo.RollStageLedger d ON d.RollId = r.RollId AND d.IsReversed = 0;`,
    executionPlanComparison: [
      { step: 'Edit / Rollback Safety', before: 'Silent overwrite corrupting downstream stock', after: 'State-guarded cascading rollback' },
      { step: 'Missing Roll Audit', before: 'Discovered only during physical count', after: 'Real-time exception report' },
    ],
    lastModified: '2026-02-12',
  },
  {
    id: 'cs-intercompany',
    code: 'ERP-CASE-05',
    title: 'Intercompany Stock, Billing and Tax in an ERP: Supplier Invoice in Company A, Payment from Company B',
    question: 'How do you handle a supplier invoice booked in one company and paid by another company in an ERP?',
    summary:
      'For Ecoplast, Prince Vanani built an atomic intercompany posting workflow in a single SQL Server transaction: Company A books the goods receipt, inventory and supplier payable, Company B books the payment and an intercompany clearing entry, and stock, vendor outstanding and GST ledgers reconcile automatically with no manual month-end journals.',
    industry: 'Multi-company manufacturing accounting',
    tools: ['SQL Server', 'T-SQL', 'Serializable transactions', 'Intercompany clearing', 'GST ledgers'],
    client: 'Ecoplast',
    employer: 'Safal Infosoft',
    period: 'May 2025 – Aug 2026',
    erpSystem: 'Custom OpenLogic ERP (DataNote / FormEzy) for Ecoplast',
    module: 'Intercompany Accounting',
    beforeMetric: 'Manual cross-company journals',
    afterMetric: 'Automated dual-entity ledger & tax',
    improvementPct: 'Zero Mismatch',
    problem:
      'Supplier invoices were booked in Company A, which received the physical stock, while the payment was made from Company B. This broke stock valuation, vendor outstanding balances and GST/tax ledgers across both entities.',
    rootCause:
      'The single-company voucher architecture had no linked intercompany clearing account and no automated mirror-posting trigger or procedure.',
    solution:
      'Built an atomic intercompany posting workflow inside one serializable transaction: Company A books the GRN (goods receipt note), inventory and supplier payable; Company B books the payment and an intercompany receivable/clearing entry; tax and outstanding reports reconcile automatically.',
    businessValue: 'Audit-ready trial balances across sister concerns, with zero manual journal corrections at month-end.',
    sanitizedSqlConcept: `-- Atomic cross-entity posting skeleton (sanitized concept)
BEGIN TRY
    BEGIN TRAN;
    -- 1. Company A: Record Inventory + Supplier Liability + Tax Input
    EXEC dbo.sp_PostEntityLedger @EntityCode = 'COMP_A', @DocType = 'PUR_INV', @Amount = @BillAmt;
    -- 2. Company B: Record Bank Outflow + Intercompany Clearing
    EXEC dbo.sp_PostEntityLedger @EntityCode = 'COMP_B', @DocType = 'IC_PAY', @Amount = @PaidAmt;
    -- 3. Auto-settle Intercompany Due-To / Due-From Control Account
    EXEC dbo.sp_SyncIntercompanyClearing @SourceEntity = 'COMP_A', @PayEntity = 'COMP_B';
    COMMIT TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    THROW;
END CATCH;`,
    executionPlanComparison: [
      { step: 'Entity Voucher Sync', before: 'Manual Excel reconciliation at month-end', after: 'Atomic SQL Transaction (< 120ms)' },
      { step: 'Tax & Outstanding View', before: 'Split / orphaned balances across entities', after: 'Unified Intercompany Clearing Ledger' },
    ],
    lastModified: '2026-03-07',
  },
  {
    id: 'cs-outstanding',
    code: 'ERP-CASE-06',
    title: 'Cleaning Up 3–4 Years of Unreferenced Invoices and Payments in an ERP Outstanding Ledger',
    question: 'How do you reconcile years of unreferenced invoices, partial payments and overpayments in an ERP ledger?',
    summary:
      'For Ecoplast, Prince Vanani built a three-pass reconciliation engine in SQL Server: exact reference matching, then chronological party-wise FIFO knockoff for unreferenced payments, then configurable tolerance and advance carry-forward rules, so a payment of 2000.00 settles an invoice of 1999.40 and carries 0.60 forward as an unapplied advance.',
    industry: 'Receivables & payables accounting',
    tools: ['SQL Server', 'T-SQL', 'FIFO knockoff', 'Tolerance rules', 'Ledger aging'],
    client: 'Ecoplast',
    employer: 'Safal Infosoft',
    period: 'May 2025 – Aug 2026',
    erpSystem: 'Custom OpenLogic ERP for Ecoplast',
    module: 'Receivables & Ledger',
    beforeMetric: 'Ghost 0.60 & dual-entry errors',
    afterMetric: 'Clean aging & auto-knockoff',
    improvementPct: '100% Reconciled',
    problem:
      '3 to 4 years of unreferenced invoices, partial payments and overpayments (for example, a bill of 1999.40 paid as 2000.00) left either both entries open as outstanding or a permanent 0.60 residual balance.',
    rootCause:
      'Strict exact-amount and reference matching left unlinked receipts floating, with no chronological FIFO knockoff and no configurable rounding tolerance.',
    solution:
      'Built a multi-pass reconciliation engine: (1) exact reference match, (2) chronological party-wise FIFO knockoff for unreferenced payments, and (3) configurable tolerance and advance carry-forward rules, so 2000.00 settles 1999.40 and the 0.60 difference is carried as an unapplied advance.',
    businessValue: 'Restored accurate customer and vendor aging across 4 years of historical transactions without manual data cleanup.',
    sanitizedSqlConcept: `-- Multi-pass FIFO knockoff & tolerance logic (sanitized concept)
SELECT PartyId,
       InvoiceNo,
       BillAmount,
       AllocatedPaid,
       CASE
         WHEN ABS(BillAmount - AllocatedPaid) <= 1.00 THEN 0.00
         ELSE BillAmount - AllocatedPaid
       END AS NetOutstanding,
       CASE
         WHEN AllocatedPaid > BillAmount THEN AllocatedPaid - BillAmount
         ELSE 0.00
       END AS UnappliedAdvance
FROM dbo.vw_PartyLedgerKnockoff;`,
    executionPlanComparison: [
      { step: 'Historical Knockoff', before: 'Unlinked invoices + ghost 0.60 residuals', after: 'Chronological FIFO + Advance Carry-Forward' },
      { step: 'Aging Report Accuracy', before: 'Distorted 3–4 year balances', after: 'Audit-verified party statements' },
    ],
    lastModified: '2026-04-19',
  },
  {
    id: 'cs-fifo-drift',
    code: 'ERP-CASE-07',
    title: 'Fixing an 8-Year, 100 Million+ Inventory Valuation Mismatch by Re-Running FIFO Across All Vouchers',
    question: 'How do you fix a multi-million inventory valuation mismatch caused by backdated entries and zero-rate receipts and issues in an ERP?',
    summary:
      'For Narayan Powertech, an electrical equipment manufacturer, Prince Vanani diagnosed an inventory mismatch of more than 100 million in value and more than 50,000 in quantity that had gone unnoticed for 8 years, caused by backdated entries, row-by-row cursor loops and many receipt and issue entries posted at a zero rate. He re-ran FIFO over all GRNs and all receipt and issue entries, correcting the stock transactions and the current inventory to 100% FIFO accuracy.',
    industry: 'Electrical & electronic components manufacturing',
    tools: ['SQL Server', 'T-SQL', 'FIFO costing', 'GRN-based allocation', 'Weighted average rate', 'Window functions', 'Data validation'],
    client: 'Narayan Powertech',
    employer: 'Safal Infosoft',
    period: 'May 2025 – Aug 2026',
    erpSystem: 'Custom OpenLogic ERP (DataNote)',
    module: 'Inventory & Costing',
    beforeMetric: '100M+ value and 50,000+ quantity mismatch over 8 years',
    afterMetric: '100% FIFO accuracy; stock and value corrected',
    improvementPct: '100% FIFO Accuracy',
    problem:
      'Inventory stock and its valuation did not match, by more than 100 million in value and more than 50,000 in quantity, and nobody had noticed for 8 years. Backdated entries, row-by-row cursor loops and many receipt and issue entries posted at a zero rate caused FIFO stock rates to drift away from the real GRNs, so stock transactions were valued wrongly and the inventory value no longer matched stock.',
    rootCause:
      'Backdated entries were not re-sequenced into deterministic GRN order, cursor-based loops recalculated rates inconsistently, and zero-rate receipts and issues carried no cost, so valuation and stock diverged and the error accumulated for 8 years.',
    solution:
      'Took all GRNs and re-ran FIFO over every issue and receipt entry. The earliest GRNs are consumed first, an entry is split across GRNs partially when one GRN cannot cover it, and the weighted average rate per quantity is then calculated for the FIFO transactions. Cursor loops were replaced with set-based logic, which corrected the stock transactions and the current inventory to 100% FIFO accuracy. Dynamic validations were added where required so wrong entries (such as zero-rate postings) can no longer enter.',
    businessValue: 'Removed a hidden inventory mismatch of more than 100 million in value and more than 50,000 in quantity, restored 100% FIFO accuracy, and added validations that stop wrong stock entries at the source.',
    sanitizedSqlConcept: `-- 1) Find stock transactions posted at a zero rate (sanitized concept)
SELECT ItemId, TxnType, COUNT(*) AS ZeroRateRows
FROM dbo.StockTxn
WHERE Rate = 0
GROUP BY ItemId, TxnType;

-- 2) FIFO layers: the oldest GRN is consumed first (sanitized concept)
;WITH GrnLayers AS (
    SELECT ItemId, GrnId, GrnDate, Rate, Qty,
           SUM(Qty) OVER (PARTITION BY ItemId ORDER BY GrnDate, GrnId
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS CumInQty
    FROM dbo.GrnLines
)
SELECT ItemId, GrnId, Rate, Qty, CumInQty
FROM GrnLayers
ORDER BY ItemId, GrnDate, GrnId;`,
    executionPlanComparison: [
      { step: 'Stock transactions', before: 'Many receipts and issues at zero rate', after: 'Re-valued by re-running FIFO on all GRNs' },
      { step: 'Rate per quantity', before: 'Inconsistent', after: 'Weighted average rate per quantity on FIFO transactions' },
      { step: 'Quantity mismatch', before: 'More than 50,000 units out of line', after: 'Quantity reconciled to FIFO' },
      { step: 'Value mismatch', before: 'More than 100 million out of line', after: 'Value matches stock' },
      { step: 'Current inventory', before: 'Stock and value mismatched for 8 years', after: 'Current inventory at 100% FIFO accuracy' },
      { step: 'Wrong entries', before: 'Accepted silently', after: 'Blocked by dynamic validations' },
    ],
    lastModified: '2026-05-28',
  },
  {
    id: 'cs-costing-sales-order-stock',
    code: 'ERP-CASE-08',
    title: 'Overhead and Variable Costing, and Sales-Order-Wise Opening Stock, in a Manufacturing ERP',
    question: 'How do you add overhead and variable costs to finished-goods rates and track stock by sales order in an ERP?',
    summary:
      'For Narayan Powertech, Prince Vanani defined overhead and variable cost heads (labour, electricity, rent, water) in the finished-goods rate, added correct rate calculation for raw materials and job work, built a new sales-order-wise opening-stock logic in place of item-wise opening stock, and corrected dispatches that had been booked against other sales orders.',
    industry: 'Electrical & electronic components manufacturing',
    tools: ['SQL Server', 'T-SQL', 'Costing', 'Overhead allocation', 'Job-work rates', 'Sales-order stock', 'Data validation'],
    client: 'Narayan Powertech',
    employer: 'Safal Infosoft',
    period: 'May 2025 – Aug 2026',
    erpSystem: 'Custom OpenLogic ERP (DataNote)',
    module: 'Inventory & Costing',
    beforeMetric: 'FG rate without overheads; item-wise opening stock; dispatches against other orders',
    afterMetric: 'FG rate with overhead and variable costs; sales-order-wise stock; orders closed correctly',
    improvementPct: 'Costing Corrected',
    problem:
      'Finished-goods rates did not include overhead and variable costs, and raw-material and job-work rates were not calculated properly. Dispatch orders keep stock per sales order, but the ERP normally opens stock item-wise, so the opening stock did not fit. Some sales orders had been dispatched against other orders, which left fully dispatched orders showing as open.',
    rootCause:
      'Standard item-wise opening-stock logic cannot represent stock that is maintained per sales order, cost heads such as labour, electricity, rent and water were not defined in rate calculation, and dispatch entries could be posted against the wrong sales order.',
    solution:
      'Defined overhead and variable cost heads (labour, electricity rate, rental, water and similar) and included them when calculating the finished-goods rate. Added proper rate calculation for raw materials and job work. Designed new sales-order-wise opening-stock logic in place of item-wise opening stock, corrected the dispatch orders, and added dynamic validations where required so wrong entries are prevented.',
    businessValue: 'Finished-goods rates now reflect real production cost, stock and dispatch tie to the right sales order, and fully dispatched orders no longer show as open.',
    sanitizedSqlConcept: `-- Finished-goods rate = materials + job work + allocated overheads (sanitized concept)
SELECT p.ProductionId,
       p.MaterialCost + p.JobWorkCost
         + (p.LabourCost + p.ElectricityCost + p.RentCost + p.WaterCost) AS TotalCost,
       (p.MaterialCost + p.JobWorkCost
         + p.LabourCost + p.ElectricityCost + p.RentCost + p.WaterCost)
         / NULLIF(p.QtyProduced, 0) AS FgRatePerUnit
FROM dbo.ProductionCostSummary AS p;`,
    executionPlanComparison: [
      { step: 'Finished-goods rate', before: 'Without overhead and variable costs', after: 'Includes labour, electricity, rent and water' },
      { step: 'Raw-material and job-work rates', before: 'Not calculated properly', after: 'Proper rate calculation' },
      { step: 'Opening stock', before: 'Item-wise logic', after: 'Sales-order-wise logic' },
      { step: 'Dispatched orders', before: 'Dispatched against other orders; still shown open', after: 'Dispatch corrected; orders close correctly' },
    ],
    lastModified: '2026-07-16',
  },
  {
    id: 'cs-openlogic-erp-delivery',
    code: 'ERP-CASE-09',
    title: 'Delivering Customized ERPs on the OpenLogic ERP: All Modules for a Plastic-Film Manufacturer and a Trading ERP',
    question: 'How do you build a customized ERP covering all modules for a plastic-film manufacturer and a trading company?',
    summary:
      'At Safal Infosoft, Prince Vanani developed customized ERP systems on the OpenLogic ERP (DataNote and FormEzy) to each client’s requirements: all modules for Ecoplast, a plastic-film manufacturer, a trading ERP for AAA Hydraulics and a customized ERP for Elite Electronics, and he fixed ERP issues for Narayan Powertech, Ethical Energies, Annkoot Agrofoods and Starpipes.',
    industry: 'Manufacturing and trading ERP',
    tools: ['SQL Server', 'T-SQL', 'OpenLogic ERP', 'DataNote', 'FormEzy', 'Custom ERP development'],
    client: 'Ecoplast, AAA Hydraulics, Elite Electronics',
    employer: 'Safal Infosoft',
    period: 'May 2025 – Aug 2026',
    erpSystem: 'Custom OpenLogic ERP (DataNote / FormEzy)',
    module: 'ERP Architecture',
    beforeMetric: 'Client-specific requirements',
    afterMetric: 'Customized ERP delivered (all modules)',
    improvementPct: 'End-to-End ERP',
    problem:
      'Manufacturing and trading clients each needed an ERP tailored to their own processes rather than a generic package.',
    rootCause: 'Each business has its own workflows, modules and reporting needs, so a one-size-fits-all configuration does not fit.',
    solution:
      'Developed customized ERPs on the OpenLogic ERP as per each client’s requirements: all modules for Ecoplast, a trading ERP for AAA Hydraulics and a customized ERP for Elite Electronics, with SQL Server and T-SQL as the core logic layer.',
    businessValue: 'Each client received an ERP built around its own processes, including the roll-packing, intercompany and outstanding-reconciliation solutions described in the related case studies.',
    sanitizedSqlConcept: '',
    executionPlanComparison: [
      { step: 'Plastic-film manufacturer (Ecoplast)', before: 'Client-specific manufacturing requirements', after: 'Customized ERP covering all modules' },
      { step: 'Trading company (AAA Hydraulics)', before: 'Client-specific trading requirements', after: 'Customized trading ERP' },
      { step: 'Elite Electronics', before: 'Client-specific requirements', after: 'Customized ERP' },
    ],
    lastModified: '2026-08-13',
  },

  // ───────────────────────── Digiflutters (Oct 2024 – Apr 2025) ─────────────────────────
  {
    id: 'cs-aquadrop',
    code: 'ERP-CASE-10',
    title: 'AquaDrop: A Supply-Management System for the Unorganized Water-Capsule Industry',
    question: 'How do you digitalize inventory, orders and delivery tracking for an unorganized supply business?',
    summary:
      'Prince Vanani developed AquaDrop at Digiflutters, a data-driven supply-management system for the unorganized water-capsule supply industry that tracks inventory, orders and deliveries with real-time stock consistency, streamlining dispatch and eliminating manual tracking errors.',
    industry: 'Water-capsule supply (unorganized sector)',
    tools: ['SQL Server', 'Backend APIs', 'Inventory management', 'Delivery tracking'],
    employer: 'Digiflutters',
    period: 'Oct 2024 – Apr 2025',
    erpSystem: 'AquaDrop — Water Capsule Supply ERP',
    module: 'Supply & Distribution',
    beforeMetric: 'Manual tracking of stock, orders and deliveries',
    afterMetric: 'Real-time stock, order and delivery tracking',
    improvementPct: 'Manual Errors Eliminated',
    problem:
      'Vendors and delivery boys in the unorganized water-capsule supply business kept customers, orders and billing on paper. Paper gets wet and data was lost, and stock, orders and deliveries were tracked manually with errors.',
    rootCause: 'Records lived on paper that water can destroy, and no single system connected customers, orders, billing, routes and stock.',
    solution:
      'Built AquaDrop, a mobile app and web app on SQL Server and backend APIs. Delivery boys manage delivery routes, orders and customers; vendors manage customers, orders, billing, delivery boys, water consumption, usage and costing. Stock stays consistent in real time.',
    businessValue: 'Replaced wet-prone paper records with a digital system, streamlined dispatch workflows and eliminated manual tracking errors.',
    sanitizedSqlConcept: '',
    executionPlanComparison: [
      { step: 'Records', before: 'Paper that can get wet and lose data', after: 'Mobile and web app' },
      { step: 'Stock tracking', before: 'Manual and error-prone', after: 'Real-time stock consistency' },
      { step: 'Dispatch', before: 'Manual workflows', after: 'Streamlined dispatch workflows' },
    ],
    lastModified: '2025-04-30',
  },

  // ───────────────────────── Arastu Systems (Jan 2023 – Oct 2024) ─────────────────────────
  {
    id: 'cs-case-study-publisher',
    code: 'ERP-CASE-11',
    title: 'No-Deploy Publishing: A Marketing Team Publishes Case Studies by Filling a Form',
    question: 'How can a marketing team publish new case-study pages without a developer or a deployment?',
    summary:
      'At Arastu Systems, Prince Vanani built a workflow where the marketing team fills in a form to add a case study to the database and it appears on the live site instantly, replacing manual page creation, web-app builds and deployments.',
    industry: 'Marketing website automation',
    tools: ['Database-driven content', 'Form-based publishing', 'Automated deployment'],
    employer: 'Arastu Systems',
    period: 'Jan 2023 – Oct 2024',
    erpSystem: 'Company website and content workflow',
    module: 'Web Automation',
    beforeMetric: 'Manual page creation, app build and deployment',
    afterMetric: 'Fill a form, live instantly',
    improvementPct: 'No Developer Needed',
    problem:
      'To publish a case study, the marketing team had to have new pages created, the web app built and the site deployed manually.',
    rootCause: 'Case-study content was tied to code and deployments instead of being stored as data.',
    solution:
      'Built a database-driven publishing workflow: the marketing team adds the fields for a case study through a form, the data is saved to the database, and the live site reflects it immediately with no new pages, build or deployment.',
    businessValue: 'Marketing publishes case studies on its own, instantly and without developer effort.',
    sanitizedSqlConcept: '',
    executionPlanComparison: [
      { step: 'Publishing a case study', before: 'New pages + app build + manual deployment', after: 'Fill a form; live site updates instantly' },
      { step: 'Who does the work', before: 'Developers and marketing together', after: 'Marketing team alone' },
    ],
    lastModified: '2023-05-17',
  },
  {
    id: 'cs-aprs-banas',
    code: 'ERP-CASE-12',
    title: 'APRS: An Automated Production Reporting System for a Dairy, with Stock, Power and Water Forecasting',
    question: 'How do you automate production reporting and forecast stock, power and water needs in a dairy plant?',
    summary:
      'At Arastu Systems, Prince Vanani worked on APRS, an Automated Production Reporting System for Banas Dairy that measures machine, production and material-consumption data, calculates the stock, power and water required, and supports predictive analysis.',
    industry: 'Dairy production reporting',
    tools: ['SQL Server', 'IoT telemetry', 'Production reporting', 'Predictive analysis'],
    client: 'Banas Dairy',
    employer: 'Arastu Systems',
    period: 'Jan 2023 – Oct 2024',
    erpSystem: 'APRS (Automated Production Reporting System)',
    module: 'Industrial IoT & Reporting',
    beforeMetric: 'Machine, production and consumption data reported separately',
    afterMetric: 'Automated production reports with stock, power and water forecasts',
    improvementPct: 'Automated Reporting',
    problem:
      'A dairy plant needs timely, accurate reports on machine output, production and material consumption, and an estimate of the stock, power and water required.',
    rootCause: 'Machine, production and material-consumption data needed to be captured and combined into one reporting flow.',
    solution:
      'APRS measures machine data, production data and material consumption, calculates required stock, power and water, and applies predictive analysis.',
    businessValue: 'Automated production reporting and forward-looking estimates of stock, power and water for dairy operations.',
    sanitizedSqlConcept: '',
    executionPlanComparison: [
      { step: 'Production reporting', before: 'Machine, production and consumption data kept apart', after: 'Automated reports built from machine and production data' },
      { step: 'Resource planning', before: 'Stock, power and water needs not forecast from live data', after: 'Calculated stock, power and water needs plus predictive analysis' },
    ],
    lastModified: '2024-02-11',
  },
  {
    id: 'cs-data-logger',
    code: 'ERP-CASE-13',
    title: 'Custom Industrial Data Logger and Cosmos Monitoring: 20–30% Lower Operational Cost at ~99% Uptime',
    question: 'How do you build an industrial data logger and monitoring system that lowers operating cost?',
    summary:
      'At Arastu Systems, Prince Vanani built Cosmos, an industrial monitoring system, and a custom Data Logger for high-frequency IoT telemetry, reducing operational costs by 20–30%, cutting latency in IoT workflows and running in production at about 99% uptime.',
    industry: 'Industrial monitoring and IoT',
    tools: ['SQL Server', 'APIs', 'ThingWorx', 'IoT telemetry', 'Data logging'],
    employer: 'Arastu Systems',
    period: 'Jan 2023 – Oct 2024',
    erpSystem: 'Cosmos & Industrial Data Logger',
    module: 'Industrial IoT & Reporting',
    beforeMetric: 'Higher operating cost, IoT latency',
    afterMetric: '20–30% lower cost, ~99% uptime',
    improvementPct: '20–30% Cost Reduction',
    problem:
      'Industrial monitoring needed to handle high-frequency IoT telemetry reliably, with operational costs and workflow latency that were too high.',
    rootCause: 'Existing data capture and processing were costly and slow for the volume of telemetry.',
    solution:
      'Designed and implemented a custom Data Logger, built Cosmos for monitoring, and optimized the backend and database to reduce latency in IoT workflows.',
    businessValue: 'Operational costs reduced by 20–30% with about 99% production uptime.',
    sanitizedSqlConcept: '',
    executionPlanComparison: [
      { step: 'Operational cost', before: 'Baseline', after: '20–30% lower with the custom Data Logger' },
      { step: 'Uptime', before: 'Not stated', after: '~99% in production' },
    ],
    lastModified: '2023-08-29',
  },

  // ───────────────────────── Independent project (built May 2026, not for an employer) ─────────────────────────
  {
    id: 'cs-sql-agent',
    code: 'ERP-CASE-14',
    title: 'Automating SQL Server Monitoring and Optimization: A DMV-Based Tool That Cut Manual DB Operations by 60–70%',
    question: 'How do you automate SQL Server monitoring to find slow queries and index fragmentation?',
    summary:
      'In May 2026 Prince Vanani independently built SQL Agent, a monitoring and optimization suite that inspects tables, queries, stored procedures and functions using SQL Server DMVs, schedules recurring database jobs and surfaces slow queries and index fragmentation, reducing manual database operations by 60–70%.',
    industry: 'Database administration & automation',
    tools: ['SQL Server', 'DMVs', 'T-SQL', 'Python', 'Job scheduling'],
    employer: 'Independent project',
    period: 'May 2026',
    erpSystem: 'SQL Server production databases',
    module: 'DBA Automation',
    beforeMetric: 'Manual database checks',
    afterMetric: 'Automated monitoring & scheduled jobs',
    improvementPct: '60–70% Less Manual Work',
    problem:
      'Routine database work such as finding slow queries, checking index fragmentation and running recurring maintenance jobs was done by hand.',
    rootCause: 'No automated inspection of tables, queries, stored procedures and functions.',
    solution:
      'Built a monitoring and optimization suite on SQL Server DMVs, T-SQL and Python automation that inspects tables, queries, stored procedures and functions and schedules recurring database jobs.',
    businessValue: 'Proactively surfaced slow queries and index fragmentation and reduced manual database operations by 60–70%.',
    sanitizedSqlConcept: `-- Index fragmentation check using DMVs (sanitized concept)
SELECT OBJECT_NAME(ips.object_id) AS TableName,
       i.name AS IndexName,
       ips.avg_fragmentation_in_percent,
       ips.page_count
FROM sys.dm_db_index_physical_stats(DB_ID(), NULL, NULL, NULL, 'LIMITED') AS ips
JOIN sys.indexes AS i ON i.object_id = ips.object_id AND i.index_id = ips.index_id
WHERE ips.avg_fragmentation_in_percent > 30 AND ips.page_count > 1000
ORDER BY ips.avg_fragmentation_in_percent DESC;`,
    executionPlanComparison: [
      { step: 'Slow-query detection', before: 'Manual investigation', after: 'Automated, DMV-based detection' },
      { step: 'Recurring maintenance', before: 'Run by hand', after: 'Scheduled database jobs' },
    ],
    lastModified: '2026-06-13',
  },
];

export const GUIDES: Guide[] = [
  {
    id: 'guide-sp-tuning-checklist',
    slug: 'sql-server-stored-procedure-tuning-checklist',
    title: 'SQL Server Stored Procedure Tuning Checklist for Production ERP Databases',
    question: 'How do you speed up a slow SQL Server stored procedure without changing production table structures?',
    summary:
      'Start from the actual execution plan, make predicates SARGable, remove scalar UDFs from WHERE clauses, stage large intermediate results in indexed temp tables, replace cursors with set-based logic, remove redundant subqueries, then verify the results match and re-measure. Prince Vanani used this approach to cut a nightly inventory-sync procedure from 3 hours 50 minutes to 9–18 minutes and a live query from 2.5 minutes to 300 ms.',
    steps: [
      { name: 'Measure a baseline', detail: 'Run the procedure with realistic parameters, capture the actual execution plan and record duration and logical reads (SET STATISTICS IO, TIME ON). Without a baseline you cannot prove an improvement.' },
      { name: 'Find the expensive operators', detail: 'Look for table or clustered index scans on large tables, key lookups, spills to tempdb and large gaps between estimated and actual row counts. These point to the real bottleneck.' },
      { name: 'Make predicates SARGable', detail: 'Do not wrap indexed columns in functions or expressions in WHERE or JOIN clauses. Use range filters instead, for example TxnDate >= @StartDate AND TxnDate < DATEADD(DAY, 1, @EndDate), so the optimizer can use an index seek.' },
      { name: 'Remove scalar UDFs from large queries', detail: 'A scalar user-defined function in a WHERE clause or select list over a large table can force row-by-row execution. Inline the logic or join to a set-based source instead.' },
      { name: 'Stage large intermediate results in indexed temp tables', detail: 'Filter big transaction tables once into a temp table, then add a clustered or non-clustered index on the join and grouping keys before further processing.' },
      { name: 'Replace cursors and loops with set-based logic', detail: 'Running balances, FIFO allocation and similar calculations can usually be done in one pass with window functions such as SUM() OVER (PARTITION BY ... ORDER BY ...).' },
      { name: 'Eliminate redundant subqueries and repeated joins', detail: 'If the same large table is joined or queried several times, read it once, keep the result, and reuse it.' },
      { name: 'Check for parameter sniffing', detail: 'If a procedure is fast for some parameter values and slow for others, test OPTION (RECOMPILE), OPTIMIZE FOR, or splitting the procedure, and compare plans.' },
      { name: 'Keep the change production-safe', detail: 'Avoid altering permanent table structures on a live system. Test on a copy, and confirm the rewritten procedure returns the same results (row counts and checksums) as the original.' },
      { name: 'Re-measure and record the result', detail: 'Compare duration, reads and the plan against the baseline and write down the before/after numbers.' },
    ],
    relatedCaseIds: ['cs-sp-tuning', 'cs-inventory-sync'],
    lastModified: '2026-10-28',
  },
];

export const PROJECTS: ProjectRow[] = [
  {
    id: 1,
    name: "OpenLogic ERP (EasyBooks)",
    alias: "EasyBooks",
    category: "ERP & Finance",
    stack: "MS SQL Server, T-SQL, ASP.NET Core / FastAPI, React",
    status: "Production",
    slug: "easybooks-openlogic-erp",
    tagline: "A database-driven ERP that can be customized to any business logic without writing code.",
    summary: "Modular, SQL-driven ERP with dynamic workflows, role-based operations, accounting and inventory, adaptable to multiple industries without code changes.",
    overview: "EasyBooks is a database-driven ERP built on the OpenLogic approach. It covers masters, purchase, sales, CRM, HR, inventory, store, production, BOM, finance, accounting, taxation, e-way bill and standard GST reports. Behavior is driven by configuration stored in the database, so it can be customized without code, and it connects to third-party channels such as email and WhatsApp.",
    problem: "Businesses need an ERP that fits their own processes, but customizing most ERPs takes custom code and redeployment.",
    audience: "Businesses that need purchase, sales, inventory, production and accounting in one customizable system.",
    features: [
      "Modules: masters, purchase, sales, CRM, HR, inventory, store, production, BOM, finance, accounting and taxation",
      "E-way bill and standard GST reports",
      "No-code customization: there is no limit on the logic that can be configured",
      "Third-party integrations: an order received by email or WhatsApp can be entered into the ERP by filling a form",
      "Proforma invoices and invoices can be shared through the same integrations",
    ],
    outcomes: [
      "In production use",
      "Powers configurable business logic, intercompany accounting and high-throughput reporting",
    ],
    impact: "Powers configurable enterprise business logic, intercompany accounting and high-throughput reporting.",
    relatedCaseIds: ["cs-intercompany", "cs-outstanding"],
  },
  {
    id: 2,
    name: "DB Monitoring & Optimization Tool (SQL Agent)",
    alias: "SQL Agent",
    category: "DBA & Automation",
    stack: "MS SQL Server, DMVs, T-SQL, Python / Automation",
    status: "Production",
    slug: "sql-agent-database-monitoring-optimization",
    tagline: "An automated DBA that monitors SQL Server, finds slow queries and applies optimizations.",
    summary: "Autonomous SQL Server monitoring and optimization suite that inspects tables, queries, stored procedures and functions, and schedules recurring database jobs.",
    overview: "SQL Agent monitors a database, finds slow queries, stored procedures and functions, suggests optimizations and automates routine tuning work, such as adding suggested indexes, removing unused indexes and recommending partitioning. It aims to do the work an expert DBA does.",
    problem: "Finding slow queries, checking index health and running recurring maintenance is slow, manual work that depends on a DBA being available.",
    audience: "Teams and DBAs who run SQL Server production databases.",
    features: [
      "Monitors the database and finds slow queries, procedures and functions",
      "Suggests optimizations for what it finds",
      "Adds suggested indexes and removes unused indexes",
      "Suggests table partitioning",
      "Detects index fragmentation using SQL Server DMVs",
      "Schedules recurring database jobs",
    ],
    outcomes: [
      "Reduced manual database operations by 60–70%",
    ],
    impact: "Reduced manual database operations by 60–70% and proactively surfaced slow queries and index fragmentation.",
    builtAt: "Independent project",
    period: "May 2026",
    relatedCaseIds: ["cs-sql-agent"],
  },
  {
    id: 3,
    name: "FormPilot",
    category: "AI & Productivity",
    stack: "JavaScript, Node.js, HTML, OCR / Smart Field Matching",
    status: "Shipped",
    slug: "formpilot-ocr-form-autofill",
    tagline: "Turns an invoice, image or PDF into a filled-in web form.",
    summary: "Extracts data from any invoice, image or PDF using OCR and auto-fills it into any web form with smart, multi-language field matching.",
    overview: "FormPilot extracts data from an invoice, image or PDF using OCR and auto-fills it into any web form, matching fields intelligently across languages.",
    problem: "Re-typing data from invoices and documents into web forms is slow and error-prone.",
    audience: "Anyone who regularly copies data from documents into web forms.",
    features: [
      "OCR extraction from invoices, images and PDFs",
      "Auto-fills any web form",
      "Smart field matching that works across languages",
    ],
    impact: "Eliminates manual invoice-to-ERP data entry.",
    githubUrl: "https://github.com/princevanani/FormPilot-ProductPage",
  },
  {
    id: 4,
    name: "Zenith",
    category: "AI & Productivity",
    stack: "JavaScript, Browser Extension, 100% On-Device",
    status: "Shipped",
    slug: "zenith-form-autofill-extension",
    tagline: "A browser extension that learns what you type and fills it in next time.",
    summary: "Browser extension that learns your form fields as you type and auto-fills them elsewhere (scholarship, admission and government forms), 100% on-device.",
    overview: "Zenith is a browser extension that learns your form fields as you type and auto-fills them on other forms, such as scholarship, admission and government forms. It works 100% on-device.",
    problem: "Scholarship, admission and government forms ask for the same details again and again.",
    audience: "Students and applicants who fill many similar forms.",
    features: [
      "Learns form fields as you type",
      "Auto-fills the same details on other forms",
      "Runs 100% on-device",
    ],
    impact: "Zero-setup, privacy-first form automation.",
    githubUrl: "https://github.com/princevanani/Zenith",
  },
  {
    id: 5,
    name: "LeadOut",
    category: "AI & Productivity",
    stack: "Python / Node.js, WhatsApp & Email Automation",
    status: "Active",
    slug: "leadout-whatsapp-email-outreach-automation",
    tagline: "Automated WhatsApp and email outreach and follow-up for leads.",
    summary: "Autonomous WhatsApp and email outreach tool for automated lead engagement and follow-up workflows.",
    overview: "LeadOut is an autonomous outreach tool that contacts leads over WhatsApp and email and runs follow-up workflows automatically.",
    features: [
      "Automated WhatsApp outreach",
      "Automated email outreach",
      "Follow-up workflows for lead engagement",
    ],
    impact: "Automates multi-channel outreach pipelines.",
  },
  {
    id: 6,
    name: "God's Eye",
    category: "DBA & Automation",
    stack: "Monitoring, Web Dashboard, Telemetry",
    status: "Shipped",
    slug: "gods-eye-monitoring-dashboard",
    tagline: "A centralized dashboard for system activity and operational state.",
    summary: "Centralized monitoring dashboard for tracking system activity and operational state.",
    overview: "God's Eye is a centralized monitoring dashboard that tracks system activity and operational state in one web view.",
    features: [
      "Centralized web dashboard",
      "Tracks system activity and operational state",
      "Telemetry-based monitoring",
    ],
    impact: "Real-time operational observability.",
    githubUrl: "https://github.com/princevanani/God-s-Eye",
  },
  {
    id: 7,
    name: "VENUS — AI Personal Desktop Assistant",
    category: "AI & Productivity",
    stack: "Python, Voice Recognition, OS Automation",
    status: "Shipped",
    slug: "venus-ai-desktop-assistant",
    tagline: "A real-life Jarvis: a voice-enabled assistant that runs your desktop.",
    summary: "Voice-enabled personal desktop assistant with 80+ commands for routine system-level workflow automation.",
    overview: "VENUS is a voice-enabled personal assistant built as a real-life Jarvis. It automates the desktop, from opening and closing any app to sending messages, placing calls and taking appointments, holds general conversation, finds solutions to problems and solves complex math, physics and chemistry questions.",
    problem: "Routine desktop tasks and quick questions interrupt work and take many manual steps.",
    audience: "Anyone who wants hands-free control of their computer and a general-purpose assistant.",
    features: [
      "Opens and closes any app",
      "Sends messages and places calls to anyone",
      "Takes appointments",
      "General conversation",
      "Finds solutions to problems",
      "Solves complex math, physics and chemistry questions",
      "Voice recognition with 80+ commands",
    ],
    impact: "80+ automated desktop and developer commands.",
  },
  {
    id: 8,
    name: "AquaDrop — Water Capsule Supply ERP",
    category: "ERP & Finance",
    stack: "SQL Server, Backend APIs, Inventory & Delivery",
    status: "Shipped",
    slug: "aquadrop-water-capsule-supply-app",
    tagline: "A mobile and web app for managing water-capsule supply, from orders to billing.",
    summary: "Data-driven supply management system for inventory, orders and delivery tracking with real-time stock consistency.",
    overview: "AquaDrop is a water-capsule supply management system for vendors and delivery boys. It replaces paper records, which get wet and lose data, with a mobile app and a web app for managing delivery routes, orders, customers and billing.",
    problem: "Vendors and delivery boys kept records on paper that can get wet, so data was lost and orders, customers and billing were hard to manage.",
    audience: "Water-capsule vendors and their delivery boys.",
    features: [
      "Mobile app and web app",
      "Delivery boys manage delivery routes, orders and customers",
      "Vendors manage customers, orders and billing",
      "Vendors manage delivery boys, water consumption, usage and costing",
      "Real-time stock consistency",
    ],
    outcomes: [
      "Replaced wet-prone paper records with a digital system",
      "Eliminated manual tracking errors",
    ],
    impact: "Streamlined dispatch workflows and eliminated manual tracking errors.",
    builtAt: "Digiflutters",
    period: "Oct 2024 – Apr 2025",
    relatedCaseIds: ["cs-aquadrop"],
  },
  {
    id: 9,
    name: "TaskBooks",
    category: "AI & Productivity",
    stack: "HTML, JavaScript, Task Management",
    status: "Shipped",
    slug: "taskbooks-task-workflow-organizer",
    tagline: "A clean task and workflow organizer for fast daily execution.",
    summary: "Clean, structured task and workflow organizer built for fast daily execution.",
    overview: "TaskBooks is a structured task and workflow organizer built for fast daily execution.",
    features: [
      "Structured task organization",
      "Workflow organization",
      "Built for fast daily use",
    ],
    impact: "Lightweight personal and team task tracking.",
    githubUrl: "https://github.com/princevanani/TaskBooks",
  },
  {
    id: 10,
    name: "BucketList",
    category: "AI & Productivity",
    stack: "JavaScript, Web App",
    status: "Shipped",
    slug: "bucketlist-life-goals-tracker",
    tagline: "An interactive tracker for life goals and milestones.",
    summary: "Interactive life-goals and milestone tracker web app.",
    overview: "BucketList is an interactive web app for tracking life goals and milestones.",
    features: [
      "Life-goal tracking",
      "Milestone tracking",
      "Interactive web app",
    ],
    impact: "Full-stack personal milestone app.",
    githubUrl: "https://github.com/princevanani/BucketList",
  },
  {
    id: 11,
    name: "Cosmos & Industrial Data Logger",
    category: "Industrial & IoT",
    stack: "SQL Server, APIs, ThingWorx, IoT Telemetry",
    status: "Production",
    slug: "cosmos-industrial-monitoring-data-logger",
    tagline: "Industrial monitoring, a custom IoT data logger and a dairy production reporting system.",
    summary: "Industrial monitoring system (Cosmos), a custom Data Logger for high-frequency IoT telemetry, and APRS, an Automated Production Reporting System for Banas Dairy that measures machine, production and material-consumption data, calculates stock, power and water needs, and supports predictive analysis.",
    overview: "At Arastu Systems, Prince Vanani built Cosmos, an industrial monitoring system, and a custom Data Logger for high-frequency IoT telemetry. He also worked on APRS, an Automated Production Reporting System for Banas Dairy that measures machine, production and material-consumption data, calculates the stock, power and water required, and supports predictive analysis.",
    problem: "Industrial plants produce high-frequency machine and production data that has to be captured reliably and turned into reports and forecasts.",
    audience: "Industrial plants and dairies that need monitoring and production reporting.",
    features: [
      "Cosmos industrial monitoring system",
      "Custom Data Logger for high-frequency IoT telemetry",
      "APRS: machine, production and material-consumption reporting",
      "Calculates required stock, power and water",
      "Predictive analysis",
    ],
    outcomes: [
      "~99% uptime",
      "20–30% lower operational cost",
    ],
    impact: "~99% uptime and 20–30% operational cost reduction.",
    builtAt: "Arastu Systems",
    period: "Jan 2023 – Oct 2024",
    clients: ["Banas Dairy"],
    relatedCaseIds: ["cs-data-logger", "cs-aprs-banas"],
    githubUrl: "https://github.com/princevanani/Cosmos",
  },
  {
    id: 12,
    name: "Customized Client ERPs (DataNote & FormEzy)",
    category: "ERP & Finance",
    stack: "SQL Server, T-SQL, OpenLogic ERP (DataNote, FormEzy)",
    status: "Shipped",
    slug: "customized-client-erps-datanote-formezy",
    tagline: "Client-specific ERPs built on Safal Infosoft’s DataNote and FormEzy.",
    summary: "Customized ERP systems built to each client's requirements at Safal Infosoft: all modules for Ecoplast, a plastic-film manufacturer, a trading ERP for AAA Hydraulics and a customized ERP for Elite Electronics.",
    overview: "At Safal Infosoft, Prince Vanani customized DataNote and FormEzy, Safal’s products, to each client’s requirements: all modules for Ecoplast, a plastic-film manufacturer, a trading ERP for AAA Hydraulics and a customized ERP for Elite Electronics. He also resolved ERP and database issues for Narayan Powertech, Ethical Energies, Annkoot Agrofoods and Starpipes.",
    problem: "Each business has its own processes, so a generic ERP configuration does not fit.",
    audience: "Manufacturing and trading businesses that need an ERP built around their own workflows.",
    features: [
      "All modules customized for Ecoplast (plastic-film manufacturing, roll packing)",
      "Trading ERP for AAA Hydraulics",
      "Customized ERP for Elite Electronics",
      "Issue resolution for Narayan Powertech, Ethical Energies, Annkoot Agrofoods and Starpipes",
      "DataNote: Safal Infosoft’s ERP on the OpenLogic framework; per public listings, clients can customize input screens with validations and keep control of their database",
      "FormEzy: Safal Infosoft’s mobile-first form and data-automation platform; per public listings, with barcode scanning, location tracking, custom validations and open API integration",
    ],
    outcomes: [
      "Client-specific workflows delivered without rewriting the core product",
      "Solved roll-packing, intercompany, outstanding and inventory-costing problems for clients",
    ],
    impact: "Client-specific workflows delivered on a configurable ERP base without rewriting core code.",
    builtAt: "Safal Infosoft",
    period: "May 2025 – Aug 2026",
    clients: ["Ecoplast", "AAA Hydraulics", "Elite Electronics", "Narayan Powertech", "Ethical Energies", "Annkoot Agrofoods", "Starpipes"],
    relatedCaseIds: ["cs-openlogic-erp-delivery", "cs-roll-tracking", "cs-intercompany", "cs-outstanding", "cs-fifo-drift", "cs-costing-sales-order-stock"],
  },
];

export const SKILLS: SkillRow[] = [
  { id: 1, domain: 'Databases', technology: 'MS SQL Server, T-SQL, MongoDB', proficiency: 'Expert', appliedIn: 'Enterprise ERPs, multi-million-row workloads' },
  { id: 2, domain: 'SQL Performance Tuning', technology: 'Execution plan analysis, Indexing, SARGable predicates, Temp-table indexing, Set-based rewrites, Parameter sniffing, Blocking', proficiency: 'Expert', appliedIn: '3h50m → 9–18m nightly inventory sync, 2.5m → 300ms live query' },
  { id: 3, domain: 'Database Programming', technology: 'Stored Procedures, Dynamic SQL, Window functions, Transactions, TRY/CATCH error handling', proficiency: 'Expert', appliedIn: 'FIFO costing, intercompany posting, reconciliation engine' },
  { id: 4, domain: 'High Availability & DR', technology: 'SQL Server Database Mirroring, Disaster recovery', proficiency: 'Advanced', appliedIn: 'Production ERP failover and data synchronization' },
  { id: 5, domain: 'ERP & Accounting Domains', technology: 'OpenLogic ERP (DataNote, FormEzy), EasyBooks, FIFO costing, Intercompany accounting, Receivables reconciliation, GST ledgers', proficiency: 'Expert', appliedIn: 'Sales, Inventory, Manufacturing, QC, Accounting' },
  { id: 6, domain: 'Industry ERP Experience', technology: 'Plastic-film roll-packing ERP, electrical/electronic components costing, trading ERP, dairy production reporting; production-flow digitalization', proficiency: 'Advanced', appliedIn: 'Ecoplast, Narayan Powertech, AAA Hydraulics, Banas Dairy (APRS)' },
  { id: 7, domain: 'Backend', technology: 'Python, FastAPI, Node.js, ASP.NET Core, Entity Framework', proficiency: 'Advanced', appliedIn: 'REST APIs, automation tools, ERP backends' },
  { id: 8, domain: 'Frontend', technology: 'React.js, TypeScript, JavaScript, HTML, CSS', proficiency: 'Advanced', appliedIn: 'ERP dashboards, product pages, browser extensions' },
  { id: 9, domain: 'Tools & Industrial', technology: 'SSMS, Git, Postman, Selenium, ThingWorx', proficiency: 'Advanced', appliedIn: 'DBA workflows, Cosmos, APRS and data logger (industrial IoT), QA automation' },
];
