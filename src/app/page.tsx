import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Sustainability } from '@/components/Sustainability';
import { BestPractices } from '@/components/BestPractices';
import { Locations } from '@/components/Locations';
import { Testimonials } from '@/components/Testimonials';
import { QuoteForm } from '@/components/QuoteForm';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Projects />
      <Sustainability />
      <BestPractices />
      <Locations />
      <Testimonials />
      <QuoteForm />
      {/* <FAQ /> */}
      <Footer />
    </main>
  );
}
