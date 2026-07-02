type UniQProps = {
  className?: string;
  size?: number;
};

// Фирменный концентрический драйвер KEF Uni-Q — графический мотив
export default function UniQ({ className = "", size = 280 }: UniQProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="uniq-core" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#2a2a2a" />
          <stop offset="55%" stopColor="#141414" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <radialGradient id="uniq-dome" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#e8eaed" />
          <stop offset="40%" stopColor="#9aa0a6" />
          <stop offset="100%" stopColor="#3c3c3c" />
        </radialGradient>
      </defs>

      <circle cx="140" cy="140" r="138" fill="url(#uniq-core)" stroke="#3c3c3c" strokeWidth="1" />
      {/* кольца диффузора */}
      {[120, 104, 88, 72].map((r, i) => (
        <circle
          key={r}
          cx="140"
          cy="140"
          r={r}
          fill="none"
          stroke="#2e2e2e"
          strokeWidth={i % 2 === 0 ? 6 : 2}
          opacity={0.9 - i * 0.12}
        />
      ))}
      {/* посадочное кольцо */}
      <circle cx="140" cy="140" r="58" fill="#0a0a0a" stroke="#3c3c3c" strokeWidth="2" />
      {/* центральный купол */}
      <circle cx="140" cy="140" r="46" fill="url(#uniq-dome)" />
      <ellipse cx="128" cy="124" rx="16" ry="11" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}
