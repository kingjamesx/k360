type LogoTone = "dark" | "light";

type BrandLogoProps = {
  className?: string;
  compact?: boolean;
  tone?: LogoTone;
};

const logoColors = {
  dark: {
    text: "#08111F",
    subtitle: "#476A60",
  },
  light: {
    text: "#FFFFFF",
    subtitle: "rgba(255, 255, 255, 0.74)",
  },
};

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <rect x="6" y="6" width="84" height="84" rx="22" fill="#08111F" />
      <text
        x="24"
        y="70"
        fill="#FFFFFF"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="66"
        fontWeight="400"
        letterSpacing="0"
      >
        k
      </text>
    </svg>
  );
}

export function BrandLogo({ className, compact = false, tone = "dark" }: BrandLogoProps) {
  const colors = logoColors[tone];

  if (compact) {
    return (
      <svg
        className={className}
        viewBox="0 0 284 102"
        fill="none"
        aria-hidden="true"
      >
        <text
          x="1"
          y="72"
          fill={colors.text}
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="80"
          fontWeight="400"
          letterSpacing="0"
        >
          koc360
        </text>
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 532 190"
      fill="none"
      aria-hidden="true"
    >
      <text
        x="12"
        y="121"
        fill={colors.text}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="126"
        fontWeight="400"
        letterSpacing="0"
      >
        koc360
      </text>
      <text
        x="16"
        y="166"
        fill={colors.subtitle}
        fontFamily="Inter, Arial, sans-serif"
        fontSize="26"
        fontWeight="500"
        letterSpacing="0"
      >
        KUNLE OLABODE CONSULTING LIMITED
      </text>
    </svg>
  );
}

export function BrandLockup() {
  return <BrandLogo />;
}
