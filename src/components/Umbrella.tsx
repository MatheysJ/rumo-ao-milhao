type Props = { color: string; pole?: string };

export default function Umbrella({ color, pole = '#7a5230' }: Props) {
  return (
    <svg viewBox="0 0 20 22" aria-hidden="true">
      <g transform="rotate(-10 10 11)">
        <path d="M10 2 V21" stroke={pole} strokeWidth="0.9" strokeLinecap="round" />
        <path d="M1 11 A9 9 0 0 1 19 11 Z" fill={color} />
        <path d="M10 2 Q6.500 5 7 11 H13 Q13.500 5 10 2 Z" fill="#fff6ea" />
      </g>
    </svg>
  );
}
