import { useTranslation } from "react-i18next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { homeFaq } from "@/content/home/homeContent";

export const FAQSection = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          {isRTL ? "أسئلة شائعة" : "Frequently Asked Questions"}
        </h2>
        <p className="text-muted-foreground text-center mb-10 text-lg">
          {isRTL
            ? "كل اللي تحتاج تعرفه عن Diviso"
            : "Everything you need to know about Diviso"}
        </p>

        <Accordion type="single" collapsible className="space-y-2">
          {homeFaq.map((item, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card rounded-lg border px-4"
            >
              <AccordionTrigger className="text-base md:text-lg font-medium hover:no-underline">
                {isRTL ? item.q : item.qEn}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {isRTL ? item.a : item.aEn}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* FAQ schema: same questions, same language as the visitor sees above */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: homeFaq.map((item) => ({
              "@type": "Question",
              name: isRTL ? item.q : item.qEn,
              acceptedAnswer: {
                "@type": "Answer",
                text: isRTL ? item.a : item.aEn,
              },
            })),
          }),
        }}
      />
    </section>
  );
};
