import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader, BottomNav } from '@/components/SiteChrome';
import { AddToItinerary } from '@/components/AddToItinerary';
import { Icon } from '@/components/Icon';
import { Stars } from '@/components/VenueCard';
import { venues } from '@/data/venues';

export default async function VenuePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const venue = venues.find((item) => item.id === id);
  if (!venue) notFound();
  const gallery = venue.gallery || [venue.image];
  return <><SiteHeader back /><main className="page-container profile-page"><article className="profile-panel">
    <h1>{venue.name}</h1>
    <div className={gallery.length > 1 ? 'gallery gallery-multiple' : 'gallery'}><div className="gallery-main"><Image src={gallery[0]} alt={venue.name} fill sizes="(max-width: 800px) 75vw, 700px" loading="eager" /></div>{gallery[1] && <div className="gallery-side"><Image src={gallery[1]} alt="A second view of Fabrique" fill sizes="(max-width: 800px) 25vw, 240px" loading="eager" /></div>}</div>
    <div className="profile-facts"><div><p><Icon name="pin" />{venue.address}</p><p><Icon name="clock" />{venue.hours}</p></div><div className="profile-actions"><AddToItinerary venueId={venue.id} /><Stars rating={venue.rating} showValue /></div></div>
    {venue.description && <p className="venue-description">{venue.description}</p>}
    {venue.id === 'fabrique' && <section className="reviews"><h2>Reviews <small>(183)</small></h2><div className="review-card"><div className="review-avatar" aria-hidden="true">●</div><div><strong>Sarah M.</strong><p>Came here on a rainy day! Very homey interior and absolutely loved the cardamom buns.</p></div><span aria-label="4 out of 5 stars">★★★★☆</span></div></section>}
  </article></main><BottomNav /></>;
}
