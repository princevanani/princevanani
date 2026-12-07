import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Database,
  FileCode2,
  Folder,
  FolderOpen,
  Layers,
  Server,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { CASE_STUDIES, GUIDES, PROFILE, PROJECTS } from '../data/portfolioData';

export type WorkspaceTab = 'erp-home' | 'sql-studio' | 'case-studies' | 'projects' | 'guides' | 'not-found';

interface ObjectExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: WorkspaceTab;
  selectedNodeId: string;
  onSelectSqlPreset: (nodeId: string, sql: string) => void;
  onSelectTab: (nodeId: string, tab: WorkspaceTab, caseStudyId?: string) => void;
}

export const ObjectExplorer: React.FC<ObjectExplorerProps> = ({
  isOpen,
  onClose,
  selectedNodeId,
  onSelectSqlPreset,
  onSelectTab,
}) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    server: true,
    databases: true,
    portfolioDb: true,
    tables: true,
    procs: true,
    erpModules: true,
  });

  const toggle = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAction = (fn: () => void) => {
    fn();
    onClose();
  };

  return (
    <aside className={`object-explorer no-print ${isOpen ? 'open' : ''}`} aria-label="Object Explorer">
      <div className="pane-header">
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Database size={13} />
          Object Explorer
        </span>
        <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', opacity: 0.75 }}>SSMS 20</span>
      </div>

      <div className="tree-scroll">
        {/* Server Node */}
        <button className="tree-node" onClick={() => toggle('server')}>
          {expanded.server ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          <Server size={14} color="var(--royal-primary)" />
          <span style={{ fontWeight: 600, fontSize: 12 }}>{PROFILE.serverInstance}</span>
        </button>

        {expanded.server && (
          <div className="tree-children">
            {/* Databases */}
            <button className="tree-node" onClick={() => toggle('databases')}>
              {expanded.databases ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              {expanded.databases ? (
                <FolderOpen size={14} color="var(--royal-accent)" />
              ) : (
                <Folder size={14} color="var(--royal-accent)" />
              )}
              <span>Databases</span>
            </button>

            {expanded.databases && (
              <div className="tree-children">
                <button className="tree-node" onClick={() => toggle('portfolioDb')}>
                  {expanded.portfolioDb ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  <Database size={14} color="var(--royal-primary)" />
                  <span style={{ fontWeight: 600 }}>{PROFILE.databaseName}</span>
                </button>

                {expanded.portfolioDb && (
                  <div className="tree-children">
                    {/* Tables */}
                    <button className="tree-node" onClick={() => toggle('tables')}>
                      {expanded.tables ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      <Folder size={13} color="var(--ink-secondary)" />
                      <span>Tables</span>
                    </button>

                    {expanded.tables && (
                      <div className="tree-children">
                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-exp' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-exp',
                                'SELECT id, company, role, period, erpFocus, keyImpact\nFROM dbo.Experience\nORDER BY id ASC;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.Experience</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-proj' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-proj',
                                'SELECT id, name, category, status, stack, impact\nFROM dbo.Projects\nORDER BY id ASC;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.Projects</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-cases' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-cases',
                                'SELECT code, module, beforeMetric, afterMetric, improvementPct\nFROM dbo.ERP_CaseStudies;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.ERP_CaseStudies</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-skills' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-skills',
                                'SELECT domain, technology, proficiency, appliedIn\nFROM dbo.Skills_Matrix;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.Skills_Matrix</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-guides' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-guides',
                                'SELECT id, title, question, stepCount\nFROM dbo.Guides;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.Guides</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-about' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-about',
                                'SELECT id, category, label, value\nFROM dbo.About_Facts;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.About_Facts</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-kpi' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-kpi',
                                'SELECT id, metric, result, highlight\nFROM dbo.KPI_Benchmarks;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.KPI_Benchmarks</span>
                        </button>

                        <button
                          className={`tree-node ${selectedNodeId === 'tbl-plans' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() =>
                              onSelectSqlPreset(
                                'tbl-plans',
                                'SELECT caseCode, module, stage, beforeOptimization, afterOptimization\nFROM dbo.CaseStudy_ExecutionPlans;'
                              )
                            )
                          }
                        >
                          <Table2 size={13} color="var(--royal-accent)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>dbo.CaseStudy_ExecutionPlans</span>
                        </button>
                      </div>
                    )}

                    {/* Stored Procedures */}
                    <button className="tree-node" onClick={() => toggle('procs')}>
                      {expanded.procs ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      <Folder size={13} color="var(--ink-secondary)" />
                      <span>Programmability (SPs)</span>
                    </button>

                    {expanded.procs && (
                      <div className="tree-children">
                        <button
                          className={`tree-node ${selectedNodeId === 'sp-perf' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() => onSelectSqlPreset('sp-perf', 'EXEC dbo.sp_GetPerformanceWins;'))
                          }
                        >
                          <FileCode2 size={13} color="var(--status-success)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>sp_GetPerformanceWins</span>
                        </button>
                        <button
                          className={`tree-node ${selectedNodeId === 'sp-career' ? 'selected' : ''}`}
                          onClick={() =>
                            handleAction(() => onSelectSqlPreset('sp-career', 'EXEC dbo.sp_GetCareerTimeline;'))
                          }
                        >
                          <FileCode2 size={13} color="var(--status-success)" />
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>sp_GetCareerTimeline</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ERP Modules */}
            <button className="tree-node" onClick={() => toggle('erpModules')} style={{ marginTop: 6 }}>
              {expanded.erpModules ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <Layers size={14} color="var(--royal-primary)" />
              <span style={{ fontWeight: 600 }}>ERP Modules</span>
            </button>

            {expanded.erpModules && (
              <div className="tree-children">
                <button
                  className={`tree-node ${selectedNodeId === 'mod-home' ? 'selected' : ''}`}
                  onClick={() => handleAction(() => onSelectTab('mod-home', 'erp-home'))}
                >
                  <Terminal size={13} color="var(--royal-accent)" />
                  <span>Executive ERP Overview</span>
                </button>
                {CASE_STUDIES.map((cs) => (
                  <button
                    key={cs.id}
                    className={`tree-node ${selectedNodeId === `mod-${cs.id}` ? 'selected' : ''}`}
                    onClick={() => handleAction(() => onSelectTab(`mod-${cs.id}`, 'case-studies', cs.id))}
                  >
                    <Wrench size={13} color="var(--royal-accent)" />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {cs.code}: {cs.module}
                    </span>
                  </button>
                ))}
                <button
                  className={`tree-node ${selectedNodeId === 'mod-guides' ? 'selected' : ''}`}
                  onClick={() => handleAction(() => onSelectTab('mod-guides', 'guides'))}
                >
                  <FileCode2 size={13} color="var(--royal-accent)" />
                  <span>Playbooks ({GUIDES.length})</span>
                </button>
                <button
                  className={`tree-node ${selectedNodeId === 'mod-proj' ? 'selected' : ''}`}
                  onClick={() => handleAction(() => onSelectTab('mod-proj', 'projects'))}
                >
                  <FolderOpen size={13} color="var(--royal-accent)" />
                  <span>All Systems & GitHub ({PROJECTS.length})</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Connection Footer */}
      <div
        style={{
          padding: '10px 12px',
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-mist)',
          fontSize: 11,
          color: 'var(--ink-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <div style={{ fontWeight: 600, color: 'var(--royal-deep)' }}>Active Session</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>User: dbo\prince.vanani</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>Mirror: Synchronized (Principal)</div>
      </div>
    </aside>
  );
};
