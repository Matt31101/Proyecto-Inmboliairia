function Svg({ size = 20, strokeWidth = 1.6, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const ArrowRight = (props) => (
  <Svg {...props}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </Svg>
)

export const ArrowUpRight = (props) => (
  <Svg {...props}>
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </Svg>
)

export const ArrowLeft = (props) => (
  <Svg {...props}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </Svg>
)

export const ArrowDown = (props) => (
  <Svg {...props}>
    <path d="M12 5v14" />
    <path d="m18 13-6 6-6-6" />
  </Svg>
)

export const Plus = (props) => (
  <Svg {...props}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
)

export const Minus = (props) => (
  <Svg {...props}>
    <path d="M5 12h14" />
  </Svg>
)

export const Bed = (props) => (
  <Svg {...props}>
    <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
    <path d="M3 18h18" />
    <path d="M7 10V7a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" />
  </Svg>
)

export const Bath = (props) => (
  <Svg {...props}>
    <path d="M4 12h16" />
    <path d="M6 12V6a2 2 0 0 1 4 0v1" />
    <path d="M4 12v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3" />
    <path d="m8 21 .8-2M16 21l-.8-2" />
  </Svg>
)

export const Area = (props) => (
  <Svg {...props}>
    <path d="M4 8V4h4" />
    <path d="M16 4h4v4" />
    <path d="M20 16v4h-4" />
    <path d="M8 20H4v-4" />
  </Svg>
)

export const Pin = (props) => (
  <Svg {...props}>
    <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Svg>
)

export const Phone = (props) => (
  <Svg {...props}>
    <path d="M6 3h3l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z" />
  </Svg>
)

export const Mail = (props) => (
  <Svg {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
)

export const Whatsapp = ({ size = 20, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    <path d="M20.2 4.1A10.4 10.4 0 0 0 3.6 16.6L2.4 21.6l5.1-1.2A10.4 10.4 0 1 0 20.2 4.1Z" />
    <path
      d="M8.5 7.7c.2-.5.5-.5.8-.5h.6c.2 0 .4.1.6.5l.8 1.9c.1.3 0 .5-.1.7l-.6.7c-.2.2-.3.4-.1.7a8 8 0 0 0 3.6 3.1c.3.1.5.1.7-.1l.7-.8c.2-.2.4-.3.7-.2l2 .9c.3.2.5.4.5.7 0 .3-.1 1.3-.7 2-.6.6-1.5 1-2.5 1-.9 0-2.2-.3-3.7-1.2a12.6 12.6 0 0 1-4.6-4.4c-1-1.7-1.1-2.8-.9-3.6.1-.6.5-1 .9-1.4Z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
)

export const Check = (props) => (
  <Svg {...props}>
    <path d="m20 6-11 11-5-5" />
  </Svg>
)

export const Star = ({ size = 14, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
  </svg>
)

export const Share = (props) => (
  <Svg {...props}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" />
  </Svg>
)

export const ChevronLeft = (props) => (
  <Svg {...props}>
    <path d="m15 18-6-6 6-6" />
  </Svg>
)

export const ChevronRight = (props) => (
  <Svg {...props}>
    <path d="m9 18 6-6-6-6" />
  </Svg>
)

export const Close = (props) => (
  <Svg {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
)

export const Layers = (props) => (
  <Svg {...props}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
    <path d="m3 18 9 5 9-5" />
  </Svg>
)
