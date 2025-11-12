import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from '@/components/ui/accordion';
  
  const faqs = [
    {
      question: 'What is a typical timeline for a medium-sized commercial build?',
      answer:
        'For a 5,000–10,000 m² building, design coordination 6–10 weeks, permitting 4–8 weeks (jurisdiction dependent), shell and core 6–8 months, and fit‑out 2–4 months. We provide a detailed baseline schedule at contract award.',
    },
    {
      question: 'Do you handle permits and approvals?',
      answer:
        'Yes. We prepare technical submissions, coordinate with authorities, respond to comments and track approvals on your behalf. You receive status updates in our weekly reports.',
    },
    {
      question: 'What warranties and documentation do we receive at handover?',
      answer:
        'You receive as‑built drawings, O&M manuals, manufacturer warranties, test certificates and a defects liability period (DLP) typically 12–24 months depending on scope.',
    },
    {
      question: 'How do you manage site safety and quality control?',
      answer:
        'We run a zero‑harm policy with daily toolbox talks, method statements and permits‑to‑work. Quality is controlled via ITPs, hold points, third‑party testing and a digital snag list before practical completion.',
    },
    {
      question: 'Can you build to sustainability targets (LEED/BREEAM)?',
      answer:
        'Yes. We integrate energy modelling, low‑VOC materials, waste segregation, water/lighting efficiencies and commissioning to meet the required certification level.',
    },
  ];
  
  export function FAQ() {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-secondary text-lg font-semibold mb-2">Learn More From</p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12">
              Frequently Asked Questions
            </h2>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={`faq-${index}`}
                  value={`item-${index}`}
                  className="bg-white border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left text-primary hover:text-secondary text-lg font-semibold">
                    {index + 1}. {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    );
  }
  