import React, { useState, useEffect } from 'react';
import { X, Save, AlertTriangle, Sparkles, FolderGit2 } from 'lucide-react';
import Button from '../ui/Button';
import TechnicalLabel from '../ui/TechnicalLabel';
import styles from './ProjectFormModal.module.css';

export const ProjectFormModal = ({ project, isOpen, onClose, onSave }) => {
  const isEdit = Boolean(project && project.id);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('Software Development');
  const [status, setStatus] = useState('in_development');
  const [published, setPublished] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [tagsStr, setTagsStr] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (project) {
      setTitle(project.title || '');
      setSlug(project.slug || '');
      setSubtitle(project.subtitle || '');
      setCategory(project.category || 'Software Development');
      setStatus(project.status || 'in_development');
      setPublished(Boolean(project.published));
      setFeatured(Boolean(project.featured));
      setTagsStr((project.tags || []).join(', '));
      setShortDesc(project.short_description || project.shortDescription || '');
      setFullDesc(project.full_description || project.fullDescription || '');
      setLiveUrl(project.live_url || project.liveUrl || '');
      setRepoUrl(project.repo_url || project.repoUrl || '');
      setNote(project.note || '');
    } else {
      setTitle('');
      setSlug('');
      setSubtitle('');
      setCategory('Software Development');
      setStatus('in_development');
      setPublished(false);
      setFeatured(false);
      setTagsStr('');
      setShortDesc('');
      setFullDesc('');
      setLiveUrl('');
      setRepoUrl('');
      setNote('');
    }
    setError(null);
  }, [project, isOpen]);

  // Auto-generate slug when title changes in create mode
  const handleTitleChange = (val) => {
    setTitle(val);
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
    if (!title.trim() || !slug.trim()) {
      setError('Title and Slug are required fields.');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      title: title.trim(),
      slug: slug.trim().toLowerCase(),
      subtitle: subtitle.trim() || null,
      category,
      status,
      published,
      featured,
      tags: tagsStr
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      short_description: shortDesc.trim() || null,
      full_description: fullDesc.trim() || null,
      live_url: liveUrl.trim() || null,
      live_demo_url: liveUrl.trim() || null,
      repo_url: repoUrl.trim() || null,
      github_url: repoUrl.trim() || null,
      note: note.trim() || null
    };

    try {
      await onSave(payload, project?.id);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to persist project.');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className={styles.modalHeader}>
          <div className={styles.headerTitles}>
            <TechnicalLabel indicator="dot" color="primary">
              {isEdit ? 'RECORD // EDIT PROJECT' : 'RECORD // NEW PROJECT'}
            </TechnicalLabel>
            <h2 className={styles.modalTitle}>
              {isEdit ? `Edit: ${project.title}` : 'Create Portfolio Project'}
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

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={styles.fieldGroup}>
              <label htmlFor="proj-title" className={styles.label}>
                Project Title *
              </label>
              <input
                id="proj-title"
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Video Pipeline Optimizer"
                className={styles.input}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-slug" className={styles.label}>
                URL Slug *
              </label>
              <input
                id="proj-slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. video-pipeline-optimizer"
                className={styles.input}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-subtitle" className={styles.label}>
                Subtitle / Tagline
              </label>
              <input
                id="proj-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Brief technical headline"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-category" className={styles.label}>
                Category
              </label>
              <select
                id="proj-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={styles.select}
              >
                <option value="Software Development">Software Development</option>
                <option value="AI & Systems">AI & Systems</option>
                <option value="Web Architecture">Web Architecture</option>
                <option value="Creative Technology">Creative Technology</option>
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-status" className={styles.label}>
                Development Status
              </label>
              <select
                id="proj-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={styles.select}
              >
                <option value="planning">Planning</option>
                <option value="in_development">In Development</option>
                <option value="available">Available / Operational</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-tags" className={styles.label}>
                Tech Stack Tags (Comma-separated)
              </label>
              <input
                id="proj-tags"
                type="text"
                value={tagsStr}
                onChange={(e) => setTagsStr(e.target.value)}
                placeholder="React, Python, OpenCV, Vite"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-repo" className={styles.label}>
                GitHub Repository URL
              </label>
              <input
                id="proj-repo"
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/i7xrudra/..."
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="proj-live" className={styles.label}>
                Live Demo URL
              </label>
              <input
                id="proj-live"
                type="text"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://... or #anchor"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="proj-short-desc" className={styles.label}>
              Short Summary Description (1-2 sentences)
            </label>
            <textarea
              id="proj-short-desc"
              rows={2}
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              placeholder="High-level summary visible on project card..."
              className={styles.textarea}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="proj-full-desc" className={styles.label}>
              Comprehensive Case Study Overview
            </label>
            <textarea
              id="proj-full-desc"
              rows={4}
              value={fullDesc}
              onChange={(e) => setFullDesc(e.target.value)}
              placeholder="Full architectural narrative displayed on dedicated project route..."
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
                <strong>Publish to Live Portfolio</strong> (If unchecked, project remains a private Draft)
              </span>
            </label>

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className={styles.checkbox}
              />
              <span className={styles.checkboxText}>
                <strong>Mark as Featured Case Study</strong>
              </span>
            </label>
          </div>

          {/* Modal Actions */}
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
              {saving ? 'Saving...' : isEdit ? 'Update Project' : 'Create Project'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectFormModal;
