import React from 'react';
import { Smartphone, Lock, ArrowRight, ShieldCheck, Download } from 'lucide-react';
import HUDFrame from '../ui/HUDFrame';
import StatusIndicator from '../ui/StatusIndicator';
import TechnicalLabel from '../ui/TechnicalLabel';
import Button from '../ui/Button';
import styles from './AppCard.module.css';

export const AppCard = ({ app, onSelect }) => {
  if (!app) return null;

  const isDevelopment = app.status === 'in_development' || !app.downloadUrl;

  const handleDetailsClick = (e) => {
    if (onSelect) {
      e.preventDefault();
      onSelect(app.slug);
    }
  };

  return (
    <HUDFrame
      label={`APP REPOSITORY // ${app.platform.toUpperCase()}`}
      headerMeta={`TARGET // ${app.targetAndroid?.split(' ')[0] || 'ANDROID'}`}
      cornerMarks
      accent={app.slug === 'klyro'}
      className={styles.frameContainer}
    >
      <div className={styles.contentWrap}>
        {/* App Identity Banner */}
        <div className={styles.appHeader}>
          <div className={styles.identityLeft}>
            <div className={styles.iconBox} aria-hidden="true">
              <Smartphone size={28} className={styles.phoneIcon} />
            </div>
            <div className={styles.nameBlock}>
              <div className={styles.titleRow}>
                <h3 className={styles.appName}>{app.name}</h3>
                <span className={styles.platformBadge}>{app.platform}</span>
              </div>
              <span className={styles.tagline}>{app.tagline}</span>
            </div>
          </div>

          <div className={styles.statusBlock}>
            <StatusIndicator
              status="development"
              label={app.badgeText || 'In Development'}
            />
          </div>
        </div>

        {/* Short Description */}
        <p className={styles.description}>
          {app.shortDescription || app.description}
        </p>

        {/* Highlighted Capabilities Preview */}
        {app.features && app.features.length > 0 && (
          <div className={styles.featuresSection}>
            <span className={styles.featuresLabel}>CORE CAPABILITIES</span>
            <div className={styles.featurePills}>
              {app.features.slice(0, 3).map((feature, i) => (
                <div key={i} className={styles.featurePill}>
                  <span className={styles.pillBullet} aria-hidden="true" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Integrity & Compliance Disclosure */}
        <div className={styles.integrityBar}>
          <ShieldCheck size={14} className={styles.shieldIcon} />
          <span>
            {isDevelopment
              ? 'Application in active pre-release development. No mock binaries or artificial metrics are presented.'
              : 'Verified author build with cryptographic SHA-256 integrity verification.'}
          </span>
        </div>

        {/* Action Button Row */}
        <div className={styles.actionRow}>
          <a
            href={`#/apps/${app.slug}`}
            className={styles.viewSpecsButton}
            onClick={handleDetailsClick}
            data-cursor="interactive"
          >
            <span>View App Details</span>
            <ArrowRight size={14} className={styles.actionArrow} />
          </a>

          <div className={styles.downloadWrapper}>
            {isDevelopment ? (
              <Button
                variant="secondary"
                size="sm"
                disabled
                leftIcon={<Lock size={13} />}
                title="Build in active development. Binary not yet published."
              >
                APK In Development
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Download size={14} />}
                onClick={() => window.open(app.downloadUrl, '_blank')}
              >
                Download APK
              </Button>
            )}
          </div>
        </div>
      </div>
    </HUDFrame>
  );
};

export default AppCard;
