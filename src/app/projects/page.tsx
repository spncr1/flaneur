import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader, BottomNav } from '@/components/SiteChrome';
import { Icon } from '@/components/Icon';
import { itineraryDays } from '@/data/venues';

export default function ProjectsPage() {
  return <><SiteHeader /><main className="page-container projects-page">
    <h1>Past Projects</h1>
    <Link href="/journals/euro-summer-2025" className="project-card journal-preview"><div><h2>Euro Summer 2025 Journal <Icon name="book" /></h2><small>Last Entry: 28 July 2025</small><p>Today, we lay around Place de Vosges all afternoon. It was such a nice conclusion to the trip. We got ice cream and talked about all the funny things that happened during the trip, like my suitcase breaking...</p></div><Image src="/images/paris.png" alt="Place des Vosges in Paris" width={130} height={118} /></Link>
    <Link href="/itineraries/asia-2026" className="project-card itinerary-preview"><div className="itinerary-preview-head"><h2>ASIA 2026 Itinerary <Icon name="calendar" /></h2><span>See more dates →</span></div><div className="date-tiles">{itineraryDays.map((day) => <div className="date-tile" key={day}><strong>{day.split(' ')[0]}</strong><span>March</span></div>)}</div></Link>
  </main><BottomNav /></>;
}
