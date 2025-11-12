import { Recycle, Clock, Monitor, Sparkles } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Image from 'next/image';

const features = [
  { icon: Recycle, title: 'Sustainability' },
  { icon: Clock, title: 'On-time Delivery' },
  { icon: Monitor, title: 'Modern Technology' },
  { icon: Sparkles, title: 'Latest Designs' },
];

export function BestPractices() {
  return (
    <section id="services" className="relative py-24 bg-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070"
          alt="Construction best practices"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              We Follow Best Practices
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <p className="text-lg text-primary/90 mb-12 leading-relaxed">
              Construction in full compliance with regulatory requirements and engineering standards.
            </p>
          </Reveal>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <Reveal key={index} delayMs={index * 75}>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">{feature.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
