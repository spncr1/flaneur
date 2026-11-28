export type ItineraryEntries = Record<string, string[]>;
const key = 'flaneur-prototype-itinerary';

export function readItinerary(): ItineraryEntries {
  if (typeof window === 'undefined') return {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) || '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([, value]) => Array.isArray(value) && value.every((item) => typeof item === 'string')));
  } catch {
    return {};
  }
}

export function addVenueToDay(day: string, venueId: string) {
  const entries = readItinerary();
  entries[day] = [...new Set([...(entries[day] || []), venueId])];
  localStorage.setItem(key, JSON.stringify(entries));
  window.dispatchEvent(new Event('flaneur-itinerary-change'));
}

export function removeVenueFromDay(day: string, venueId: string) {
  const entries = readItinerary();
  entries[day] = (entries[day] || []).filter((id) => id !== venueId);
  localStorage.setItem(key, JSON.stringify(entries));
  window.dispatchEvent(new Event('flaneur-itinerary-change'));
}
