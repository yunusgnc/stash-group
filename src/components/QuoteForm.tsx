'use client';

import { Button } from '@/components/ui/button';
import { useState } from 'react';
import Reveal from '@/components/Reveal';

export function QuoteForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Request a Quote
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <p className="text-white/90 text-lg mb-10">
              Ready to Work Together? Build a project with us!
            </p>
          </Reveal>

          <Reveal delayMs={150}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="text-white/80 text-sm mb-2 block">
                  Name <span className="text-red-500" aria-label="required">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 rounded bg-white text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
                  aria-required="true"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="text-white/80 text-sm mb-2 block">
                  Last Name <span className="text-red-500" aria-label="required">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 rounded bg-white text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
                  aria-required="true"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="text-white/80 text-sm mb-2 block">
                Phone number (mobile)
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded bg-white text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-white/80 text-sm mb-2 block">
                Email <span className="text-red-500" aria-label="required">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded bg-white text-primary focus:outline-none focus:ring-2 focus:ring-secondary"
                aria-required="true"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-white/80 text-sm mb-2 block">
                Comment or Message
              </label>
              <textarea
                id="message"
                rows={6}
                value={formData.message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded bg-white text-primary focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-primary font-semibold text-lg px-10 py-6"
            >
              SUBMIT
            </Button>
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
