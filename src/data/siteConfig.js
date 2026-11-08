/**
 * SITE CONFIGURATION & OWNER IDENTITY
 * All fields are configurable. Values left as null or empty strings
 * will gracefully hide their corresponding UI elements.
 */

export const siteConfig = {
  // Identity
  name: "Rudra Prakash",
  handle: "i7xrudra",
  roleHeadline: "AI Creator • Developer • Video Editor",
  tagline: "Building the Future Through Innovation, AI and Creativity.",
  
  // Editorial Introduction (Editable Placeholder)
  bio: "I'm Rudra Prakash, a developer and AI creator passionate about building useful software, modern digital interfaces, and intelligent video tools. My work blends software engineering, emerging AI workflows, and clean execution.",

  // Portrait Image Path (Place your real photo in public/profile.jpg or update this path)
  // When null, a stylized sci-fi HUD silhouette placeholder with halftone overlay is displayed.
  portraitImage: null,

  // Verified / Configured Metric Counters
  // Set value to null if real verified data is not yet available; the UI will gracefully hide it.
  metrics: [
    // Example format:
    // { id: 'projects', value: '10+', label: 'Projects Completed' },
    // Currently set to null until verified by Rudra Prakash:
    { id: 'projects', value: null, label: 'Projects Completed' },
    { id: 'experience', value: null, label: 'Years Experience' },
  ],

  // Quote or Personal Philosophy (null if not provided; will not render unless populated)
  quote: null,

  // Verified Communication Channels (empty strings will be hidden)
  contact: {
    email: "rudraprakash@example.com", // Editable placeholder
    location: "Odisha, India",
    github: "https://github.com/i7xrudra",
    twitter: "https://x.com/i7xrudra",
    linkedin: null, // Hidden until provided
    youtube: null,  // Hidden until provided
    instagram: null // Hidden until provided
  }
};

export default siteConfig;
