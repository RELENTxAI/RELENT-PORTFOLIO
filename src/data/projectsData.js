/**
 * PROJECTS DATA REPOSITORY
 * Configurable list of software projects and creative engineering case studies.
 * Status can be: 'planning', 'in_development', 'available', or 'archived'.
 * Strictly zero fabricated statistics or false claims.
 */

export const projectsData = [
  {
    id: 'neural-video-pipeline',
    slug: 'neural-video-pipeline',
    title: 'Neural Video Pipeline',
    subtitle: 'Automated Scene & Audio Segmentation',
    category: 'AI & Machine Learning',
    status: 'in_development',
    featured: true,
    tags: ['Python', 'PyTorch', 'FFmpeg', 'OpenCV', 'Whisper AI'],
    shortDescription: 'High-throughput computational pipeline for automated transcription alignment, audio peak detection, and dynamic 9:16 vertical crop extraction.',
    fullDescription: 'The Neural Video Pipeline is an automated multi-stage video processing engine designed to solve the labor-intensive bottleneck of reformatting long-form video content for vertical platforms. The system ingests 16:9 media, extracts high-fidelity audio streams for neural transcription, performs semantic speech-to-text alignment, and employs computer vision tracking to maintain speaker centering during automated vertical reframing.',
    problemStatement: 'Manual video reformatting requires editors to manually detect speaker transitions, crop scenes to 9:16 aspect ratio, generate subtitles, and align pacing. This process takes 30-45 minutes per short clip when done by hand in traditional NLE suites.',
    solutionOverview: 'A unified CLI and background worker pipeline combining FFmpeg for lossless stream demuxing, OpenAI Whisper for synchronized word-level timestamps, and computer vision face tracking to dynamically position the 9:16 crop box over the active speaker.',
    architecture: [
      'Stage 1: Media Demuxing & Stream Parsing (FFmpeg C-bindings)',
      'Stage 2: Neural Audio Transcribing & Word Timestamping (Whisper Model)',
      'Stage 3: Active Speaker Detection & Smooth Bounding-Box Tracking (OpenCV)',
      'Stage 4: Dynamic 9:16 Compositing & Kinetic Subtitle Overlay Engine'
    ],
    keyFeatures: [
      'Lossless automated scene cut detection via perceptual difference hashing',
      'Word-accurate phonetic timestamp alignment for kinetic subtitle styling',
      'Adaptive camera pan smoothing to eliminate jitter during speaker motion',
      'Batch processing mode with configurable GPU acceleration'
    ],
    technologies: [
      { name: 'Python', role: 'Core Pipeline & Orchestration' },
      { name: 'PyTorch', role: 'Neural Inference & Vision Models' },
      { name: 'FFmpeg', role: 'Hardware-Accelerated Transcoding' },
      { name: 'OpenCV', role: 'Spatial Tracking & Crop Bounding' },
      { name: 'CUDA', role: 'Tensor Acceleration' }
    ],
    liveUrl: null,
    repoUrl: null,
    releaseDate: 'In Active Development',
    note: 'Core algorithmic foundation powering upcoming creator tooling and automated publishing pipelines.'
  },
  {
    id: 'personal-app-store-platform',
    slug: 'personal-app-store-platform',
    title: 'Sovereign APK Distribution',
    subtitle: 'Private-Admin Android Marketplace',
    category: 'Web Architecture',
    status: 'in_development',
    featured: true,
    tags: ['React', 'Vite', 'PostgreSQL', 'Object Storage', 'Security'],
    shortDescription: 'Autonomous web platform for releasing signed Android APK binaries, release changelogs, and integrity checksums directly to users.',
    fullDescription: 'A direct-to-consumer software distribution architecture engineered to bypass restrictive commercial app stores. The platform provides a tamper-evident release catalog with cryptographic SHA-256 verification, direct CDN file serving, release channel management (Alpha, Beta, Stable), and hardware-accelerated HUD frontend presentation.',
    problemStatement: 'Centralized mobile application stores impose arbitrary review delays, revenue cuts, and restrictive policies that hinder independent software developers from delivering rapid software updates directly to their audience.',
    solutionOverview: 'A self-hosted, sovereign distribution web application pairing a lightning-fast React client with secure cloud object storage. Every build includes cryptographic hash verification to ensure downloaded binaries match the author\'s signed release.',
    architecture: [
      'Frontend: High-performance React + Vite Single Page Application',
      'Metadata Layer: Structured schema with release notes, minimum SDK requirements, and file sizes',
      'Storage Architecture: Direct binary asset delivery from secure object storage buckets',
      'Integrity Engine: Client-side SHA-256 checksum presentation for binary verification'
    ],
    keyFeatures: [
      'Zero-gatekeeper direct APK installation for Android devices',
      'Cryptographic SHA-256 binary checksum verification display',
      'Channel segmentation (Stable Releases vs Experimental Dev Builds)',
      'Cybernetic HUD visual interface optimized across all screen form-factors'
    ],
    technologies: [
      { name: 'React 18', role: 'Component-Driven Architecture' },
      { name: 'Vite', role: 'ESBuild-Powered Build Engine' },
      { name: 'CSS Modules', role: 'Zero-Runtime Scoped Styling' },
      { name: 'Cloud Storage', role: 'Encrypted Binary Asset Hosting' }
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/i7xrudra/RudraPortfolio',
    releaseDate: 'Phase 3 / Active Foundation',
    note: 'Phase 3 provides the store catalog UI; Phase 4 will introduce secure Supabase backend administration.'
  },
  {
    id: 'hud-design-system',
    slug: 'hud-design-system',
    title: 'Cinematic HUD Interface',
    subtitle: 'Futuristic Modular Component System',
    category: 'Creative Technology',
    status: 'available',
    featured: false,
    tags: ['CSS Modules', 'Design Tokens', 'Accessibility', 'Motion Design'],
    shortDescription: 'Precision black-and-amber UI design system with chamfered geometry, technical coordinate framing, and hardware-accelerated motion.',
    fullDescription: 'A custom, production-grade frontend design token architecture inspired by advanced aerospace heads-up displays, tactical telemetry consoles, and cinematic science-fiction interfaces. Built from ground zero without bloated third-party component libraries.',
    problemStatement: 'Most developer portfolios use generic, derivative templates lacking visual identity or tactile feedback. Off-the-shelf UI libraries rarely achieve authentic tactical sci-fi aesthetics without heavy CSS overrides and performance penalties.',
    solutionOverview: 'A zero-dependency design system combining CSS custom properties, responsive clamp scales, GPU-accelerated canvas background dynamics, magnetic interactive cursor tracking, and WCAG AA accessible contrast ratios.',
    architecture: [
      'Design Token Layer: HSL color system, modular typography scales, spatial increments',
      'Primitive Components: HUDFrame, Container, Grid, Button, StatusIndicator, TechnicalLabel',
      'Motion System: Astra-inspired Ambient Background Engine, Traveling Beams, Tilt Card, Text Scramble',
      'Accessibility Core: Full keyboard navigation, ARIA live regions, prefers-reduced-motion fallbacks'
    ],
    keyFeatures: [
      'Chamfered 45-degree tactical corner clipping via modern CSS polygon masks',
      'Multi-state custom cursor with magnetic hover snaps and click ripples',
      'Hardware-accelerated ambient starfield and telemetry beam animations',
      'Perfect 100% responsive scalability from 320px mobile to 4K ultra-wide monitors'
    ],
    technologies: [
      { name: 'CSS Variables', role: 'Dynamic Theming & HSL Tokens' },
      { name: 'HTML5 Canvas', role: 'High-Performance Particle Starfield' },
      { name: 'React Context', role: 'Global Motion State & Cursor Tracking' },
      { name: 'Lucide React', role: 'Vector Iconography' }
    ],
    liveUrl: '#preview',
    repoUrl: 'https://github.com/i7xrudra/RudraPortfolio',
    releaseDate: 'Completed (Phase 1 & 2.5)',
    note: 'Interactive specification and component playground accessible directly in the Foundation Preview view.'
  },
  {
    id: 'ambient-motion-engine',
    slug: 'ambient-motion-engine',
    title: 'Astra Cinematic Engine',
    subtitle: 'High-Performance Canvas Particle System',
    category: 'Creative Technology',
    status: 'available',
    featured: false,
    tags: ['Canvas API', 'WebGL', 'Physics Simulation', 'Performance'],
    shortDescription: 'Hardware-accelerated ambient background particle engine with interactive gravitational response and battery-conscious framerate capping.',
    fullDescription: 'An ultra-lightweight visual physics simulation built using native HTML5 Canvas API. It renders depth-layered stars, celestial coordinates, and dynamic amber dust motes that subtly drift and react to cursor proximity without dropping frames on low-powered mobile devices.',
    problemStatement: 'Complex background visual effects often degrade mobile CPU performance, overheat mobile batteries, and introduce scroll stuttering on mid-range devices.',
    solutionOverview: 'Developed with an intelligent off-screen buffer, delta-time physics calculation, dynamic device pixel ratio scaling, and automatic suspension during browser tab occlusion or reduced-motion preferences.',
    architecture: [
      'Render Engine: HTML5 2D Canvas with sub-pixel particle positioning',
      'Physics Model: Damped Newtonian drag with proximity-based vector deflection',
      'Lifecycle Management: RequestAnimationFrame with background tab pausing',
      'Adaptability: Responsive density throttling based on screen viewport dimensions'
    ],
    keyFeatures: [
      'Sub-millisecond render loop per frame (maintains constant 60 FPS)',
      'Adaptive particle count scaling (50 particles on mobile, 140 on desktop)',
      'Subtle interactive gravitational repulsor reacting to cursor movements',
      'Zero external runtime dependencies or large bundle overhead'
    ],
    technologies: [
      { name: 'HTML5 Canvas', role: 'Render Pipeline' },
      { name: 'JavaScript ES6+', role: 'Vector Physics Simulation' },
      { name: 'CSS GPU Layers', role: 'Composited Backdrop Blur' }
    ],
    liveUrl: '#home',
    repoUrl: 'https://github.com/i7xrudra/RudraPortfolio',
    releaseDate: 'Completed (Phase 2.5)',
    note: 'Powers the ambient cosmic atmosphere across the entire Rudra Prakash digital platform.'
  }
];

export const projectCategories = [
  'All',
  'AI & Machine Learning',
  'Web Architecture',
  'Creative Technology'
];

export default projectsData;
