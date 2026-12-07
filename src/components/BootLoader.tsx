import React, { useEffect, useState } from 'react';
import { CheckCircle2, Database, Loader2, Server, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, PROFILE, PROJECTS } from '../data/portfolioData';

interface BootLoaderProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  {
    text: `Connecting to ${PROFILE.serverInstance} (${PROFILE.sqlVersion})...`,
    badge: 'TCP/1433',
  },
  {
    text: 'Verifying Database Mirroring & Read-Only Sandbox...',
    badge: 'SYNCHRONIZED',
  },
  {
    text: `Mounting ${PROFILE.databaseName} (${CASE_STUDIES.length} Case Studies, ${PROJECTS.length} Systems)...`,
    badge: 'ONLINE',
  },
  {
    text: 'Initializing OpenLogic ERP & SSMS Workbench...',
    badge: 'READY',
  },
];

export const BootLoader: React.FC<BootLoaderProps> = ({ onComplete }) => {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const timers: number[] = [
      window.setTimeout(() => setStepIdx(1), 360),
      window.setTimeout(() => setStepIdx(2), 760),
      window.setTimeout(() => setStepIdx(3), 1160),
      window.setTimeout(() => onComplete(), 1600),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [onComplete]);

  const progress = Math.min(100, ((stepIdx + 1) / BOOT_STEPS.length) * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'linear-gradient(145deg, var(--bg-canvas) 0%, var(--bg-mist) 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: 540,
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-strong)',
        }}
      >
        {/* Top Royal Purple Title Bar */}
        <div
          style={{
            background: 'linear-gradient(90deg, var(--royal-deep) 0%, var(--royal-primary) 100%)',
            color: '#ffffff',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Database size={18} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>
                {PROFILE.name} — SQL & ERP Studio
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.85 }}>
                {PROFILE.serverInstance}
              </div>
            </div>
          </div>

          <button
            onClick={onComplete}
            style={{
              border: '1px solid rgba(255,255,255,0.28)',
              background: 'rgba(255,255,255,0.12)',
              color: '#ffffff',
              borderRadius: 6,
              padding: '4px 10px',
              fontSize: 11.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Skip
          </button>
        </div>

        {/* Boot Sequence Log */}
        <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--royal-deep)' }}>
              <Server size={14} color="var(--royal-accent)" /> Establishing SSMS Session
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--royal-primary)' }}>
              {Math.round(progress)}%
            </span>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              height: 6,
              width: '100%',
              background: 'var(--bg-mist)',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--royal-primary), var(--royal-accent))',
                transition: 'width 0.32s ease',
              }}
            />
          </div>

          {/* Step List */}
          <div
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '12px 14px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
            }}
          >
            {BOOT_STEPS.map((s, idx) => {
              const done = idx < stepIdx || stepIdx === BOOT_STEPS.length - 1;
              const active = idx === stepIdx && !done;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    opacity: idx > stepIdx ? 0.38 : 1,
                    transition: 'opacity 0.2s ease',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--ink-primary)' }}>
                    {done ? (
                      <CheckCircle2 size={14} color="var(--status-success)" style={{ flexShrink: 0 }} />
                    ) : active ? (
                      <Loader2 size={14} color="var(--royal-accent)" style={{ flexShrink: 0, animation: 'spin 0.9s linear infinite' }} />
                    ) : (
                      <span style={{ width: 14, display: 'inline-block', textAlign: 'center', color: 'var(--ink-muted)' }}>•</span>
                    )}
                    <span>{s.text}</span>
                  </span>
                  <span
                    className={done ? 'pill pill-success' : 'pill pill-purple'}
                    style={{ fontSize: 10, padding: '1px 6px', flexShrink: 0 }}
                  >
                    {s.badge}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--ink-secondary)' }}>
            <ShieldCheck size={14} color="var(--status-success)" />
            <span>Read-Only Portfolio Sandbox • Zero production data exposed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
