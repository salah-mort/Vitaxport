import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
    return (
        <div className="border-b border-border/50">
            <button
                onClick={onClick}
                className="w-full py-8 flex items-center justify-between text-start group"
            >
                <span className="text-xl md:text-2xl font-black tracking-tight group-hover:text-primary transition-colors">
                    {question}
                </span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-muted text-muted-foreground'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <p className="pb-8 text-lg text-muted-foreground font-medium leading-relaxed max-w-3xl">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export const FAQ = () => {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqItems = t('faq.items', { returnObjects: true }) as { q: string, a: string }[];

    return (
        <section className="py-16 md:py-20 lg:py-32 px-6 relative overflow-hidden" id="faq">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-20">
                    <div className="md:w-1/3">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="sticky top-40"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-6">
                                <HelpCircle size={14} />
                                {t('faq.badge')}
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 tracking-tighter leading-[0.9]">
                                {t('faq.title')} <br />
                                <span className="text-primary">{t('faq.highlight')}</span>
                            </h2>
                            <p className="text-xl text-muted-foreground font-medium">
                                {t('contact.desc')}
                            </p>
                        </motion.div>
                    </div>

                    <div className="md:w-2/3">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-card/30 backdrop-blur-xl rounded-2xl md:rounded-[3rem] p-6 md:p-8 lg:p-12 border border-border"
                        >
                            {faqItems.map((item, index) => (
                                <FAQItem
                                    key={index}
                                    question={item.q}
                                    answer={item.a}
                                    isOpen={openIndex === index}
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
