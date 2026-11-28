'use client';

import { useState } from 'react';
import { SiteHeader, BottomNav } from '@/components/SiteChrome';
import { VenueCard } from '@/components/VenueCard';
import { Icon } from '@/components/Icon';
import { venues, vibeIds } from '@/data/venues';

const vibes = ['Any', 'Chill', 'Grunge', 'Classy', 'Sultry'] as const;

export default function SearchPage() {
  const [vibe, setVibe] = useState<(typeof vibes)[number]>('Grunge');
  const [query, setQuery] = useState('');
  const pool = query.trim() ? venues : vibeIds.map((id) => venues.find((venue) => venue.id === id)!);
  const results = pool.filter((venue) => (vibe === 'Any' || venue.vibes.includes(vibe)) && `${venue.name} ${venue.address} ${venue.category}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <><SiteHeader /><main className="page-container search-page">
    <label className="search-field"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What’s on in your city?" aria-label="Search venues in Stockholm" /></label>
    <div className="chip-row" role="group" aria-label="Vibe">{vibes.map((item) => <button type="button" key={item} className={vibe === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setVibe(item)} aria-pressed={vibe === item}>{item}</button>)}</div>
    <div className="venue-list">{results.map((venue) => <VenueCard key={venue.id} venue={venue} />)}{results.length === 0 && <p className="empty-state">No venues match this search.</p>}</div>
  </main><BottomNav /></>;
}
