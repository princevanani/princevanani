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
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  erpSystem: string;
  module: 'Inventory & Costing' | 'Intercompany Accounting' | 'Receivables & Ledger' | 'Production & QC' | 'Database Performance';
  beforeMetric: string;
  afterMetric: string;
  improvementPct: string;
  problem: string;
  rootCause: string;
  solution: string;
  businessValue: string;
  sanitizedSqlConcept: string;
  executionPlanComparison: {
    step: string;
    before: string;
    after: string;
  }[];
}

export interface SkillRow {
  id: number;
  domain: string;
  technology: string;
  proficiency: 'Expert' | 'Advanced' | 'Proficient';
  appliedIn: string;
}

export const PROFILE = {
  name: 'Prince Vanani',
  initials: 'PV',
  title: 'SQL Developer & ERP Systems Architect',
  subtitle: 'Database Performance Optimization | Enterprise ERP Workflows | Backend Systems',
  location: 'Ahmedabad, Gujarat, India',
  email: 'vananiprince820@gmail.com',
  phone: '+91 951 082 9576',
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
  summary:
    'SQL Server Developer and Backend Engineer specializing in high-volume ERP database engineering, extreme stored procedure optimization, and complex multi-company accounting & inventory logic. Proven track record reducing batch workloads from 3h 50m to 9–18 minutes and 2.5 minutes to 300ms, resolving 8-year FIFO valuation drift, and architecting SQL Server Database Mirroring for zero-surprise production reliability.',
};

export const KPI_METRICS = [
  {
    label: 'Batch SP Optimization',
    value: '3h 50m → 9–18m',
    sub: 'Up to 96% runtime reduction',
  },
  {
    label: 'Critical Query Tuning',
    value: '2.5m → 300ms',
    sub: '500x faster live ERP response',
  },
  {
    label: 'Inventory Sync Engine',
    value: '4 hrs → 12 mins',
    sub: '20x throughput on multi-million rows',
  },
  {
    label: 'High Availability',
    value: 'SQL Mirroring',
    sub: 'Zero-downtime DR & ~99% uptime',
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
    erpFocus: 'Custom OpenLogic ERP (DataNote & FormEzy)',
    keyImpact: '3h50m → 9-18m SP tuning, 2.5m → 300ms query fix, SQL Mirroring',
    highlights: [
      'Engineered and optimized complex SQL Server database solutions supporting enterprise ERP operations across sales, inventory, manufacturing, production, accounting, and reporting.',
      'Reduced a long-running stored procedure from 3 hours 50 minutes to 9–18 minutes and another critical procedure from 2.5 minutes to 300 milliseconds.',
      'Designed and implemented SQL Server Database Mirroring for high availability, data synchronization, and disaster recovery.',
      'Delivered production-safe optimizations under live-environment constraints without altering permanent production table structures.',
      'Resolved 8-year FIFO stock rate miscalculations, 4h → 12m inventory syncs, intercompany stock/accounting, unorganized outstanding reconciliation, and roll-packing rollback tracking.',
    ],
  },
  {
    id: 2,
    company: 'Safal Infosoft',
    role: 'SQL Developer',
    location: 'Ahmedabad, Gujarat',
    period: 'May 2025 – Aug 2026',
    isCurrent: false,
    erpFocus: 'High-Load SQL Server & Backend Integration',
    keyImpact: '8-yr FIFO & Intercompany fixes, 30–45% query execution reduction, ~25% fewer production data incidents',
    highlights: [
      'Optimized complex SQL queries and stored procedures using execution plan analysis and advanced indexing strategies (30–45% runtime reduction).',
      'Implemented robust validation and transactional integrity mechanisms, achieving near 100% data accuracy and ~25% fewer production incidents.',
      'Engineered reusable stored procedures and modular database components, reducing development effort by ~20%.',
    ],
  },
  {
    id: 3,
    company: 'Digiflutters',
    role: 'Software Engineer',
    location: 'Remote',
    period: 'Oct 2024 – Apr 2025',
    isCurrent: false,
    erpFocus: 'REST APIs & Database Bottleneck Resolution',
    keyImpact: '25–35% faster API response times under concurrent usage',
    highlights: [
      'Designed and implemented scalable REST APIs with optimized database interaction, improving response times by 25–35% under concurrent load.',
      'Identified and resolved backend and database bottlenecks ensuring consistent production stability.',
    ],
  },
  {
    id: 4,
    company: 'Arastu Systems',
    role: 'Software Engineer',
    location: 'Ahmedabad, Gujarat',
    period: 'Jan 2023 – Oct 2024',
    isCurrent: false,
    erpFocus: 'Industrial Monitoring (Cosmos, APRS) & Data Logger',
    keyImpact: '~99% uptime, 20–30% operational cost reduction via custom Data Logger',
    highlights: [
      'Built Cosmos (industrial monitoring system) and contributed to APRS with ~99% production uptime.',
      'Designed and implemented a custom Data Logger solution reducing operational costs by 20–30%.',
      'Reduced latency in IoT workflows through backend and database optimization.',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-fifo-sync',
    code: 'ERP-CASE-01',
    title: '8-Year FIFO Valuation Drift & 4h → 12m Inventory Sync',
    erpSystem: 'Custom OpenLogic ERP (DataNote)',
    module: 'Inventory & Costing',
    beforeMetric: '4 hrs sync + 8-yr FIFO drift',
    afterMetric: '12 mins sync + 100% FIFO accuracy',
    improvementPct: '95% Faster',
    problem:
      'Over 8 years of live operations, backdated stock entries, returns, and unindexed cursor loops caused FIFO (First-In, First-Out) stock rates to drift from actual purchase batches while the nightly inventory sync took 4 hours.',
    rootCause:
      'Row-by-row nested cursors recalculating running balances across millions of ledger rows without temp-table indexing or deterministic batch ordering.',
    solution:
      'Replaced nested cursors with set-based window functions (SUM() OVER / running batch allocation), indexed #TempStockLedger on (ItemId, WarehouseId, TxnDate, TxnId), and added production-safe reconciliation without altering base table schemas.',
    businessValue:
      'Eliminated 8 years of cumulative COGS & valuation distortion and freed 3.8 hours of nightly batch window.',
    sanitizedSqlConcept: `-- Production-safe set-based FIFO allocation pattern (sanitized concept)
CREATE TABLE #StockAlloc (
    ItemId INT NOT NULL,
    BatchId INT NOT NULL,
    TxnDate DATETIME2 NOT NULL,
    QtyDelta DECIMAL(18,4) NOT NULL,
    UnitCost DECIMAL(18,4) NOT NULL,
    PRIMARY KEY CLUSTERED (ItemId, TxnDate, BatchId)
);

;WITH RunningReceipt AS (
    SELECT ItemId, BatchId, UnitCost, QtyDelta,
           SUM(QtyDelta) OVER (PARTITION BY ItemId ORDER BY TxnDate, BatchId
                               ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS CumInQty
    FROM #StockAlloc
    WHERE QtyDelta > 0
)
SELECT ItemId, BatchId, UnitCost, CumInQty
FROM RunningReceipt OPTION (RECOMPILE);`,
    executionPlanComparison: [
      { step: 'Stock Ledger Scan', before: 'Clustered Index Scan + Key Lookup (8.4M rows)', after: 'Indexed #Temp Seek (Covering)' },
      { step: 'FIFO Layer Matching', before: 'Nested Cursor (O(N²) row-by-row)', after: 'Window Aggregate + Merge Join (O(N log N))' },
      { step: 'Total Elapsed Time', before: '4 hours 00 minutes', after: '12 minutes' },
    ],
  },
  {
    id: 'cs-intercompany',
    code: 'ERP-CASE-02',
    title: 'Cross-Entity Intercompany Stock, Billing & Taxation Engine',
    erpSystem: 'Custom OpenLogic ERP (DataNote / FormEzy)',
    module: 'Intercompany Accounting',
    beforeMetric: 'Manual cross-company journals',
    afterMetric: 'Automated dual-entity ledger & tax',
    improvementPct: 'Zero Mismatch',
    problem:
      'Supplier invoices were booked in Company A (receiving the physical stock), while payment was executed from Company B—breaking stock valuation, vendor outstanding balances, and GST/taxation ledgers across both entities.',
    rootCause:
      'Single-company voucher architecture had no linked intercompany clearing account or automated mirror-posting trigger/procedure.',
    solution:
      'Engineered an atomic intercompany posting workflow inside a single serializable transaction: Company A books GRN, Inventory, and Supplier Payable; Company B books Payment and Intercompany Receivable/Clearing; tax and outstanding reports reconcile automatically.',
    businessValue:
      '100% audit-ready trial balances across sister concerns with zero manual journal corrections at month-end.',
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
  },
  {
    id: 'cs-outstanding',
    code: 'ERP-CASE-03',
    title: 'Unorganized Outstanding Reconciliation (3–4 Year Legacy)',
    erpSystem: 'Custom OpenLogic ERP',
    module: 'Receivables & Ledger',
    beforeMetric: 'Ghost 0.60 & dual-entry errors',
    afterMetric: 'Clean aging & auto-knockoff',
    improvementPct: '100% Reconciled',
    problem:
      '3 to 4 years of unreferenced invoices, partial payments, and overpayments (e.g., bill of 1999.40 paid as 2000.00) caused either both entries to remain open as outstanding or left permanent 0.60 residual balances forever.',
    rootCause:
      'Strict exact-amount/reference matching left unlinked receipts floating without chronological FIFO knockoff or configurable rounding tolerance.',
    solution:
      'Built a multi-pass reconciliation engine: (1) exact reference match, (2) chronological party-wise FIFO knockoff for unreferenced payments, and (3) configurable tolerance/advance carry-forward rules so 2000.00 cleanly settles 1999.40 and carries 0.60 as unapplied advance.',
    businessValue:
      'Recovered accurate customer/vendor aging across 4 years of historical transactions without manual data cleanup.',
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
  },
  {
    id: 'cs-roll-tracking',
    code: 'ERP-CASE-04',
    title: 'Roll-Packing Missing Roll Detection & Safe Rollback Engine',
    erpSystem: 'Manufacturing ERP (Roll-Packing Client)',
    module: 'Production & QC',
    beforeMetric: 'Silent roll mismatches on edits',
    afterMetric: 'Full lineage & rollback audit',
    improvementPct: 'Zero Ghost Stock',
    problem:
      'In a roll-packing manufacturing plant, operators issued raw rolls to production, logged receipts, and later edited earlier issue entries—causing downstream roll IDs to go missing or double-count in QC and Dispatch.',
    rootCause:
      'Mutable issue/receipt records without state-transition guards or roll-level lineage tracking across Store → Production → QC → Dispatch.',
    solution:
      'Designed an immutable roll-state ledger with dependency checks: any edit or rollback on an Issue validates downstream Receipt/QC/Dispatch states, safely reverses dependent ledger impacts, and flags missing/unaccounted roll IDs in real time.',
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
  },
  {
    id: 'cs-sp-tuning',
    code: 'ERP-CASE-05',
    title: 'Extreme SP Tuning (3h50m → 9–18m & 2.5m → 300ms) + Mirroring',
    erpSystem: 'Enterprise SQL Server Production',
    module: 'Database Performance',
    beforeMetric: '3h50m batch / 2.5m live SP',
    afterMetric: '9–18m batch / 300ms live SP',
    improvementPct: '500x Peak Gain',
    problem:
      'Critical ERP reporting and transactional stored procedures suffered from severe blocking, parameter sniffing, and redundant table scans on multi-million-row tables—while production lacked automated DR failover.',
    rootCause:
      'Non-SARGable predicates, scalar UDFs in WHERE clauses, unindexed temp tables, and repeated joins against large transaction tables.',
    solution:
      'Restructured queries with SARGable predicates, temp-table clustered/non-clustered indexing, eliminated redundant subqueries without touching base schemas, and implemented SQL Server Database Mirroring for high availability.',
    businessValue:
      'Sub-second ERP screen loads (300ms) and resilient business continuity.',
    sanitizedSqlConcept: `-- Replacing scalar UDF + non-SARGable filter with SARGable range + #Temp index
CREATE INDEX IX_TempSales_DateParty ON #SalesFiltered (TxnDate, PartyId) INCLUDE (NetAmt);
SELECT PartyId, SUM(NetAmt) AS TotalSales
FROM #SalesFiltered
WHERE TxnDate >= @StartDate AND TxnDate < DATEADD(DAY, 1, @EndDate)
GROUP BY PartyId;`,
    executionPlanComparison: [
      { step: 'Live ERP Query', before: '2.5 minutes (Table Scan + Scalar UDF)', after: '300 milliseconds (Index Seek)' },
      { step: 'Heavy Batch SP', before: '3 hours 50 minutes', after: '9–18 minutes' },
      { step: 'High Availability', before: 'Single-node risk', after: 'SQL Server Database Mirroring' },
    ],
  },
];

export const PROJECTS: ProjectRow[] = [
  {
    id: 1,
    name: 'OpenLogic ERP (EasyBooks)',
    alias: 'EasyBooks',
    category: 'ERP & Finance',
    stack: 'MS SQL Server, T-SQL, ASP.NET Core / FastAPI, React',
    status: 'Production',
    summary: 'Modular SQL-driven ERP architecture supporting dynamic workflows, role-based operations, accounting, inventory, and multi-industry adaptability without code changes.',
    impact: 'Powers configurable enterprise business logic, intercompany accounting, and high-throughput reporting.',
  },
  {
    id: 2,
    name: 'DB Monitoring & Optimization Tool (SQL Agent)',
    alias: 'SQL Agent',
    category: 'DBA & Automation',
    stack: 'MS SQL Server, DMVs, T-SQL, Python / Automation',
    status: 'Production',
    summary: 'Autonomous database monitoring & optimization suite that inspects tables, queries, stored procedures, and functions, plus schedules recurring DB jobs.',
    impact: 'Reduced manual database operations by 60–70% and proactively surfaced slow queries & index fragmentation.',
  },
  {
    id: 3,
    name: 'FormPilot',
    category: 'AI & Productivity',
    stack: 'JavaScript, Node.js, HTML, OCR / Smart Field Matching',
    status: 'Shipped',
    summary: 'Copies data from any invoice, image, or PDF and auto-fills it into any web form with smart, multi-language field matching.',
    impact: 'Eliminates manual invoice-to-ERP data entry.',
    githubUrl: 'https://github.com/princevanani/FormPilot-ProductPage',
  },
  {
    id: 4,
    name: 'Zenith',
    category: 'AI & Productivity',
    stack: 'JavaScript, Browser Extension, 100% On-Device',
    status: 'Shipped',
    summary: 'Learns your form fields as you type and auto-fills them everywhere else — scholarship, admission, and government forms, 100% on-device.',
    impact: 'Zero-setup privacy-first form automation.',
    githubUrl: 'https://github.com/princevanani/Zenith',
  },
  {
    id: 5,
    name: 'LeadOut',
    category: 'AI & Productivity',
    stack: 'Python / Node.js, WhatsApp & Email Automation',
    status: 'Active',
    summary: 'Autonomous WhatsApp and email outreaching tool for automated lead engagement and follow-up workflows.',
    impact: 'Automates multi-channel outreach pipelines.',
  },
  {
    id: 6,
    name: "God's Eye",
    category: 'DBA & Automation',
    stack: 'Monitoring, Web Dashboard, Telemetry',
    status: 'Shipped',
    summary: 'Centralized visibility & surveillance/monitoring dashboard for tracking system activity and operational state.',
    impact: 'Real-time operational observability.',
    githubUrl: 'https://github.com/princevanani/God-s-Eye',
  },
  {
    id: 7,
    name: 'VENUS — AI Personal Desktop Assistant',
    category: 'AI & Productivity',
    stack: 'Python, Voice Recognition, OS Automation',
    status: 'Shipped',
    summary: 'Voice-enabled personal desktop assistant supporting 80+ commands for routine system-level workflow automation.',
    impact: '80+ automated desktop & developer commands.',
  },
  {
    id: 8,
    name: 'AquaDrop — Water Capsule Supply ERP',
    category: 'ERP & Finance',
    stack: 'SQL Server, Backend APIs, Inventory & Delivery',
    status: 'Shipped',
    summary: 'Data-driven supply management system for inventory, orders, and delivery tracking with real-time stock consistency.',
    impact: 'Streamlined dispatch workflows and eliminated manual tracking errors.',
  },
  {
    id: 9,
    name: 'TaskBooks',
    category: 'AI & Productivity',
    stack: 'HTML, JavaScript, Task Management',
    status: 'Shipped',
    summary: 'Clean, structured task and workflow organization app built for rapid daily execution.',
    impact: 'Lightweight personal & team task tracking.',
    githubUrl: 'https://github.com/princevanani/TaskBooks',
  },
  {
    id: 10,
    name: 'BucketList',
    category: 'AI & Productivity',
    stack: 'JavaScript, Web App',
    status: 'Shipped',
    summary: '"You only live once so make it an absolute cinema" — interactive life-goals & milestone tracker.',
    impact: 'Full-stack personal milestone app.',
    githubUrl: 'https://github.com/princevanani/BucketList',
  },
  {
    id: 11,
    name: 'Cosmos & Industrial Data Logger',
    category: 'Industrial & IoT',
    stack: 'SQL Server, APIs, ThingWorx, IoT Telemetry',
    status: 'Production',
    summary: 'Industrial monitoring system (Cosmos), APRS, and custom Data Logger handling high-frequency IoT telemetry.',
    impact: '~99% uptime and 20–30% operational cost reduction.',
    githubUrl: 'https://github.com/princevanani/Cosmos',
  },
];

export const SKILLS: SkillRow[] = [
  { id: 1, domain: 'Databases', technology: 'MS SQL Server, T-SQL, MongoDB', proficiency: 'Expert', appliedIn: 'Enterprise ERPs, Mirroring, Multi-million row workloads' },
  { id: 2, domain: 'Database Engineering', technology: 'Execution Plans, Indexing, Stored Procedures, Dynamic SQL, Mirroring', proficiency: 'Expert', appliedIn: '3h50m→9m & 2.5m→300ms optimizations' },
  { id: 3, domain: 'ERP Domains', technology: 'OpenLogic ERP (DataNote, FormEzy), EasyBooks, FIFO, Intercompany GL', proficiency: 'Expert', appliedIn: 'Sales, Inventory, Manufacturing, QC, Accounting' },
  { id: 4, domain: 'Backend', technology: 'Python, FastAPI, Node.js, ASP.NET Core, Entity Framework', proficiency: 'Advanced', appliedIn: 'REST APIs, Automation Tools, ERP Backends' },
  { id: 5, domain: 'Frontend', technology: 'React.js, TypeScript, JavaScript, HTML, CSS', proficiency: 'Advanced', appliedIn: 'ERP Dashboards, Product Pages, Extensions' },
  { id: 6, domain: 'Tools & Industrial', technology: 'SSMS, Git, Postman, Selenium, ThingWorx', proficiency: 'Advanced', appliedIn: 'DBA Workflows, Industrial IoT, QA Automation' },
];
