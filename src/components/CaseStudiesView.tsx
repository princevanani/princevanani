import React from 'react';
import { ArrowRight, CheckCircle2, Code2, Cpu, ShieldAlert, Wrench } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';

interface CaseStudiesViewProps {
  selectedCaseId: string;
  onSelectCase: (id: string) => void;
}

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({ selectedCaseId, onSelectCase }) => {
  const active = CASE_STUDIES.find((c) => c.id === selectedCaseId) || CASE_STUDIES[0];

  return (
    <div className="case-studies-grid">
      {/* Left Case Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--royal-primary)', padding: '2px 4px' }}>
          Production War Stories ({CASE_STUDIES.length})
        </div>
        {CASE_STUDIES.map((cs) => {
          const isSelected = cs.id === active.id;
          return (
            <button
              key={cs.id}
              onClick={() => onSelectCase(cs.id)}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: 10,
                border: isSelected ? '2px solid var(--royal-accent)' : '1px solid var(--border-subtle)',
                background: isSelected ? 'var(--bg-mist)' : '#ffffff',
                cursor: 'pointer',
                transition: 'all 0.14s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: 'var(--royal-accent)' }}>
                  {cs.code}
                </span>
                <span className="pill pill-success">{cs.improvementPct}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--royal-deep)', lineHeight: 1.35 }}>
                {cs.title}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)', marginTop: 4 }}>{cs.module}</div>
            </button>
          );
        })}
      </div>

      {/* Right Case Detail */}
      <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 8 }}>
            <span className="pill pill-purple">{active.code}</span>
            <span className="pill pill-gold">{active.erpSystem}</span>
            <span className="pill pill-success">{active.module}</span>
            {active.employer && (
              <span className="pill" style={{ background: 'var(--bg-canvas)', color: 'var(--ink-secondary)', border: '1px solid var(--border-subtle)' }}>
                {active.employer}{active.period ? ` • ${active.period}` : ''}
              </span>
            )}
            {active.industry && (
              <span className="pill" style={{ background: 'var(--bg-canvas)', color: 'var(--ink-secondary)', border: '1px solid var(--border-subtle)' }}>
                {active.industry}
              </span>
            )}
          </div>
          <h2 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--royal-deep)' }}>
            {active.title}
          </h2>
          {active.question && (
            <div style={{ fontSize: 12.5, color: 'var(--royal-primary)', fontWeight: 600, marginBottom: 8 }}>
              Q: {active.question}
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <span style={{ padding: '4px 10px', borderRadius: 6, background: 'var(--status-danger-bg)', color: 'var(--status-danger)', fontWeight: 600 }}>
              Before: {active.beforeMetric}
            </span>
            <ArrowRight size={15} color="var(--royal-accent)" />
            <span style={{ padding: '4px 10px', borderRadius: 6, background: 'var(--status-success-bg)', color: 'var(--status-success)', fontWeight: 700 }}>
              After: {active.afterMetric}
            </span>
          </div>
        </div>

        {/* Problem / Root Cause / Solution */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12.5, color: 'var(--status-danger)', marginBottom: 6 }}>
              <ShieldAlert size={14} /> Business & System Problem
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-primary)' }}>{active.problem}</p>
          </div>

          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12.5, color: 'var(--royal-primary)', marginBottom: 6 }}>
              <Cpu size={14} /> Root Cause Analysis
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-primary)' }}>{active.rootCause}</p>
          </div>

          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-mist)', border: '1px solid var(--border-strong)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12.5, color: 'var(--status-success)', marginBottom: 6 }}>
              <Wrench size={14} /> Production-Safe Solution
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-primary)' }}>{active.solution}</p>
          </div>
        </div>

        {/* Business Value */}
        <div style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--status-success-bg)', color: 'var(--status-success)', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircle2 size={16} /> Impact: {active.businessValue}
        </div>

        {/* Execution Plan Comparison */}
        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 13.5, fontWeight: 700, color: 'var(--royal-deep)' }}>
            Execution & Architecture Comparison
          </h3>
          <div className="sql-grid-wrap">
            <table className="sql-table">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Before Optimization</th>
                  <th>After Optimization</th>
                </tr>
              </thead>
              <tbody>
                {active.executionPlanComparison.map((row, i) => (
                  <tr key={i}>
                    <td data-label="Stage" style={{ fontWeight: 600, color: 'var(--royal-deep)' }}>{row.step}</td>
                    <td data-label="Before Optimization" style={{ color: 'var(--status-danger)' }}>{row.before}</td>
                    <td data-label="After Optimization" style={{ color: 'var(--status-success)', fontWeight: 600 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tools (optional) */}
        {active.tools && active.tools.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-secondary)', marginRight: 4 }}>Techniques & Tools:</span>
            {active.tools.map((tool) => (
              <span key={tool} className="pill pill-purple" style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                {tool}
              </span>
            ))}
          </div>
        )}

        {/* Sanitized SQL Concept (skip if empty) */}
        {active.sanitizedSqlConcept.trim() !== '' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--royal-deep)', marginBottom: 6 }}>
              <Code2 size={15} color="var(--royal-accent)" /> Sanitized Architectural Pattern (Representative T-SQL)
            </div>
            <pre
              style={{
                margin: 0,
                padding: 14,
                borderRadius: 8,
                background: '#22143d',
                color: '#f3effa',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                lineHeight: 1.55,
                overflowX: 'auto',
              }}
            >
              {active.sanitizedSqlConcept}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
