type LogoProps = {
  withText?: boolean;
  className?: string;
};

// Монограмма "LA" — Limaudio
export default function Logo({ withText = true, className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* L */}
        <path d="M10 8 H30 V72 H58 V92 H10 Z" fill="currentColor" />
        {/* A — диагональ */}
        <path d="M52 8 H72 L92 92 H72 L66 64 H50 L56 44 H62 L58 28 Z" fill="currentColor" />
      </svg>
      {withText && (
        <span className="font-heading text-lg font-semibold tracking-[0.3em] text-brand-white">
          LIMAUDIO
        </span>
      )}
    </div>
  );
}
