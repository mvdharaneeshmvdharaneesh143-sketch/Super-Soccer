interface GameLogoProps {
  compact?: boolean;
}

export function GameLogo({ compact = false }: GameLogoProps) {
  return (
    <div className={`ss-logo ${compact ? 'ss-logo--compact' : ''}`}>
      <div className="ss-logo__emblem" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M32 4L56 14V31C56 46.5 45.4 56.5 32 60C18.6 56.5 8 46.5 8 31V14L32 4Z"
            fill="rgba(0, 255, 135, 0.08)"
            stroke="#00FF87"
            strokeWidth="2.5"
          />
          <circle cx="32" cy="31" r="13" stroke="#E8F5EE" strokeWidth="2.2" />
          <polygon
            points="32,22 39,27 36.5,35.5 27.5,35.5 25,27"
            fill="#00FF87"
            fillOpacity="0.28"
            stroke="#00FF87"
            strokeWidth="1.8"
          />
          <line x1="32" y1="18" x2="32" y2="22" stroke="#E8F5EE" strokeWidth="1.8" />
          <line x1="44" y1="26" x2="39" y2="27" stroke="#E8F5EE" strokeWidth="1.8" />
          <line x1="40" y1="41" x2="36.5" y2="35.5" stroke="#E8F5EE" strokeWidth="1.8" />
          <line x1="24" y1="41" x2="27.5" y2="35.5" stroke="#E8F5EE" strokeWidth="1.8" />
          <line x1="20" y1="26" x2="25" y2="27" stroke="#E8F5EE" strokeWidth="1.8" />
        </svg>
      </div>
      <div className="ss-logo__wordmark">
        <span className="ss-logo__kicker">ARCADE FOOTBALL ARENA</span>
        <span className="ss-logo__title">
          SUPER <span>SOCCER</span>
        </span>
      </div>
    </div>
  );
}
