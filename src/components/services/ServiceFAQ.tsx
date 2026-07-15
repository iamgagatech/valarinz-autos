import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { cn } from '@/utils/cn';

const faqs = [
  {
    question: "Do you service Volvos you didn't sell?",
    answer:
      "Absolutely. We service all Volvos regardless of where you bought them. Val's expertise is available to every Volvo owner in Lagos.",
  },
  {
    question: 'What models do you typically have in stock?',
    answer:
      'We specialize in Volvo XC90, XC60, S90, and occasionally S60 and V90 models. Inventory changes regularly — WhatsApp Val for current availability.',
  },
  {
    question: 'Do you offer financing or payment plans?',
    answer:
      "Our pricing is transparent and competitive. While we don't offer in-house financing, we can connect you with trusted partners. Contact Val to discuss options.",
  },
  {
    question: 'How do I book a service appointment?',
    answer:
      "Simply call or WhatsApp Val. We'll discuss your Volvo's needs and schedule a convenient time. No complex booking systems — just direct communication.",
  },
  {
    question: "What's included in your after-sales support?",
    answer:
      "After you buy, Val remains available for maintenance advice, diagnostic questions, and general Volvo guidance — at no extra cost. It's our promise.",
  },
  {
    question: 'Where exactly is your showroom?',
    answer:
      "79B Aina Street, Ojodu, Ikeja, Lagos. We're open 24 hours Monday through Saturday, and 6 AM to 4 PM on Sundays.",
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem = ({ question, answer, isOpen, onToggle }: FAQItemProps) => {
  return (
    <div className="border-b border-neutral/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        aria-expanded={isOpen}
      >
        <h3 className="pr-4 font-inter text-base font-medium text-dark">
          {question}
        </h3>
        <FiChevronDown
          className={cn(
            'h-5 w-5 shrink-0 text-neutral transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 font-inter text-sm leading-relaxed text-neutral/70">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ServiceFAQ = () => {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section className="bg-light py-20">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="Common Questions"
            subtitle="Everything you need to know about working with Valarinz Autos."
            theme="light"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-12">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openItems.has(index)}
                onToggle={() => toggleItem(index)}
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
