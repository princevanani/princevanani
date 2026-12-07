import React from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { ABOUT, CASE_STUDIES, EXPERIENCES, KPI_METRICS, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';
import { WorkspaceTab } from './ObjectExplorer';

interface ErpDashboardViewProps {
  onNavigateTab: (tab: WorkspaceTab, caseId?: string) => void;
  onRunPresetSql: (sql: string) => void;
}

export const ErpDashboardView: React.FC<ErpDashboardViewProps> = ({ onNavigateTab, onRunPresetSql }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1220, margin: '0 auto' }}>
      {/* Hero Banner */}
      <div
        className="card"
        style={{
          padding: '22px 24px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f3effa 100%)',
          borderLeft: '5px solid var(--royal-primary)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div style={{ flex: '1 1 520px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <span className="pill pill-purple">
              <Database size={12} /> {PROFILE.sqlVersion}
            </span>
            <span className="pill pill-success">
              <ShieldCheck size={12} /> Production Mirroring Active
            </span>
            <span className="pill pill-gold">
              <Zap size={12} /> OpenLogic ERP (DataNote & FormEzy)
            </span>
          </div>

          <h1
            style={{
              margin: '0 0 6px',
              fontFamily: 'var(--font-display)',
              fontSize: 26,
              fontWeight: 800,
              color: 'var(--royal-deep)',
              letterSpacing: '-0.02em',
            }}
          >
            {PROFILE.name} — {PROFILE.title}
          </h1>
          <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)', fontSize: 13.5, lineHeight: 1.6 }}>
            {PROFILE.summary}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              onClick={() => onNavigateTab('sql-studio')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 15px',
                borderRadius: 8,
                border: 'none',
                background: 'var(--royal-primary)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              <Terminal size={15} /> Open Live SQL Query Studio
            </button>
            <button
              onClick={() => onNavigateTab('case-studies')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 15px',
                borderRadius: 8,
                border: '1px solid var(--border-strong)',
                background: '#ffffff',
                color: 'var(--royal-primary)',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              <Layers size={15} /> Inspect {CASE_STUDIES.length} ERP War Stories
            </button>
            <button
              onClick={() =>
                onRunPresetSql(
                  'SELECT id, company, role, period, erpFocus, keyImpact\nFROM dbo.Experience\nORDER BY id ASC;'
                )
              }
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '9px 14px',
                borderRadius: 8,
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-mist)',
                color: 'var(--royal-deep)',
                fontWeight: 600,
                fontSize: 12.5,
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
              }}
            >
              SELECT * FROM dbo.Experience
            </button>
          </div>
        </div>

        {/* Quick Instance Telemetry */}
        <div
          style={{
            flex: '0 1 290px',
            background: '#ffffff',
            border: '1px solid var(--border-strong)',
            borderRadius: 10,
            padding: '14px 16px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11.5,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ fontWeight: 700, color: 'var(--royal-primary)', fontSize: 12 }}>
            ERP_INSTANCE_HEALTH
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--ink-secondary)' }}>Location</span>
            <span style={{ fontWeight: 600 }}>Ahmedabad, IN</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--ink-secondary)' }}>Education</span>
            <span style={{ fontWeight: 600 }}>B.E. CE (8.15 CGPA)</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--ink-secondary)' }}>Shipped Systems</span>
            <span style={{ fontWeight: 600 }}>{PROJECTS.length} Projects</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--ink-secondary)' }}>GitHub / LinkedIn</span>
            <span style={{ display: 'flex', gap: 8 }}>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ color: 'var(--royal-accent)' }}>
                GitHub <ExternalLink size={10} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--royal-accent)' }}>
                LinkedIn <ExternalLink size={10} />
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="kpi-grid">
        {KPI_METRICS.map((kpi) => (
          <div className="kpi-card" key={kpi.label}>
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-sub">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Two-Column: ERP Case Studies Preview + Career Timeline */}
      <div className="dashboard-two-col">
        {/* Flagship Case Studies */}
        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 7 }}>
              <Cpu size={16} color="var(--royal-accent)" /> Production ERP & SQL Case Studies
            </h2>
            <button
              onClick={() => onNavigateTab('case-studies')}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--royal-accent)',
                fontWeight: 600,
                fontSize: 12,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              View All <ArrowRight size={13} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                onClick={() => onNavigateTab('case-studies', cs.id)}
                style={{
                  padding: '11px 13px',
                  borderRadius: 8,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-canvas)',
                  cursor: 'pointer',
                  transition: 'all 0.14s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--royal-accent)' }}>
                    {cs.code} • {cs.module}
                  </span>
                  <span className="pill pill-success">{cs.improvementPct}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--ink-primary)', marginBottom: 4 }}>
                  {cs.title}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>
                  <span style={{ textDecoration: 'line-through', opacity: 0.75 }}>{cs.beforeMetric}</span>
                  {' → '}
                  <strong style={{ color: 'var(--royal-deep)' }}>{cs.afterMetric}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Timeline */}
        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 7 }}>
              <Briefcase size={16} color="var(--royal-accent)" /> Professional Experience Ledger
            </h2>
            <span className="pill pill-purple">{EXPERIENCES.length} Roles</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  border: exp.isCurrent ? '1px solid var(--royal-accent)' : '1px solid var(--border-subtle)',
                  background: exp.isCurrent ? 'var(--bg-mist)' : '#ffffff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--royal-deep)' }}>
                      {exp.role} — {exp.company}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)', marginTop: 2 }}>
                      {exp.erpFocus}
                    </div>
                  </div>
                  <span
                    className={exp.isCurrent ? 'pill pill-purple' : 'pill'}
                    style={!exp.isCurrent ? { background: 'var(--bg-canvas)', color: 'var(--ink-secondary)' } : undefined}
                  >
                    {exp.period}
                  </span>
                </div>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12, color: 'var(--ink-primary)', lineHeight: 1.5 }}>
                  {exp.highlights.slice(0, 3).map((h, idx) => (
                    <li key={idx} style={{ marginBottom: 3 }}>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Approach & Domain Coverage (ABOUT) */}
      <div className="card" style={{ padding: 18 }}>
        <h2 style={{ margin: '0 0 6px', fontSize: 15.5, fontWeight: 800, color: 'var(--royal-deep)' }}>
          {ABOUT.headline}
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
          {ABOUT.short}
        </p>
        <div className="dashboard-two-col">
          <div style={{ padding: 12, borderRadius: 8, background: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--royal-primary)', marginBottom: 6 }}>
              Core Focus Areas
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-primary)' }}>
              {ABOUT.focusAreas.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: 12, borderRadius: 8, background: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--royal-primary)', marginBottom: 6 }}>
              Industries & Engineering Approach
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
              {ABOUT.industries.map((ind) => (
                <span key={ind} className="pill pill-purple">{ind}</span>
              ))}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-primary)' }}>
              {ABOUT.approach.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Skills Matrix */}
      <div className="card" style={{ padding: 18 }}>
        <h2 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 700, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 7 }}>
          <Award size={16} color="var(--royal-accent)" /> Technical Stack & Domain Matrix
        </h2>
        <div className="sql-grid-wrap">
          <table className="sql-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Domain</th>
                <th>Technologies</th>
                <th>Proficiency</th>
                <th>Production Application</th>
              </tr>
            </thead>
            <tbody>
              {SKILLS.map((s) => (
                <tr key={s.id}>
                  <td className="row-num">{s.id}</td>
                  <td data-label="Domain" style={{ fontWeight: 600, color: 'var(--royal-deep)' }}>{s.domain}</td>
                  <td data-label="Technologies" style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{s.technology}</td>
                  <td data-label="Proficiency">
                    <span className="pill pill-success">
                      <CheckCircle2 size={11} /> {s.proficiency}
                    </span>
                  </td>
                  <td data-label="Production Application">{s.appliedIn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
