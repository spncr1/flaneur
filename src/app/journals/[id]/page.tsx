import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader, BottomNav } from '@/components/SiteChrome';

const entries = [
  { day: '28', text: 'Today, we lay around Place de Vosges all afternoon. It was such a nice conclusion to the trip. We got ice cream and talked about all the funny things that happened during the trip, like my suitcase breaking...', image: '/images/paris-entry.png', alt: 'Place des Vosges in Paris' },
  { day: '23', text: 'Hellllo!!!!! Second last stop on the trip is Amsterdam. We ate a lot today → dutch pancakes, fries smothered in truffle mayo and parmesan and stroopwaffles!!! Highlight was renting bikes though so...', image: '/images/amsterdam.png', alt: 'A canal in Amsterdam' },
  { day: '17', text: 'Hi from Milos! Getting here was absolutely treacherous but we made it to the AirBnB in one piece. Can’t say the same about my suitcase though, it lost a wheel on the way here. Hopefully I can get it fixed soon...', image: '/images/milos.png', alt: 'Milos coastline' },
  { day: '10', text: 'We’re in Tuscany now which is pretty cool. It’s so beautiful here and a nice break from the hot, overcrowded Rome. We’ve just been lounging around the pool and playing cards. It’s perfect. Excited for...', image: '/images/tuscany.png', alt: 'Tuscany landscape' }
];

export default async function JournalPage({ params }: { params: Promise<{ id: string }> }) {
  if ((await params).id !== 'euro-summer-2025') notFound();
  return <><SiteHeader back /><main className="page-container journal-page"><section className="journal-panel"><h1>Euro Summer 2025 Journal</h1><div className="journal-list">{entries.map((entry) => <article className="journal-entry" key={entry.day}><div className="journal-date"><strong>{entry.day}</strong><span>July</span></div><p>{entry.text}</p><Image src={entry.image} alt={entry.alt} width={130} height={120} /></article>)}</div></section></main><BottomNav /></>;
}
