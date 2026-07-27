// Animated wave background — two translucent teal/purple/blue wave layers
// drifting at different speeds behind hero/CTA content.
// Usage: place as the FIRST child inside a `relative overflow-hidden` section.
export default function WaveBackground({ className = '' }) {
  return (
    <div className={`wave-bg ${className}`} aria-hidden="true">
      <svg className="wave-layer-1" viewBox="0 0 2400 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="waveGradA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <path
          fill="url(#waveGradA)"
          d="M0,160 C300,220 600,80 900,140 C1200,200 1500,60 1800,120 C2100,180 2250,140 2400,160 L2400,300 L0,300 Z M2400,160 C2700,220 3000,80 3300,140 C3600,200 3900,60 4200,120 C4500,180 4650,140 4800,160 L4800,300 L2400,300 Z"
        />
      </svg>
      <svg className="wave-layer-2" viewBox="0 0 2400 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="waveGradB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0F766E" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <path
          fill="url(#waveGradB)"
          d="M0,200 C350,140 650,260 1000,190 C1350,120 1650,240 2000,180 C2200,150 2300,190 2400,200 L2400,300 L0,300 Z M2400,200 C2750,140 3050,260 3400,190 C3750,120 4050,240 4400,180 C4600,150 4700,190 4800,200 L4800,300 L2400,300 Z"
        />
      </svg>
    </div>
  );
}
