const PATHS: Record<string, React.ReactNode> = {
  home: <path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5" />,
  sessions: <><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="M10 9.5v5l4.2-2.5L10 9.5Z" /></>,
  dashboards: <><rect x="3.5" y="3.5" width="7" height="9" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="5" rx="1.5" /><rect x="13.5" y="11.5" width="7" height="9" rx="1.5" /><rect x="3.5" y="15.5" width="7" height="5" rx="1.5" /></>,
  indicators: <><circle cx="12" cy="12" r="2.4" /><circle cx="5" cy="6" r="1.8" /><circle cx="19" cy="6" r="1.8" /><circle cx="5" cy="18" r="1.8" /><circle cx="19" cy="18" r="1.8" /><path d="m6.4 7.2 3.8 3.4m7.4-3.4-3.8 3.4M6.4 16.8l3.8-3.4m7.4 3.4-3.8-3.4" /></>,
  individual: <><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c.8-3.8 3.9-6 7.5-6s6.700 2.200 7.500 6" /></>,
  team: <><circle cx="9" cy="8.500" r="3" /><circle cx="17" cy="9.500" r="2.400" /><path d="M3 19c.6-3.200 3-5 6-5s5.400 1.800 6 5M16 14.300c2.600-.3 4.600 1.200 5.200 4.200" /></>,
  iq: <><path d="M12 3.500a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2V17h5v-.6c0-.8.400-1.500 1-2A6 6 0 0 0 12 3.500Z" /><path d="M9.500 20.500h5" /></>,
  services: <><circle cx="12" cy="12" r="3" /><path d="M12 2.800v3m0 12.400v3M2.800 12h3m12.400 0h3M5.500 5.500l2.100 2.100m8.800 8.800 2.100 2.100m0-13-2.100 2.100M7.600 16.400l-2.100 2.100" /></>,
  achievements: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H4.500c0 3 1.500 4.500 3.600 4.800M16 6h3.500c0 3-1.500 4.500-3.600 4.800M12 13v4m-3.500 3.500h7M10 17h4" /></>,
  concepts: <><path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a1.8 1.8 0 0 0-1.8-1.8H4V5.5Z" /><path d="M20 5.5h-6.5a2 2 0 0 0-2 2V20a1.8 1.8 0 0 1 1.8-1.8H20V5.5Z" /></>,
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  trash: <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.500h9.400L17.500 7M10 11v5m4-5v5" />,
  folder: <path d="M3.500 6.500a1.500 1.500 0 0 1 1.500-1.500h4.200l2 2.500H19a1.500 1.500 0 0 1 1.500 1.500v8.500A1.500 1.500 0 0 1 19 19.500H5A1.500 1.500 0 0 1 3.500 18V6.500Z" />,
  check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  download: <path d="M12 4v11m-4.500-4.500L12 15l4.500-4.500M5 19.500h14" />,
  image: <><rect x="3.500" y="4.500" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.700" /><path d="m4 17 5-4.500 3.500 3 3-2.500 4.500 4" /></>,
  reset: <path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M4.500 4.500v4h4" />,
  link: <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1" />,
  arrow: <path d="M5 12h14m-5.500-5.500L19 12l-5.500 5.500" />,
  external: <path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  logout: <path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4m5-4 4-4-4-4m4 4H9" />,
  lock: <><rect x="5" y="10.500" width="14" height="9.500" rx="2" /><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" /></>,
  grid: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 12h16M12 4v16" /></>,
  compass: <><circle cx="12" cy="12" r="8.500" /><path d="m15.500 8.500-2 5-5 2 2-5 5-2Z" /></>,
  target: <><circle cx="12" cy="12" r="8.500" /><circle cx="12" cy="12" r="4.500" /><circle cx="12" cy="12" r="1" /></>,
  zap: <path d="M13 3 5 13.500h6L10 21l8-10.500h-6L13 3Z" />,
  circle: <><circle cx="12" cy="12" r="8.500" /><circle cx="12" cy="12" r="3" /></>,
  flag: <path d="M5.500 21V4m0 0h11l-2 4 2 4h-11" />,
  search: <><circle cx="11" cy="11" r="6.500" /><path d="m16 16 4.500 4.500" /></>,
  users: <><circle cx="9" cy="8.500" r="3" /><circle cx="17" cy="9.500" r="2.400" /><path d="M3 19c.6-3.200 3-5 6-5s5.400 1.800 6 5M16 14.300c2.600-.3 4.600 1.200 5.200 4.200" /></>,
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
