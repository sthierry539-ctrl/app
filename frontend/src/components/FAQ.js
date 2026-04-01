import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FAQ({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-24 md:py-32 lg:py-40 bg-[#0A0A0A]"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.2em] text-[#00FF00] mb-4">
            // Perguntas frequentes
          </p>
          <h2 className="font-['Outfit'] text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-white">
            Tire suas <span className="text-[#00FF00]">duvidas</span>
          </h2>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              data-testid={`faq-accordion-item-${item.id}`}
              className="border-b border-white/10"
            >
              <AccordionTrigger
                data-testid={`faq-trigger-${item.id}`}
                className="text-left text-base md:text-lg font-['Manrope'] font-medium text-white hover:text-[#00FF00] transition-colors duration-300 hover:no-underline py-6 [&[data-state=open]]:text-[#00FF00] [&[data-state=open]>svg]:text-[#00FF00]"
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent
                data-testid={`faq-content-${item.id}`}
                className="text-sm md:text-base text-white/50 leading-relaxed pb-6"
              >
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
