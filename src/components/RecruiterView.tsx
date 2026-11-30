import React from 'react';
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import { CASE_STUDIES, EXPERIENCES, KPI_METRICS, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

interface RecruiterViewProps {
  onSwitchToStudio: () => void;
}

export const RecruiterView: React.FC<RecruiterViewProps> = ({ onSwitchToStudio }) => {
  const handlePrintResume = () => {
    window.print();
  };

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 16px', background: 'var(--bg-canvas)' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Action Bar */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <button
            onClick={onSwitchToStudio}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 14px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: '#ffffff',
              color: 'var(--royal-primary)',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            <Terminal size={15} /> Switch to Interactive SQL & ERP Studio
          </button>

          <button
            onClick={handlePrintResume}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              background: 'var(--royal-primary)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            <Download size={15} /> Download / Print Resume (PDF)
          </button>
        </div>

        {/* Executive Header */}
        <div
          className="card"
          style={{
            padding: '24px 28px',
            borderTop: '5px solid var(--royal-primary)',
            background: '#ffffff',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--royal-deep)' }}>
                {PROFILE.name}
              </h1>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--royal-accent)', marginTop: 4 }}>
                {PROFILE.title}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 4 }}>
                {PROFILE.subtitle}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.5, color: 'var(--ink-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <MapPin size={14} color="var(--royal-accent)" /> {PROFILE.location}
              </div>
              <a href={`mailto:${PROFILE.email}`} style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--ink-primary)', textDecoration: 'none' }}>
                <Mail size={14} color="var(--royal-accent)" /> {PROFILE.email}
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Phone size={14} color="var(--royal-accent)" /> {PROFILE.phone}
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 2 }}>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--royal-accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  LinkedIn <ExternalLink size={12} />
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ color: 'var(--royal-accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  GitHub <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          <p style={{ margin: '16px 0 0', fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-secondary)', borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
            {PROFILE.summary}
          </p>
        </div>

        {/* 1-Click Impact Snapshot */}
        <div className="kpi-grid">
          {KPI_METRICS.map((kpi) => (
            <div className="kpi-card" key={kpi.label}>
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-value">{kpi.value}</div>
              <div className="kpi-sub">{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="card" style={{ padding: '22px 26px' }}>
          <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 800, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Briefcase size={17} color="var(--royal-accent)" /> Professional Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--royal-deep)' }}>
                      {exp.role} — {exp.company}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--royal-accent)', fontWeight: 600 }}>{exp.erpFocus}</div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-secondary)' }}>
                    {exp.period} • {exp.location}
                  </div>
                </div>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-primary)' }}>
                  {exp.highlights.map((h, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Signature ERP Case Studies */}
        <div className="card" style={{ padding: '22px 26px' }}>
          <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 800, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={17} color="var(--royal-accent)" /> Key ERP & Database Engineering Wins
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {CASE_STUDIES.map((cs) => (
              <div key={cs.id} style={{ padding: 12, borderRadius: 8, background: 'var(--bg-canvas)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--royal-accent)' }}>
                  {cs.code} • {cs.improvementPct}
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--royal-deep)', margin: '4px 0' }}>{cs.title}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{cs.businessValue}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Selected Projects */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
          <div className="card" style={{ padding: '20px 24px' }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 15.5, fontWeight: 800, color: 'var(--royal-deep)' }}>
              Core Technical Skills
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SKILLS.map((s) => (
                <div key={s.id} style={{ fontSize: 12.5 }}>
                  <strong style={{ color: 'var(--royal-deep)' }}>{s.domain}: </strong>
                  <span style={{ color: 'var(--ink-secondary)' }}>{s.technology}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: '20px 24px' }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 15.5, fontWeight: 800, color: 'var(--royal-deep)', display: 'flex', alignItems: 'center', gap: 7 }}>
              <GraduationCap size={17} color="var(--royal-accent)" /> Education & Key Systems
            </h2>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--royal-deep)' }}>{PROFILE.education.degree}</div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                {PROFILE.education.institution} • {PROFILE.education.graduated} ({PROFILE.education.cgpa})
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-primary)', lineHeight: 1.55 }}>
              <strong>Selected Systems:</strong>{' '}
              {PROJECTS.map((p) => p.name).join(' • ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
