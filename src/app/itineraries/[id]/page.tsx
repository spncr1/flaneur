'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { SiteHeader, BottomNav } from '@/components/SiteChrome';
import { VenueCard } from '@/components/VenueCard';
import { Icon } from '@/components/Icon';
import { itineraryDays, venues } from '@/data/venues';
import { readItinerary, removeVenueFromDay, type ItineraryEntries } from '@/lib/itinerary';

export default function ItineraryPage() {
  const params = useParams<{ id: string }>();
  const [day, setDay] = useState<string>(itineraryDays[0]);
  const [entries, setEntries] = useState<ItineraryEntries>({});
  useEffect(() => { const refresh = () => setEntries(readItinerary()); refresh(); window.addEventListener('flaneur-itinerary-change', refresh); return () => window.removeEventListener('flaneur-itinerary-change', refresh); }, []);
  if (params.id !== 'asia-2026') return <p>Itinerary not found.</p>;
  const dayVenues = (entries[day] || []).map((id) => venues.find((venue) => venue.id === id)).filter((venue) => venue !== undefined);
  return <><SiteHeader back /><main className="page-container itinerary-page"><h1>ASIA 2026 Itinerary</h1><div className="date-tiles date-picker" role="group" aria-label="Itinerary dates">{itineraryDays.map((item) => <button key={item} type="button" className={day === item ? 'date-tile selected' : 'date-tile'} onClick={() => setDay(item)} aria-pressed={day === item}><strong>{item.split(' ')[0]}</strong><span>March</span></button>)}</div><section className="itinerary-content"><h2>{day}</h2>{dayVenues.length ? <div className="venue-list">{dayVenues.map((venue) => <div className="itinerary-venue" key={venue.id}><VenueCard venue={venue} /><button type="button" onClick={() => removeVenueFromDay(day, venue.id)} aria-label={`Remove ${venue.name} from ${day}`}><Icon name="trash" /> Remove</button></div>)}</div> : <p className="empty-state">No venues added for this date yet. Discover a venue and add it to this itinerary.</p>}</section></main><BottomNav /></>;
}
