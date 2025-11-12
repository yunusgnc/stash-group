import { Recycle, Clock, Monitor, Sparkles } from 'lucide-react';
import Reveal from '@/components/Reveal';

const features = [
  {
    icon: Recycle,
    title: 'Sustainability',
    desc: 'Materials and methods that minimize environmental impact without compromising quality.',
  },
  {
    icon: Clock,
    title: 'On-time Delivery',
    desc: 'Disciplined scheduling and transparent reporting to meet every milestone on time.',
  },
  {
    icon: Monitor,
    title: 'Modern Technology',
    desc: 'Contemporary construction tech, BIM coordination and data-driven site management.',
  },
  {
    icon: Sparkles,
    title: 'Latest Designs',
    desc: 'Architectural aesthetics paired with engineering excellence for timeless spaces.',
  },
];

export function BestPractices() {
  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
              We Follow Best Practices
            </h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Construction fully aligned with regulations and engineering standards—clean,
              efficient, and future‑proof.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delayMs={index * 90}>
              <div className="group h-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="grid size-11 place-items-center rounded-full bg-secondary/20 text-secondary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary">{feature.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {feature.desc}
                </p>
                <div className="mt-4 h-px w-full bg-gradient-to-r from-secondary/30 via-secondary/50 to-secondary/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
