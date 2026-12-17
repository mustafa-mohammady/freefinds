import type { ReactNode } from 'react';

// Small SVG icons used on several pages

type IconProps = { className?: string };

export function GiftIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

export function EyeIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeOffIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.7 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2" />
      <path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  );
}

// Outline icons share the same SVG settings
function OutlineIcon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </OutlineIcon>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </OutlineIcon>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M5 12.5 10 17l9-10" />
    </OutlineIcon>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </OutlineIcon>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </OutlineIcon>
  );
}

export function PlusCircleIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </OutlineIcon>
  );
}

export function BoxIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M21 8 12 3 3 8v8l9 5 9-5Z" />
      <path d="m3 8 9 5 9-5" />
      <path d="M12 13v8" />
    </OutlineIcon>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </OutlineIcon>
  );
}

export function LogOutIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </OutlineIcon>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="m6 9 6 6 6-6" />
    </OutlineIcon>
  );
}

export function UploadIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 15V3" />
      <path d="m7 8 5-5 5 5" />
      <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </OutlineIcon>
  );
}

export function CameraIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </OutlineIcon>
  );
}

export function CrosshairIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </OutlineIcon>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </OutlineIcon>
  );
}

export function ArrowUpIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </OutlineIcon>
  );
}

export function DotsIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="3" />
    </OutlineIcon>
  );
}

export function PencilIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
      <path d="M13.5 6.5l4 4" />
    </OutlineIcon>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
      <path d="M9 7V4h6v3" />
    </OutlineIcon>
  );
}

export function WarningIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 3 2 20h20Z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </OutlineIcon>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </OutlineIcon>
  );
}

export function MapPinIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </OutlineIcon>
  );
}

export function MessageIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
    </OutlineIcon>
  );
}

export function SendIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M21 3 10 14" />
      <path d="m21 3-7 18-4-7-7-4Z" />
    </OutlineIcon>
  );
}

export function FilterIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </OutlineIcon>
  );
}
