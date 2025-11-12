import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Reveal from '@/components/Reveal';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const projects = [
  {
    title: 'Everything related to construction',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque in ipsum.',
    image: 'https://ext.same-assets.com/2673570073/2109681522.jpeg',
  },
  {
    title: 'Building Staffs',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque in ipsum.',
    image: 'https://ext.same-assets.com/2673570073/4078822951.jpeg',
  },
  {
    title: 'Material Supply',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque in ipsum.',
    image: 'https://ext.same-assets.com/2673570073/1316364043.jpeg',
  },
  {
    title: 'Conslutancy',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque in ipsum.',
    image: 'https://ext.same-assets.com/2673570073/1563954109.jpeg',
  },
  {
    title: 'Architecture',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque in ipsum.',
    image: 'https://ext.same-assets.com/2673570073/3997097346.jpeg',
  },
  {
    title: 'Price quotations from the project',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque in ipsum.',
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
