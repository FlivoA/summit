/* eslint-disable @typescript-eslint/no-explicit-any */
import { promises as fs } from 'fs';
import path from 'path';
import { getActiveEvent } from '@/lib/event-utils';
import { redirect } from 'next/navigation';

export default async function SummitPage() {
  const filePath = path.join(process.cwd(), 'data', 'events-config.json');
  const fileContents = await fs.readFile(filePath, 'utf8');
  const configData = JSON.parse(fileContents);
  const activeEvent = getActiveEvent(configData);
  
  const citySlug = activeEvent.location.split(',')[0].trim().toLowerCase();
  
  // Permanent redirect (308) to the canonical local SEO page
  redirect(`/events/${citySlug}`);
}
