type Props = { className?: string };

const base = "size-6";

export function Instagram({ className = base }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Facebook({ className = base }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M14.8 8.2h-1.6a1.9 1.9 0 0 0-1.9 1.9v11.3" />
      <path d="M9.4 13.2h5" />
    </svg>
  );
}

export function WhatsApp({ className = base }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.2 20.8l1.3-4.2A8.5 8.5 0 1 1 7.9 19.6l-4.7 1.2z" />
      <path d="M9 9.1c.3 2.6 3.3 5.6 5.9 5.9.7.1 1.3-.5 1.3-1.2v-.6l-1.9-.7-.9.9c-1-.5-1.9-1.4-2.4-2.4l.9-.9-.7-1.9h-.6c-.7 0-1.3.5-1.2 1.3z" />
    </svg>
  );
}

export function TikTok({ className = base }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 3.2v11.6a3.6 3.6 0 1 1-3.6-3.6" />
      <path d="M14 3.2a5.2 5.2 0 0 0 5.2 5.2" />
    </svg>
  );
}
