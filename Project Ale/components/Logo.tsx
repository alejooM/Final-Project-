export default function Logo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CornerSec Logo"
    >
      {/* Escudo */}
      <path
        d="M20 5L8 10V20C8 26.5 14 32 20 35C26 32 32 26.5 32 20V10L20 5Z"
        stroke="#00ff7f"
        strokeWidth="2"
        fill="none"
      />
      {/* Símbolo terminal */}
      <path
        d="M15 20L18 23L15 26M22 26H26"
        stroke="#00ff7f"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Texto CS */}
      <text
        x="20"
        y="28"
        fontSize="10"
        fill="#00ff7f"
        textAnchor="middle"
        fontFamily="monospace"
        fontWeight="bold"
      >
        CS
      </text>
    </svg>
  )
}

