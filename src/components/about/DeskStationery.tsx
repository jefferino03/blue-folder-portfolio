import { Fragment } from "react";
import cameraAsset from "@/assets/about-camera.webp.asset.json";
import headphonesAsset from "@/assets/about-headphones.webp.asset.json";
import keyboardAsset from "@/assets/about-keyboard.webp.asset.json";
import mouseAsset from "@/assets/about-mouse.webp.asset.json";

const sprocketRows = Array.from({ length: 16 }, (_, index) => 14 + index * 24);
const rulerTicks = Array.from({ length: 41 }, (_, index) => index * 10);

export function AboutDeskObjects() {
  return (
    <div className="about-desk-objects" aria-hidden="true">
      <svg className="about-desk-film" viewBox="0 0 100 408" role="presentation">
        <defs>
          <linearGradient id="about-film-base" x1="0" x2="1">
            <stop offset="0" stopColor="var(--desk-film-edge)" />
            <stop offset="0.18" stopColor="var(--desk-film)" />
            <stop offset="0.55" stopColor="var(--desk-film-glaze)" />
            <stop offset="0.82" stopColor="var(--desk-film)" />
            <stop offset="1" stopColor="var(--desk-film-edge)" />
          </linearGradient>
          <linearGradient id="about-negative-one" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--desk-negative-light)" />
            <stop offset="1" stopColor="var(--desk-negative)" />
          </linearGradient>
          <linearGradient id="about-negative-two" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="var(--desk-film)" />
            <stop offset="0.55" stopColor="var(--desk-negative)" />
            <stop offset="1" stopColor="var(--desk-negative-light)" />
          </linearGradient>
          <filter id="about-film-grain" x="-10%" y="-5%" width="120%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="8" result="noise" />
            <feColorMatrix in="noise" type="saturate" values="0" result="mono" />
            <feComponentTransfer in="mono" result="grain">
              <feFuncA type="linear" slope="0.12" />
            </feComponentTransfer>
            <feBlend in="SourceGraphic" in2="grain" mode="soft-light" />
          </filter>
        </defs>

        <path d="M7 2 H93 L96 404 H4 Z" fill="var(--desk-ink)" opacity="0.24" transform="translate(1 2)" />
        <path d="M7 1 H93 L95 404 H5 Z" fill="url(#about-film-base)" stroke="var(--desk-film-edge)" strokeWidth="1.2" filter="url(#about-film-grain)" />
        <path d="M18 4 V400 M82 4 V400" stroke="var(--desk-film-highlight)" strokeWidth="0.8" opacity="0.65" />

        {sprocketRows.map((y) => (
          <Fragment key={y}>
            <rect x="9" y={y} width="6" height="11" rx="1.2" fill="var(--desk-film-sprocket)" stroke="var(--desk-film-edge)" strokeWidth="0.6" />
            <rect x="85" y={y} width="6" height="11" rx="1.2" fill="var(--desk-film-sprocket)" stroke="var(--desk-film-edge)" strokeWidth="0.6" />
          </Fragment>
        ))}

        <g className="about-film-frame" transform="translate(21 25)">
          <rect width="58" height="76" rx="1" fill="url(#about-negative-one)" stroke="var(--desk-film-edge)" strokeWidth="2" />
          <circle cx="43" cy="19" r="9" fill="var(--desk-negative-light)" opacity="0.65" />
          <path d="M1 62 17 38 29 52 41 35 57 57 V75 H1Z" fill="var(--desk-film)" opacity="0.74" />
          <path d="M4 69 23 54 34 64 48 49 57 58" fill="none" stroke="var(--desk-negative-light)" opacity="0.45" />
        </g>
        <g className="about-film-frame" transform="translate(21 119)">
          <rect width="58" height="76" rx="1" fill="url(#about-negative-two)" stroke="var(--desk-film-edge)" strokeWidth="2" />
          <path d="M7 75 V27 H50 V75 M14 75 V36 H43 V75 M20 75 V45 H37 V75" fill="var(--desk-film)" opacity="0.58" />
          <path d="M4 20 H54 M4 24 H54" stroke="var(--desk-negative-light)" opacity="0.48" />
        </g>
        <g className="about-film-frame" transform="translate(21 213)">
          <rect width="58" height="76" rx="1" fill="url(#about-negative-one)" stroke="var(--desk-film-edge)" strokeWidth="2" />
          <path d="M0 49 C14 40 23 57 35 46 S51 39 58 45 V76 H0Z" fill="var(--desk-film)" opacity="0.67" />
          <path d="M0 58 C15 48 28 66 43 52 S54 53 58 50" fill="none" stroke="var(--desk-negative-light)" strokeWidth="2" opacity="0.42" />
          <circle cx="17" cy="20" r="11" fill="var(--desk-negative-light)" opacity="0.38" />
        </g>
        <g className="about-film-frame" transform="translate(21 307)">
          <rect width="58" height="76" rx="1" fill="url(#about-negative-two)" stroke="var(--desk-film-edge)" strokeWidth="2" />
          <path d="M29 75 V27 M29 38 15 20 M29 48 46 25 M29 57 12 43 M29 34 39 12" stroke="var(--desk-film)" strokeWidth="4" opacity="0.72" />
          <path d="M9 75 C12 57 44 57 50 75Z" fill="var(--desk-negative-light)" opacity="0.38" />
        </g>
        <path d="M18 7 H81" stroke="var(--desk-film-highlight)" strokeWidth="1.2" opacity="0.7" />
      </svg>

      <svg className="about-desk-ruler" viewBox="0 0 64 424" role="presentation">
        <defs>
          <linearGradient id="about-ruler-metal" x1="0" x2="1">
            <stop offset="0" stopColor="var(--desk-metal-dark)" />
            <stop offset="0.12" stopColor="var(--desk-metal)" />
            <stop offset="0.34" stopColor="var(--desk-metal-highlight)" />
            <stop offset="0.51" stopColor="var(--desk-metal)" />
            <stop offset="0.78" stopColor="var(--desk-metal-dark)" />
            <stop offset="1" stopColor="var(--desk-metal)" />
          </linearGradient>
          <pattern id="about-ruler-brush" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 1 H5 M0 3.5 H5" stroke="var(--desk-metal-highlight)" strokeWidth="0.35" opacity="0.28" />
            <path d="M0 2.2 H5" stroke="var(--desk-metal-dark)" strokeWidth="0.3" opacity="0.2" />
          </pattern>
        </defs>
        <rect x="2" y="2" width="60" height="420" rx="4" fill="var(--desk-ink)" opacity="0.2" />
        <rect x="1" y="0" width="60" height="420" rx="4" fill="url(#about-ruler-metal)" stroke="var(--desk-metal-dark)" strokeWidth="1.2" />
        <rect x="2" y="1" width="58" height="418" rx="3" fill="url(#about-ruler-brush)" />
        <path d="M5 4 V416" stroke="var(--desk-metal-highlight)" strokeWidth="1" opacity="0.72" />
        <path d="M57 4 V416" stroke="var(--desk-metal-dark)" strokeWidth="1" opacity="0.52" />
        <circle cx="31" cy="14" r="6" fill="var(--desk-metal-dark)" />
        <circle cx="30" cy="13" r="4.2" fill="var(--desk-mat)" stroke="var(--desk-metal-highlight)" strokeWidth="0.8" />
        {rulerTicks.map((y, index) => {
          const major = index % 10 === 0;
          const medium = index % 5 === 0;
          const length = major ? 23 : medium ? 15 : 10;
          return (
            <g key={y}>
              <path d={`M3 ${y + 25} H${3 + length}`} stroke="var(--desk-ruler-mark)" strokeWidth={major ? 1.2 : 0.75} opacity={major ? 0.88 : 0.64} />
              {major && index < 40 ? (
                <text x="31" y={y + 29} fill="var(--desk-ruler-mark)" fontSize="9" fontFamily="var(--font-sans)" fontWeight="600" opacity="0.82">{index / 2}</text>
              ) : null}
            </g>
          );
        })}
        <text x="44" y="410" fill="var(--desk-ruler-mark)" fontSize="6.5" fontFamily="var(--font-sans)" letterSpacing="1" opacity="0.72">CM</text>
      </svg>

      <img
        className="about-desk-headphones"
        src={headphonesAsset.url}
        alt=""
        width={720}
        height={795}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
      <img
        className="about-desk-camera"
        src={cameraAsset.url}
        alt=""
        width={760}
        height={426}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
      <img
        className="about-desk-keyboard"
        src={keyboardAsset.url}
        alt=""
        width={920}
        height={681}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
      <img
        className="about-desk-mouse"
        src={mouseAsset.url}
        alt=""
        width={265}
        height={372}
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    </div>
  );
}

export function AboutDossierHardware() {
  return (
    <>
      <span className="about-desk-tape" aria-hidden="true" />
      <svg className="about-paperclip" viewBox="0 0 66 122" role="presentation" aria-hidden="true">
        <defs>
          <linearGradient id="about-clip-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--desk-metal-dark)" />
            <stop offset="0.26" stopColor="var(--desk-metal-highlight)" />
            <stop offset="0.43" stopColor="var(--desk-metal)" />
            <stop offset="0.7" stopColor="var(--desk-metal-dark)" />
            <stop offset="0.88" stopColor="var(--desk-metal-highlight)" />
            <stop offset="1" stopColor="var(--desk-metal)" />
          </linearGradient>
          <filter id="about-clip-shadow" x="-60%" y="-30%" width="220%" height="180%">
            <feDropShadow dx="2" dy="3" stdDeviation="1.8" floodColor="var(--desk-ink)" floodOpacity="0.28" />
          </filter>
        </defs>
        <path
          d="M29 76 V33 C29 26 33 22 39 22 C45 22 49 27 49 34 V82 C49 93 42 101 32 101 C22 101 15 93 15 82 V29 C15 14 25 5 38 5 C52 5 60 16 60 30 V84 C60 102 48 115 32 115 C15 115 5 102 5 84 V44"
          fill="none"
          stroke="var(--desk-metal-dark)"
          strokeWidth="6.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#about-clip-shadow)"
        />
        <path
          d="M29 76 V33 C29 26 33 22 39 22 C45 22 49 27 49 34 V82 C49 93 42 101 32 101 C22 101 15 93 15 82 V29 C15 14 25 5 38 5 C52 5 60 16 60 30 V84 C60 102 48 115 32 115 C15 115 5 102 5 84 V44"
          fill="none"
          stroke="url(#about-clip-metal)"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28.5 74 V33 C28.5 25.5 33 21 39 21 C45.5 21 50 26.5 50 34 V82 C50 93.5 42.5 102 32 102 C21.5 102 14 93.5 14 82 V29 C14 13.5 24.5 4 38 4 C52.5 4 61 15.5 61 30"
          fill="none"
          stroke="var(--desk-metal-highlight)"
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.78"
        />
      </svg>
    </>
  );
}
