'use client';

import { useState } from 'react';
import { SiteHeader, BottomNav } from '@/components/SiteChrome';
import { VenueCard } from '@/components/VenueCard';
import { featuredIds, venues } from '@/data/venues';

const categories = ['Any', 'Cafe', 'Bar', 'Museum', 'Park'] as const;

export default function DiscoveryPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>('Any');
  const featured = featuredIds.map((id) => venues.find((venue) => venue.id === id)!).filter((venue) => category === 'Any' || venue.category === category);
  return <><SiteHeader /><main className="page-container discover-page">
    <p className="location-label"><span aria-hidden="true">●</span> Location set to Stockholm, Sweden</p>
    <div className="chip-row" role="group" aria-label="Venue category">{categories.map((item) => <button type="button" key={item} className={category === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div>
    <h1>What’s on in Stockholm today?</h1>
    <div className="venue-list">{featured.map((venue) => <VenueCard key={venue.id} venue={venue} />)}</div>
  </main><BottomNav /></>;
}
