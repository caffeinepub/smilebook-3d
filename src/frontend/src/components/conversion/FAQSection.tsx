import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FAQSection() {
  const faqs = [
    {
      question: 'What dental treatments do you offer?',
      answer: 'We offer comprehensive dental services including teeth cleaning, root canal treatment, dental implants, braces & aligners, teeth whitening, and specialized kids dentistry. Our team uses the latest 3D technology for precise diagnostics and treatment planning.'
    },
    {
      question: 'How much do dental treatments cost?',
      answer: 'Treatment costs vary depending on the procedure. Basic cleanings start at $80, while more complex procedures like dental implants range from $2,500. We offer transparent pricing and will provide a detailed cost estimate during your consultation.'
    },
    {
      question: 'Is dental treatment painful?',
      answer: 'Modern dentistry has made treatments much more comfortable. We use advanced anesthesia techniques and sedation options to ensure your comfort. Most patients report minimal to no discomfort during procedures.'
    },
    {
      question: 'What is the recovery time after treatment?',
      answer: 'Recovery time varies by procedure. Simple cleanings require no recovery, while procedures like implants may need a few days to a week. We provide detailed aftercare instructions and are available for any post-treatment concerns.'
    },
    {
      question: 'Do you accept dental insurance?',
      answer: 'Yes, we work with most major dental insurance providers. Our team will help you understand your coverage and maximize your benefits. We also offer flexible payment plans for out-of-pocket expenses.'
    }
  ];

  return (
    <section className="py-16">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Find answers to common questions about our services</p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
