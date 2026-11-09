import React from 'react';
import { FolderGit2, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import Card from '../ui/Card';
import StatusIndicator from '../ui/StatusIndicator';
import TechnicalLabel from '../ui/TechnicalLabel';
import Button from '../ui/Button';
import styles from './ProjectCard.module.css';

export const ProjectCard = ({ project, onSelect }) => {
  if (!project) return null;

  const handleDetailsClick = (e) => {
    if (onSelect) {
      e.preventDefault();
      onSelect(project.slug);
    }
  };

  return (
    <Card accent={project.featured} hoverable className={styles.cardContainer}>
      <div className={styles.cardInner}>
        {/* Header telemetry */}
        <div className={styles.cardHeader}>
          <div className={styles.categoryPill}>
            <span className={styles.categoryBullet} aria-hidden="true" />
            <span className={styles.categoryText}>{project.category}</span>
          </div>
          <StatusIndicator status={project.status} />
        </div>

        {/* Project Titles */}
        <div className={styles.titleBlock}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{project.title}</h3>
            {project.featured && (
              <span className={styles.featuredBadge} title="Featured Project">
                <Sparkles size={12} /> FEATURED
              </span>
            )}
          </div>
          <span className={styles.subtitle}>// {project.subtitle}</span>
        </div>

        {/* Description */}
        <p className={styles.description}>
          {project.shortDescription || project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className={styles.tagsContainer}>
          {(project.tags || []).slice(0, 5).map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Controls */}
        <div className={styles.cardActions}>
          <a
            href={`#/projects/${project.slug}`}
            className={styles.detailsLink}
            onClick={handleDetailsClick}
            data-cursor="interactive"
          >
            <span>View Details</span>
            <ArrowRight size={14} className={styles.arrowIcon} />
          </a>

          <div className={styles.secondaryActions}>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.repoLink}
                aria-label={`Source code repository for ${project.title}`}
                data-cursor="interactive"
              >
                <FolderGit2 size={13} />
                <span>Source</span>
                <ExternalLink size={11} />
              </a>
            ) : (
              <span className={styles.internalTag}>Private Staging</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
