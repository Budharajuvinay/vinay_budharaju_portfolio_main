export default function ProjectVisual({ theme, title }) {
  if (theme === 'urbancart') {
    return (
      <div className="project-artwork project-artwork--urbancart" aria-hidden="true">
        <svg viewBox="0 0 480 280" fill="none" className="project-svg">
          <rect x="24" y="22" width="432" height="236" rx="12" fill="#0D1426" stroke="rgba(99,102,241,0.35)" />
          <rect x="24" y="22" width="432" height="34" rx="12" fill="#131C35" />
          <circle cx="46" cy="39" r="4" fill="#6366F1" />
          <circle cx="60" cy="39" r="4" fill="#22D3EE" />
          <rect x="86" y="33" width="140" height="12" rx="4" fill="rgba(148,163,184,0.18)" />
          <rect x="372" y="31" width="66" height="16" rx="4" fill="rgba(99,102,241,0.28)" />
          <rect x="44" y="74" width="122" height="160" rx="8" fill="#141E36" stroke="rgba(148,163,184,0.14)" />
          <rect x="56" y="86" width="98" height="72" rx="6" fill="rgba(99,102,241,0.18)" />
          <rect x="56" y="170" width="76" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.7" />
          <rect x="56" y="188" width="54" height="8" rx="3" fill="#22D3EE" fillOpacity="0.65" />
          <rect x="56" y="208" width="98" height="16" rx="4" fill="#6366F1" fillOpacity="0.7" />
          <rect x="179" y="74" width="122" height="160" rx="8" fill="#141E36" stroke="rgba(148,163,184,0.14)" />
          <rect x="191" y="86" width="98" height="72" rx="6" fill="rgba(34,211,238,0.14)" />
          <rect x="191" y="170" width="84" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.7" />
          <rect x="191" y="188" width="48" height="8" rx="3" fill="#22D3EE" fillOpacity="0.65" />
          <rect x="191" y="208" width="98" height="16" rx="4" fill="#6366F1" fillOpacity="0.7" />
          <rect x="314" y="74" width="122" height="160" rx="8" fill="#141E36" stroke="rgba(34,211,238,0.3)" />
          <rect x="326" y="88" width="68" height="10" rx="3" fill="#22D3EE" />
          <rect x="326" y="112" width="98" height="24" rx="4" fill="rgba(148,163,184,0.12)" />
          <rect x="326" y="144" width="98" height="24" rx="4" fill="rgba(148,163,184,0.12)" />
          <rect x="326" y="198" width="98" height="24" rx="4" fill="#22D3EE" fillOpacity="0.85" />
        </svg>
        <span className="artwork-caption">{title}</span>
      </div>
    );
  }

  if (theme === 'ecopuls') {
    return (
      <div className="project-artwork project-artwork--ecopuls" aria-hidden="true">
        <svg viewBox="0 0 480 280" fill="none" className="project-svg">
          <rect x="24" y="22" width="432" height="236" rx="12" fill="#0B1524" stroke="rgba(34,211,238,0.3)" />
          <circle cx="240" cy="140" r="88" stroke="rgba(34,211,238,0.2)" strokeDasharray="5 5" />
          <circle cx="240" cy="140" r="58" stroke="rgba(52,211,153,0.35)" strokeWidth="1.5" />
          <path
            d="M150 205 C185 110, 265 95, 330 75 C310 145, 255 205, 150 205 Z"
            fill="rgba(52,211,153,0.16)"
            stroke="#34D399"
            strokeWidth="1.75"
          />
          <path d="M156 200 L292 98" stroke="#22D3EE" strokeWidth="1.25" strokeDasharray="4 4" />
          <rect x="52" y="48" width="110" height="36" rx="6" fill="#121F35" stroke="rgba(52,211,153,0.3)" />
          <rect x="64" y="61" width="84" height="10" rx="3" fill="#34D399" fillOpacity="0.7" />
          <rect x="318" y="196" width="112" height="38" rx="6" fill="#121F35" stroke="rgba(34,211,238,0.3)" />
          <rect x="330" y="210" width="88" height="10" rx="3" fill="#22D3EE" fillOpacity="0.75" />
        </svg>
        <span className="artwork-caption">{title}</span>
      </div>
    );
  }

  if (theme === 'safety-scout') {
    return (
      <div className="project-artwork project-artwork--safety" aria-hidden="true">
        <svg viewBox="0 0 480 280" fill="none" className="project-svg">
          <rect x="24" y="22" width="432" height="236" rx="12" fill="#0B1222" stroke="rgba(99,102,241,0.35)" />
          <path d="M44 195 L125 148 L195 168 L288 102 L365 136 L436 86" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" />
          <rect x="148" y="72" width="128" height="114" rx="4" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M148 92 V72 H168 M256 72 H276 V92 M148 166 V186 H168 M256 186 H276 V166" stroke="#22D3EE" strokeWidth="2.5" />
          <rect x="154" y="54" width="82" height="16" rx="3" fill="#6366F1" />
          <rect x="296" y="128" width="96" height="84" rx="4" stroke="#6366F1" strokeWidth="1.5" />
          <rect x="302" y="112" width="64" height="14" rx="3" fill="rgba(34,211,238,0.8)" />
        </svg>
        <span className="artwork-caption">{title}</span>
      </div>
    );
  }

  if (theme === 'job-portal') {
    return (
      <div className="project-artwork project-artwork--jobportal" aria-hidden="true">
        <svg viewBox="0 0 480 280" fill="none" className="project-svg">
          <rect x="24" y="22" width="432" height="236" rx="12" fill="#0D1426" stroke="rgba(34,211,238,0.32)" />
          <rect x="44" y="42" width="392" height="28" rx="6" fill="#151F38" />
          <rect x="58" y="51" width="128" height="10" rx="3" fill="#22D3EE" fillOpacity="0.65" />
          <rect x="44" y="84" width="392" height="46" rx="8" fill="#131D35" stroke="rgba(99,102,241,0.3)" />
          <rect x="60" y="96" width="136" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="60" y="112" width="210" height="8" rx="3" fill="#94A3B8" fillOpacity="0.45" />
          <rect x="356" y="97" width="64" height="20" rx="4" fill="#6366F1" />
          <rect x="44" y="142" width="392" height="46" rx="8" fill="#131D35" stroke="rgba(148,163,184,0.16)" />
          <rect x="60" y="154" width="160" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.7" />
          <rect x="60" y="170" width="180" height="8" rx="3" fill="#94A3B8" fillOpacity="0.4" />
          <rect x="356" y="155" width="64" height="20" rx="4" fill="rgba(34,211,238,0.28)" />
          <rect x="44" y="200" width="392" height="42" rx="8" fill="#131D35" stroke="rgba(148,163,184,0.16)" />
          <rect x="60" y="214" width="120" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.65" />
        </svg>
        <span className="artwork-caption">{title}</span>
      </div>
    );
  }

  return (
    <div className="project-artwork project-artwork--api" aria-hidden="true">
      <svg viewBox="0 0 480 280" fill="none" className="project-svg">
        <rect x="24" y="22" width="432" height="236" rx="12" fill="#0D1426" stroke="rgba(99,102,241,0.3)" />
        <rect x="44" y="44" width="392" height="32" rx="6" fill="#151F38" stroke="rgba(148,163,184,0.16)" />
        <rect x="58" y="55" width="144" height="10" rx="3" fill="rgba(148,163,184,0.4)" />
        <rect x="348" y="52" width="74" height="16" rx="4" fill="#6366F1" fillOpacity="0.75" />
        <rect x="44" y="94" width="188" height="66" rx="8" fill="#131D35" stroke="rgba(148,163,184,0.14)" />
        <rect x="248" y="94" width="188" height="66" rx="8" fill="#131D35" stroke="rgba(34,211,238,0.25)" />
        <rect x="44" y="174" width="188" height="66" rx="8" fill="#131D35" stroke="rgba(148,163,184,0.14)" />
        <rect x="248" y="174" width="188" height="66" rx="8" fill="#131D35" stroke="rgba(148,163,184,0.14)" />
        <rect x="60" y="112" width="90" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.7" />
        <rect x="60" y="132" width="56" height="8" rx="3" fill="#22D3EE" fillOpacity="0.7" />
        <rect x="264" y="112" width="102" height="10" rx="3" fill="#E2E8F0" fillOpacity="0.7" />
        <rect x="264" y="132" width="64" height="8" rx="3" fill="#6366F1" fillOpacity="0.85" />
      </svg>
      <span className="artwork-caption">{title}</span>
    </div>
  );
}
