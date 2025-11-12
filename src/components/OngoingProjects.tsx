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
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center">
            DEVAM EDEN PROJELER
          </h2>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {projects.map((project, index) => (
              <Reveal key={index} delayMs={index * 75} className="relative group overflow-hidden rounded-lg aspect-video">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
                  <p className="text-white text-xl font-semibold">In Progress</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }
  