/** Stand-in HCPS seal — placeholder monogram for vendor demo (not official logo). */
export default function PlaceholderSeal({ size = 40, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="HCPS stand-in seal"
    >
      <circle cx="32" cy="32" r="30" fill="#003366" stroke="#007A87" strokeWidth="3" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#E6F4F5" strokeWidth="1.5" />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Public Sans, Segoe UI, sans-serif"
        fontSize="14"
        fontWeight="700"
      >
        HCPS
      </text>
    </svg>
  );
}
