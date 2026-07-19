/* eslint-disable @typescript-eslint/no-explicit-any */
export function getActiveEvent(eventsConfig: any) {
  const now = new Date();
  
  for (const event of eventsConfig.events) {
    const eventDate = new Date(event.dateISO);
    // If the event is today or in the future, it is the active one
    if (eventDate >= now) {
      return event;
    }
  }
  
  // Fallback to the last event in the list if all are past
  return eventsConfig.events[eventsConfig.events.length - 1];
}

export function createSlug(location: string) {
  return location.split(',')[0].trim().toLowerCase().replace(/\s+/g, '-');
}
