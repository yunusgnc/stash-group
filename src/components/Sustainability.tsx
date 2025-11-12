import { Button } from '@/components/ui/button';
import Reveal from '@/components/Reveal';
import Image from 'next/image';

export function Sustainability() {
  return (
    <section className="relative py-32 bg-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070"
          alt="Sustainable construction"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <Reveal>
          <p className="text-secondary text-xl font-semibold mb-4 tracking-wide">
            Sustainability
          </p>
        </Reveal>
        <Reveal delayMs={100}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto">
            Committed To Keep People Healthy & Safe
          </h2>
        </Reveal>
        <Reveal delayMs={200}>
          <p className="text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Sustainable and durable structures designed for a safe and comfortable life.
          </p>
        </Reveal>
        <Reveal delayMs={300}>
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-primary font-semibold text-lg px-10 py-6"
            asChild
          >
            <a href="#contact">GET IN TOUCH</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
