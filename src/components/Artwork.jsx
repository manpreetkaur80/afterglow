export default function Artwork() {
  return (
    <svg viewBox="0 0 600 600" role="img" aria-label="AFTERGLOW single artwork: a pale blue glow sinking behind a dark horizon">
      <defs>
        <radialGradient id="aw" cx="50%" cy="68%" r="55%">
          <stop offset="0" stopColor="#c9d8ee" /><stop offset=".25" stopColor="#809FC8" /><stop offset=".7" stopColor="#101722" /><stop offset="1" stopColor="#090A0D" />
        </radialGradient>
      </defs>
      <rect width="600" height="600" fill="url(#aw)" />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx="300" cy="410" rx={90 + i * 50} ry={14 + i * 8} fill="none" stroke="#F4F0E9" strokeOpacity={0.35 - i * 0.06} />)}
      <rect y="410" width="600" height="190" fill="#06070a" />
      <text x="36" y="548" fill="#F4F0E9" fontFamily="'Instrument Serif', serif" fontSize="52">Afterglow</text>
      <text x="38" y="574" fill="#A4A6AD" fontFamily="'Hanken Grotesk', sans-serif" fontSize="13" letterSpacing="3">ELIAS NOVA</text>
    </svg>
  )
}
