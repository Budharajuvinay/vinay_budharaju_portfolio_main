export default function TechLogo({ id, name }) {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3z" />
          <path
            fill="#FFFFFF"
            d="M12 17.65l3.9-1.08.48-5.32H9.6l-.22-2.45h7.2l.22-2.2H6.96l.66 6.85h6.35l-.24 2.38-1.73.47-1.75-.48-.12-1.26H7.82l.22 2.93L12 17.65z"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3z" />
          <path
            fill="#FFFFFF"
            d="M16.92 6.6H7.08l.22 2.2h6.8l-.2 2.15H7.5l.22 2.15h6l-.26 2.58-1.46.42-1.48-.42-.1-1.14H8.2l.18 2.75L12 18.4l3.62-1.01.48-5.4.82-5.39z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            fill="#0F172A"
            d="M13.5 16.9c.38.62.87 1.07 1.74 1.07.73 0 1.2-.36 1.2-.87 0-.6-.48-.82-1.29-1.17l-.44-.19c-1.28-.55-2.13-1.23-2.13-2.68 0-1.33 1.02-2.35 2.6-2.35 1.13 0 1.94.39 2.53 1.42l-1.38.89c-.31-.55-.64-.76-1.15-.76-.52 0-.86.33-.86.76 0 .54.34.76 1.12 1.1l.44.19c1.5.64 2.35 1.3 2.35 2.78 0 1.59-1.25 2.47-2.93 2.47-1.64 0-2.7-.78-3.22-1.81l1.42-.85zm-5.4.18c.27.49.52.9 1.11.9.57 0 .93-.22.93-1.08v-5.85h1.73v5.88c0 1.78-1.05 2.6-2.57 2.6-1.38 0-2.18-.72-2.58-1.58l1.38-.87z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" fill="none" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'responsive':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="2" y="4" width="15" height="11" rx="2" fill="none" stroke="#22D3EE" strokeWidth="1.7" />
          <path d="M6 18h7" stroke="#22D3EE" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="15" y="9" width="7" height="11" rx="1.5" fill="var(--bg-surface)" stroke="#6366F1" strokeWidth="1.7" />
          <circle cx="18.5" cy="17.5" r="0.8" fill="#6366F1" />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M7 14.5h9a3 3 0 0 0 3-3c0-1.1-.8-2-1.9-2H16V8.5H7v6z"
            fill="none"
            stroke="#F89820"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M6 18.5h11" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10.5 3.5c1 1.2-.6 2.1.4 3.3M13.5 3.5c1 1.2-.6 2.1.4 3.3" stroke="#F89820" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M12 2.5L20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z"
            fill="rgba(104, 160, 99, 0.18)"
            stroke="#68A063"
            strokeWidth="1.7"
          />
          <path
            d="M9.5 14.8V9.2l5 5.6V9.2"
            fill="none"
            stroke="#83CD29"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.3" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            ex
          </text>
        </svg>
      );

    case 'rest-api':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <circle cx="5" cy="12" r="2.5" fill="none" stroke="#22D3EE" strokeWidth="1.7" />
          <circle cx="19" cy="6.5" r="2.5" fill="none" stroke="#6366F1" strokeWidth="1.7" />
          <circle cx="19" cy="17.5" r="2.5" fill="none" stroke="#6366F1" strokeWidth="1.7" />
          <path d="M7.3 11l9.4-3.7M7.3 13l9.4 3.7" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M12.4 2.3c-.2-.3-.6-.3-.8 0C9.4 5.2 6.8 8.3 6.8 12.2c0 3.7 2.2 6.3 4.6 7.5v2.1c0 .3.3.5.6.5s.6-.2.6-.5v-2.1c2.4-1.2 4.6-3.8 4.6-7.5 0-3.9-2.6-7-4.8-9.9z"
            fill="#47A248"
          />
          <path
            d="M12 4.1v15.4"
            stroke="#A5E887"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M17.2 2.5L21 4.3v15.4l-3.8 1.8L8.8 13.7 4.7 16.9 3 15.8V8.2l1.7-1.1 4.1 3.2 8.4-7.8zm0 4.2L11.6 12l5.6 5.3V6.7z"
            fill="#007ACC"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path
            d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.3a1.5 1.5 0 0 1-.8-2L8.4 5.2 2.6 11a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.7z"
            fill="#F05032"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.96c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.59 17.52 2 12 2z"
          />
        </svg>
      );

    case 'npm':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="2" y="7" width="20" height="10" rx="1.5" fill="#CB3837" />
          <path
            fill="#FFFFFF"
            d="M4.5 9.5h4.2v5H7.3v-3.6H6v3.6H4.5v-5zm5.4 0h4.2v5h-1.4v1.4h-1.4v-1.4H9.9v-5zm1.4 1.4v2.2h1.4v-2.2h-1.4zm4.1-1.4h4.1v5h-1.4v-3.6h-.7v3.6h-1.3v-3.6h-.7v3.6h-1.4v-5z"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <path fill="currentColor" d="M12 4L21 19.5H3L12 4z" />
        </svg>
      );

    case 'oops':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="3" y="4" width="8" height="7" rx="1.5" fill="none" stroke="#6366F1" strokeWidth="1.7" />
          <rect x="13" y="13" width="8" height="7" rx="1.5" fill="none" stroke="#22D3EE" strokeWidth="1.7" />
          <path d="M11 7.5h4.5a1.5 1.5 0 0 1 1.5 1.5v4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'os':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="#22D3EE" strokeWidth="1.7" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#6366F1" />
          <path
            d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cn':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <circle cx="12" cy="5" r="2.3" fill="none" stroke="#22D3EE" strokeWidth="1.7" />
          <circle cx="5.5" cy="18" r="2.3" fill="none" stroke="#6366F1" strokeWidth="1.7" />
          <circle cx="18.5" cy="18" r="2.3" fill="none" stroke="#6366F1" strokeWidth="1.7" />
          <path d="M10.7 7l-4 8.9M13.3 7l4 8.9M7.8 18h8.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case 'dbms':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M3.5 9.5h17M9.5 9.5v10" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );

    case 'dsa':
      return (
        <svg viewBox="0 0 24 24" className="tech-logo-svg" aria-hidden="true">
          <circle cx="12" cy="5" r="2.2" fill="#22D3EE" />
          <circle cx="6.5" cy="13" r="2.2" fill="#6366F1" />
          <circle cx="17.5" cy="13" r="2.2" fill="#6366F1" />
          <circle cx="4" cy="20" r="1.8" fill="currentColor" />
          <circle cx="9.5" cy="20" r="1.8" fill="currentColor" />
          <path
            d="M10.8 6.8L7.6 11.2M13.2 6.8l3.2 4.4M5.7 15l-1.2 3.3M7.3 15l1.6 3.3"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );

    default:
      return (
        <span className="tech-logo-fallback" aria-hidden="true">
          {name?.slice(0, 2) || 'CS'}
        </span>
      );
  }
}
