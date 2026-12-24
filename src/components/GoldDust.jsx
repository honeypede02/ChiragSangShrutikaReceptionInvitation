const particleSeeds = [
  { x: '6%', y: '18%', size: 2, duration: 34, delay: -12, sway: '14px', rise: '46px', opacity: 0.43, peakOpacity: 0.59, dimOpacity: 0.29, color: '#C49A45', glow: 'rgba(196, 154, 69, .36)' },
  { x: '13%', y: '72%', size: 1.6, duration: 29, delay: -24, sway: '-12px', rise: '39px', opacity: 0.39, peakOpacity: 0.54, dimOpacity: 0.26, color: '#9C742F', glow: 'rgba(156, 116, 47, .32)' },
  { x: '21%', y: '39%', size: 2.8, duration: 41, delay: -31, sway: '20px', rise: '57px', opacity: 0.43, peakOpacity: 0.59, dimOpacity: 0.28, color: '#D6B56D', glow: 'rgba(214, 181, 109, .38)' },
  { x: '29%', y: '86%', size: 2, duration: 32, delay: -8, sway: '-16px', rise: '43px', opacity: 0.44, peakOpacity: 0.6, dimOpacity: 0.3, color: '#B88635', glow: 'rgba(184, 134, 53, .36)' },
  { x: '37%', y: '24%', size: 1.7, duration: 38, delay: -19, sway: '12px', rise: '49px', opacity: 0.38, peakOpacity: 0.53, dimOpacity: 0.25, color: '#9C742F', glow: 'rgba(156, 116, 47, .3)' },
  { x: '44%', y: '61%', size: 3.8, duration: 30, delay: -27, sway: '-18px', rise: '54px', opacity: 0.45, peakOpacity: 0.62, dimOpacity: 0.3, color: '#C49A45', glow: 'rgba(196, 154, 69, .4)' },
  { x: '52%', y: '12%', size: 2.3, duration: 43, delay: -6, sway: '16px', rise: '61px', opacity: 0.4, peakOpacity: 0.55, dimOpacity: 0.27, color: '#B88635', glow: 'rgba(184, 134, 53, .34)' },
  { x: '59%', y: '83%', size: 1.6, duration: 35, delay: -22, sway: '-13px', rise: '42px', opacity: 0.41, peakOpacity: 0.56, dimOpacity: 0.27, color: '#9C742F', glow: 'rgba(156, 116, 47, .32)' },
  { x: '67%', y: '46%', size: 2.7, duration: 31, delay: -15, sway: '19px', rise: '52px', opacity: 0.45, peakOpacity: 0.61, dimOpacity: 0.3, color: '#D6B56D', glow: 'rgba(214, 181, 109, .39)' },
  { x: '74%', y: '23%', size: 3.7, duration: 39, delay: -35, sway: '-15px', rise: '58px', opacity: 0.39, peakOpacity: 0.54, dimOpacity: 0.26, color: '#B88635', glow: 'rgba(184, 134, 53, .36)' },
  { x: '81%', y: '69%', size: 1.8, duration: 33, delay: -11, sway: '13px', rise: '45px', opacity: 0.42, peakOpacity: 0.58, dimOpacity: 0.28, color: '#C49A45', glow: 'rgba(196, 154, 69, .35)' },
  { x: '89%', y: '36%', size: 2.4, duration: 42, delay: -29, sway: '-20px', rise: '55px', opacity: 0.4, peakOpacity: 0.55, dimOpacity: 0.27, color: '#9C742F', glow: 'rgba(156, 116, 47, .34)' },
  { x: '95%', y: '88%', size: 1.6, duration: 36, delay: -17, sway: '11px', rise: '40px', opacity: 0.41, peakOpacity: 0.56, dimOpacity: 0.27, color: '#B88635', glow: 'rgba(184, 134, 53, .33)' },
  { x: '33%', y: '52%', size: 1.9, duration: 40, delay: -33, sway: '-13px', rise: '48px', opacity: 0.38, peakOpacity: 0.53, dimOpacity: 0.25, color: '#E0C27A', glow: 'rgba(224, 194, 122, .37)' },
  { x: '71%', y: '92%', size: 2.5, duration: 37, delay: -4, sway: '17px', rise: '50px', opacity: 0.42, peakOpacity: 0.58, dimOpacity: 0.28, color: '#C49A45', glow: 'rgba(196, 154, 69, .36)' }
];

const particleLayers = [
  { x: 0, y: 0, duration: 0, delay: 0, direction: 1, verticalScale: 1, size: 0, opacity: 0 },
  { x: 31, y: 37, duration: 5, delay: -17, direction: -0.85, verticalScale: 0.9, size: 0.2, opacity: 0.02 },
  { x: 67, y: 73, duration: -3, delay: -33, direction: 1.15, verticalScale: 1.1, size: -0.1, opacity: -0.01 }
];

const particles = particleLayers.flatMap((layer, layerIndex) =>
  particleSeeds.map((particle, index) => {
    const xJitter = layerIndex === 0 ? 0 : (index * 7 + layerIndex * 3) % 11 - 5;
    const yJitter = layerIndex === 0 ? 0 : (index * 5 + layerIndex * 4) % 13 - 6;
    const particleNumber = layerIndex * particleSeeds.length + index;
    const sparkle = particleNumber % 5 === 0 || particleNumber % 5 === 3;
    const sparkleIntensity = sparkle
      ? particleNumber % 25 === 0
        ? 'long'
        : particleNumber % 15 === 3
          ? 'bright'
          : 'regular'
      : null;

    return {
      ...particle,
      x: `${(Number.parseFloat(particle.x) + layer.x + xJitter) % 100}%`,
      y: `${(Number.parseFloat(particle.y) + layer.y + yJitter) % 100}%`,
      size: particle.size + layer.size,
      duration: particle.duration + layer.duration + index % 3,
      delay: particle.delay + layer.delay - index * 0.17,
      sway: `${(Number.parseFloat(particle.sway) * layer.direction).toFixed(1)}px`,
      rise: `${(-Number.parseFloat(particle.rise) * layer.verticalScale).toFixed(1)}px`,
      riseHalf: `${(-Number.parseFloat(particle.rise) * layer.verticalScale / 2).toFixed(1)}px`,
      opacity: particle.opacity + layer.opacity,
      peakOpacity: particle.peakOpacity + layer.opacity,
      dimOpacity: particle.dimOpacity + layer.opacity,
      sparkleIntensity,
      sparkleDuration: `${2 + ((particleNumber * 7) % 31) / 10}s`,
      sparkleDelay: `${(-((particleNumber * 17) % 41) / 3).toFixed(2)}s`
    };
  })
);

export default function GoldDust() {
  return (
    <div className="gold-dust" aria-hidden="true">
      {particles.map((particle, index) => (
        <span
          className={[
            'gold-dust-particle',
            particle.sparkleIntensity && 'gold-dust-particle--sparkle',
            particle.sparkleIntensity && `gold-dust-particle--sparkle-${particle.sparkleIntensity}`
          ].filter(Boolean).join(' ')}
          key={index}
          style={{
            '--particle-x': particle.x,
            '--particle-y': particle.y,
            '--particle-size': `${particle.size}px`,
            '--particle-duration': `${particle.duration}s`,
            '--particle-delay': `${particle.delay}s`,
            '--particle-sway': particle.sway,
            '--particle-sway-reverse': `${(-Number.parseFloat(particle.sway)).toFixed(1)}px`,
            '--particle-rise': particle.rise,
            '--particle-rise-half': particle.riseHalf,
            '--particle-opacity': particle.opacity,
            '--particle-peak-opacity': particle.peakOpacity,
            '--particle-dim-opacity': particle.dimOpacity,
            '--particle-color': particle.color,
            '--particle-glow': particle.glow,
            '--sparkle-duration': particle.sparkleDuration,
            '--sparkle-delay': particle.sparkleDelay
          }}
        />
      ))}
    </div>
  );
}
