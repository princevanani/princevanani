import React, { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, X, ArrowRight } from 'lucide-react';
import { PROJECTS, CASE_STUDIES, ProjectRow } from '../data/portfolioData';

const CATEGORIES: Array<'All' | ProjectRow['category']> = [
  'All',
  'ERP & Finance',
  'DBA & Automation',
  'AI & Productivity',
  'Industrial & IoT',
];

const sectionTitle: React.CSSProperties = {
  margin: '18px 0 6px',
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: 0.6,
  textTransform: 'uppercase',
  color: 'var(--royal-primary)',
};

const bodyText: React.CSSProperties = {
  margin: 0,
  fontSize: 13.5,
  lineHeight: 1.65,
  color: 'var(--ink-secondary)',
};

const listStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: 18,
  fontSize: 13.5,
  lineHeight: 1.65,
  color: 'var(--ink-secondary)',
};

/** Detail view shown in a dialog when a project card is opened. */
const ProjectDetail: React.FC<{ proj: ProjectRow; onClose: () => void }> = ({ proj, onClose }) => {
  // Close on Escape and lock page scroll while the dialog is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const related = CASE_STUDIES.filter((c) => proj.relatedCaseIds?.includes(c.id));
  const builtLine = [proj.builtAt, proj.period].filter(Boolean).join(' · ');

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(11, 18, 32, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#ffffff',
          borderRadius: 14,
          width: '100%',
          maxWidth: 780,
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 24,
          borderTop: '4px solid var(--royal-accent)',
          boxShadow: '0 20px 60px rgba(11, 18, 32, 0.35)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
              <span className="pill pill-purple">{proj.category}</span>
              <span className={proj.status === 'Production' ? 'pill pill-success' : 'pill pill-gold'}>{proj.status}</span>
            </div>
            <h3
              id="project-detail-title"
              style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 800, color: 'var(--royal-deep)' }}
            >
              {proj.name}
            </h3>
            {proj.tagline && (
              <p style={{ margin: '6px 0 0', fontSize: 14, fontWeight: 600, color: 'var(--ink-secondary)' }}>{proj.tagline}</p>
            )}
            {builtLine && (
              <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--ink-secondary)' }}>
                {proj.builtAt === 'Independent project' ? 'Built as' : 'Built at'}: {builtLine}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close project details"
            style={{
              border: '1px solid var(--border-subtle)',
              background: '#ffffff',
              borderRadius: 8,
              width: 32,
              height: 32,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        <h4 style={sectionTitle}>Overview</h4>
        <p style={bodyText}>{proj.overview || proj.summary}</p>

        {proj.problem && (
          <>
            <h4 style={sectionTitle}>Problem it solves</h4>
            <p style={bodyText}>{proj.problem}</p>
          </>
        )}

        {proj.audience && (
          <>
            <h4 style={sectionTitle}>Who it is for</h4>
            <p style={bodyText}>{proj.audience}</p>
          </>
        )}

        {proj.features && proj.features.length > 0 && (
          <>
            <h4 style={sectionTitle}>Key features</h4>
            <ul style={listStyle}>
              {proj.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </>
        )}

        {proj.outcomes && proj.outcomes.length > 0 && (
          <>
            <h4 style={sectionTitle}>Outcomes</h4>
            <ul style={{ ...listStyle, color: 'var(--status-success)', fontWeight: 600 }}>
              {proj.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </>
        )}

        {proj.clients && proj.clients.length > 0 && (
          <>
            <h4 style={sectionTitle}>Clients</h4>
            <p style={bodyText}>{proj.clients.join(', ')}</p>
          </>
        )}

        <h4 style={sectionTitle}>Tech stack</h4>
        <div style={{ fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--royal-primary)' }}>{proj.stack}</div>

        {related.length > 0 && (
          <>
            <h4 style={sectionTitle}>Related case studies</h4>
            <ul style={listStyle}>
              {related.map((c) => (
                <li key={c.id}>
                  {c.title} <span style={{ opacity: 0.7 }}>({c.beforeMetric} → {c.afterMetric})</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {proj.githubUrl && (
          <a
            href={proj.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              marginTop: 18,
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--royal-accent)',
              textDecoration: 'none',
            }}
          >
            View on GitHub <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
};

export const ProjectsView: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ProjectRow['category']>('All');
  const [selected, setSelected] = useState<ProjectRow | null>(null);

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div style={{ maxWidth: 1220, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--royal-deep)' }}>
            Systems & Engineering Portfolio ({visible.length})
          </h2>
          <p style={{ margin: '3px 0 0', fontSize: 13, color: 'var(--ink-secondary)' }}>
            Enterprise ERPs, SQL Server automation tools, AI productivity apps, and industrial telemetry systems.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: filter === cat ? '1px solid var(--royal-primary)' : '1px solid var(--border-subtle)',
                background: filter === cat ? 'var(--royal-primary)' : '#ffffff',
                color: filter === cat ? '#ffffff' : 'var(--ink-secondary)',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visible.map((proj) => (
          <div
            key={proj.id}
            className="card"
            role="button"
            tabIndex={0}
            aria-label={`View details of ${proj.name}`}
            onClick={() => setSelected(proj)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(proj);
              }
            }}
            style={{
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 10,
              borderTop: '3px solid var(--royal-accent)',
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span className="pill pill-purple">{proj.category}</span>
                <span className={proj.status === 'Production' ? 'pill pill-success' : 'pill pill-gold'}>
                  {proj.status}
                </span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 15.5, fontWeight: 700, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FolderGit2 size={15} color="var(--royal-accent)" /> {proj.name}
              </h3>
              <p style={{ margin: '0 0 10px', fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
                {proj.tagline || proj.summary}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid var(--border-subtle)', paddingTop: 10 }}>
              <div style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--royal-primary)' }}>
                {proj.stack}
              </div>
              <div style={{ fontSize: 12, color: 'var(--status-success)', fontWeight: 600 }}>
                Impact: {proj.impact}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--royal-primary)',
                  }}
                >
                  View details <ArrowRight size={12} />
                </span>
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--royal-accent)',
                      textDecoration: 'none',
                    }}
                  >
                    GitHub <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && <ProjectDetail proj={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};