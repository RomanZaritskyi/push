type Props = { color?: string; size?: number };

export function HomeIcon({ color = "currentColor", size = 22 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M3 11 L12 3 L21 11 V20 a1 1 0 0 1-1 1h-5v-7h-4v7H4 a1 1 0 0 1-1-1z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChartIcon({ color = "currentColor", size = 22 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect
        x="3"
        y="14"
        width="4"
        height="7"
        rx="1"
        stroke={color}
        strokeWidth="1.6"
      />
      <rect
        x="10"
        y="9"
        width="4"
        height="12"
        rx="1"
        stroke={color}
        strokeWidth="1.6"
      />
      <rect
        x="17"
        y="4"
        width="4"
        height="17"
        rx="1"
        stroke={color}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function UserIcon({ color = "currentColor", size = 22 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.6" />
      <path
        d="M4 21 c0-4 4-7 8-7 s8 3 8 7"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronLeft({ color = "currentColor", size = 20 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M15 5 L8 12 L15 19"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BellGlyph({ color = "currentColor", size = 16 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M6 16 v-5 a6 6 0 0 1 12 0 v5 l2 2 H4 z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M10 20 a2 2 0 0 0 4 0" stroke={color} strokeWidth="1.6" />
      <circle cx="18" cy="6" r="3" fill="var(--accent)" />
    </svg>
  );
}

export function GoalGlyph({ color = "currentColor", size = 16 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" />
      <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.5" fill="var(--accent)" />
    </svg>
  );
}

export function ThemeGlyph({ color = "currentColor", size = 16 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3 a9 9 0 0 0 0 18 9 9 0 0 1 0-18z" fill={color} />
      <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

export function AppleGlyph() {
  return (
    <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
      <path d="M11.5 9.4 c0-2 1.7-3 1.7-3 -.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.7 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2.1-1.4 2.5-.4 6.3 1.1 8.4 .7 1 1.5 2.2 2.7 2.1 1 0 1.4-.7 2.6-.7 1.3 0 1.6.7 2.7.6 1.1 0 1.9-1 2.6-2 .8-1.2 1.1-2.3 1.1-2.3-.1 0-2.5-1-2.5-3.6zM9.7 3.4 c.5-.7 .9-1.6 .8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.9 2.4 .9.1 1.9-.5 2.5-1.1z" />
    </svg>
  );
}

export function GoogleGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16">
      <path
        d="M15.6 8.2 c0-.6-.1-1.1-.2-1.6H8v3h4.3 c-.2 1-.8 1.8-1.7 2.4v2H13 c1.5-1.4 2.6-3.5 2.6-5.8z"
        fill="#4285F4"
      />
      <path
        d="M8 16 c2.2 0 4-.7 5.3-1.9l-2.4-2 c-.7.5-1.5.8-2.8.8-2.2 0-4-1.5-4.7-3.4H1 v2 c1.3 2.6 4 4.5 7 4.5z"
        fill="#34A853"
      />
      <path
        d="M3.3 9.5 c-.2-.5-.3-1-.3-1.5s.1-1 .3-1.5v-2H1 c-.6 1.1-.9 2.3-.9 3.5s.4 2.4.9 3.5l2.3-2z"
        fill="#FBBC05"
      />
      <path
        d="M8 3.1 c1.2 0 2.3.4 3.2 1.3l2.1-2.1 C12 .9 10.2 0 8 0 5 0 2.3 1.9 1 4.5l2.3 2 C4 4.6 5.8 3.1 8 3.1z"
        fill="#EA4335"
      />
    </svg>
  );
}
