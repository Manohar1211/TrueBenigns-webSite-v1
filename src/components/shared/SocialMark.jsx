import { Globe } from "lucide-react";
export default function SocialMark({ label }) {
  const art = {
    Instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".6" />
      </>
    ),
    YouTube: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" fill="currentColor" />
      </>
    ),
    LinkedIn: (
      <>
        <circle cx="5" cy="5" r="1.5" fill="currentColor" />
        <path strokeWidth="3" d="M5 9v12M11 9v12m0-7c0-6 9-6 9 0v7" />
      </>
    ),
    Facebook: <path strokeWidth="4" d="M18 4h-3q-4 0-4 4v14M6 12h11" />,
  };
  return Object.hasOwn(art, label) ? (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {art[label]}
    </svg>
  ) : (
    <Globe size={18} />
  );
}
