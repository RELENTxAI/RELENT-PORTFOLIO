/**
 * PROJECTS DATA REPOSITORY
 * Configurable list of software projects and creative works.
 * Status can be: 'planning', 'in_development', 'available', or 'archived'.
 */

export const projectsData = [
  {
    id: 'neural-video-pipeline',
    title: 'Neural Video Pipeline',
    subtitle: 'Automated Scene & Audio Segmentation',
    description: 'High-throughput computational pipeline for automated transcription alignment, audio peak detection, and dynamic 9:16 vertical crop extraction.',
    category: 'AI & Machine Learning',
    status: 'in_development',
    featured: true,
    tags: ['Python', 'PyTorch', 'FFmpeg', 'OpenCV'],
    liveUrl: null,
    repoUrl: null,
    note: 'Core segmentation algorithm powering upcoming video automation tools.'
  },
  {
    id: 'personal-app-store-platform',
    title: 'Sovereign APK Distribution',
    subtitle: 'Private-Admin Android Marketplace',
    description: 'Autonomous web platform for releasing signed Android APK binaries, release changelogs, and integrity checksums directly to users.',
    category: 'Web Architecture',
    status: 'in_development',
    featured: true,
    tags: ['React', 'Vite', 'PostgreSQL', 'Object Storage'],
    liveUrl: null,
    repoUrl: 'https://github.com/i7xrudra/RudraPortfolio',
    note: 'Frontend foundation active. Distribution engine and backend release workflows in development.'
  },
  {
    id: 'hud-design-system',
    title: 'Cinematic HUD Interface',
    subtitle: 'Futuristic Modular Component System',
    description: 'Precision black-and-amber UI design system with chamfered geometry, technical coordinate framing, and hardware-accelerated motion.',
    category: 'Creative Technology',
    status: 'available',
    featured: false,
    tags: ['CSS Modules', 'Design Tokens', 'Accessibility'],
    liveUrl: null,
    repoUrl: 'https://github.com/i7xrudra/RudraPortfolio',
    note: 'Fully documented in the Phase 1 Design System Specification.'
  }
];

export default projectsData;
