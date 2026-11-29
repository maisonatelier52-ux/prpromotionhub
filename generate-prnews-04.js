const fs = require('fs');
const sharp = require('sharp');

const width = 1280;
const height = 720;

const svg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#111927" />
      <stop offset="50%" stop-color="#1f2d42" />
      <stop offset="80%" stop-color="#3e3549" />
      <stop offset="100%" stop-color="#9c5851" />
    </linearGradient>
    <linearGradient id="sunGlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffbb77" stop-opacity="0.6" />
      <stop offset="100%" stop-color="#ffbb77" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f3ede2" />
      <stop offset="100%" stop-color="#ded4c3" />
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d4af37" />
      <stop offset="50%" stop-color="#f3e5ab" />
      <stop offset="100%" stop-color="#aa820a" />
    </linearGradient>
    <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0e1726" />
      <stop offset="100%" stop-color="#050a12" />
    </linearGradient>
    <filter id="softShadow" x="-5%" y="-5%" width="110%" height="115%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#1e2530" flood-opacity="0.15" />
    </filter>
  </defs>

  <rect x="0" y="0" width="${width}" height="420" fill="url(#skyGrad)" />
  <circle cx="840" cy="350" r="260" fill="url(#sunGlow)" />

  <path d="M 40 420 L 40 280 L 90 280 L 90 420 M 110 420 L 110 240 L 140 220 L 170 240 L 170 420 M 200 420 L 200 300 L 250 300 L 250 420 M 300 420 L 300 190 L 360 190 L 360 420 M 390 420 L 390 260 L 440 260 L 440 420 M 470 420 L 470 220 L 520 220 L 520 420 M 550 420 L 550 270 L 610 270 L 610 420 M 640 420 L 640 180 L 680 180 L 680 420 M 720 420 L 720 250 L 780 250 L 780 420 M 820 420 L 820 160 L 850 130 L 880 160 L 880 420 M 910 420 L 910 230 L 970 230 L 970 420 M 1000 420 L 1000 200 L 1060 200 L 1060 420 M 1100 420 L 1100 280 L 1150 280 L 1150 420 M 1180 420 L 1180 230 L 1240 230 L 1240 420 Z" fill="#1c2636" opacity="0.6" />

  <path d="M 0 420 L 0 310 L 70 310 L 70 420 M 130 420 L 130 260 L 190 260 L 190 420 M 230 420 L 230 220 L 280 220 L 280 420 M 330 420 L 330 270 L 400 270 L 400 420 M 450 420 L 450 240 L 500 240 L 500 420 M 540 420 L 540 180 L 600 180 L 600 420 M 670 420 L 670 280 L 730 280 L 730 420 M 760 420 L 760 210 L 820 210 L 820 420 M 890 420 L 890 250 L 950 250 L 950 420 M 990 420 L 990 170 L 1040 170 L 1040 420 M 1080 420 L 1080 260 L 1140 260 L 1140 420 M 1210 420 L 1210 290 L 1280 290 L 1280 420 Z" fill="#121a26" />

  <rect x="0" y="0" width="35" height="420" fill="#222d3d" />
  <rect x="410" y="0" width="25" height="420" fill="#222d3d" />
  <rect x="845" y="0" width="25" height="420" fill="#222d3d" />
  <rect x="1245" y="0" width="35" height="420" fill="#222d3d" />

  <polygon points="0,400 1280,400 1280,720 0,720" fill="url(#deskGrad)" />
  <line x1="0" y1="400" x2="1280" y2="400" stroke="#c2b59f" stroke-width="4" />

  <g transform="translate(110, 435) rotate(-6)" filter="url(#softShadow)">
    <rect x="0" y="0" width="260" height="220" rx="8" fill="#1a2638" />
    <rect x="8" y="8" width="244" height="204" rx="5" fill="#24334a" />
    <rect x="25" y="24" width="210" height="172" rx="3" fill="#fdfcf9" />
    <rect x="45" y="45" width="100" height="10" rx="2" fill="#7a2021" />
    <rect x="45" y="68" width="170" height="6" rx="2" fill="#cbd5e1" />
    <rect x="45" y="82" width="150" height="6" rx="2" fill="#cbd5e1" />
    <rect x="45" y="96" width="160" height="6" rx="2" fill="#cbd5e1" />
    <rect x="45" y="110" width="130" height="6" rx="2" fill="#cbd5e1" />
    <rect x="45" y="132" width="140" height="6" rx="2" fill="#cbd5e1" />
    <rect x="45" y="146" width="110" height="6" rx="2" fill="#cbd5e1" />
    <circle cx="185" cy="145" r="24" fill="#7a2021" opacity="0.9" />
    <circle cx="185" cy="145" r="20" fill="none" stroke="#f3e5ab" stroke-width="2" stroke-dasharray="3,3" />
    <polygon points="185,133 189,141 197,142 191,148 193,156 185,152 177,156 179,148 173,142 181,141" fill="#f3e5ab" />
  </g>

  <g transform="translate(450, 440)" filter="url(#softShadow)">
    <rect x="0" y="0" width="380" height="230" rx="16" fill="#18212e" stroke="#2c394c" stroke-width="4" />
    <rect x="10" y="10" width="360" height="210" rx="10" fill="url(#screenGrad)" />
    
    <rect x="25" y="24" width="120" height="8" rx="3" fill="#334764" />
    <g transform="translate(320, 24)">
      <path d="M 10 0 L 22 4 L 22 14 C 22 22 10 28 10 28 C 10 28 -2 22 -2 14 L -2 4 Z" fill="#10b981" />
      <path d="M 4 13 L 8 17 L 16 9" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <line x1="30" y1="180" x2="340" y2="180" stroke="#212e42" stroke-width="2" />
    <line x1="30" y1="130" x2="340" y2="130" stroke="#212e42" stroke-width="1" stroke-dasharray="4,4" />
    <line x1="30" y1="80" x2="340" y2="80" stroke="#212e42" stroke-width="1" stroke-dasharray="4,4" />

    <path d="M 35 160 Q 90 150 130 110 T 220 120 T 280 70 T 335 55" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
    <path d="M 35 160 Q 90 150 130 110 T 220 120 T 280 70 T 335 55 L 335 180 L 35 180 Z" fill="#38bdf8" opacity="0.15" />

    <circle cx="130" cy="110" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="2" />
    <circle cx="280" cy="70" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="2" />
    <circle cx="335" cy="55" r="6" fill="#10b981" stroke="#ffffff" stroke-width="2" />
  </g>

  <g transform="translate(870, 560) rotate(35)" filter="url(#softShadow)">
    <rect x="0" y="0" width="14" height="140" rx="7" fill="#0f172a" />
    <rect x="0" y="40" width="14" height="8" fill="url(#goldGrad)" />
    <rect x="0" y="90" width="14" height="16" fill="url(#goldGrad)" />
    <polygon points="0,140 14,140 7,165" fill="url(#goldGrad)" />
    <line x1="7" y1="145" x2="7" y2="160" stroke="#644f12" stroke-width="1.5" />
  </g>

  <g transform="translate(980, 420)" filter="url(#softShadow)">
    <ellipse cx="80" cy="190" rx="50" ry="16" fill="#1b2432" />
    <ellipse cx="80" cy="186" rx="44" ry="13" fill="#2b374a" />
    <circle cx="80" cy="185" r="6" fill="#10b981" />

    <path d="M 80 185 Q 85 100 115 50" fill="none" stroke="#1b2432" stroke-width="8" stroke-linecap="round" />
    <path d="M 80 185 Q 85 100 115 50" fill="none" stroke="#3b495e" stroke-width="4" stroke-linecap="round" />

    <g transform="translate(115, 45) rotate(25)">
      <rect x="-10" y="-26" width="20" height="36" rx="10" fill="#1b2432" />
      <rect x="-8" y="-24" width="16" height="20" rx="6" fill="url(#goldGrad)" opacity="0.9" />
      <line x1="-10" y1="-4" x2="10" y2="-4" stroke="#10b981" stroke-width="3" />
    </g>
  </g>

  <g transform="translate(1110, 490)" filter="url(#softShadow)">
    <rect x="0" y="20" width="130" height="160" rx="4" fill="#5b2123" />
    <rect x="5" y="10" width="130" height="160" rx="4" fill="#1e2c40" />
    <rect x="10" y="0" width="130" height="160" rx="4" fill="#2e3d54" />
    <rect x="25" y="15" width="60" height="6" fill="url(#goldGrad)" rx="2" />
  </g>
</svg>
`;

sharp(Buffer.from(svg))
  .webp({ quality: 90 })
  .toFile('c:/Users/lenovothink/prpromotionhub/public/images/illustrations/prnews-04.webp')
  .then(() => {
    console.log('✅ Created and saved prnews-04.webp successfully');
  })
  .catch(err => {
    console.error('Sharp error:', err);
    process.exit(1);
  });
