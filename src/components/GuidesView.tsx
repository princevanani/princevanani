import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, GUIDES } from '../data/portfolioData';

interface GuidesViewProps {
  selectedGuideId?: string;
  onOpenCaseStudy: (caseId: string) => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  selectedGuideId,
  onOpenCaseStudy,
}) => {
  const visibleGuides = selectedGuideId
    ? GUIDES.filter((guide) => guide.id === selectedGuideId)
    : GUIDES;
  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--royal-deep)' }}>
          Engineering Playbooks & Runbooks ({visibleGuides.length})
        </h2>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--ink-secondary)' }}>
          Field-tested SQL Server & ERP engineering checklists derived from production incidents.
        </p>
      </div>

      {visibleGuides.map((guide) => {
        const relatedCases = CASE_STUDIES.filter((c) => guide.relatedCaseIds.includes(c.id));
        return (
          <div
            key={guide.id}
            className="card"
            style={{
              padding: 22,
              borderTop: '4px solid var(--royal-primary)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                <span className="pill pill-purple">
                  <BookOpen size={12} /> Playbook
                </span>
                <span className="pill pill-success">{guide.steps.length} Steps</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--royal-deep)' }}>
                {guide.title}
              </h3>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--royal-accent)', marginBottom: 6 }}>
                {guide.question}
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                {guide.summary}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {guide.steps.map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '11px 14px',
                    borderRadius: 8,
                    background: 'var(--bg-canvas)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: 'var(--royal-primary)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--royal-deep)', marginBottom: 2 }}>
                      {step.name}
                    </div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-primary)' }}>
                      {step.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {relatedCases.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-secondary)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <CheckCircle2 size={14} color="var(--status-success)" /> Related Case Studies:
                </span>
                {relatedCases.map((rc) => (
                  <button
                    key={rc.id}
                    onClick={() => onOpenCaseStudy(rc.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '5px 10px',
                      borderRadius: 6,
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-mist)',
                      color: 'var(--royal-deep)',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {rc.code}: {rc.module} <ArrowRight size={12} />
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
