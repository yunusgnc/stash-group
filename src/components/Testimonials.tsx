import { Card, CardContent } from '@/components/ui/card';
import Reveal from '@/components/Reveal';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Project Owner',
    role: 'Residential Development, Sarajevo',
    image: 'https://ext.same-assets.com/2673570073/2942898165.png',
    content:
      'The team managed the structure, MEP coordination and façade to a very high standard. Weekly reporting was clear and issues were closed fast. We took possession two weeks early.',
  },
  {
    name: 'Operations Director',
    role: 'Logistics Facility, İzmir',
    image: 'https://ext.same-assets.com/2673570073/2802100614.png',
    content:
      'Our warehouse went live exactly as planned. Safety on site was exemplary and the commissioning phase was smooth. Great collaboration from tender to handover.',
  },
  {
    name: 'Asset Manager',
    role: 'Hotel Conversion, Kotor',
    image: 'https://ext.same-assets.com/2673570073/3811108537.png',
    content:
      'They delivered a complex heritage renovation within budget. Seismic upgrades and interior finishes met international brand standards. Strong attention to detail.',
  },
  {
    name: 'Municipal Engineer',
    role: 'Bridge Rehabilitation, Ilidža',
    image: 'https://ext.same-assets.com/2673570073/2559050927.png',
    content:
      'Traffic management and night‑shift execution kept the route open. All QA tests passed at first submission. Professional team from start to finish.',
  },
];

export function Testimonials() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-12">
          <p className="text-primary text-lg font-semibold mb-2">What Our Clients Say</p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Testimonials
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Reveal key={`testimonial-${index}`} delayMs={index * 75}>
              <Card className="bg-primary text-white border-b-8 border-secondary hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="flex-shrink-0">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white">
                        <Image
                          src={testimonial.image}
                          alt={`${testimonial.name} - ${testimonial.role}`}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-secondary text-lg font-semibold mb-1">
                        {testimonial.role}
                      </p>
                      <h3 className="text-2xl font-bold mb-4">{testimonial.name}</h3>
                    </div>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    {testimonial.content}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
