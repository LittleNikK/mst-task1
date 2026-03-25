import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What is MST Blockchain?", a: "MST Blockchain is India's first Layer-1 blockchain network designed for scalability, security, and real-world mass adoption. It features EVM compatibility, 3-second block finality, and ultra-low transaction fees." },
  { q: "Is MST Blockchain secure?", a: "Yes. MST uses a Proof-of-Stake consensus mechanism with a distributed validator set, on-chain governance, and regular security audits to ensure the highest levels of network security." },
  { q: "How do I create a wallet?", a: "You can create an MST wallet through our web portal or mobile app. With SARAL Protocol, you can even use social login — no seed phrase required for basic access." },
  { q: "What are the transaction fees?", a: "MST Blockchain offers some of the lowest fees in the industry — averaging 0.50 MST per transaction, making it ideal for micro-payments and high-frequency applications." },
  { q: "How can I become a validator?", a: "You can stake MST tokens and register as a validator through our staking portal. Minimum stake requirements and hardware specifications are available in our documentation." },
];

const FaqSection = () => (
  <section className="py-24">
    <div className="container mx-auto px-6 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Frequently Asked <span className="gradient-text-red">Questions</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="glass-card px-6 border-border/50">
              <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-primary transition-colors hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FaqSection;
