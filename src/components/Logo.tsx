type LogoProps = {
  showText?: boolean;
  className?: string;
};

export function Logo({ showText = true, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-officiel-disc.png"
        alt="CSC — Computer Science Club, Club des Sciences Informatiques, ISP Mbanza Ngungu"
        className="aspect-square h-full w-auto rounded-full"
      />
      {showText && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className="font-display text-xl font-bold tracking-wide text-paper">CSC</span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-yellow">
            Computer Science Club
          </span>
        </span>
      )}
    </span>
  );
}
