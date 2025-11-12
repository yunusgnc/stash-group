import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Reveal from '@/components/Reveal';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const projects = [
  {
    title: 'Residential Tower — Sarajevo',
    description:
      '25‑storey reinforced concrete structure with post‑tensioned slabs, complete MEP installation and façade cladding. Delivered ahead of schedule with zero lost-time incidents.',
    image: 'https://ext.same-assets.com/2673570073/2109681522.jpeg',
  },
  {
    title: 'Logistics Warehouse — İzmir',
    description:
      '12,000 m² steel frame warehouse including dock levellers, fire suppression, ESFR sprinklers and high-bay racking foundations. Turnkey delivery.',
    image: 'https://ext.same-assets.com/2673570073/4078822951.jpeg',
  },
  {
    title: 'Boutique Hotel Renovation — Kotor',
    description:
      'Adaptive reuse of a heritage asset into a 48‑key boutique hotel. Structural strengthening, seismic retrofitting and premium interior fit‑out.',
    image: 'https://ext.same-assets.com/2673570073/1316364043.jpeg',
  },
  {
    title: 'Bridge Rehabilitation — Ilidža',
    description:
      'Rehabilitation of a 120 m composite bridge: bearing replacement, deck waterproofing, resurfacing and expansion joint upgrades under live traffic.',
    image: 'https://ext.same-assets.com/2673570073/1563954109.jpeg',
  },
  {
    title: 'Luxury Villas — Kuşadası',
    description:
      'Six contemporary villas with cast‑in‑place concrete, green roofs and high‑performance glazing. Grade‑A finishes and smart home systems.',
    image: 'https://ext.same-assets.com/2673570073/3997097346.jpeg',
  },
  {
    title: 'Office Fit‑out — Sarajevo',
    description:
      '5,000 m² Cat‑A to Cat‑B fit‑out: raised floors, acoustics, modular partitions, LEED compliant lighting and mechanical upgrades.',
    image: 'https://ext.same-assets.com/2673570073/1200739423.jpeg',
  },
];

export function CompletedProjects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <Reveal className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            COMPLETED PROJECTS
          </h2>
          <Link
            href="#"
            className="text-primary hover:text-secondary transition-colors flex items-center gap-2 font-semibold"
          >
            VIEW ALL <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Reveal key={`project-${index}`} delayMs={index * 75}>
              <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-primary group-hover:text-secondary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
