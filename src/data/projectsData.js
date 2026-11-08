/**
 * PROJECTS DATA REPOSITORY
 * Configurable list of software projects and creative works.
 * Status can be: 'planning', 'in_development', 'available', or 'archived'.
 */

export const projectsData = [
  {
    id: 'klyro-engine',
    title: 'Klyro AI Engine',
    subtitle: 'Automated Video Segmentation Architecture',
    description: 'Core machine-learning pipeline for detecting viral hooks, speech-aligned transcriptions, and automated 9:16 vertical video re-framing.',
    category: 'AI & Machine Learning',
    status: 'in_development',
    featured: true,
    tags: ['Python', 'OpenCV', 'PyTorch', 'FFmpeg'],
    liveUrl: null, // No fake live URL
    repoUrl: null, // Set when repository is public
    note: 'In active engineering. Standalone Android app to be published in Personal App Store.'
  },
  {
    id: 'rudra-app-store',
    title: 'Personal App Distribution Hub',
    subtitle: 'Sovereign Android APK Marketplace',
    description: 'High-performance web portal for distributing signed Android APK releases directly to users, featuring automated release notes and hash verification.',
    category: 'Web Platform',
    status: 'in_development',
    featured: true,
    tags: ['React', 'Vite', 'PostgreSQL', 'Object Storage'],
    liveUrl: null,
    repoUrl: 'https://github.com/i7xrudra/RudraPortfolio',
    note: 'Foundation active. Backend release distribution scheduled for Phase 4.'
  },
  {
    id: 'project-staging-01',
    title: 'Digital Workspace Staging',
    subtitle: 'Upcoming Project Case Study',
    description: 'Documentation and codebase review in progress for upcoming technical case study publication.',
    category: 'Creative Technology',
    status: 'planning',
    featured: false,
    tags: ['UI/UX', 'Full Stack', 'System Architecture'],
    liveUrl: null,
    repoUrl: null,
    note: 'Details will be populated as documentation is finalized.'
  }
];

export default projectsData;
