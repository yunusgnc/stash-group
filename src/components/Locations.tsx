import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Reveal from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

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
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {locations.map((location, index) => (
            <Reveal key={`location-${index}`} delayMs={index * 75}>
              <Card className="hover:shadow-xl transition-shadow">
                <CardHeader className="pb-4">
                  <CardTitle className="text-3xl text-primary">
                    {location.country}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{location.city}</p>
                </CardContent>
                <CardFooter>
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
