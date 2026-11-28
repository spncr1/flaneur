import type { SVGProps } from 'react';

type Name = 'home' | 'search' | 'calendar' | 'book' | 'pin' | 'clock' | 'plus' | 'arrow' | 'close' | 'trash';

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: Name }) {
  const paths: Record<Name, React.ReactNode> = {
    home: <path d="m3 11 9-8 9 8v9h-6v-6H9v6H3z" />,
    search: <><circle cx="10.8" cy="10.8" r="7.3" /><path d="m16.3 16.3 5 5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 2v6M17 2v6M3 10h18M7 14h3M14 14h3M7 18h3" /></>,
    book: <><path d="M12 5c-3.2-2-6-2-10-1v15c4-1 6.8-1 10 1 3.2-2 6-2 10-1V4c-4-1-6.8-1-10 1zM12 5v15" /></>,
    pin: <><path d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.3" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
    plus: <path d="M12 3v18M3 12h18" />,
    arrow: <path d="M19 12H5m0 0 6-6m-6 6 6 6" />,
    close: <path d="M5 5 19 19M19 5 5 19" />,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6" /></>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
