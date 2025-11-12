import Image from 'next/image';
import Reveal from '@/components/Reveal';

const projects = [
  {
    image: 'https://ext.same-assets.com/2673570073/1257097491.jpeg',
    alt: 'Devam eden proje 1',
  },
  {
    image: 'https://ext.same-assets.com/2673570073/2866374793.jpeg',
    alt: 'Devam eden proje 2',
  },
  {
    image: 'https://ext.same-assets.com/2673570073/2283353812.jpeg',
    alt: 'Devam eden proje 3',
  },
  {
    image: 'https://ext.same-assets.com/2673570073/2420153575.jpeg',
    alt: 'Devam eden proje 4',
  },
];

export function OngoingProjects() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
              ONGOING PROJECTS
            </h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="mt-3 text-lg text-gray-600 leading-relaxed">
              A selection of current builds progressing with precision and quality.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <Reveal
              key={index}
              delayMs={index * 75}
              className="relative group overflow-hidden rounded-xl aspect-video border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute left-3 top-3 rounded-full bg-secondary text-primary text-xs font-semibold px-3 py-1 shadow-sm">
                In Progress
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
  