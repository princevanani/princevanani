import React, { useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, Play, Table2, Terminal } from 'lucide-react';
import { PRESET_QUERIES, QueryResult } from '../engine/sqlSimulator';

interface QueryStudioProps {
  sqlText: string;
  onChangeSql: (val: string) => void;
  onExecute: (sql: string) => void;
  result: QueryResult;
}

export const QueryStudio: React.FC<QueryStudioProps> = ({
  sqlText,
  onChangeSql,
  onExecute,
  result,
}) => {
  const [bottomTab, setBottomTab] = useState<'results' | 'messages' | 'plan'>('results');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onExecute(sqlText);
    }
    if (e.key === 'F5') {
      e.preventDefault();
      onExecute(sqlText);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%', minHeight: 520 }}>
      {/* Preset Bar */}
      <div className="card" style={{ padding: '10px 14px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--royal-primary)', marginRight: 4 }}>
            Quick Queries:
          </span>
          {PRESET_QUERIES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onChangeSql(p.sql);
                onExecute(p.sql);
              }}
              title={p.description}
              style={{
                padding: '4px 10px',
                borderRadius: 6,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-mist)',
                color: 'var(--royal-deep)',
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => onExecute(sqlText)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: 7,
            border: 'none',
            background: 'var(--royal-primary)',
            color: '#ffffff',
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <Play size={13} fill="#ffffff" /> Execute (F5 / Ctrl+Enter)
        </button>
      </div>

      {/* SQL Editor */}
      <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            padding: '7px 12px',
            background: 'var(--bg-mist)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 11.5,
            fontFamily: 'var(--font-mono)',
            color: 'var(--royal-deep)',
          }}
        >
          <span>SQLQuery1.sql — Prince_Portfolio_ERP (Read-Only)</span>
          <span style={{ color: 'var(--ink-secondary)' }}>
            Supports SELECT, JOIN, GROUP BY, TOP, DISTINCT | DML/DDL blocked
          </span>
        </div>
        <textarea
          value={sqlText}
          onChange={(e) => onChangeSql(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          aria-label="SQL Query Editor"
          style={{
            width: '100%',
            minHeight: 130,
            padding: '12px 14px',
            border: 'none',
            outline: 'none',
            resize: 'vertical',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            lineHeight: 1.55,
            color: 'var(--royal-deep)',
            background: '#ffffff',
          }}
        />
      </div>

      {/* Results / Messages / Plan Pane */}
      <div className="card" style={{ flex: 1, minHeight: 240, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            height: 36,
            background: 'var(--bg-mist)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', gap: 4 }}>
            <button
              className={`toolbar-btn ${bottomTab === 'results' ? 'active' : ''}`}
              onClick={() => setBottomTab('results')}
            >
              <Table2 size={13} /> Results ({result.rows.length})
            </button>
            <button
              className={`toolbar-btn ${bottomTab === 'messages' ? 'active' : ''}`}
              onClick={() => setBottomTab('messages')}
            >
              <Terminal size={13} /> Messages
            </button>
            <button
              className={`toolbar-btn ${bottomTab === 'plan' ? 'active' : ''}`}
              onClick={() => setBottomTab('plan')}
            >
              <Activity size={13} /> Execution Plan
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 11 }}>
            {result.error ? (
              <span className="pill" style={{ background: 'var(--status-danger-bg)', color: 'var(--status-danger)' }}>
                <AlertCircle size={12} /> Error
              </span>
            ) : (
              <span className="pill pill-success">
                <CheckCircle2 size={12} /> {result.executionTimeMs} ms | {result.logicalReads} logical reads
              </span>
            )}
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: bottomTab === 'results' ? 0 : 14 }}>
          {bottomTab === 'results' && (
            <>
              {result.error ? (
                <div style={{ padding: 16, color: 'var(--status-danger)', fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                  {result.error}
                </div>
              ) : result.rows.length === 0 ? (
                <div style={{ padding: 20, color: 'var(--ink-secondary)', fontSize: 13 }}>
                  Query executed successfully. 0 rows returned.
                </div>
              ) : (
                <table className="sql-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      {result.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="row-num">{idx + 1}</td>
                        {result.columns.map((col) => (
                          <td key={col} data-label={col}>{String(row[col] ?? '')}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}

          {bottomTab === 'messages' && (
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.7, color: result.error ? 'var(--status-danger)' : 'var(--ink-primary)' }}>
              {result.messages.map((m, i) => (
                <div key={i}>{m}</div>
              ))}
            </div>
          )}

          {bottomTab === 'plan' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--royal-deep)' }}>
                Simulated Query Execution Plan
              </div>
              <div
                style={{
                  padding: 14,
                  borderRadius: 8,
                  background: 'var(--bg-mist)',
                  border: '1px solid var(--border-strong)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  color: 'var(--royal-deep)',
                }}
              >
                {result.planSummary}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                Note: Live portfolio queries run client-side against Prince Vanani's structured ERP metadata tables.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
