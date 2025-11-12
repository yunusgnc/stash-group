import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Reveal from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';

const locations = [
  {
    country: 'Turkey',
    city: 'İzmir - Kuşadası',
  },
  {
    country: 'Bosnia and Herzegovina',
    city: 'Jahorina - Otoka - Ilidža',
  },
  {
    country: 'Montenegro',
    city: 'Luštica Bay',
  },
];

export function Locations() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
              Our Offices & Locations
            </h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              We operate across the region to stay close to every project. Find the nearest office and connect with our team.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {locations.map((location, index) => (
            <Reveal key={`location-${index}`} delayMs={index * 75}>
              <Card className="h-full group relative overflow-hidden rounded-xl border border-gray-200 bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondary via-secondary/70 to-secondary/30" />
                <CardHeader className="pb-2 pt-6 px-6">
                  <CardTitle className="text-2xl md:text-3xl text-primary">
                    {location.country}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                    <span>{location.city}</span>
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6">
                  <button
                    type="button"
                    className="text-primary hover:text-secondary transition-colors flex items-center gap-2 font-semibold"
                    aria-label={`Get directions to ${location.city}, ${location.country}`}
                  >
                    GET DIRECTIONS <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center">
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-primary font-semibold text-lg px-10 py-6"
          >
            VIEW OUR OFFICES
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
