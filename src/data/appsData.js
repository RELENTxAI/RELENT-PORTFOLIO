/**
 * PERSONAL APP STORE DATA REPOSITORY
 * Sovereign software application listings managed by Rudra Prakash.
 *
 * AUTHENTICITY NOTICE & ARCHITECTURAL ETHICS:
 * - Applications in development (such as Klyro) are strictly marked 'in_development'.
 * - Unconfirmed technical specifications, fabricated package IDs, and hardware claims have been removed.
 * - No fake download binaries, mock ratings, or invented reviews exist.
 * - Download actions are disabled with honest indicators until official builds are released.
 */

export const appsData = [
  {
    id: 'klyro',
    slug: 'klyro',
    name: 'Klyro',
    tagline: 'Upcoming Application',
    category: 'Mobile Applications',
    platform: 'Android (Planned)',
    status: 'in_development', // Strictly in development
    badgeText: 'IN DEVELOPMENT',
    currentVersion: 'In Development (Unreleased)',
    plannedRelease: 'To Be Announced',
    packageId: null, // Unconfirmed: set to null
    shortDescription: 'Upcoming mobile application currently in active design and engineering by Rudra Prakash.',
    fullDescription: 'Klyro is a personal application project currently in development. Official capabilities, system requirements, and feature details will be published here as development milestones are achieved.',
    problemStatement: null, // Removed unconfirmed narrative
    solutionOverview: null, // Removed unconfirmed narrative
    targetAndroid: 'To Be Announced',
    minAndroid: null,
    architecture: null,
    fileSize: null, // Strictly null
    downloadUrl: null, // Strictly null
    sha256Checksum: null, // Strictly null
    rating: null, // Strictly null
    downloadsCount: null, // Strictly null
    features: [
      'Application architecture currently in active progress',
      'Feature roadmap and capabilities to be announced upon release',
      'Direct sovereign distribution planned upon completion'
    ],
    plannedCapabilities: [],
    technicalSpecs: [
      { key: 'Project Status', value: 'In Active Development' },
      { key: 'Target Platform', value: 'Android (Planned)' },
      { key: 'Release State', value: 'Unreleased' },
      { key: 'Download Availability', value: 'Pending Official Release' }
    ],
    releaseNotes: 'Klyro is currently in pre-release development. No public APK binary is available at this time.',
    securityNotice: 'Official release verification and security information will be published when verified builds are finalized.'
  }
];

export const appCategories = [
  'All',
  'Mobile Applications'
];

export default appsData;
