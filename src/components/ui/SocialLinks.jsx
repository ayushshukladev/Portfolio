"use client";

export function LinkedinIcon({ className = "h-5 w-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M5.3 7.8H1.7V22h3.6V7.8ZM3.5 1A2.1 2.1 0 1 0 3.5 5.2 2.1 2.1 0 0 0 3.5 1ZM22.3 13.8c0-4.3-2.3-6.3-5.3-6.3-2.4 0-3.5 1.3-4.1 2.2V7.8H9.3V22h3.6v-7.1c0-1.9.4-3.7 2.7-3.7 2.3 0 2.3 2.1 2.3 3.8V22h3.6l.8-8.2Z" />
    </svg>
  );
}
