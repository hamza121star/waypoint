import { useId } from "react";

export function WaypointMark({
  className = "h-11 w-11",
}: {
  className?: string;
}) {
  const gradientId = useId();
  const gradientPathId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="12" y1="10" x2="52" y2="54">
          <stop offset="0%" stopColor="#f8fbff" />
          <stop offset="100%" stopColor="#d8e6ff" />
        </linearGradient>
        <linearGradient id={gradientPathId} x1="22" y1="18" x2="43" y2="46">
          <stop offset="0%" stopColor="#5d86f0" />
          <stop offset="100%" stopColor="#173152" />
        </linearGradient>
      </defs>
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="18"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M20 44.5c0-7.2 5-13.2 12.1-14.8 6.8-1.5 11.2-5.8 11.2-12.2"
        stroke={`url(#${gradientPathId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="42.5" cy="17.5" r="6.5" fill={`url(#${gradientPathId})`} />
      <circle cx="21.5" cy="45" r="5.5" fill="#ffffff" stroke="#173152" strokeWidth="3" />
      <path
        d="M41.8 12.5 44 17l4.9.7-3.5 3.4.8 4.9-4.4-2.3-4.4 2.3.8-4.9-3.6-3.4 5-.7 2.2-4.5Z"
        fill="#ffffff"
        opacity="0.9"
      />
    </svg>
  );
}
