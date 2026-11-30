import React, { useState } from 'react';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { PROJECTS, ProjectRow } from '../data/portfolioData';

const CATEGORIES: Array<'All' | ProjectRow['category']> = [
  'All',
  'ERP & Finance',
  'DBA & Automation',
  'AI & Productivity',
  'Industrial & IoT',
];

export const ProjectsView: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ProjectRow['category']>('All');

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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: 14 }}>
        {visible.map((proj) => (
          <div
            key={proj.id}
            className="card"
            style={{
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 10,
              borderTop: '3px solid var(--royal-accent)',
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
                {proj.summary}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid var(--border-subtle)', paddingTop: 10 }}>
              <div style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--royal-primary)' }}>
                {proj.stack}
              </div>
              <div style={{ fontSize: 12, color: 'var(--status-success)', fontWeight: 600 }}>
                Impact: {proj.impact}
              </div>
              {proj.githubUrl && (
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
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
                  View on GitHub <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
