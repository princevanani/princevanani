import React from 'react';
import { AlertTriangle, Briefcase, FolderGit2, Home, Terminal } from 'lucide-react';
import { WorkspaceTab } from './ObjectExplorer';

interface NotFoundViewProps {
  requestedPath: string;
  onNavigate: (tab: WorkspaceTab) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ requestedPath, onNavigate }) => {
  return (
    <div style={{ maxWidth: 680, margin: '36px auto', padding: '0 8px' }}>
      <div
        className="card"
        style={{
          padding: 28,
          borderTop: '5px solid var(--status-danger)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'var(--status-danger-bg)',
              color: 'var(--status-danger)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <AlertTriangle size={20} />
          </span>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--status-danger)' }}>
              HTTP 404 • Msg 208, Level 16, State 1
            </div>
            <h1 style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--royal-deep)' }}>
              Invalid Object or Route Name
            </h1>
          </div>
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: 8,
            background: '#22143d',
            color: '#f3effa',
            fontFamily: 'var(--font-mono)',
            fontSize: 12.5,
            lineHeight: 1.6,
          }}
        >
          <div>Could not resolve route: <span style={{ color: '#fda4af' }}>/{requestedPath}</span></div>
          <div style={{ opacity: 0.75 }}>Database: Prince_Portfolio_ERP • Read-Only Router</div>
        </div>

        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
          The page or SQL object you requested does not exist. Use one of the verified workbench routes below:
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            onClick={() => onNavigate('erp-home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 14px',
              borderRadius: 8,
              border: 'none',
              background: 'var(--royal-primary)',
              color: '#ffffff',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Home size={14} /> ERP Overview
          </button>
          <button
            onClick={() => onNavigate('case-studies')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 14px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-mist)',
              color: 'var(--royal-deep)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Briefcase size={14} /> Case Studies
          </button>
          <button
            onClick={() => onNavigate('sql-studio')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 14px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: '#ffffff',
              color: 'var(--royal-primary)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Terminal size={14} /> SQL Query Studio
          </button>
          <button
            onClick={() => onNavigate('projects')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 14px',
              borderRadius: 8,
              border: '1px solid var(--border-strong)',
              background: '#ffffff',
              color: 'var(--royal-primary)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <FolderGit2 size={14} /> All Projects
          </button>
        </div>
      </div>
    </div>
  );
};
