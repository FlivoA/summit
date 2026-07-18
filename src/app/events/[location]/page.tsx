/* eslint-disable @typescript-eslint/no-explicit-any */
import { Metadata } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import { HeroSection } from '@/components/summit/HeroSection';
import { RetrospectiveSection } from '@/components/summit/RetrospectiveSection';
import IndustrialTearDowns from '@/components/summit/IndustrialTearDowns';
import { SpeakersGrid } from '@/components/summit/SpeakersGrid';
import { ScheduleTimeline } from '@/components/summit/ScheduleTimeline';
import { RegistrationForm } from '@/components/summit/RegistrationForm';
import { LocalEventSchema } from '@/components/seo/LocalEventSchema';
import { GenerativeSeoBlock } from '@/components/seo/GenerativeSeoBlock';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'data', 'events-config.json');
  const fileContents = await fs.readFile(filePath, 'utf8');
  const configData = JSON.parse(fileContents);
  
  return configData.events.map((event: any) => ({
    location: event.location.split(',')[0].trim().toLowerCase(),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const { location } = await params;
  
  const filePath = path.join(process.cwd(), 'data', 'events-config.json');
  const fileContents = await fs.readFile(filePath, 'utf8');
  const configData = JSON.parse(fileContents);
  
  const activeEvent = configData.events.find((e: any) => 
    e.location.split(',')[0].trim().toLowerCase() === decodeURIComponent(location).toLowerCase()
  );

  if (!activeEvent) return {};

  return {
    title: activeEvent.name,
    description: `Join elite AI architects and VPs of Engineering for a curated deep-dive into multi-agent infrastructure orchestration in ${activeEvent.location}.`,
    alternates: {
      canonical: `https://summit.stage-x.space/events/${location.toLowerCase()}`,
    },
    openGraph: {
      title: activeEvent.name,
      description: `Join elite AI architects and VPs of Engineering in ${activeEvent.location}.`,
      url: `https://summit.stage-x.space/events/${location.toLowerCase()}`,
      siteName: 'Forward Deploy Enterprises',
      images: [
        {
          url: 'https://summit.stage-x.space/og-image.jpg',
          width: 1200,
          height: 630,
        }
      ],
      locale: 'en_US',
      type: 'website',
    }
  };
}

export default async function LocationEventPage({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  
  const filePath = path.join(process.cwd(), 'data', 'events-config.json');
  const fileContents = await fs.readFile(filePath, 'utf8');
  const configData = JSON.parse(fileContents);
  
  const activeEvent = configData.events.find((e: any) => 
    e.location.split(',')[0].trim().toLowerCase() === decodeURIComponent(location).toLowerCase()
  );

  if (!activeEvent) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black">
      <LocalEventSchema events={configData.events} />
      
      <main>
        <HeroSection eventDetails={activeEvent} />
        <GenerativeSeoBlock activeEvent={activeEvent} />
        <RetrospectiveSection />
        <IndustrialTearDowns expectations={activeEvent.expectations} />
        
        {activeEvent.speakers && activeEvent.speakers.length > 0 && (
          <SpeakersGrid speakers={activeEvent.speakers} />
        )}
        
        {activeEvent.agendaItems && activeEvent.agendaItems.length > 0 && (
          <ScheduleTimeline agendaItems={activeEvent.agendaItems} />
        )}
        
        {/* Team Workspace Section */}
        <section className="py-16 bg-black border-t border-[#222]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="border border-[#222] overflow-hidden bg-[#050505] rounded-sm">
              <img 
                src="/images/team_workspace.jpg" 
                alt="Stage-X Space Team Workspace" 
                className="w-full h-auto object-cover opacity-90 filter grayscale"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <RegistrationForm />
      </main>
    </div>
  );
}
