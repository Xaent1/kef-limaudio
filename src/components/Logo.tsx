type LogoProps = {
  withText?: boolean;
  className?: string;
  markColor?: string;
};

// Монограмма LA — Limaudio. Угловатые формы «L» и «A» с общей диагональю.
export default function Logo({
  withText = true,
  className = "",
  markColor = "currentColor",
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Limaudio"
        role="img"
      >
        {/* L */}
        <path d="M16 12 H42 V80 H60 V108 H16 Z" fill={markColor} />
        {/* A — левая нога */}
        <path d="M74 12 H98 L70 108 H46 Z" fill={markColor} />
        {/* A — правая нога */}
        <path d="M74 12 H98 L108 108 H84 L70 40 Z" fill={markColor} />
        {/* вырез внутри A (цвет фона имитируем прозрачностью через evenodd на группе не выйдет — делаем перекладину) */}
        <rect x="66" y="70" width="26" height="15" fill={markColor} />
      </svg>
      {withText && (
        <span className="font-heading text-lg font-semibold tracking-[0.32em] text-brand-white">
          LIMAUDIO
        </span>
      )}
    </div>
  );
}
