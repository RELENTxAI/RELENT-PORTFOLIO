import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  FolderGit2, 
  ExternalLink, 
  Cpu, 
  CheckCircle2, 
  Terminal, 
  Layers, 
  AlertCircle,
  ShieldAlert
} from 'lucide-react';
import Container from '../components/layout/Container';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HUDFrame from '../components/ui/HUDFrame';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import TechnicalLabel from '../components/ui/TechnicalLabel';
import StatusIndicator from '../components/ui/StatusIndicator';
import ScrollReveal from '../components/motion/ScrollReveal';
import TiltCard from '../components/motion/TiltCard';
import TextScramble from '../components/motion/TextScramble';

import { projectsData } from '../data/projectsData';
import { projectsService } from '../lib/supabase';
import styles from './ProjectDetail.module.css';

export const ProjectDetail = ({ slug, onNavigate }) => {
  // Find project by slug or id (with async Supabase lookup)
  const [project, setProject] = useState(() => 
    projectsData.find((p) => p.slug === slug || p.id === slug) || null
  );

  useEffect(() => {
    window.scrollTo(0, 0);

    let isMounted = true;
    projectsService.getPublicProjectBySlug(slug).then((data) => {
      if (isMounted && data) {
        setProject(data);
      }
    }).catch((err) => {
      console.warn('Project detail lookup notice:', err);
    });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleBackToProjects = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('projects');
    } else {
      window.location.hash = 'projects';
    }
  };

  if (!project) {
    return (
      <div className={styles.page}>
        <Navbar activeSection="projects" />
        <main className={styles.main}>
          <Container size="default">
            <div className={styles.notFoundContainer}>
              <HUDFrame label="TELEMETRY FAULT // 404 NOT FOUND" cornerMarks accent>
                <div className={styles.notFoundContent}>
                  <AlertCircle size={44} className={styles.faultIcon} />
                  <h1 className={styles.faultTitle}>Project Not Located</h1>
                  <p className={styles.faultDesc}>
                    The project identifier <code>{slug}</code> does not match any
                    published technical case studies or internal staging repositories in this catalog.
                  </p>
                  <div style={{ marginTop: 'var(--space-6)' }}>
                    <Button
                      variant="primary"
                      leftIcon={<ArrowLeft size={14} />}
                      onClick={handleBackToProjects}
                    >
                      Return to Projects Catalog
                    </Button>
                  </div>
                </div>
              </HUDFrame>
            </div>
          </Container>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Navbar activeSection="projects" onSelectSection={(id) => {
        window.location.hash = id === 'home' ? 'home' : id;
      }} />

      <main className={styles.main}>
        <Container size="default">
          {/* Top Navigation & Breadcrumbs */}
          <div className={styles.breadcrumbBar}>
            <a
              href="#projects"
              onClick={handleBackToProjects}
              className={styles.backButton}
              data-cursor="interactive"
            >
              <ArrowLeft size={14} /> Back to Projects Catalog
            </a>
            <TechnicalLabel indicator="dot" color="primary">
              <TextScramble text={`SYS.SPEC // ${project.slug.toUpperCase()}`} />
            </TechnicalLabel>
          </div>

          {/* Project Header Banner */}
          <section className={styles.headerSection}>
            <ScrollReveal direction="up">
              <HUDFrame
                label={`CASE STUDY // ${project.category.toUpperCase()}`}
                headerMeta={`STATUS // ${project.status.toUpperCase()}`}
                cornerMarks
                accent={project.featured}
                className={styles.headerHUD}
              >
                <div className={styles.headerInner}>
                  <div className={styles.titleArea}>
                    <div className={styles.categoryBadge}>
                      <span className={styles.bullet} />
                      <span>{project.category}</span>
                    </div>
                    <h1 className={styles.projectTitle}>{project.title}</h1>
                    <p className={styles.projectSubtitle}>// {project.subtitle}</p>
                  </div>

                  <div className={styles.headerStatusBox}>
                    <StatusIndicator status={project.status} />
                    <span className={styles.releaseMeta}>
                      Timeline: {project.releaseDate || 'In Progress'}
                    </span>
                  </div>
                </div>

                <div className={styles.tagStrip}>
                  {(project.tags || []).map((tag) => (
                    <span key={tag} className={styles.tagBadge}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </HUDFrame>
            </ScrollReveal>
          </section>

          {/* Core Body Content: 2 Columns */}
          <div className={styles.contentLayout}>
            {/* Left Main Column: Narrative, Architecture & Specs */}
            <div className={styles.mainColumn}>
              {/* Executive Overview */}
              <ScrollReveal direction="up" delay={50}>
                <section className={styles.sectionBlock}>
                  <h2 className={styles.sectionHeading}>
                    <span className={styles.headingNum}>01.</span> Executive Overview
                  </h2>
                  <p className={styles.paragraphText}>
                    {project.fullDescription || project.description}
                  </p>
                </section>
              </ScrollReveal>

              {/* Problem Statement & Solution Overview */}
              {(project.problemStatement || project.solutionOverview) && (
                <ScrollReveal direction="up" delay={100}>
                  <div className={styles.problemSolutionGrid}>
                    {project.problemStatement && (
                      <Card className={styles.specCard}>
                        <div className={styles.cardHeaderSmall}>
                          <ShieldAlert size={16} className={styles.accentIcon} />
                          <h3 className={styles.cardSubheading}>Problem Statement</h3>
                        </div>
                        <p className={styles.cardBodyText}>
                          {project.problemStatement}
                        </p>
                      </Card>
                    )}

                    {project.solutionOverview && (
                      <Card className={styles.specCard} accent>
                        <div className={styles.cardHeaderSmall}>
                          <Cpu size={16} className={styles.accentIconPrimary} />
                          <h3 className={styles.cardSubheading}>Engineering Solution</h3>
                        </div>
                        <p className={styles.cardBodyText}>
                          {project.solutionOverview}
                        </p>
                      </Card>
                    )}
                  </div>
                </ScrollReveal>
              )}

              {/* Architecture & Pipeline Stages */}
              {project.architecture && project.architecture.length > 0 && (
                <ScrollReveal direction="up" delay={150}>
                  <section className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.headingNum}>02.</span> Technical Architecture
                    </h2>
                    <div className={styles.pipelineSteps}>
                      {project.architecture.map((step, idx) => (
                        <div key={idx} className={styles.stepItem}>
                          <div className={styles.stepNumCol}>
                            <span className={styles.stepIdx}>0{idx + 1}</span>
                            <div className={styles.stepLine} aria-hidden="true" />
                          </div>
                          <div className={styles.stepContent}>
                            <p className={styles.stepTitle}>{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>
              )}

              {/* Key Features */}
              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <ScrollReveal direction="up" delay={200}>
                  <section className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.headingNum}>03.</span> System Capabilities
                    </h2>
                    <ul className={styles.featuresList}>
                      {project.keyFeatures.map((feat, idx) => (
                        <li key={idx} className={styles.featureRow}>
                          <CheckCircle2 size={16} className={styles.checkIcon} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </ScrollReveal>
              )}
            </div>

            {/* Right Sidebar: Telemetry, Tech Stack, & Actions */}
            <aside className={styles.sidebarColumn}>
              <ScrollReveal direction="up" delay={100}>
                <HUDFrame label="SPEC SHEET // REPO METADATA" cornerMarks>
                  <div className={styles.sidebarSection}>
                    <span className={styles.metaLabel}>DEPLOYMENT ACTIONS</span>
                    <div className={styles.actionButtons}>
                      {project.liveUrl ? (
                        <Button
                          variant="primary"
                          size="sm"
                          rightIcon={<ExternalLink size={14} />}
                          onClick={() => {
                            if (project.liveUrl.startsWith('#')) {
                              window.location.hash = project.liveUrl.replace('#', '');
                            } else {
                              window.open(project.liveUrl, '_blank');
                            }
                          }}
                        >
                          Launch Live System
                        </Button>
                      ) : (
                        <Button variant="secondary" size="sm" disabled>
                          Live Demo Staging
                        </Button>
                      )}

                      {project.repoUrl ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<FolderGit2 size={14} />}
                          onClick={() => window.open(project.repoUrl, '_blank')}
                        >
                          GitHub Repository
                        </Button>
                      ) : (
                        <span className={styles.privateRepoNotice}>
                          Internal Staging Environment
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Tech Stack Breakdown */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className={styles.sidebarSection}>
                      <span className={styles.metaLabel}>TECHNOLOGY ROLES</span>
                      <div className={styles.techStackTable}>
                        {project.technologies.map((t, idx) => (
                          <div key={idx} className={styles.techRow}>
                            <span className={styles.techName}>{t.name}</span>
                            <span className={styles.techRole}>{t.role}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Project Metadata Specs */}
                  <div className={styles.sidebarSection}>
                    <span className={styles.metaLabel}>PROJECT ATTRIBUTES</span>
                    <div className={styles.attrList}>
                      <div className={styles.attrRow}>
                        <span className={styles.attrKey}>CATEGORY</span>
                        <span className={styles.attrVal}>{project.category}</span>
                      </div>
                      <div className={styles.attrRow}>
                        <span className={styles.attrKey}>DEV STATUS</span>
                        <span className={styles.attrVal}>{project.status.replace('_', ' ')}</span>
                      </div>
                      <div className={styles.attrRow}>
                        <span className={styles.attrKey}>ARCH IDENTIFIER</span>
                        <span className={styles.attrVal}>{project.id}</span>
                      </div>
                    </div>
                  </div>

                  {project.note && (
                    <div className={styles.noteNotice}>
                      <Terminal size={14} className={styles.terminalIcon} />
                      <span>{project.note}</span>
                    </div>
                  )}
                </HUDFrame>
              </ScrollReveal>
            </aside>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
