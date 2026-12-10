
import React from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Compass,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

import {
  CASE_STUDIES,
  EXPERIENCES,
  KPI_METRICS,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

export const AboutView: React.FC = () => {
  const basePath = import.meta.env.BASE_URL;

  const pageLinks = [
    { label: 'Explore Projects', href: `${basePath}projects/` },
    { label: 'Read Case Studies', href: `${basePath}case-studies/` },
    { label: 'Browse Guides', href: `${basePath}guides/` },
    { label: 'Recruiter View', href: `${basePath}recruiter/` },
  ];

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: '24px 16px',
        background: 'var(--bg-canvas)',
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        {/* Introduction */}
        <section
          className="card"
          style={{
            padding: '30px 28px',
            borderTop: '5px solid var(--royal-primary)',
            background: '#ffffff',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              color: 'var(--royal-accent)',
              letterSpacing: 1.2,
              marginBottom: 12,
            }}
          >
            ABOUT ME / PROFESSIONAL PROFILE
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 32,
              fontWeight: 800,
              color: 'var(--royal-deep)',
              lineHeight: 1.2,
            }}
          >
            {PROFILE.name}
          </h1>

          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: 'var(--royal-accent)',
              marginTop: 8,
            }}
          >
            {PROFILE.title}
          </div>

          <div
            style={{
              fontSize: 13,
              color: 'var(--ink-secondary)',
              marginTop: 5,
            }}
          >
            {PROFILE.subtitle}
          </div>

          <p
            style={{
              margin: '20px 0 0',
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
              fontSize: 14,
              lineHeight: 1.8,
              color: 'var(--ink-secondary)',
            }}
          >
            {PROFILE.summary}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              marginTop: 20,
              fontSize: 12.5,
              color: 'var(--ink-secondary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={14} color="var(--royal-accent)" />
              {PROFILE.location}
            </span>

            <a
              href={`mailto:${PROFILE.email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: 'var(--ink-secondary)',
                textDecoration: 'none',
              }}
            >
              <Mail size={14} color="var(--royal-accent)" />
              {PROFILE.email}
            </a>

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Phone size={14} color="var(--royal-accent)" />
              {PROFILE.phone}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 16 }}>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{
                color: 'var(--royal-accent)',
                fontWeight: 700,
                fontSize: 12.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              LinkedIn <ExternalLink size={12} />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              style={{
                color: 'var(--royal-accent)',
                fontWeight: 700,
                fontSize: 12.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              GitHub <ExternalLink size={12} />
            </a>
          </div>
        </section>

        {/* Professional Impact */}
        <section>
          <div style={{ marginBottom: 10 }}>
            <div
              style={{
                fontSize: 11,
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: 'var(--royal-accent)',
              }}
            >
              MEASURABLE OUTCOMES
            </div>
            <h2
              style={{
                margin: '4px 0 0',
                fontSize: 19,
                fontWeight: 800,
                color: 'var(--royal-deep)',
              }}
            >
              Impact in Numbers
            </h2>
          </div>

          <div className="kpi-grid">
            {KPI_METRICS.map((kpi) => (
              <div className="kpi-card" key={kpi.label}>
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-value">{kpi.value}</div>
                <div className="kpi-sub">{kpi.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Journey */}
        <section className="card" style={{ padding: '22px 26px' }}>
          <h2
            style={{
              margin: '0 0 16px',
              fontSize: 17,
              fontWeight: 800,
              color: 'var(--royal-deep)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Briefcase size={18} color="var(--royal-accent)" />
            My Professional Journey
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                style={{
                  borderBottom: '1px solid var(--border-subtle)',
                  paddingBottom: 16,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 14.5,
                        color: 'var(--royal-deep)',
                      }}
                    >
                      {exp.role} — {exp.company}
                    </div>

                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--royal-accent)',
                        fontWeight: 600,
                        marginTop: 3,
                      }}
                    >
                      {exp.erpFocus}
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {exp.period} • {exp.location}
                  </div>
                </div>

                <ul
                  style={{
                    margin: '10px 0 0',
                    paddingLeft: 18,
                    fontSize: 12.5,
                    lineHeight: 1.65,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {exp.highlights.map((highlight, index) => (
                    <li key={index} style={{ marginBottom: 5 }}>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Achievements */}
        <section className="card" style={{ padding: '22px 26px' }}>
          <div style={{ marginBottom: 14 }}>
            <div
              style={{
                fontSize: 11,
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: 'var(--royal-accent)',
              }}
            >
              SELECTED WORK
            </div>

            <h2
              style={{
                margin: '4px 0 0',
                fontSize: 17,
                fontWeight: 800,
                color: 'var(--royal-deep)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Award size={18} color="var(--royal-accent)" />
              Engineering Achievements
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 12,
            }}
          >
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                style={{
                  padding: 14,
                  borderRadius: 8,
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    color: 'var(--royal-accent)',
                  }}
                >
                  {cs.code} • {cs.improvementPct}
                </div>

                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: 'var(--royal-deep)',
                    margin: '6px 0',
                  }}
                >
                  {cs.title}
                </div>

                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--ink-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {cs.businessValue}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Expertise */}
        <section className="card" style={{ padding: '22px 26px' }}>
          <h2
            style={{
              margin: '0 0 14px',
              fontSize: 17,
              fontWeight: 800,
              color: 'var(--royal-deep)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Code2 size={18} color="var(--royal-accent)" />
            Technical Expertise
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: 14,
            }}
          >
            {SKILLS.map((skill) => (
              <div
                key={skill.id}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: 'var(--royal-deep)',
                    marginBottom: 5,
                  }}
                >
                  {skill.domain}
                </div>

                <div
                  style={{
                    fontSize: 12.5,
                    lineHeight: 1.6,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {skill.technology}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education and Systems */}
        <section className="recruiter-two-col">
          <div className="card" style={{ padding: '20px 24px' }}>
            <h2
              style={{
                margin: '0 0 12px',
                fontSize: 16,
                fontWeight: 800,
                color: 'var(--royal-deep)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <GraduationCap size={18} color="var(--royal-accent)" />
              Education
            </h2>

            <div
              style={{
                fontWeight: 700,
                fontSize: 13.5,
                color: 'var(--royal-deep)',
              }}
            >
              {PROFILE.education.degree}
            </div>

            <div
              style={{
                fontSize: 12.5,
                color: 'var(--ink-secondary)',
                marginTop: 5,
                lineHeight: 1.6,
              }}
            >
              {PROFILE.education.institution}
              <br />
              {PROFILE.education.graduated} ({PROFILE.education.cgpa})
            </div>
          </div>

          <div className="card" style={{ padding: '20px 24px' }}>
            <h2
              style={{
                margin: '0 0 12px',
                fontSize: 16,
                fontWeight: 800,
                color: 'var(--royal-deep)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Compass size={18} color="var(--royal-accent)" />
              Systems & Solutions
            </h2>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 7,
              }}
            >
              {PROJECTS.map((project) => (
                <span
                  key={project.id}
                  style={{
                    padding: '6px 9px',
                    borderRadius: 6,
                    background: 'var(--bg-canvas)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                    fontSize: 11.5,
                    fontWeight: 600,
                  }}
                >
                  {project.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Further */}
        <section
          className="card"
          style={{
            padding: '24px 26px',
            background: '#ffffff',
            borderLeft: '4px solid var(--royal-primary)',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              color: 'var(--royal-accent)',
            }}
          >
            EXPLORE THE PORTFOLIO
          </div>

          <h2
            style={{
              margin: '5px 0 8px',
              fontSize: 19,
              fontWeight: 800,
              color: 'var(--royal-deep)',
            }}
          >
            See the work behind the numbers.
          </h2>

          <p
            style={{
              margin: '0 0 18px',
              fontSize: 13,
              lineHeight: 1.7,
              color: 'var(--ink-secondary)',
            }}
          >
            Explore practical projects, engineering case studies, technical
            guides, and a dedicated professional overview.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {pageLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '9px 12px',
                  borderRadius: 7,
                  border: '1px solid var(--border-strong)',
                  color: 'var(--royal-primary)',
                  background: '#ffffff',
                  fontSize: 12.5,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
