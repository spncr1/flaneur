'use client';

import { useState } from 'react';
import { itineraryDays } from '@/data/venues';
import { addVenueToDay } from '@/lib/itinerary';
import { Icon } from './Icon';

export function AddToItinerary({ venueId, compact = false }: { venueId: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState('');
  return <>
    <button type="button" className={compact ? 'add-icon' : 'action-button'} onClick={() => setOpen(true)} aria-label="Add to itinerary">
      <Icon name="plus" /><span>{compact ? '' : 'Add to itinerary'}</span>
    </button>
    {added && <span className="inline-confirm" role="status">Added to {added}</span>}
    {open && <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="day-dialog" role="dialog" aria-modal="true" aria-labelledby="day-dialog-title">
        <button type="button" className="dialog-close" onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" /></button>
        <h2 id="day-dialog-title">Add to ASIA 2026 Itinerary</h2>
        <p>Choose a date</p>
        <div className="day-choices">{itineraryDays.map((day) => <button type="button" key={day} onClick={() => { addVenueToDay(day, venueId); setAdded(day); setOpen(false); }}>{day}</button>)}</div>
      </div>
    </div>}
  </>;
}
