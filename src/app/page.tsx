import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CompletedProjects } from '@/components/CompletedProjects';
import { Sustainability } from '@/components/Sustainability';
import { BestPractices } from '@/components/BestPractices';
import { Locations } from '@/components/Locations';
import { OngoingProjects } from '@/components/OngoingProjects';
import { Testimonials } from '@/components/Testimonials';
import { QuoteForm } from '@/components/QuoteForm';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <CompletedProjects />
      <Sustainability />
      <BestPractices />
      <Locations />
      <OngoingProjects />
      <Testimonials />
      <QuoteForm />
      <FAQ />
      <Footer />
    </main>
  );
}
