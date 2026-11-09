import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, RotateCcw, ArrowLeft, Terminal } from 'lucide-react';
import Container from '../components/layout/Container';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SectionHeading from '../components/ui/SectionHeading';
import TechnicalLabel from '../components/ui/TechnicalLabel';
import HUDFrame from '../components/ui/HUDFrame';
import Button from '../components/ui/Button';
import ProjectCard from '../components/project/ProjectCard';
import ScrollReveal from '../components/motion/ScrollReveal';
import TiltCard from '../components/motion/TiltCard';
import TextScramble from '../components/motion/TextScramble';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import { useSound } from '../context/SoundContext';

import { projectsData, projectCategories } from '../data/projectsData';
import { projectsService } from '../lib/supabase';
import styles from './Projects.module.css';

export const Projects = ({ onNavigate }) => {
  const [projectsList, setProjectsList] = useState(projectsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { play } = useSound();

  // Scroll to top on mount & fetch published projects
  useEffect(() => {
    window.scrollTo(0, 0);

    let isMounted = true;
    projectsService.getPublicProjects().then((data) => {
      if (isMounted && data) {
        setProjectsList(data);
      }
    }).catch((err) => {
      console.warn('Projects service fetch notice:', err);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Filtered projects computation
  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return projectsList.filter((item) => {
      // Category match
      const categoryMatch =
        selectedCategory === 'All' || item.category === selectedCategory;

      if (!categoryMatch) return false;
      if (!q) return true;

      // Search match across multiple fields
      const inTitle = item.title?.toLowerCase().includes(q);
      const inSubtitle = item.subtitle?.toLowerCase().includes(q);
      const inDesc = (item.short_description || item.shortDescription || item.description || '')
        .toLowerCase()
        .includes(q);
      const inTags = (item.tags || []).some((tag) =>
        tag.toLowerCase().includes(q)
      );
      const inCategory = item.category?.toLowerCase().includes(q);

      return inTitle || inSubtitle || inDesc || inTags || inCategory;
    });
  }, [projectsList, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const handleSelectProject = (slug) => {
    if (onNavigate) {
      onNavigate(`projects/${slug}`);
    } else {
      window.location.hash = `projects/${slug}`;
    }
  };

  return (
    <div className={styles.page}>
      <Navbar activeSection="projects" onSelectSection={(id) => {
        if (id === 'projects') return;
        window.location.hash = id === 'home' ? 'home' : id;
      }} />

      <main className={styles.main}>
        <section className={styles.heroSection}>
          <Container size="default">
            {/* Header Telemetry */}
            <div className={styles.headerEyebrow}>
              <a
                href="#home"
                className={styles.backLink}
                data-cursor="interactive"
                aria-label="Back to Homepage"
              >
                <ArrowLeft size={14} /> Back to Overview
              </a>
              <TechnicalLabel indicator="pulse" color="primary">
                <TextScramble text="ENGINEERING ARCHIVE // ACTIVE" />
              </TechnicalLabel>
            </div>

            <SectionHeading
              eyebrow="SELECTED CASE STUDIES"
              index="01"
              title="Projects & Technical"
              titleAccent="Creations"
              description="A curated repository of software architectures, machine learning workflows, and interactive interfaces engineered by Rudra Prakash."
              showRule
            />

            {/* Filter and Search HUD Console */}
            <HUDFrame
              label="FILTER CONSOLE // QUERY & DOMAIN TAXONOMY"
              cornerMarks
              className={styles.consoleFrame}
            >
              <div className={styles.controlsRow}>
                {/* Search Input Box */}
                <div className={styles.searchBox}>
                  <Search size={16} className={styles.searchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, technology, or keywords..."
                    className={styles.searchInput}
                    aria-label="Search projects"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className={styles.clearSearchBtn}
                      aria-label="Clear search query"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Counter readout */}
                <div className={styles.counterReadout}>
                  <Terminal size={14} />
                  <span>
                    SHOWING <strong>{filteredProjects.length}</strong> / {projectsList.length} PROJECTS
                  </span>
                </div>
              </div>

              {/* Category Pills */}
              <div className={styles.categoriesBar} role="group" aria-label="Filter projects by category">
                <span className={styles.filterPrompt}>
                  <Filter size={12} /> CATEGORY:
                </span>
                <div className={styles.categoryButtons}>
                  {projectCategories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          play('click');
                          setSelectedCategory(cat);
                        }}
                        onMouseEnter={() => play('hover')}
                        className={`${styles.categoryBtn} ${isSelected ? styles.categoryBtnActive : ''}`}
                        aria-pressed={isSelected}
                        data-cursor="interactive"
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </HUDFrame>

            {/* Projects Grid or Premium Empty State */}
            {filteredProjects.length > 0 ? (
              <StaggerContainer className={styles.grid} stepDelay={75}>
                {filteredProjects.map((project, idx) => (
                  <StaggerItem key={project.id} index={idx}>
                    <TiltCard>
                      <ProjectCard
                        project={project}
                        onSelect={(slug) => {
                          play('click');
                          handleSelectProject(slug);
                        }}
                      />
                    </TiltCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            ) : projectsList.length === 0 ? (
              /* Premium Empty State: No public projects published yet */
              <div className={styles.emptyState}>
                <HUDFrame label="PROJECT ARCHIVE // STANDBY" cornerMarks accent>
                  <div className={styles.emptyInner}>
                    <span className={styles.emptyGlitch}>[ARCHIVE // STANDBY]</span>
                    <h3 className={styles.emptyTitle}>Case Studies In Preparation</h3>
                    <p className={styles.emptyDesc}>
                      No personal software projects or technical case studies have been published yet.
                      Engineering archives, repositories, and architecture breakdowns will be indexed here once officially released by Rudra Prakash.
                    </p>
                    <div style={{ marginTop: 'var(--space-6)' }}>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          if (onNavigate) onNavigate('home');
                          else window.location.hash = '#/home';
                        }}
                      >
                        Return to Homepage Overview
                      </Button>
                    </div>
                  </div>
                </HUDFrame>
              </div>
            ) : (
              /* Empty Search State: Projects exist but query returned zero */
              <div className={styles.emptyState}>
                <HUDFrame label="QUERY LOG // ZERO MATCHES" cornerMarks>
                  <div className={styles.emptyInner}>
                    <span className={styles.emptyGlitch}>[!]</span>
                    <h3 className={styles.emptyTitle}>No Projects Found</h3>
                    <p className={styles.emptyDesc}>
                      No software projects or case studies matched the query "
                      <strong>{searchQuery}</strong>" in category "
                      <strong>{selectedCategory}</strong>".
                    </p>
                    <div style={{ marginTop: 'var(--space-4)' }}>
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<RotateCcw size={14} />}
                        onClick={handleResetFilters}
                      >
                        Reset Search Filters
                      </Button>
                    </div>
                  </div>
                </HUDFrame>
              </div>
            )}
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
