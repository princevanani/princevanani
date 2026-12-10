
import { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Database,
  Download,
  ExternalLink,
  FolderGit2,
  Layers,
  Menu,
  Play,
  Terminal,
  UserCheck,
  X,
} from 'lucide-react';
import { CASE_STUDIES, GUIDES, PROFILE, PROJECTS } from './data/portfolioData';
import { executeSimulatedSql, PRESET_QUERIES, QueryResult } from './engine/sqlSimulator';
import { ObjectExplorer, WorkspaceTab } from './components/ObjectExplorer';
import { ErpDashboardView } from './components/ErpDashboardView';
import { QueryStudio } from './components/QueryStudio';
import { CaseStudiesView } from './components/CaseStudiesView';
import { ProjectsView } from './components/ProjectsView';
import { GuidesView } from './components/GuidesView';
import { RecruiterView } from './components/RecruiterView';
import { AboutView } from './components/About';
import { BootLoader } from './components/BootLoader';
import { NotFoundView } from './components/NotFoundView';
import { resolveRoute } from './utils/router';

function getInitialRoute() {
  try {
    const saved = sessionStorage.getItem('spa_redirect');
    if (saved) {
      sessionStorage.removeItem('spa_redirect');
      window.history.replaceState(null, '', saved);
      return resolveRoute(saved, '');
    }
  } catch {
    // ignore storage errors
  }

  return resolveRoute(window.location.pathname, window.location.hash);
}


function getGuideIdFromLocation(
  pathname: string,
  hash: string
): string | undefined {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

  let path = hash.replace(/^#\/?/, '') || pathname;

  if (path.startsWith('/')) {
    path = path.split('?')[0];

    if (
      base &&
      base !== '/' &&
      path.toLowerCase().startsWith(`${base.toLowerCase()}/`)
    ) {
      path = path.slice(base.length);
    }
  }

  const parts = path.replace(/^\/+|\/+$/g, '').toLowerCase().split('/').filter(Boolean);

  if (!['guides', 'guide', 'playbooks'].includes(parts[0] || '')) {
    return undefined;
  }

  if (parts.length > 2) return undefined;

  if (!parts[1]) return GUIDES[0]?.id;

  const token = decodeURIComponent(parts[1]);

  return GUIDES.find(
    (guide) =>
      guide.id.toLowerCase() === token ||
      guide.slug.toLowerCase() === token
  )?.id;
}


export function App() {
  const initialRoute = getInitialRoute();

  const [booting, setBooting] = useState<boolean>(!initialRoute);
  const [mode, setMode] = useState<'studio' | 'recruiter' | 'about'>(
    initialRoute?.mode ?? 'studio'
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    initialRoute?.tab ?? 'erp-home'
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialRoute?.nodeId ?? 'mod-home'
  );
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    initialRoute?.caseId ?? CASE_STUDIES[0].id
  );

  const [selectedGuideId, setSelectedGuideId] = useState<string>(
    getGuideIdFromLocation(
      window.location.pathname,
      window.location.hash
    ) ?? GUIDES[0]?.id ?? ''
  );

  const [selectedProjectId, setSelectedProjectId] = useState<number | undefined>(
    initialRoute?.projectId
  );
  const [notFoundPath, setNotFoundPath] = useState<string>(
    initialRoute?.requestedPath ?? ''
  );
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const syncFromUrl = () => {

      const guideId = getGuideIdFromLocation(
        window.location.pathname,
        window.location.hash
      );

      if (guideId) {
        setBooting(false);
        setMode('studio');
        setActiveTab('guides');
        setSelectedNodeId('mod-guides');
        setSelectedGuideId(guideId);
        setNotFoundPath('');

        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const target = resolveRoute(window.location.pathname, window.location.hash);
      if (!target) return;


      setBooting(false);
      setMode(target.mode);
      setActiveTab(target.tab);
      setSelectedNodeId(target.nodeId);

      if (target.caseId) setSelectedCaseId(target.caseId);

      setSelectedProjectId(target.projectId);

      if (target.requestedPath) setNotFoundPath(target.requestedPath);

      requestAnimationFrame(() => {
        const details = document.getElementById(
          'seo-content-details'
        ) as HTMLDetailsElement | null;

        if (details) details.open = false;

        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    };

    if (initialRoute) {
      syncFromUrl();
    }

    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);

    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const [sqlText, setSqlText] = useState<string>(PRESET_QUERIES[0].sql);

  const [queryResult, setQueryResult] = useState<QueryResult>(() =>
    executeSimulatedSql(PRESET_QUERIES[0].sql)
  );

  const runSql = (sql: string) => {
    setSqlText(sql);
    setQueryResult(executeSimulatedSql(sql));
    setActiveTab('sql-studio');
  };

  const handleSelectSqlPreset = (nodeId: string, sql: string) => {
    setSelectedNodeId(nodeId);
    runSql(sql);
  };

  const handleSelectTab = (
    nodeId: string,
    tab: WorkspaceTab,
    caseStudyId?: string
  ) => {
    setSelectedNodeId(nodeId);

    if (caseStudyId) setSelectedCaseId(caseStudyId);

    setActiveTab(tab);
  };


  const handleSelectGuide = (guideId: string) => {
    const guide = GUIDES.find((item) => item.id === guideId);
    if (!guide) return;

    setSelectedGuideId(guideId);
    setMode('studio');
    setActiveTab('guides');
    setSelectedNodeId('mod-guides');
    setNotFoundPath('');

    const base = import.meta.env.BASE_URL || '/';
    const guideUrl = `${base.replace(/\/?$/, '/')}guides/${guide.slug}/`;

    window.history.pushState(null, '', guideUrl);
  };


  return (
    <div className="app-shell">
      {booting && <BootLoader onComplete={() => setBooting(false)} />}

      {/* Top SSMS + ERP Royal Purple Header */}
      <header className="ssms-header no-print">
        <div className="brand-cluster">
          {mode === 'studio' && (
            <button
              className="btn-ribbon mobile-only"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Toggle Object Explorer"
              style={{ padding: '0 8px' }}
            >
              {drawerOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          )}

          <div className="brand-badge">{PROFILE.initials}</div>

          <div className="brand-title">
            <span>{PROFILE.name}</span>
            <span className="server-pill hide-sm">
              <span className="status-dot" />
              {PROFILE.serverInstance}
            </span>
          </div>
        </div>

        <div className="header-actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ribbon hide-sm"
            title="GitHub Profile"
          >
            GitHub <ExternalLink size={12} />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-ribbon hide-sm"
            title="LinkedIn Profile"
          >
            LinkedIn <ExternalLink size={12} />
          </a>

          <button
            className="btn-ribbon"
            onClick={() => {
              setMode('recruiter');
              setTimeout(() => window.print(), 120);
            }}
            title="Print or Save Resume as PDF"
          >
            <Download size={14} />
            <span className="hide-sm">Resume PDF</span>
          </button>

          <button
            className="btn-ribbon btn-ribbon-primary"
            onClick={() =>
              setMode((m) => (m === 'recruiter' ? 'studio' : 'recruiter'))
            }
          >
            {mode === 'recruiter' ? (
              <>
                <Database size={14} /> SQL & ERP Studio
              </>
            ) : (
              <>
                <UserCheck size={14} /> 1-Click Recruiter View
              </>
            )}
          </button>
        </div>
      </header>

      {/* About Page */}
      {mode === 'about' ? (
        <AboutView />
      ) : mode === 'recruiter' ? (
        /* Dedicated Recruiter / Resume View */
        <RecruiterView onSwitchToStudio={() => setMode('studio')} />
      ) : (
        <>
          {/* Secondary ERP + SSMS Action Toolbar */}
          <div className="erp-toolbar no-print">
            <div className="toolbar-group">
              <button
                className={`toolbar-btn ${activeTab === 'erp-home' ? 'active' : ''}`}
                onClick={() => handleSelectTab('mod-home', 'erp-home')}
              >
                <Layers size={14} /> ERP Overview
              </button>

              <button
                className={`toolbar-btn ${activeTab === 'sql-studio' ? 'active' : ''}`}
                onClick={() => setActiveTab('sql-studio')}
              >
                <Terminal size={14} /> SQL Query Studio
              </button>

              <button
                className={`toolbar-btn ${activeTab === 'case-studies' ? 'active' : ''}`}
                onClick={() =>
                  handleSelectTab(`mod-${CASE_STUDIES[0].id}`, 'case-studies')
                }
              >
                <Briefcase size={14} /> ERP War Stories ({CASE_STUDIES.length})
              </button>

              <button
                className={`toolbar-btn ${activeTab === 'guides' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedGuideId(GUIDES[0]?.id ?? '');
                  setNotFoundPath('');
                  handleSelectTab('mod-guides', 'guides');
                  window.history.pushState(
                    null,
                    '',
                    `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}guides/`
                  );
                }}
              >
                <BookOpen size={14} /> Playbooks ({GUIDES.length})
              </button>

              <button
                className={`toolbar-btn ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => handleSelectTab('mod-proj', 'projects')}
              >
                <FolderGit2 size={14} /> All Projects ({PROJECTS.length})
              </button>
            </div>

            <div className="toolbar-group hide-sm">
              <button
                className="toolbar-btn toolbar-run"
                onClick={() => runSql(sqlText)}
              >
                <Play size={13} fill="#ffffff" /> Execute Query
              </button>
            </div>
          </div>

          {/* Main Workbench */}
          <div className="workbench-body">
            <ObjectExplorer
              isOpen={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              activeTab={activeTab}
              selectedNodeId={selectedNodeId}
              onSelectSqlPreset={handleSelectSqlPreset}
              onSelectTab={handleSelectTab}
            />

            <main className="center-workspace">
              {/* Document Tabs */}
              <div className="tabs-bar no-print">
                <button
                  className={`tab-item ${activeTab === 'erp-home' ? 'active' : ''}`}
                  onClick={() => setActiveTab('erp-home')}
                >
                  <Layers size={13} /> ERP_Overview.dash
                </button>

                <button
                  className={`tab-item ${activeTab === 'sql-studio' ? 'active' : ''}`}
                  onClick={() => setActiveTab('sql-studio')}
                >
                  <Terminal size={13} /> SQLQuery1.sql
                </button>

                <button
                  className={`tab-item ${activeTab === 'case-studies' ? 'active' : ''}`}
                  onClick={() => setActiveTab('case-studies')}
                >
                  <Briefcase size={13} /> ERP_CaseStudies.md
                </button>

                <button
                  className={`tab-item ${activeTab === 'guides' ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedGuideId(GUIDES[0]?.id ?? '');
                    setNotFoundPath('');
                    handleSelectTab('mod-guides', 'guides');
                    window.history.pushState(
                      null,
                      '',
                      `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}guides/`
                    );
                  }}
                >
                  <BookOpen size={13} /> Playbooks.md
                </button>

                <button
                  className={`tab-item ${activeTab === 'projects' ? 'active' : ''}`}
                  onClick={() => setActiveTab('projects')}
                >
                  <FolderGit2 size={13} /> dbo.Projects
                </button>
              </div>

              {/* Active View */}
              <div className="workspace-content">
                {activeTab === 'erp-home' && (
                  <ErpDashboardView
                    onNavigateTab={(tab, caseId) =>
                      handleSelectTab('mod-home', tab, caseId)
                    }
                    onRunPresetSql={runSql}
                  />
                )}

                {activeTab === 'sql-studio' && (
                  <QueryStudio
                    sqlText={sqlText}
                    onChangeSql={setSqlText}
                    onExecute={runSql}
                    result={queryResult}
                  />
                )}

                {activeTab === 'case-studies' && (
                  <CaseStudiesView
                    selectedCaseId={selectedCaseId}
                    onSelectCase={setSelectedCaseId}
                  />
                )}

                {activeTab === 'guides' && (
                  <GuidesView
                    selectedGuideId={selectedGuideId}
                    onSelectGuide={handleSelectGuide}
                    onOpenCaseStudy={(caseId) =>
                      handleSelectTab(`mod-${caseId}`, 'case-studies', caseId)
                    }
                  />
                )}

                {activeTab === 'projects' && (
                  <ProjectsView selectedProjectId={selectedProjectId} />
                )}

                {activeTab === 'not-found' && (
                  <NotFoundView
                    requestedPath={notFoundPath}
                    onNavigate={(tab) => {
                      window.history.pushState(
                        null,
                        '',
                        import.meta.env.BASE_URL || '/'
                      );
                      handleSelectTab('mod-home', tab);
                    }}
                  />
                )}
              </div>
            </main>
          </div>

          {/* SQL Server Status Bar */}
          <footer className="status-bar no-print">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span>Connected: {PROFILE.serverInstance}</span>
              <span className="hide-sm">DB: {PROFILE.databaseName}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span className="hide-sm">
                Query executed in {queryResult.executionTimeMs} ms
              </span>
              <span>Rows: {queryResult.rows.length}</span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
