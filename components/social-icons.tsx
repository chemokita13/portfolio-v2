type IconProps = {
  className?: string;
};

export function GithubIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M9 19c-4 1.3-4-2-5-2.5m10 5v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 17.4 7a4.3 4.3 0 0 0-.1-3s-1-.3-3.3 1.2a11.5 11.5 0 0 0-6 0C5.7 3.7 4.7 4 4.7 4a4.3 4.3 0 0 0-.1 3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6A2.7 2.7 0 0 0 8 18.4v3.1" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6m-8-10v10" />
      <circle cx="5" cy="5" r="1" />
    </svg>
  );
}

export function EmailIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  );
}
