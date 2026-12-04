const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

export const WhatsApp = () => (
  <Svg>
    <path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 7.8 19.5z" />
    <path d="M9 8.5c-.8 2.5 3.5 7 6.3 6.4l.7-1.6-2.2-1-1 1c-1.2-.5-2.3-1.7-2.8-2.8l1-1-1-2.2z" />
  </Svg>
)
export const Instagram = () => (
  <Svg>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".6" />
  </Svg>
)
export const Galeria = () => (
  <Svg>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8.5" cy="9.5" r="1.5" />
    <path d="M21 16l-5-5-9 9" />
  </Svg>
)
export const Local = () => (
  <Svg>
    <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
)
