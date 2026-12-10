
import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ListChecks } from 'lucide-react';
import { CASE_STUDIES, GUIDES } from '../data/portfolioData';

interface GuidesViewProps {
  selectedGuideId: string;
  onSelectGuide: (id: string) => void;
  onOpenCaseStudy: (caseId: string) => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  selectedGuideId,
  onSelectGuide,
  onOpenCaseStudy,
}) => {
  const active =
    GUIDES.find((guide) => guide.id === selectedGuideId) || GUIDES[0];

  if (!active) {
    return (
      <div className="card" style={{ padding: 22 }}>
        No guides are available yet.
      </div>
    );
  }

  const relatedCases = CASE_STUDIES.filter((study) =>
    active.relatedCaseIds.includes(study.id)
  );

  return (
    <div className="case-studies-grid">
      {/* Left Guide Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            color: 'var(--royal-primary)',
            padding: '2px 4px',
          }}
        >
          Engineering Guides ({GUIDES.length})
        </div>

        {GUIDES.map((guide) => {
          const isSelected = guide.id === active.id;

          return (
            <button
              key={guide.id}
              onClick={() => onSelectGuide(guide.id)}
              aria-current={isSelected ? 'page' : undefined}
              style={{
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: 10,
                border: isSelected
                  ? '2px solid var(--royal-accent)'
                  : '1px solid var(--border-subtle)',
                background: isSelected ? 'var(--bg-mist)' : '#ffffff',
                cursor: 'pointer',
                transition: 'all 0.14s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 6,
                  gap: 8,
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 11,
                    fontWeight: 700,
                    color: 'var(--royal-accent)',
                  }}
                >
                  <BookOpen size={13} />
                  PLAYBOOK
                </span>

                <span className="pill pill-success">
                  {guide.steps.length} Steps
                </span>
              </div>

              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: 'var(--royal-deep)',
                  lineHeight: 1.4,
                }}
              >
                {guide.title}
              </div>

              <div
                style={{
                  fontSize: 11.5,
                  color: 'var(--ink-secondary)',
                  marginTop: 5,
                  lineHeight: 1.4,
                }}
              >
                {guide.question}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Guide Detail */}
      <div
        className="card"
        style={{
          padding: 22,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Guide Header */}
        <div
          style={{
            borderBottom: '1px solid var(--border-subtle)',
            paddingBottom: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              alignItems: 'center',
              marginBottom: 8,
            }}
          >
            <span className="pill pill-purple">
              <BookOpen size={12} /> Engineering Playbook
            </span>
            <span className="pill pill-success">
              {active.steps.length} Steps
            </span>
          </div>

          <h2
            style={{
              margin: '0 0 8px',
              fontFamily: 'var(--font-display)',
              fontSize: 20,
              fontWeight: 800,
              color: 'var(--royal-deep)',
            }}
          >
            {active.title}
          </h2>

          <div
            style={{
              fontSize: 12.5,
              color: 'var(--royal-primary)',
              fontWeight: 600,
              marginBottom: 8,
              lineHeight: 1.5,
            }}
          >
            {active.question}
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 13,
              lineHeight: 1.7,
              color: 'var(--ink-secondary)',
            }}
          >
            {active.summary}
          </p>
        </div>

        {/* Step-by-Step Guide */}
        <div>
          <h3
            style={{
              margin: '0 0 10px',
              fontSize: 13.5,
              fontWeight: 700,
              color: 'var(--royal-deep)',
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <ListChecks size={16} color="var(--royal-accent)" />
            Step-by-Step Implementation
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {active.steps.map((step, index) => (
              <div
                key={`${active.id}-${index}`}
                style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  gap: 11,
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    width: 25,
                    height: 25,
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
                  {index + 1}
                </span>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 13,
                      color: 'var(--royal-deep)',
                      marginBottom: 4,
                    }}
                  >
                    {step.name}
                  </div>

                  <div
                    style={{
                      fontSize: 12.5,
                      lineHeight: 1.65,
                      color: 'var(--ink-primary)',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {step.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Case Studies */}
        {relatedCases.length > 0 && (
          <div
            style={{
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12.5,
                fontWeight: 700,
                color: 'var(--ink-secondary)',
              }}
            >
              <CheckCircle2 size={15} color="var(--status-success)" />
              Related Production Case Studies
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {relatedCases.map((study) => (
                <button
                  key={study.id}
                  onClick={() => onOpenCaseStudy(study.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '7px 10px',
                    borderRadius: 6,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-mist)',
                    color: 'var(--royal-deep)',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {study.code}: {study.module}
                  <ArrowRight size={12} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
