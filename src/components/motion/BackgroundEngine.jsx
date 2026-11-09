import React from 'react';
import AmberNexus from './AmberNexus';

/**
 * BackgroundEngine
 * Signature Amber Nexus interactive environment.
 * Renders the multi-layered 3D perspective energy grid, harmonic ribbons,
 * interactive pointer light field, and micro-particles.
 */
export const BackgroundEngine = (props) => {
  return <AmberNexus {...props} />;
};

export default BackgroundEngine;
