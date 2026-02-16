import { motion } from 'framer-motion';
import { ShoppingCart, Truck, HeartHandshake, CheckCircle2, ArrowLeft, Star, Users, Shield } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';


export const Services = () => {
    const { t } = useTranslation();

    // Convert translation object to array for mapping
    const servicesItems = t('services.items', { returnObjects: true }) as any[];
    const icons = [<ShoppingCart size={32} />, <Truck size={32} />, <HeartHandshake size={32} />];
    const colors = ['from-primary/10 to-transparent', 'from-secondary/10 to-transparent', 'from-accent/10 to-transparent'];

    return (
        <section id="services" className="py-32 px-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-6 border border-primary/20"
                    >
                        <Shield size={12} />
                        {t('services.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl font-black mb-8 tracking-tight"
                    >
                        {t('services.title').split(' ')[0]} <span className="text-primary italic">{t('services.title').split(' ').slice(1).join(' ')}</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed font-medium"
                    >
                        {t('services.desc')}
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
                    {servicesItems.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`p-10 lg:p-14 rounded-[3rem] bg-gradient-to-br ${colors[idx]} border border-border backdrop-blur-2xl relative group overflow-hidden transition-all duration-500`}
                        >
                            <div className="mb-10 p-6 bg-background rounded-[2rem] w-fit shadow-lg group-hover:bg-primary group-hover:text-white transition-all duration-500 ring-1 ring-border">
                                {icons[idx]}
                            </div>
                            <h3 className="text-3xl font-black mb-6 tracking-tight">{service.title}</h3>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-10 font-medium">
                                {service.text}
                            </p>

                            <div className="flex items-center gap-3 text-primary font-black text-sm group-hover:gap-5 transition-all cursor-pointer">
                                <span>{t('services.readMore')}</span>
                                <CheckCircle2 size={18} />
                            </div>

                            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-700" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const StoryPreview = () => {
    const { t } = useTranslation();
    return (
        <section id="story" className="py-40 bg-muted/30 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,var(--color-primary)/20,transparent_50% *)]" />

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative group order-2 lg:order-1"
                >
                    <div className="absolute -inset-10 bg-primary/20 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <div className="relative rounded-[5rem] overflow-hidden border border-border shadow-3xl bg-background/50 backdrop-blur-3xl p-10 ring-1 ring-white/10">
                        <div className="aspect-square bg-muted/20 rounded-[4rem] flex items-center justify-center p-20 relative overflow-hidden group">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"
                            />
                            <img src="/logo.jpeg" alt="VitaXport Logo" className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 relative z-10" />
                        </div>
                    </div>

                    <motion.div
                        initial={{ rotate: -10 }}
                        whileInView={{ rotate: -5 }}
                        className="absolute -top-10 -left-10 glass px-10 py-6 rounded-[2rem] border border-border shadow-2xl font-black text-primary text-xl"
                    >
                        {t('story_preview.since')}
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-start order-1 lg:order-2"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-black uppercase tracking-widest text-[10px] mb-6 border border-secondary/20">
                        <Star size={12} fill="currentColor" />
                        {t('story_preview.badge')}
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[1.1] tracking-tight">
                        {t('story_preview.title')} <br />
                        <span className="text-primary italic">{t('story_preview.highlight')}</span>
                    </h2>
                    <div className="space-y-8 text-xl text-muted-foreground leading-relaxed mb-12 font-medium">
                        <p className="border-r-4 border-primary/20 pr-6">
                            {t('story_preview.text1')}
                        </p>
                        <p className="border-r-4 border-secondary/20 pr-6">
                            {t('story_preview.text2')}
                        </p>
                    </div>

                    <Link href="/story">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-12 py-5 bg-foreground text-background rounded-2xl font-black flex items-center gap-3 group text-lg shadow-2xl"
                        >
                            {t('story_preview.cta')}
                            <ArrowLeft className="rtl:rotate-0 ltr:rotate-180 group-hover:-translate-x-2 transition-transform duration-300" size={20} />
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export const ValuesSection = () => {
    const { t } = useTranslation();
    const valuesItems = t('values.items', { returnObjects: true }) as any[];
    const icons = ['🏆', '🤝', '🇵🇸'];
    const colors = ['bg-primary/10', 'bg-secondary/10', 'bg-accent/10'];

    return (
        <section id="values" className="py-32 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent font-black uppercase tracking-widest text-[10px] mb-6 border border-accent/20"
                    >
                        <Users size={12} />
                        {t('values.badge')}
                    </motion.div>
                    <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tight">
                        {t('values.title').split(' ')[0]} <span className="text-primary italic">{t('values.title').split(' ').slice(1).join(' ')}</span>
                    </h2>
                    <p className="text-muted-foreground text-xl font-medium max-w-2xl mx-auto leading-relaxed">{t('values.desc')}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {valuesItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -15 }}
                            className="p-14 rounded-[4rem] bg-card border border-border text-center group cursor-default relative overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
                            <div className={`text-6xl mb-10 w-24 h-24 ${colors[i]} rounded-[2.5rem] flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                {icons[i]}
                            </div>
                            <h3 className="text-2xl font-black mb-6 group-hover:text-primary transition-colors tracking-tight">{item.title}</h3>
                            <p className="text-muted-foreground font-medium leading-relaxed text-lg">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

