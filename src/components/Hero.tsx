import { Button } from '@/components/ui/button';
import Reveal from '@/components/Reveal';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)] pt-20 md:pt-24 flex items-center justify-center bg-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070"
          alt="İnşaat şantiyesi arka planı"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <Reveal>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-secondary tracking-tight">
            STAS GROUP D.O.O
          </h1>
        </Reveal>
        <Reveal delayMs={100}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
            Reliable Construction and Engineering Solutions
          </h2>
        </Reveal>
        <Reveal delayMs={200}>
          <p className="text-lg md:text-xl max-w-4xl mx-auto mb-12 font-light leading-relaxed">
            Turnkey solutions for residential, commercial, and industrial projects. We deliver with a
            quality-driven, fast, and reliable approach.
          </p>
        </Reveal>
        <Reveal delayMs={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-primary font-semibold text-lg px-8 py-6"
              asChild
            >
              <a href="#services">OUR SERVICES</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-black hover:bg-white hover:text-primary font-semibold text-lg px-8 py-6"
              asChild
            >
              <a href="#contact">GET A QUOTE</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
