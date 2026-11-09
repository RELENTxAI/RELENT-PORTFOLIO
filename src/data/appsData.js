/**
 * PERSONAL APP STORE DATA REPOSITORY
 * Sovereign software application listings engineered and published by Rudra Prakash.
 *
 * AUTHENTICITY NOTICE & ARCHITECTURAL ETHICS:
 * - Applications in development (such as Klyro) are strictly marked 'in_development'.
 * - No fabricated download counts, mock star ratings, or fake APK binary links are permitted.
 * - Download actions are disabled with clear security disclosures until verified builds are released.
 */

export const appsData = [
  {
    id: 'klyro',
    slug: 'klyro',
    name: 'Klyro',
    tagline: 'AI Video Clipper for Mobile',
    category: 'AI Tools',
    platform: 'Android',
    status: 'in_development', // Strictly in development
    badgeText: 'IN ACTIVE DEVELOPMENT',
    currentVersion: 'v0.4.0 (Internal Alpha)',
    plannedRelease: 'Q1 2027',
    packageId: 'com.rudraprakash.klyro',
    shortDescription: 'Intelligent on-device video intelligence that analyzes long-form videos, identifies salient moments, generates synchronized subtitles, and crops to 9:16 vertical shorts.',
    fullDescription: 'Klyro is a specialized Android application designed for modern video creators, educators, and social media professionals. Operating with on-device AI processing and neural transcription models, Klyro transforms wide 16:9 recordings into high-impact, vertically formatted short clips complete with speaker tracking, dynamic typography, and automated highlight tagging.',
    problemStatement: 'Repurposing hour-long podcast episodes, interviews, or lectures into short-form content for TikTok, YouTube Shorts, and Instagram Reels is a tedious process requiring desktop NLE software, manual cutting, keyframing, and subtitle styling.',
    solutionOverview: 'Klyro brings automated highlight detection and AI-assisted vertical reformatting directly to mobile devices. By processing audio waveforms and speech transcripts locally, users can generate polished clips in minutes without cloud processing costs or data exposure.',
    targetAndroid: 'Android 10.0+ (API level 29)',
    minAndroid: 'Android 8.0 Oreo (API level 26)',
    architecture: 'ARM64-v8a / Native C++ Media Engine',
    fileSize: null, // Strictly null: no fake file size
    downloadUrl: null, // Strictly null: no fake APK download
    sha256Checksum: null, // Generated during official release pipeline
    rating: null, // Strictly null: no fake rating
    downloadsCount: null, // Strictly null: no fake download numbers
    features: [
      'Automated semantic speaker highlight identification',
      'Dynamic 9:16 vertical crop with facial tracking',
      'Phonetically aligned word-by-word kinetic subtitles',
      'Lossless hardware-accelerated video rendering via MediaCodec',
      'Custom watermark and brand preset management',
      'Direct one-tap export to mobile video formats'
    ],
    plannedCapabilities: [
      {
        title: 'On-Device Speech-to-Text',
        detail: 'Quantized neural model executing directly on mobile NPU/GPU for zero cloud latency and total privacy.'
      },
      {
        title: 'Kinetic Subtitle Typography',
        detail: 'Custom animated caption animations with customizable font family, stroke, glow, and emphasis colors.'
      },
      {
        title: 'Smart B-Roll & Visual Accents',
        detail: 'Automated contextual visual highlights and sound effect cue markers at transition points.'
      },
      {
        title: 'Sovereign Release Distribution',
        detail: 'Direct APK installation with cryptographic SHA-256 integrity verification.'
      }
    ],
    technicalSpecs: [
      { key: 'Target Platform', value: 'Android 10.0+ (API 29)' },
      { key: 'Minimum OS', value: 'Android 8.0 (API 26)' },
      { key: 'Supported Architecture', value: 'arm64-v8a, armeabi-v7a' },
      { key: 'Media Engine', value: 'Android MediaCodec + FFmpeg C API' },
      { key: 'Inference Engine', value: 'TensorFlow Lite / ONNX Runtime Mobile' },
      { key: 'Release Channel', value: 'Direct APK / Sovereign Distribution' }
    ],
    releaseNotes: 'Klyro is currently in pre-release architecture and testing. Public APK binaries will be published directly to this store upon completion of initial device compatibility tests.',
    securityNotice: 'When published, every APK binary distributed through this personal store will include a public SHA-256 cryptographic checksum to verify package authenticity and prevent binary tampering.'
  }
];

export const appCategories = [
  'All',
  'AI Tools',
  'Creative Utilities',
  'Developer Tools'
];

export default appsData;
