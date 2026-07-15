import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { cn } from '@/utils/cn';

export const FAQ_DATA = [
  {
    question: 'Do I need an appointment to visit?',
    answer:
      "No appointment needed. Just come to 79B Aina Street, Ojodu during business hours. Val is usually available. A quick call ahead helps, but it's never required.",
  },
  {
    question: 'Do you buy cars too?',
    answer:
      "Yes — especially Volvos. If you're selling, Val will give you an honest assessment and a fair offer. Reach out on WhatsApp with details and photos.",
  },
  {
    question: 'What documents do I need to buy a car?',
    answer:
      "Valid ID, proof of funds, and you're good. Val handles all the paperwork — vehicle history, change of ownership, receipts. Everything transparent.",
  },
  {
    question: 'Do you deliver outside Lagos?',
    answer:
      'We can arrange delivery anywhere in Nigeria. Contact Val to discuss logistics and cost. Many customers have cars delivered to Abuja, Port Harcourt, and beyond.',
  },
  {
    question: 'Can I trade in my current car?',
    answer:
      "Yes — especially if it's a Volvo. Val assesses trade-ins fairly. WhatsApp photos and details to start the conversation.",
  },
  {
    question: 'What warranty do you offer?',
    answer:
      "Every car sold comes with Val's personal after-sales guarantee. While we don't offer a formal warranty period, Val stays available for support, advice, and assistance for the life of your ownership.",
  },
  {
    question: 'Is the showroom easy to find?',
    answer:
      "Very. We're on Aina Street, Ojodu — a well-known area in Ikeja. Use Google Maps to 'Valarinz Autos' or call Val for directions. Plenty of parking.",
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'Bank transfer is preferred and most common. We can discuss other arrangements. Everything is properly documented with receipts.',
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
    <div className="border-b border-neutral/10 pb-4">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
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
            <p className="pb-2 pr-8 font-inter text-sm leading-relaxed text-neutral/70">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ContactFAQ = () => {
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

  // Split FAQs into two columns
  const leftColumn = FAQ_DATA.filter((_, i) => i % 2 === 0);
  const rightColumn = FAQ_DATA.filter((_, i) => i % 2 === 1);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        <AnimatedSection>
          <SectionHeading
            title="Quick Answers"
            subtitle="Common questions about buying, selling, and working with Valarinz Autos."
            theme="light"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2">
            {/* Left Column */}
            <div>
              {leftColumn.map((faq, i) => {
                const actualIndex = i * 2;
                return (
                  <FAQItem
                    key={actualIndex}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openItems.has(actualIndex)}
                    onToggle={() => toggleItem(actualIndex)}
                  />
                );
              })}
            </div>

            {/* Right Column */}
            <div>
              {rightColumn.map((faq, i) => {
                const actualIndex = i * 2 + 1;
                return (
                  <FAQItem
                    key={actualIndex}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openItems.has(actualIndex)}
                    onToggle={() => toggleItem(actualIndex)}
                  />
                );
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
