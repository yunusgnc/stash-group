'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/Reveal';
import { CompletedProjects } from '@/components/CompletedProjects';
import { OngoingProjects } from '@/components/OngoingProjects';

export function Projects() {
  const [tab, setTab] = useState<'completed' | 'ongoing'>('completed');

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
              Projects
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <p className="mt-3 text-lg text-gray-600">
              Browse our completed work or see what we are building right now.
            </p>
          </Reveal>
        </div>

        <Reveal delayMs={150} className="flex items-center justify-center mb-10">
          <div
            role="tablist"
            aria-label="Projects tabs"
            className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm"
          >
            <Button
              role="tab"
              aria-selected={tab === 'completed'}
              onClick={() => setTab('completed')}
              variant="ghost"
              className={`px-5 py-2 rounded-md font-medium ${
                tab === 'completed'
                  ? 'bg-secondary text-primary'
                  : 'text-primary hover:text-dark-secondary'
              }`}
            >
              Completed
            </Button>
            <Button
              role="tab"
              aria-selected={tab === 'ongoing'}
              onClick={() => setTab('ongoing')}
              variant="ghost"
              className={`px-5 py-2 rounded-md font-medium ${
                tab === 'ongoing'
                  ? 'bg-secondary text-primary'
                  : 'text-primary hover:text-dark-secondary'
              }`}
            >
              Ongoing
            </Button>
          </div>
        </Reveal>

        <div>
          {tab === 'completed' ? <CompletedProjects /> : <OngoingProjects />}
        </div>
      </div>
    </section>
  );
}


