import React, { useCallback } from 'react';
import { ParticlesProvider, Particles } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const particlesOptions = {
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'grab' },
      onClick: { enable: false },
      resize: { enable: true },
    },
    modes: {
      grab: { distance: 140, links: { opacity: 0.5 } },
    },
  },
  particles: {
    color: { value: ['#7c3aed', '#4f46e5', '#06b6d4', '#9d5ef0'] },
    links: {
      color: '#7c3aed',
      distance: 150,
      enable: true,
      opacity: 0.12,
      width: 1,
    },
    move: {
      direction: 'none',
      enable: true,
      outModes: { default: 'bounce' },
      random: true,
      speed: 0.7,
      straight: false,
    },
    number: { density: { enable: true, area: 900 }, value: 65 },
    opacity: {
      value: 0.4,
      animation: { enable: true, speed: 1, minimumValue: 0.15 },
    },
    shape: { type: 'circle' },
    size: { value: { min: 1, max: 3 } },
  },
  detectRetina: true,
};

function ParticlesCanvas() {
  return (
    <Particles
      id="tsparticles"
      options={particlesOptions}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

export default function ParticleBackground() {
  const initParticles = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <ParticlesProvider init={initParticles}>
      <ParticlesCanvas />
    </ParticlesProvider>
  );
}
