import type { CafeMenuItem } from "../data/cafeMenu";

interface CoasterBadgeProps {
  item: CafeMenuItem;
  size?: number;
  className?: string;
}

/**
 * Circular cafe coaster / stamped coffee label SVG matching SweetTape's
 * unmistakable bold circular label aesthetic ("MADE WITH CARE", arch text,
 * curved spec ring, barcode stamp, bold sans title).
 */
export function CoasterBadge({ item, size = 140, className = "" }: CoasterBadgeProps) {
  const uid = `coaster-${item.id}-${size}`;
  const { coasterPrimary, coasterSecondary } = item.palette;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path id={`${uid}-top`} d="M 32,100 A 68,68 0 1,1 168,100" />
        <path id={`${uid}-bot`} d="M 30,104 A 70,70 0 0,0 170,104" />
      </defs>

      {/* Outer coaster ring */}
      <circle cx="100" cy="100" r="97" fill={coasterPrimary} stroke={coasterSecondary} strokeWidth="2.5" />
      <circle cx="100" cy="100" r="61" fill="#FFF8EE" stroke={coasterSecondary} strokeWidth="2" />

      {/* Center espresso handle / bean cutout like SweetTape's hang-tab cutout */}
      <path
        d="M83 56 C89 47, 111 47, 117 56 C120 60, 117 65, 111 63 C104 60, 96 60, 89 63 C83 65, 80 60, 83 56 Z"
        fill={coasterSecondary}
      />

      {/* Top curved rim copy */}
      <text
        fill={coasterSecondary}
        fontSize="9.2"
        fontWeight="800"
        letterSpacing="1.6"
        fontFamily="FuturaCond, sans-serif"
      >
        <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
          {item.specText}
        </textPath>
      </text>

      {/* Bottom curved pill tagline */}
      <text
        fill={coasterSecondary}
        fontSize="11.5"
        fontWeight="800"
        letterSpacing="1.8"
        fontFamily="FuturaCond, sans-serif"
      >
        <textPath href={`#${uid}-bot`} startOffset="50%" textAnchor="middle">
          {item.coasterTag}
        </textPath>
      </text>

      {/* Brand stamp */}
      <g transform="translate(100, 79)">
        <ellipse cx="0" cy="0" rx="22" ry="11" fill={coasterSecondary} />
        <text
          x="0"
          y="-0.5"
          textAnchor="middle"
          fill="#FFF8EE"
          fontSize="7.2"
          fontWeight="800"
          fontFamily="FuturaCond, sans-serif"
          letterSpacing="0.8"
        >
          DAILY
        </text>
        <text
          x="0"
          y="7"
          textAnchor="middle"
          fill="#FF7A3D"
          fontSize="7.2"
          fontWeight="800"
          fontFamily="FuturaCond, sans-serif"
          letterSpacing="0.8"
        >
          POUR
        </text>
      </g>

      {/* Bold central item title */}
      <text
        x="100"
        y="112"
        textAnchor="middle"
        fill={coasterSecondary}
        fontSize="21"
        fontWeight="800"
        fontFamily="FuturaCond, sans-serif"
        letterSpacing="-0.5"
      >
        {item.shortLabel.split(" ")[0]}
      </text>
      <text
        x="100"
        y="130"
        textAnchor="middle"
        fill={coasterSecondary}
        fontSize="20"
        fontWeight="800"
        fontFamily="FuturaCond, sans-serif"
        letterSpacing="-0.5"
      >
        {item.shortLabel.split(" ").slice(1).join(" ") || "HOUSE"}
      </text>

      {/* Mini batch barcode */}
      <g transform="translate(80, 138)" fill={coasterSecondary} opacity="0.85">
        <rect x="0" y="0" width="2" height="11" />
        <rect x="4" y="0" width="1.2" height="11" />
        <rect x="7" y="0" width="3" height="11" />
        <rect x="12" y="0" width="1.5" height="11" />
        <rect x="16" y="0" width="2.5" height="11" />
        <rect x="21" y="0" width="1" height="11" />
        <rect x="24" y="0" width="3.2" height="11" />
        <rect x="29" y="0" width="1.5" height="11" />
        <rect x="33" y="0" width="2.2" height="11" />
        <rect x="37" y="0" width="2" height="11" />
      </g>
    </svg>
  );
}
