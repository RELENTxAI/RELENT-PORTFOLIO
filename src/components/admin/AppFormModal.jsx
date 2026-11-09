import React, { useState, useEffect } from 'react';
import { X, Save, AlertTriangle, Smartphone, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import TechnicalLabel from '../ui/TechnicalLabel';
import styles from './AppFormModal.module.css';

export const AppFormModal = ({ app, isOpen, onClose, onSave }) => {
  const isEdit = Boolean(app && app.id);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('Mobile Applications');
  const [platform, setPlatform] = useState('Android');
  const [status, setStatus] = useState('in_development');
  const [published, setPublished] = useState(false);
  const [badgeText, setBadgeText] = useState('IN DEVELOPMENT');
  const [currentVersion, setCurrentVersion] = useState('Unreleased');
  const [plannedRelease, setPlannedRelease] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [featuresStr, setFeaturesStr] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [releaseNotes, setReleaseNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (app) {
      setName(app.name || '');
      setSlug(app.slug || '');
      setTagline(app.tagline || '');
      setCategory(app.category || 'Mobile Applications');
      setPlatform(app.platform || 'Android');
      setStatus(app.status || 'in_development');
      setPublished(Boolean(app.published));
      setBadgeText(app.badge_text || app.badgeText || 'IN DEVELOPMENT');
      setCurrentVersion(app.current_version || app.currentVersion || 'Unreleased');
      setPlannedRelease(app.planned_release || app.plannedRelease || '');
      setShortDesc(app.short_description || app.shortDescription || '');
      setFullDesc(app.full_description || app.fullDescription || '');
      setFeaturesStr((app.features || []).join('\n'));
      setDownloadUrl(app.download_url || app.downloadUrl || '');
      setReleaseNotes(app.release_notes || app.releaseNotes || '');
    } else {
      setName('');
      setSlug('');
      setTagline('');
      setCategory('Mobile Applications');
      setPlatform('Android');
      setStatus('in_development');
      setPublished(false);
      setBadgeText('IN DEVELOPMENT');
      setCurrentVersion('Unreleased');
      setPlannedRelease('');
      setShortDesc('');
      setFullDesc('');
      setFeaturesStr('');
      setDownloadUrl('');
      setReleaseNotes('');
    }
    setError(null);
  }, [app, isOpen]);

  const handleNameChange = (val) => {
    setName(val);
    if (!isEdit) {
      const generatedSlug = val
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setSlug(generatedSlug);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) {
      setError('App Name and Slug are required fields.');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim().toLowerCase(),
      tagline: tagline.trim() || null,
      category,
      platform,
      status,
      published,
      badge_text: badgeText.trim() || null,
      current_version: currentVersion.trim() || null,
      planned_release: plannedRelease.trim() || null,
      short_description: shortDesc.trim() || null,
      full_description: fullDesc.trim() || null,
      description: shortDesc.trim() || null,
      version: currentVersion.trim() || null,
      release_status: status,
      features: featuresStr
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      download_url: downloadUrl.trim() || null,
      release_notes: releaseNotes.trim() || null
    };

    try {
      await onSave(payload, app?.id);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to persist application entry.');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div className={styles.headerTitles}>
            <TechnicalLabel indicator="dot" color="primary">
              {isEdit ? 'APP STORE // EDIT LISTING' : 'APP STORE // NEW LISTING'}
            </TechnicalLabel>
            <h2 className={styles.modalTitle}>
              {isEdit ? `Edit: ${app.name}` : 'Register New Application'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close dialog"
            data-cursor="interactive"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className={styles.errorBanner} role="alert">
            <AlertTriangle size={15} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="app-name" className={styles.label}>
                Application Name *
              </label>
              <input
                id="app-name"
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Klyro"
                className={styles.input}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-slug" className={styles.label}>
                URL Slug *
              </label>
              <input
                id="app-slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. klyro"
                className={styles.input}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-tagline" className={styles.label}>
                Tagline / Subheading
              </label>
              <input
                id="app-tagline"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Brief product pitch"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-category" className={styles.label}>
                Category
              </label>
              <select
                id="app-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={styles.select}
              >
                <option value="Mobile Applications">Mobile Applications</option>
                <option value="AI Tools">AI Tools</option>
                <option value="Creative Utilities">Creative Utilities</option>
                <option value="Developer Tools">Developer Tools</option>
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-platform" className={styles.label}>
                Platform
              </label>
              <input
                id="app-platform"
                type="text"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                placeholder="e.g. Android (Planned)"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-status" className={styles.label}>
                Development Status
              </label>
              <select
                id="app-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={styles.select}
              >
                <option value="in_development">In Development (Download Disabled)</option>
                <option value="available">Released / Available</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-version" className={styles.label}>
                Version Display
              </label>
              <input
                id="app-version"
                type="text"
                value={currentVersion}
                onChange={(e) => setCurrentVersion(e.target.value)}
                placeholder="Unreleased, v1.0.0, etc."
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="app-download-url" className={styles.label}>
                Verified APK / Download URL (Leave empty if in development)
              </label>
              <input
                id="app-download-url"
                type="url"
                value={downloadUrl}
                onChange={(e) => setDownloadUrl(e.target.value)}
                placeholder="https://storage... (Keep empty until build exists)"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-short-desc" className={styles.label}>
              Short Summary Description
            </label>
            <textarea
              id="app-short-desc"
              rows={2}
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              placeholder="Card summary..."
              className={styles.textarea}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="app-features" className={styles.label}>
              Key Features / Target Capabilities (One per line)
            </label>
            <textarea
              id="app-features"
              rows={3}
              value={featuresStr}
              onChange={(e) => setFeaturesStr(e.target.value)}
              placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
              className={styles.textarea}
            />
          </div>

          <div className={styles.toggleRow}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className={styles.checkbox}
              />
              <span className={styles.checkboxText}>
                <strong>Publish to Public App Store</strong> (If unchecked, listing remains a private Draft)
              </span>
            </label>
          </div>

          <div className={styles.modalActions}>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={saving}
              leftIcon={<Save size={14} />}
            >
              {saving ? 'Saving...' : isEdit ? 'Update Application' : 'Register Application'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppFormModal;
