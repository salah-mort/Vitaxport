import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Testimonials = () => {
    const { t } = useTranslation();
    const items = t('testimonials.items', { returnObjects: true }) as { name: string, role: string, content: string }[];

    return (
        <section className="py-16 md:py-20 lg:py-32 px-6 relative overflow-hidden bg-muted/30">
            {/* Background Decorations */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-6"
                    >
                        <Quote size={14} />
                        {t('testimonials.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-black mb-8 tracking-tighter leading-none"
                    >
                        {t('testimonials.title')} <br />
                        <span className="text-primary">{t('testimonials.highlight')}</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-card p-6 md:p-10 rounded-2xl md:rounded-[3rem] border border-border shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500 relative group"
                        >
                            <div className="absolute top-8 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
                                <Quote size={60} />
                            </div>

                            <div className="flex gap-1 mb-8">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Star key={i} size={16} className="fill-secondary text-secondary" />
                                ))}
                            </div>

                            <p className="text-lg md:text-xl font-medium leading-relaxed mb-10 italic text-muted-foreground">
                                "{item.content}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center font-black text-primary text-xl">
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-black text-lg leading-none mb-1">{item.name}</h4>
                                    <p className="text-sm font-bold text-primary/60 uppercase tracking-wider">{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
