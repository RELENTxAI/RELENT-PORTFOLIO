/**
 * PROJECTS DATA REPOSITORY
 * Configurable list of software projects and case studies.
 *
 * AUTHENTICITY NOTICE:
 * Unconfirmed and example projects have been strictly removed.
 * No fabricated projects, repositories, or deployments are presented.
 * As Rudra Prakash publishes official software projects, add them below using the schema.
 */

export const projectsData = [];

export const projectCategories = [
  'All',
  'Software Development',
  'AI & Systems',
  'Web Architecture'
];

/**
 * SCHEMA TEMPLATE (For future project additions):
 * {
 *   id: 'unique-slug',
 *   slug: 'unique-slug',
 *   title: 'Project Title',
 *   subtitle: 'Brief Tagline or Subtitle',
 *   category: 'Software Development',
 *   status: 'in_development' | 'available' | 'planning' | 'archived',
 *   featured: false,
 *   tags: ['Tag1', 'Tag2'],
 *   shortDescription: '1-2 sentence summary.',
 *   fullDescription: 'Comprehensive overview.',
 *   overview: 'Detailed description.',
 *   technologies: [{ name: 'Tech', role: 'Role' }],
 *   liveUrl: null, // or verified live URL
 *   repoUrl: null, // or verified GitHub URL
 *   releaseDate: 'Year or Status',
 *   note: 'Optional note'
 * }
 */

export default projectsData;
