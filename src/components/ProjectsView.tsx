import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { PROJECTS, CASE_STUDIES, ProjectRow } from '../data/portfolioData';

const CATEGORIES: Array<'All' | ProjectRow['category']> = [
  'All',
  'ERP & Finance',
  'DBA & Automation',
  'AI & Productivity',
  'Industrial & IoT',
];

const TINT = 'color-mix(in srgb, var(--royal-primary) 8%, #ffffff)';
const TINT_BORDER = 'color-mix(in srgb, var(--royal-primary) 25%, #ffffff)';

const greyPill: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '3px 10px',
  borderRadius: 999,
  border: '1px solid var(--border-subtle)',
  background: '#ffffff',
  color: 'var(--ink-secondary)',
  fontSize: 11.5,
  fontWeight: 600,
};

const infoCard = (highlight = false): React.CSSProperties => ({
  padding: 16,
  borderRadius: 10,
  border: `1px solid ${highlight ? TINT_BORDER : 'var(--border-subtle)'}`,
  background: highlight ? TINT : '#ffffff',
});

const infoTitle = (color: string): React.CSSProperties => ({
  margin: '0 0 8px',
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  fontSize: 13.5,
  fontWeight: 800,
  color,
});

const infoText: React.CSSProperties = {
  margin: 0,
  fontSize: 13.5,
  lineHeight: 1.65,
  color: 'var(--ink-secondary)',
};

/** 'MS SQL Server, T-SQL, ASP.NET Core / FastAPI' -> ['MS SQL Server', 'T-SQL', 'ASP.NET Core', 'FastAPI'] */
const splitStack = (stack: string) =>
  stack
    .split(/,\s*|\s\/\s/)
    .map((s) => s.trim())
    .filter(Boolean);

interface ProjectDetailProps {
  proj: ProjectRow;
  onClose: () => void;
  /** Called with a CASE_STUDIES id when a related case study is clicked. Wire this to your case-study view. */
  onOpenCaseStudy?: (caseId: string) => void;
}

/** Project detail popup, laid out like the case-study view. */
const ProjectDetail: React.FC<ProjectDetailProps> = ({ proj, onClose, onOpenCaseStudy }) => {
  // Close on Escape and lock page scroll while the popup is open.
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
  const builtLine = [proj.builtAt === 'Independent project' ? 'Independent project' : proj.builtAt, proj.period]
    .filter(Boolean)
    .join(' • ');
  const code = `PROJECT-${String(proj.id).padStart(2, '0')}`;
  const tools = splitStack(proj.stack);

  const infoCards: React.ReactNode[] = [];
  if (proj.problem) {
    infoCards.push(
      <div key="problem" style={infoCard()}>
        <h4 style={infoTitle('var(--status-danger, #c0392b)')}>
          <ShieldAlert size={15} /> Problem It Solves
        </h4>
        <p style={infoText}>{proj.problem}</p>
      </div>,
    );
  }
  if (proj.audience) {
    infoCards.push(
      <div key="audience" style={infoCard()}>
        <h4 style={infoTitle('var(--royal-deep)')}>
          <Users size={15} /> Who It Is For
        </h4>
        <p style={infoText}>{proj.audience}</p>
      </div>,
    );
  }
  infoCards.push(
    <div key="overview" style={infoCard(true)}>
      <h4 style={infoTitle('var(--royal-primary)')}>
        <Wrench size={15} /> What It Does
      </h4>
      <p style={infoText}>{proj.overview || proj.summary}</p>
    </div>,
  );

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
          position: 'relative',
          background: '#ffffff',
          borderRadius: 14,
          width: '100%',
          maxWidth: 980,
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          boxShadow: '0 20px 60px rgba(11, 18, 32, 0.35)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 32,
            height: 32,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            border: '1px solid var(--border-subtle)',
            background: '#ffffff',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        {/* tag row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingRight: 44 }}>
          <span className="pill pill-purple">{code}</span>
          <span className="pill pill-gold">{proj.category}</span>
          <span className="pill pill-success">{proj.status}</span>
          {builtLine && <span style={greyPill}>{builtLine}</span>}
        </div>

        {/* title + tagline */}
        <div>
          <h2
            id="project-detail-title"
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 24,
              fontWeight: 800,
              lineHeight: 1.25,
              color: 'var(--royal-deep)',
            }}
          >
            {proj.name}
          </h2>
          {proj.tagline && (
            <p style={{ margin: '6px 0 0', fontSize: 14, fontWeight: 600, color: 'var(--ink-secondary)' }}>
              {proj.tagline}
            </p>
          )}
        </div>

        {/* problem / audience / what it does */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14 }}>
          {infoCards}
        </div>

        {/* impact banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 8,
            padding: '10px 14px',
            borderRadius: 8,
            background: 'color-mix(in srgb, var(--status-success) 10%, #ffffff)',
            border: '1px solid color-mix(in srgb, var(--status-success) 25%, #ffffff)',
            color: 'var(--status-success)',
            fontSize: 13.5,
            fontWeight: 700,
          }}
        >
          <CheckCircle2 size={16} style={{ marginTop: 2, flexShrink: 0 }} />
          <span>Impact: {proj.impact}</span>
        </div>

        {/* key features */}
        {proj.features && proj.features.length > 0 && (
          <div>
            <h3 style={{ margin: '4px 0 8px', fontSize: 15, fontWeight: 800, color: 'var(--royal-deep)' }}>
              Key Features
            </h3>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                border: `1px solid ${TINT_BORDER}`,
                borderRadius: 8,
                overflow: 'hidden',
                fontSize: 13,
              }}
            >
              <thead>
                <tr style={{ background: TINT }}>
                  <th style={{ textAlign: 'left', padding: '9px 12px', color: 'var(--ink-secondary)', fontWeight: 700 }}>
                    Capability
                  </th>
                </tr>
              </thead>
              <tbody>
                {proj.features.map((f) => (
                  <tr key={f} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '9px 12px', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{f}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* outcomes */}
        {proj.outcomes && proj.outcomes.length > 0 && (
          <div>
            <h3 style={{ margin: '4px 0 6px', fontSize: 15, fontWeight: 800, color: 'var(--royal-deep)' }}>
              Outcomes
            </h3>
            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                fontSize: 13.5,
                lineHeight: 1.65,
                color: 'var(--status-success)',
                fontWeight: 600,
              }}
            >
              {proj.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        )}

        {/* clients */}
        {proj.clients && proj.clients.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-secondary)' }}>Clients:</span>
            {proj.clients.map((c) => (
              <span key={c} style={greyPill}>
                {c}
              </span>
            ))}
          </div>
        )}

        {/* stack & tools */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-secondary)' }}>Stack &amp; Tools:</span>
          {tools.map((t) => (
            <span
              key={t}
              style={{
                padding: '3px 10px',
                borderRadius: 999,
                background: TINT,
                border: `1px solid ${TINT_BORDER}`,
                color: 'var(--royal-primary)',
                fontSize: 11.5,
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* related case studies */}
        {related.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--ink-secondary)',
              }}
            >
              <CheckCircle2 size={15} color="var(--status-success)" /> Related Case Studies:
            </span>
            {related.map((c) => (
              <a
                key={c.id}
                href={`#case-study-${c.id}`}
                onClick={(e) => {
                  if (onOpenCaseStudy) {
                    e.preventDefault();
                    onOpenCaseStudy(c.id);
                  }
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 8,
                  background: TINT,
                  border: `1px solid ${TINT_BORDER}`,
                  color: 'var(--royal-deep)',
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                {c.code}: {c.module} <ArrowRight size={13} />
              </a>
            ))}
          </div>
        )}

        {proj.githubUrl && (
          <a
            href={proj.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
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

interface ProjectsViewProps {
  selectedProjectId?: number;
  onOpenCaseStudy?: (caseId: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  selectedProjectId,
  onOpenCaseStudy,
}) => {
  const [filter, setFilter] = useState<'All' | ProjectRow['category']>('All');
  const [selected, setSelected] = useState<ProjectRow | null>(null);

  const directProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId)
    : undefined;

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  if (directProject) {
    return (
      <div style={{ maxWidth: 1220, margin: '0 auto', padding: 16 }}>
        <ProjectDetail
          proj={directProject}
          onClose={() => {
            window.history.pushState(null, '', `${import.meta.env.BASE_URL}projects/`);
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}
          onOpenCaseStudy={onOpenCaseStudy}
        />
      </div>
    );
  }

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

      {selected && (
        <ProjectDetail
          proj={selected}
          onClose={() => setSelected(null)}
          onOpenCaseStudy={(id) => {
            setSelected(null);
            onOpenCaseStudy?.(id);
          }}
        />
      )}
    </div>
  );
};