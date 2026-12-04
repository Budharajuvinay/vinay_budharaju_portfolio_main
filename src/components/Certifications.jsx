import { ExternalLink } from 'lucide-react';
import { certificationsData } from '../data/portfolioData.js';
import { useInView } from '../utils/useInView.js';
import '../styles/Certifications.css';

function CertificateImageVisual({ theme, issuerShort, name }) {
  if (theme === 'java') {
    return (
      <svg
        viewBox="0 0 480 270"
        fill="none"
        className="cert-visual-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cert-java-bg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#131B36" />
            <stop offset="55%" stopColor="#1A2246" />
            <stop offset="100%" stopColor="#0E1529" />
          </linearGradient>
        </defs>
        <rect width="480" height="270" fill="url(#cert-java-bg)" />
        <circle cx="420" cy="46" r="96" fill="rgba(99, 102, 241, 0.22)" />
        <circle cx="52" cy="240" r="88" fill="rgba(34, 211, 238, 0.14)" />

        <rect
          x="32"
          y="24"
          width="416"
          height="222"
          rx="12"
          fill="#0B1122"
          stroke="rgba(165, 180, 252, 0.35)"
          strokeWidth="1.5"
        />
        <rect
          x="42"
          y="34"
          width="396"
          height="202"
          rx="8"
          stroke="rgba(34, 211, 238, 0.2)"
          strokeDasharray="4 4"
        />

        <rect x="64" y="54" width="112" height="22" rx="4" fill="rgba(99, 102, 241, 0.28)" />
        <text
          x="76"
          y="69"
          fill="#C7D2FE"
          fontSize="10"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          CERTIFICATE
        </text>

        <text
          x="64"
          y="108"
          fill="#F8FAFC"
          fontSize="20"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Full Stack – Core Java
        </text>
        <text
          x="64"
          y="132"
          fill="#22D3EE"
          fontSize="13"
          fontWeight="600"
          fontFamily="DM Sans, sans-serif"
        >
          First Class Distinction · {issuerShort} EduTech
        </text>

        <rect x="64" y="160" width="210" height="7" rx="3.5" fill="rgba(148, 163, 184, 0.25)" />
        <rect x="64" y="176" width="156" height="7" rx="3.5" fill="rgba(148, 163, 184, 0.18)" />
        <line x1="64" y1="210" x2="152" y2="210" stroke="rgba(148, 163, 184, 0.4)" strokeWidth="1.2" />

        <circle cx="378" cy="166" r="34" fill="rgba(99, 102, 241, 0.2)" stroke="#818CF8" strokeWidth="2" />
        <circle cx="378" cy="166" r="24" fill="rgba(34, 211, 238, 0.16)" stroke="#22D3EE" strokeWidth="1.5" />
        <path
          d="M369 166L375 172L388 159"
          stroke="#34D399"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (theme === 'webdev') {
    return (
      <svg
        viewBox="0 0 480 270"
        fill="none"
        className="cert-visual-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cert-web-bg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D192B" />
            <stop offset="60%" stopColor="#10253A" />
            <stop offset="100%" stopColor="#0A1322" />
          </linearGradient>
        </defs>
        <rect width="480" height="270" fill="url(#cert-web-bg)" />
        <circle cx="410" cy="220" r="105" fill="rgba(34, 211, 238, 0.16)" />
        <circle cx="70" cy="45" r="76" fill="rgba(56, 189, 248, 0.15)" />

        <rect
          x="32"
          y="24"
          width="416"
          height="222"
          rx="12"
          fill="#0B1424"
          stroke="rgba(34, 211, 238, 0.35)"
          strokeWidth="1.5"
        />
        <rect x="32" y="24" width="416" height="32" rx="12" fill="#13223A" />
        <circle cx="54" cy="40" r="4.5" fill="#F87171" />
        <circle cx="70" cy="40" r="4.5" fill="#FBBF24" />
        <circle cx="86" cy="40" r="4.5" fill="#34D399" />

        <text
          x="110"
          y="44"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          &lt;frontend-bootcamp /&gt;
        </text>

        <text
          x="64"
          y="102"
          fill="#F8FAFC"
          fontSize="19"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Web Development Bootcamp
        </text>
        <text
          x="64"
          y="128"
          fill="#38BDF8"
          fontSize="13"
          fontWeight="600"
          fontFamily="DM Sans, sans-serif"
        >
          HTML5 · CSS3 · Modern JavaScript
        </text>

        <rect x="64" y="152" width="66" height="24" rx="5" fill="rgba(227, 79, 38, 0.22)" stroke="rgba(227, 79, 38, 0.55)" />
        <text x="80" y="168" fill="#FDBA74" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          HTML5
        </text>
        <rect x="140" y="152" width="62" height="24" rx="5" fill="rgba(56, 189, 248, 0.2)" stroke="rgba(56, 189, 248, 0.55)" />
        <text x="156" y="168" fill="#7DD3FC" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          CSS3
        </text>
        <rect x="212" y="152" width="52" height="24" rx="5" fill="rgba(250, 204, 21, 0.18)" stroke="rgba(250, 204, 21, 0.5)" />
        <text x="229" y="168" fill="#FDE047" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          JS
        </text>

        <line x1="64" y1="208" x2="170" y2="208" stroke="rgba(148, 163, 184, 0.38)" strokeWidth="1.2" />

        <circle cx="380" cy="170" r="32" fill="rgba(34, 211, 238, 0.16)" stroke="#22D3EE" strokeWidth="1.8" />
        <path
          d="M370 170L377 177L391 163"
          stroke="#22D3EE"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 270"
      fill="none"
      className="cert-visual-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cert-custom-bg" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14192C" />
          <stop offset="100%" stopColor="#0D1221" />
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#cert-custom-bg)" />
      <rect
        x="32"
        y="24"
        width="416"
        height="222"
        rx="12"
        fill="#0E1528"
        stroke="rgba(148, 163, 184, 0.35)"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <rect x="64" y="56" width="128" height="22" rx="4" fill="rgba(148, 163, 184, 0.18)" />
      <text
        x="75"
        y="71"
        fill="#CBD5E1"
        fontSize="10"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
      >
        CREDENTIAL SLOT
      </text>
      <text
        x="64"
        y="112"
        fill="#E2E8F0"
        fontSize="18"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {name.length > 34 ? `${name.slice(0, 32)}…` : name}
      </text>
      <rect x="64" y="138" width="230" height="8" rx="4" fill="rgba(148, 163, 184, 0.22)" />
      <rect x="64" y="156" width="170" height="8" rx="4" fill="rgba(148, 163, 184, 0.15)" />
      <circle cx="380" cy="168" r="30" fill="rgba(99, 102, 241, 0.14)" stroke="rgba(148, 163, 184, 0.4)" strokeWidth="1.5" />
      <text
        x="380"
        y="173"
        textAnchor="middle"
        fill="#94A3B8"
        fontSize="13"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        {issuerShort}
      </text>
    </svg>
  );
}

export default function Certifications() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section id="certifications" ref={sectionRef} className="section-block">
      <div className={`section-container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">06. Credentials</span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Verified technical certifications. Hover or focus any certificate card
            to reveal the credential name.
          </p>
        </div>

        <div className="certifications-grid">
          {certificationsData.map((cert, idx) => {
            const hasUrl = Boolean(cert.certificateUrl);
            const CardWrapper = hasUrl ? 'a' : 'div';
            const wrapperProps = hasUrl
              ? {
                  href: cert.certificateUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  'aria-label': `${cert.name} — View certificate`,
                }
              : {
                  tabIndex: 0,
                  role: 'figure',
                  'aria-label': cert.name,
                };

            return (
              <article
                key={cert.id}
                className="cert-yt-card"
                style={{ transitionDelay: `${idx * 65}ms` }}
              >
                <CardWrapper className="cert-image-trigger" {...wrapperProps}>
                  {cert.thumbnailImage ? (
                    <img
                      src={cert.thumbnailImage}
                      alt={cert.name}
                      className="cert-visual-img"
                      loading="lazy"
                    />
                  ) : (
                    <CertificateImageVisual
                      theme={cert.thumbnailTheme}
                      issuerShort={cert.issuerShort}
                      name={cert.name}
                    />
                  )}

                  <div className="cert-hover-scrim" aria-hidden="true">
                    <div className="cert-hover-content">
                      <h3 className="cert-hover-name">{cert.name}</h3>
                      {hasUrl && (
                        <span className="cert-hover-open">
                          <ExternalLink size={15} />
                        </span>
                      )}
                    </div>
                  </div>
                </CardWrapper>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
