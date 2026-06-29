import React from "react";

export type IconProps = React.SVGProps<SVGSVGElement>;

export const ArrowUpRight: React.FC<IconProps> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

export const Play: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const GlobeIcon: React.FC<IconProps> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z" />
  </svg>
);

export const ImageIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 9.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm11 9H4.5c-.3 0-.5-.2-.5-.5 0-.17.07-.33.19-.44l4.5-4.5c.2-.2.5-.2.7 0l2.6 2.6 3.6-4.5c.2-.2.5-.2.7 0l3.8 3.8c.11.11.18.27.18.44 0 .3-.2.5-.5.5z" />
  </svg>
);

export const MovieIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
  </svg>
);

export const LightbulbIcon: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 2.82 1.56 5.28 3.86 6.53.09.05.14.15.14.25v2.22c0 .55.45 1 1 1h5c.55 0 1-.45 1-1v-2.22c0-.1.05-.2.14-.25 2.3-1.25 3.86-3.71 3.86-6.53C19.5 5.36 16.14 2 12 2zm3 17.5c0 .28-.22.5-.5.5h-5c-.28 0-.5-.22-.5-.5v-.5h6v.5z" />
  </svg>
);
