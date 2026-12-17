export function Engraving() {
  return (
    <svg
      className="art"
      viewBox="0 0 560 540"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r=".85" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      <path d="M0 0H560V540H0Z" fill="url(#grid)" stroke="none" opacity=".24" />
      <g strokeWidth=".7" opacity=".5">
        <circle cx="280" cy="270" r="236" />
        <path d="M280 7V533M16 270H544" strokeDasharray="2 5" />
        <path d="M38 34h12m-6 -6v12M510 34h12m-6 -6v12M38 506h12m-6 -6v12M510 506h12m-6 -6v12" />
      </g>
      <g fill="currentColor">
        <circle cx="113.1" cy="103.1" r="4" />
        <circle cx="446.9" cy="436.9" r="4" />
      </g>
      <g transform="translate(280 270) rotate(-35)" strokeWidth="1.05">
        {Array.from({ length: 109 }, (_, i) => {
          const t = i / 108;
          return (
            <path
              key={i}
              transform={`rotate(${t * 150 - 75}) scale(${1 - 0.64 * t})`}
              d="M0 -151 C110 -151 244 -200 244 -60 C244 52 146 208 0 208 C-130 208 -250 112 -250 5 C-250 -140 -134 -151 0 -151Z"
            />
          );
        })}
      </g>
    </svg>
  );
}
