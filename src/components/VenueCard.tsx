import Image from 'next/image';
import Link from 'next/link';
import type { Venue } from '@/data/venues';
import { AddToItinerary } from './AddToItinerary';
import { Icon } from './Icon';

export function Stars({ rating, showValue = false }: { rating: number; showValue?: boolean }) {
  return <div className="rating" aria-label={`${rating.toFixed(2)} out of 5 stars`}><span aria-hidden="true">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}</span>{showValue && <small>({rating.toFixed(2)}/5 stars)</small>}</div>;
}

export function VenueCard({ venue }: { venue: Venue }) {
  return <article className="venue-card">
    <Link href={`/venues/${venue.id}`} className="venue-image-link" aria-label={`View ${venue.name}`}><Image src={venue.image} alt={venue.name} fill sizes="(max-width: 640px) 110px, 150px" loading="eager" /></Link>
    <div className="venue-card-copy">
      <Link href={`/venues/${venue.id}`} className="venue-title">{venue.name}</Link>
      <p className="venue-meta"><Icon name="pin" />{venue.address}</p>
      <p className="venue-meta"><Icon name="clock" />{venue.hours}</p>
      <Stars rating={venue.rating} />
    </div>
    <div className="venue-card-action"><AddToItinerary venueId={venue.id} compact /></div>
    {venue.badge && <span className="venue-badge">{venue.badge}</span>}
  </article>;
}
