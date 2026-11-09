import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertTriangle, 
  FolderGit2, 
  Smartphone, 
  Layers, 
  ShieldCheck, 
  ExternalLink,
  Terminal,
  RefreshCw,
  Copy,
  Check
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import { projectsService, appsService, isSupabaseConfigured } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import ProjectFormModal from '../../components/admin/ProjectFormModal';
import AppFormModal from '../../components/admin/AppFormModal';
import HUDFrame from '../../components/ui/HUDFrame';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import TechnicalLabel from '../../components/ui/TechnicalLabel';
import StatusIndicator from '../../components/ui/StatusIndicator';
import styles from './AdminDashboard.module.css';

export const AdminDashboard = ({ onNavigate }) => {
  const { user, isAdmin, isConfigured } = useAuth();

  const [activeTab, setActiveTab] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notice, setNotice] = useState(null);

  // Modals state
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [appModalOpen, setAppModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);

  // Delete Confirmation state
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { type: 'project'|'app', item }

  // Search & Filter state
  const [projSearch, setProjSearch] = useState('');
  const [projFilterStatus, setProjFilterStatus] = useState('all'); // all, published, draft

  const [appSearch, setAppSearch] = useState('');
  const [appFilterStatus, setAppFilterStatus] = useState('all'); // all, published, draft

  const [copiedSql, setCopiedSql] = useState(false);

  // Load backend data
  const loadData = async () => {
    if (!isConfigured) {
      setLoading(false);
      return;
    }

    try {
      setRefreshing(true);
      const [projList, appList] = await Promise.all([
        projectsService.getAdminProjects().catch((err) => {
          console.warn('Projects fetch warning:', err);
          return [];
        }),
        appsService.getAdminApps().catch((err) => {
          console.warn('Apps fetch warning:', err);
          return [];
        })
      ]);

      setProjects(projList);
      setApps(appList);
    } catch (err) {
      console.error('Data load exception:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [isConfigured]);

  const showNotice = (msg, isErr = false) => {
    setNotice({ text: msg, isErr });
    setTimeout(() => setNotice(null), 4000);
  };

  // Projects CRUD handlers
  const handleSaveProject = async (payload, existingId) => {
    if (existingId) {
      const updated = await projectsService.updateProject(existingId, payload);
      setProjects((prev) => prev.map((p) => (p.id === existingId ? updated : p)));
      showNotice(`Project "${payload.title}" updated successfully.`);
    } else {
      const created = await projectsService.createProject(payload);
      setProjects((prev) => [created, ...prev]);
      showNotice(`Project "${payload.title}" created successfully.`);
    }
  };

  const handleTogglePublishProject = async (project) => {
    try {
      const updated = await projectsService.updateProject(project.id, {
        published: !project.published
      });
      setProjects((prev) => prev.map((p) => (p.id === project.id ? updated : p)));
      showNotice(`Project "${project.title}" ${updated.published ? 'published live' : 'moved to drafts'}.`);
    } catch (err) {
      showNotice(`Failed to toggle status: ${err.message}`, true);
    }
  };

  const handleDeleteProject = async (project) => {
    try {
      await projectsService.deleteProject(project.id);
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      setDeleteConfirm(null);
      showNotice(`Project "${project.title}" deleted.`);
    } catch (err) {
      showNotice(`Failed to delete: ${err.message}`, true);
    }
  };

  // Apps CRUD handlers
  const handleSaveApp = async (payload, existingId) => {
    if (existingId) {
      const updated = await appsService.updateApp(existingId, payload);
      setApps((prev) => prev.map((a) => (a.id === existingId ? updated : a)));
      showNotice(`Application "${payload.name}" updated successfully.`);
    } else {
      const created = await appsService.createApp(payload);
      setApps((prev) => [created, ...prev]);
      showNotice(`Application "${payload.name}" registered successfully.`);
    }
  };

  const handleTogglePublishApp = async (app) => {
    try {
      const updated = await appsService.updateApp(app.id, {
        published: !app.published
      });
      setApps((prev) => prev.map((a) => (a.id === app.id ? updated : a)));
      showNotice(`Application "${app.name}" ${updated.published ? 'published live' : 'moved to drafts'}.`);
    } catch (err) {
      showNotice(`Failed to toggle status: ${err.message}`, true);
    }
  };

  const handleDeleteApp = async (app) => {
    try {
      await appsService.deleteApp(app.id);
      setApps((prev) => prev.filter((a) => a.id !== app.id));
      setDeleteConfirm(null);
      showNotice(`Application "${app.name}" deleted.`);
    } catch (err) {
      showNotice(`Failed to delete: ${err.message}`, true);
    }
  };

  // Filtered lists
  const filteredProjects = useMemo(() => {
    const q = projSearch.toLowerCase().trim();
    return projects.filter((p) => {
      const matchesSearch = !q || p.title?.toLowerCase().includes(q) || p.slug?.toLowerCase().includes(q);
      const matchesStatus = 
        projFilterStatus === 'all' ||
        (projFilterStatus === 'published' && p.published) ||
        (projFilterStatus === 'draft' && !p.published);
      return matchesSearch && matchesStatus;
    });
  }, [projects, projSearch, projFilterStatus]);

  const filteredApps = useMemo(() => {
    const q = appSearch.toLowerCase().trim();
    return apps.filter((a) => {
      const matchesSearch = !q || a.name?.toLowerCase().includes(q) || a.slug?.toLowerCase().includes(q);
      const matchesStatus = 
        appFilterStatus === 'all' ||
        (appFilterStatus === 'published' && a.published) ||
        (appFilterStatus === 'draft' && !a.published);
      return matchesSearch && matchesStatus;
    });
  }, [apps, appSearch, appFilterStatus]);

  // Authentic statistics (zero fabricated metrics)
  const stats = useMemo(() => {
    const pubProj = projects.filter((p) => p.published).length;
    const draftProj = projects.filter((p) => !p.published).length;
    const pubApps = apps.filter((a) => a.published).length;
    const draftApps = apps.filter((a) => !a.published).length;

    return {
      totalProjects: projects.length,
      publishedProjects: pubProj,
      draftProjects: draftProj,
      totalApps: apps.length,
      publishedApps: pubApps,
      draftApps: draftApps
    };
  }, [projects, apps]);

  const copySqlSnippet = () => {
    const sql = `insert into public.admin_users (id, email) values ('${user?.id || 'YOUR-USER-UUID'}', '${user?.email || 'your-email@domain.com'}');`;
    navigator.clipboard.writeText(sql);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <AdminLayout currentTab={activeTab} onSelectTab={setActiveTab}>
      {/* Notice Banner */}
      {notice && (
        <div className={`${styles.noticeBar} ${notice.isErr ? styles.noticeError : ''}`} role="alert">
          {notice.isErr ? <AlertTriangle size={15} /> : <CheckCircle2 size={15} />}
          <span>{notice.text}</span>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 1: OVERVIEW                                           */}
      {/* ========================================================= */}
      {activeTab === 'overview' && (
        <div className={styles.tabContent}>
          <div className={styles.tabHeader}>
            <div>
              <TechnicalLabel indicator="pulse" color="primary">SYSTEM STATUS // TELEMETRY</TechnicalLabel>
              <h1 className={styles.tabTitle}>Dashboard Overview</h1>
            </div>
            {isConfigured && (
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RefreshCw size={13} className={refreshing ? styles.spin : ''} />}
                onClick={loadData}
                disabled={refreshing}
              >
                Refresh Data
              </Button>
            )}
          </div>

          {!isConfigured ? (
            <HUDFrame label="DIAGNOSTIC NOTICE // CONFIGURATION REQUIRED" cornerMarks accent>
              <div className={styles.diagBox}>
                <AlertTriangle size={32} className={styles.diagIcon} />
                <h3 className={styles.diagTitle}>Supabase Backend Not Connected</h3>
                <p className={styles.diagText}>
                  The admin console is running in local demonstration mode. To persist project case studies and app store releases to a live Postgres database, configure your Supabase project credentials in <code>.env</code>.
                </p>
                <div style={{ marginTop: 'var(--space-3)' }}>
                  <Button variant="primary" size="sm" onClick={() => setActiveTab('setup')}>
                    View Setup Instructions & SQL Schema
                  </Button>
                </div>
              </div>
            </HUDFrame>
          ) : (
            <div className={styles.statsGrid}>
              <Card accent>
                <div className={styles.statInner}>
                  <div className={styles.statHeader}>
                    <FolderGit2 size={18} className={styles.statIconPrimary} />
                    <span className={styles.statLabel}>PORTFOLIO PROJECTS</span>
                  </div>
                  <div className={styles.statNumberRow}>
                    <span className={styles.statBigNum}>{stats.totalProjects}</span>
                    <span className={styles.statSubText}>
                      ({stats.publishedProjects} Live / {stats.draftProjects} Drafts)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className={styles.statLink}
                  >
                    Manage Projects →
                  </button>
                </div>
              </Card>

              <Card accent>
                <div className={styles.statInner}>
                  <div className={styles.statHeader}>
                    <Smartphone size={18} className={styles.statIconPrimary} />
                    <span className={styles.statLabel}>APP STORE LISTINGS</span>
                  </div>
                  <div className={styles.statNumberRow}>
                    <span className={styles.statBigNum}>{stats.totalApps}</span>
                    <span className={styles.statSubText}>
                      ({stats.publishedApps} Live / {stats.draftApps} Drafts)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('apps')}
                    className={styles.statLink}
                  >
                    Manage App Store →
                  </button>
                </div>
              </Card>

              <Card>
                <div className={styles.statInner}>
                  <div className={styles.statHeader}>
                    <ShieldCheck size={18} className={styles.statIconSuccess} />
                    <span className={styles.statLabel}>SECURITY ARCHITECTURE</span>
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginTop: 'var(--space-2)' }}>
                    Row Level Security (RLS) is active. Public queries only read items where <code>published = true</code>. Write actions require a matching row in <code>admin_users</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('setup')}
                    className={styles.statLink}
                  >
                    Security Specs →
                  </button>
                </div>
              </Card>
            </div>
          )}

          {/* Quick Actions Panel */}
          <div className={styles.quickActionsSection}>
            <HUDFrame label="COMMAND SHORTCUTS // FAST DISPATCH" cornerMarks>
              <div className={styles.shortcutsGrid}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingProject(null);
                    setProjectModalOpen(true);
                  }}
                  className={styles.shortcutCard}
                  disabled={!isConfigured}
                >
                  <Plus size={18} className={styles.shortcutIcon} />
                  <div>
                    <h4 className={styles.shortcutTitle}>New Portfolio Project</h4>
                    <span className={styles.shortcutDesc}>Draft a technical case study or architecture record</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingApp(null);
                    setAppModalOpen(true);
                  }}
                  className={styles.shortcutCard}
                  disabled={!isConfigured}
                >
                  <Plus size={18} className={styles.shortcutIcon} />
                  <div>
                    <h4 className={styles.shortcutTitle}>New Application Listing</h4>
                    <span className={styles.shortcutDesc}>Register a sovereign software release package</span>
                  </div>
                </button>

                <a
                  href="#/projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.shortcutCard}
                >
                  <ExternalLink size={18} className={styles.shortcutIcon} />
                  <div>
                    <h4 className={styles.shortcutTitle}>Live Projects Catalog</h4>
                    <span className={styles.shortcutDesc}>Preview how public visitors view published case studies</span>
                  </div>
                </a>

                <a
                  href="#/apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.shortcutCard}
                >
                  <ExternalLink size={18} className={styles.shortcutIcon} />
                  <div>
                    <h4 className={styles.shortcutTitle}>Live App Store</h4>
                    <span className={styles.shortcutDesc}>Preview how public visitors view the app catalog</span>
                  </div>
                </a>
              </div>
            </HUDFrame>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: PROJECTS MANAGEMENT                                */}
      {/* ========================================================= */}
      {activeTab === 'projects' && (
        <div className={styles.tabContent}>
          <div className={styles.tabHeader}>
            <div>
              <TechnicalLabel indicator="dot" color="primary">DATABASE // PROJECTS TABLE</TechnicalLabel>
              <h1 className={styles.tabTitle}>Portfolio Projects</h1>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus size={14} />}
              onClick={() => {
                setEditingProject(null);
                setProjectModalOpen(true);
              }}
              disabled={!isConfigured}
            >
              Add Project
            </Button>
          </div>

          {/* Filter Bar */}
          <div className={styles.filterConsole}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="search"
                value={projSearch}
                onChange={(e) => setProjSearch(e.target.value)}
                placeholder="Search projects by title or slug..."
                className={styles.searchInput}
              />
            </div>

            <div className={styles.statusFilters}>
              <span className={styles.filterPrompt}>LIFECYCLE:</span>
              <button
                type="button"
                onClick={() => setProjFilterStatus('all')}
                className={`${styles.filterPill} ${projFilterStatus === 'all' ? styles.filterPillActive : ''}`}
              >
                All ({projects.length})
              </button>
              <button
                type="button"
                onClick={() => setProjFilterStatus('published')}
                className={`${styles.filterPill} ${projFilterStatus === 'published' ? styles.filterPillActive : ''}`}
              >
                Published ({stats.publishedProjects})
              </button>
              <button
                type="button"
                onClick={() => setProjFilterStatus('draft')}
                className={`${styles.filterPill} ${projFilterStatus === 'draft' ? styles.filterPillActive : ''}`}
              >
                Drafts ({stats.draftProjects})
              </button>
            </div>
          </div>

          {/* Projects Table / Card List */}
          {filteredProjects.length > 0 ? (
            <div className={styles.itemsTable}>
              {filteredProjects.map((proj) => (
                <div key={proj.id} className={styles.tableRow}>
                  <div className={styles.rowInfo}>
                    <div className={styles.rowTitleRow}>
                      <h3 className={styles.rowTitle}>{proj.title}</h3>
                      <span className={proj.published ? styles.badgePublished : styles.badgeDraft}>
                        {proj.published ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                      {proj.featured && <span className={styles.badgeFeatured}>FEATURED</span>}
                    </div>
                    <div className={styles.rowMeta}>
                      <span>slug: <code>{proj.slug}</code></span>
                      <span>•</span>
                      <span>{proj.category}</span>
                      <span>•</span>
                      <span>Status: {proj.status}</span>
                    </div>
                  </div>

                  <div className={styles.rowActions}>
                    <button
                      type="button"
                      onClick={() => handleTogglePublishProject(proj)}
                      className={styles.actionBtn}
                      title={proj.published ? 'Unpublish (Move to Draft)' : 'Publish to Live Website'}
                      data-cursor="interactive"
                    >
                      {proj.published ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{proj.published ? 'Unpublish' : 'Publish'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(proj);
                        setProjectModalOpen(true);
                      }}
                      className={styles.actionBtn}
                      title="Edit Project Record"
                      data-cursor="interactive"
                    >
                      <Edit3 size={14} />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteConfirm({ type: 'project', item: proj })}
                      className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                      title="Delete Project"
                      data-cursor="interactive"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <HUDFrame label="REGISTRY // EMPTY" cornerMarks>
              <div className={styles.emptyState}>
                <FolderGit2 size={32} className={styles.emptyIcon} />
                <h3 className={styles.emptyTitle}>No Projects Found</h3>
                <p className={styles.emptyDesc}>
                  {projects.length === 0
                    ? 'No portfolio projects exist in the database yet. Click "Add Project" above to create your first case study.'
                    : 'No projects matched the search and filter query.'}
                </p>
              </div>
            </HUDFrame>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: APP STORE MANAGEMENT                              */}
      {/* ========================================================= */}
      {activeTab === 'apps' && (
        <div className={styles.tabContent}>
          <div className={styles.tabHeader}>
            <div>
              <TechnicalLabel indicator="dot" color="primary">DATABASE // APPS TABLE</TechnicalLabel>
              <h1 className={styles.tabTitle}>App Store Catalog</h1>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus size={14} />}
              onClick={() => {
                setEditingApp(null);
                setAppModalOpen(true);
              }}
              disabled={!isConfigured}
            >
              Add Application
            </Button>
          </div>

          {/* Filter Bar */}
          <div className={styles.filterConsole}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="search"
                value={appSearch}
                onChange={(e) => setAppSearch(e.target.value)}
                placeholder="Search apps by name or slug..."
                className={styles.searchInput}
              />
            </div>

            <div className={styles.statusFilters}>
              <span className={styles.filterPrompt}>LIFECYCLE:</span>
              <button
                type="button"
                onClick={() => setAppFilterStatus('all')}
                className={`${styles.filterPill} ${appFilterStatus === 'all' ? styles.filterPillActive : ''}`}
              >
                All ({apps.length})
              </button>
              <button
                type="button"
                onClick={() => setAppFilterStatus('published')}
                className={`${styles.filterPill} ${appFilterStatus === 'published' ? styles.filterPillActive : ''}`}
              >
                Published ({stats.publishedApps})
              </button>
              <button
                type="button"
                onClick={() => setAppFilterStatus('draft')}
                className={`${styles.filterPill} ${appFilterStatus === 'draft' ? styles.filterPillActive : ''}`}
              >
                Drafts ({stats.draftApps})
              </button>
            </div>
          </div>

          {filteredApps.length > 0 ? (
            <div className={styles.itemsTable}>
              {filteredApps.map((app) => (
                <div key={app.id} className={styles.tableRow}>
                  <div className={styles.rowInfo}>
                    <div className={styles.rowTitleRow}>
                      <h3 className={styles.rowTitle}>{app.name}</h3>
                      <span className={app.published ? styles.badgePublished : styles.badgeDraft}>
                        {app.published ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                      <span className={styles.badgePlatform}>{app.platform}</span>
                    </div>
                    <div className={styles.rowMeta}>
                      <span>slug: <code>{app.slug}</code></span>
                      <span>•</span>
                      <span>Status: {app.status}</span>
                      <span>•</span>
                      <span>Version: {app.current_version || app.currentVersion || 'Unreleased'}</span>
                      {app.slug === 'klyro' && (
                        <>
                          <span>•</span>
                          <span style={{ color: '#ffaa00' }}>[Protected Flagship]</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className={styles.rowActions}>
                    <button
                      type="button"
                      onClick={() => handleTogglePublishApp(app)}
                      className={styles.actionBtn}
                      title={app.published ? 'Unpublish (Move to Draft)' : 'Publish to Live Store'}
                      data-cursor="interactive"
                    >
                      {app.published ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{app.published ? 'Unpublish' : 'Publish'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingApp(app);
                        setAppModalOpen(true);
                      }}
                      className={styles.actionBtn}
                      title="Edit Application Record"
                      data-cursor="interactive"
                    >
                      <Edit3 size={14} />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteConfirm({ type: 'app', item: app })}
                      className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                      title="Delete Application"
                      data-cursor="interactive"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <HUDFrame label="REGISTRY // EMPTY" cornerMarks>
              <div className={styles.emptyState}>
                <Smartphone size={32} className={styles.emptyIcon} />
                <h3 className={styles.emptyTitle}>No Applications Found</h3>
                <p className={styles.emptyDesc}>
                  {apps.length === 0
                    ? 'No apps exist in the database yet. Click "Add Application" above to register a release.'
                    : 'No apps matched the search and filter query.'}
                </p>
              </div>
            </HUDFrame>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: SECURITY & SETUP                                   */}
      {/* ========================================================= */}
      {activeTab === 'setup' && (
        <div className={styles.tabContent}>
          <div className={styles.tabHeader}>
            <div>
              <TechnicalLabel indicator="pulse" color="primary">INTEGRITY // ARCHITECTURE</TechnicalLabel>
              <h1 className={styles.tabTitle}>Security & Supabase Integration</h1>
            </div>
          </div>

          <div className={styles.setupGrid}>
            <HUDFrame label="1. ENVIRONMENT VARIABLES (.ENV)" cornerMarks>
              <p className={styles.setupDesc}>
                Add these variables to your <code>.env</code> file in the project root. Never commit private service keys.
              </p>
              <div className={styles.codeSnippetBox}>
                <code>
                  VITE_SUPABASE_URL=https://your-project.supabase.co<br />
                  VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
                </code>
              </div>
              <p className={styles.setupDesc} style={{ marginTop: 'var(--space-3)' }}>
                Status: {isConfigured ? (
                  <span style={{ color: 'var(--color-primary-bright)', fontWeight: 700 }}>
                    ACTIVE & LOADED
                  </span>
                ) : (
                  <span style={{ color: '#ef4444', fontWeight: 700 }}>
                    NOT DETECTED (FALLBACKS ACTIVE)
                  </span>
                )}
              </p>
            </HUDFrame>

            <HUDFrame label="2. DATABASE SCHEMA (SUPABASE SQL EDITOR)" cornerMarks accent>
              <p className={styles.setupDesc}>
                Run the prepared migration file <code>supabase/schema.sql</code> in your Supabase SQL Editor.
              </p>
              <p className={styles.setupDesc}>
                This creates the <code>projects</code>, <code>apps</code>, and <code>admin_users</code> tables and binds Row Level Security (RLS) policies.
              </p>
              <div className={styles.codeSnippetBox}>
                <span>File Path: <code>supabase/schema.sql</code></span>
              </div>
            </HUDFrame>

            <HUDFrame label="3. AUTHORIZING YOUR ADMIN USER" cornerMarks>
              <p className={styles.setupDesc}>
                Server-side authorization requires linking your Supabase Auth account into <code>public.admin_users</code>:
              </p>
              <div className={styles.codeSnippetBox}>
                <code>
                  {`insert into public.admin_users (id, email) values ('${user?.id || 'YOUR-USER-UUID'}', '${user?.email || 'your-email@domain.com'}');`}
                </code>
              </div>
              <div style={{ marginTop: 'var(--space-3)' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={copiedSql ? <Check size={13} /> : <Copy size={13} />}
                  onClick={copySqlSnippet}
                >
                  {copiedSql ? 'Copied to Clipboard' : 'Copy SQL Command'}
                </Button>
              </div>
            </HUDFrame>

            <HUDFrame label="4. SECURITY ENFORCEMENT CHECKLIST" cornerMarks>
              <ul className={styles.securityChecklist}>
                <li>
                  <CheckCircle2 size={15} className={styles.statIconPrimary} />
                  <span><strong>Zero Frontend Authorization:</strong> Admin rights verified strictly via Postgres RLS.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className={styles.statIconPrimary} />
                  <span><strong>Draft Isolation:</strong> Draft projects and apps cannot be read by public visitors.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className={styles.statIconPrimary} />
                  <span><strong>Authentic Klyro Protection:</strong> Klyro preserves in-development state with zero simulated binaries.</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className={styles.statIconPrimary} />
                  <span><strong>Safe Fallback System:</strong> Public website continues running if backend is temporarily unreachable.</span>
                </li>
              </ul>
            </HUDFrame>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteConfirm && (
        <div className={styles.confirmOverlay} role="dialog" aria-modal="true">
          <div className={styles.confirmBox}>
            <div className={styles.confirmHeader}>
              <AlertTriangle size={24} className={styles.confirmDangerIcon} />
              <h3 className={styles.confirmTitle}>Confirm Deletion</h3>
            </div>
            <p className={styles.confirmText}>
              Are you sure you want to delete the {deleteConfirm.type === 'project' ? 'project' : 'application'} "
              <strong>{deleteConfirm.item.title || deleteConfirm.item.name}</strong>"?
              This action permanently removes the record from the database.
            </p>
            <div className={styles.confirmActions}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  if (deleteConfirm.type === 'project') {
                    handleDeleteProject(deleteConfirm.item);
                  } else {
                    handleDeleteApp(deleteConfirm.item);
                  }
                }}
                style={{ background: '#ef4444', borderColor: '#ef4444', color: '#fff' }}
              >
                Permanently Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Project Form Modal */}
      <ProjectFormModal
        project={editingProject}
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        onSave={handleSaveProject}
      />

      {/* App Form Modal */}
      <AppFormModal
        app={editingApp}
        isOpen={appModalOpen}
        onClose={() => setAppModalOpen(false)}
        onSave={handleSaveApp}
      />
    </AdminLayout>
  );
};

export default AdminDashboard;
