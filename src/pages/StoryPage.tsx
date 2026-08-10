import { motion } from 'framer-motion';
import { Target, Users, HeartHandshake, ArrowRight, ShieldCheck, Globe, Star, Compass } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { PRODUCTS } from '../data/products';
import { InteractivePhoto } from '../components/InteractivePhoto';
import { cn } from '../lib/utils';

const GALLERY_SLUGS = ['sumac', 'allspice', 'black-pepper', 'cloves', 'garlic-powder', 'onion-powder', 'mahlab', 'chili-flakes'];
const galleryProducts = GALLERY_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!);
/** Every 3rd tile runs taller — breaks the grid into an editorial rhythm instead of a flat table. */
const TALL_INDEXES = new Set([1, 4, 6]);

export const StoryPage = () => {
    const { t, i18n } = useTranslation();
    const language = i18n.language === 'en' ? 'en' : 'ar';

    return (
        <div className="pt-24 md:pt-32 lg:pt-40 pb-16 md:pb-20 lg:pb-32 px-6 min-h-screen bg-background selection:bg-primary selection:text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] md:w-[600px] lg:w-[800px] h-[400px] md:h-[600px] lg:h-[800px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] md:w-[400px] lg:w-[600px] h-[300px] md:h-[400px] lg:h-[600px] bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <Link href="/" asChild>
                    <motion.a
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ x: -8 }}
                        className="flex items-center gap-4 text-foreground font-black mb-12 md:mb-20 cursor-pointer group bg-card px-6 md:px-8 py-3 md:py-4 rounded-2xl border border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all"
                    >
                        <ArrowRight className="rtl:rotate-0 ltr:rotate-180 group-hover:scale-110 transition-transform text-primary" size={22} />
                        {t('story_page.back')}
                    </motion.a>
                </Link>

                <header className="mb-20 md:mb-32 text-start">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent font-black uppercase tracking-widest text-[10px] mb-6 md:mb-8 border border-accent/20"
                    >
                        <ShieldCheck size={14} />
                        <span>{t('story_page.badge')}</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl lg:text-9xl font-black mb-8 md:mb-10 leading-[0.9] tracking-tighter"
                    >
                        {t('story_page.title')} <br />
                        <span className="text-primary italic">{t('story_page.highlight')}</span>
                    </motion.h1>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: 100 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-2 bg-primary rounded-full"
                    />
                </header>

                <section className="grid lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-start border-b border-border pb-16 md:pb-20 lg:pb-32">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8 md:space-y-12 text-lg md:text-xl lg:text-2xl xl:text-3xl text-muted-foreground leading-relaxed font-medium text-start"
                    >
                        <p className="border-s-4 md:border-s-8 border-primary/20 ps-4 md:ps-10">
                            <span className="text-foreground font-black text-4xl md:text-5xl lg:text-6xl block mb-4 md:mb-6">{t('story_page.intro_title')}</span>
                            {t('story_page.intro_text1')}
                        </p>
                        <p className="relative">
                            {t('story_page.intro_text2')}
                        </p>
                        <div className="p-6 md:p-8 lg:p-12 rounded-2xl md:rounded-[4rem] bg-card border border-border relative overflow-hidden group shadow-2xl">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent" />
                            <Globe size={60} className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 text-primary/10 group-hover:scale-125 transition-transform duration-1000 rotate-12" />
                            <p className="relative z-10 text-foreground font-black italic text-2xl md:text-3xl lg:text-4xl leading-snug">
                                "{t('story_page.quote')}"
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative lg:sticky lg:top-40 group"
                    >
                        <div className="absolute -inset-10 bg-primary/20 blur-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                        <div className="relative rounded-2xl md:rounded-[3rem] lg:rounded-[5rem] overflow-hidden border border-border shadow-3xl bg-card p-3 md:p-4 ring-1 ring-white/10">
                            <div className="aspect-[4/3] bg-background rounded-2xl md:rounded-[4rem] overflow-hidden relative">
                                <img
                                    src="/story/storefront.jpg"
                                    alt={language === 'ar' ? 'واجهة محل فيتاكسبورت في غزة' : 'VitaXport storefront in Gaza'}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 relative z-10"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0" />
                            </div>
                        </div>
                        <motion.div
                            initial={{ rotate: 10, y: 20 }}
                            whileInView={{ rotate: -5, y: 0 }}
                            className="relative md:absolute md:-bottom-12 md:-right-12 mt-6 md:mt-0 bg-foreground text-background p-6 md:p-10 rounded-2xl md:rounded-[3rem] shadow-3xl z-20 border border-white/10"
                        >
                            <div className="text-4xl md:text-7xl font-black text-primary mb-2">2018</div>
                            <div className="text-[10px] uppercase font-black opacity-60 tracking-[0.3em] leading-none">{t('story_page.established')}</div>
                        </motion.div>
                    </motion.div>
                </section>

                <section className="py-16 md:py-20 lg:py-32">
                    <div className="text-center mb-16 md:mb-24">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-6 md:mb-8 border border-primary/20"
                        >
                            <Star size={14} fill="currentColor" />
                            <span>{t('story_page.pillars_badge')}</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black mb-6 md:mb-8 italic tracking-tight">
                            {t('story_page.pillars_title_why')} <span className="text-primary underline decoration-primary/20 decoration-4 md:decoration-8 underline-offset-4 md:underline-offset-8">{t('story_page.pillars_title_us')}</span>
                        </h2>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">{t('story_page.pillars_desc')}</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 md:gap-10">
                        {[
                            { icon: <Target className="text-primary" size={40} />, title: t('story_page.mission.title'), desc: t('story_page.mission.desc') },
                            { icon: <Users className="text-secondary" size={40} />, title: t('story_page.team.title'), desc: t('story_page.team.desc') },
                            { icon: <HeartHandshake className="text-accent" size={40} />, title: t('story_page.values.title'), desc: t('story_page.values.desc') }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -15 }}
                                className="p-8 md:p-10 lg:p-14 rounded-2xl md:rounded-[3rem] lg:rounded-[4rem] bg-card border border-border hover:border-primary/40 transition-all group shadow-sm hover:shadow-2xl relative overflow-hidden text-start"
                            >
                                <div className="absolute top-0 right-0 p-6 md:p-8 opacity-5 group-hover:scale-150 transition-transform duration-700">
                                    {item.icon}
                                </div>
                                <div className="p-5 md:p-6 bg-background rounded-2xl md:rounded-3xl w-fit mb-8 md:mb-10 shadow-lg border border-border group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 tracking-tight">{item.title}</h3>
                                <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-bold opacity-80">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section className="py-16 md:py-20 lg:py-32 border-t border-border">
                    <div className="text-center mb-16 md:mb-20">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-black uppercase tracking-widest text-[10px] mb-6 md:mb-8 border border-secondary/20"
                        >
                            <Compass size={14} />
                            <span>{language === 'ar' ? 'من أين نجلب الجودة' : 'Where the quality comes from'}</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight">
                            {language === 'ar' ? 'كل حبة لها' : 'Every seed has a'} <span className="text-secondary italic">{language === 'ar' ? 'قصة منشأ' : 'story of origin'}</span>
                        </h2>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                            {language === 'ar'
                                ? 'من سوريا والمكسيك والبرازيل ومدغشقر ومصر — نختار المصدر قبل أن نختار المنتج.'
                                : 'From Syria, Mexico, Brazil, Madagascar and Egypt — we choose the origin before we choose the product.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[200px]">
                        {galleryProducts.map((product, i) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: (i % 4) * 0.08 }}
                                className={cn('h-full', TALL_INDEXES.has(i) && 'row-span-2')}
                            >
                                <Link href="/spice-journey" className="block h-full">
                                    <InteractivePhoto
                                        src={`/shop/${product.slug}.jpg`}
                                        alt={product.name[language]}
                                        caption={product.name[language]}
                                        eyebrow={product.origin?.[language]}
                                        className="h-full aspect-auto"
                                        rounded="rounded-2xl md:rounded-[2rem]"
                                    />
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/spice-journey"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-card border border-border font-black hover:border-primary/30 hover:shadow-xl transition-all"
                        >
                            {language === 'ar' ? 'اقرأ رحلة البهارات كاملة' : 'Read the full spice journey'}
                            <ArrowRight size={18} className="rtl:rotate-0 ltr:rotate-180" />
                        </Link>
                    </div>
                </section>

                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 md:mt-24 lg:mt-32 p-8 md:p-12 lg:p-24 rounded-2xl md:rounded-[4rem] bg-card border border-border shadow-3xl text-center relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl lg:text-6xl font-black mb-6 md:mb-8 tracking-tight">
                            {i18n.language === 'ar' ? 'هل أنت مستعد لنكون جزءاً من قصتك؟' : 'Ready to be part of your story?'}
                        </h2>
                        <p className="text-lg md:text-xl text-muted-foreground mb-10 md:mb-12 font-medium">
                            {i18n.language === 'ar'
                                ? 'نحن هنا لدعمك وتوفير أفضل حلول التوريد الغذائي لشركتك أو مؤسستك. تواصل معنا اليوم لنبدأ العمل معاً.'
                                : 'We are here to support you and provide the best food supply solutions for your company or organization. Contact us today to start working together.'}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
                            <Link href="/" asChild>
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 md:px-12 py-4 md:py-5 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 flex items-center gap-3 text-lg"
                                >
                                    {t('hero.cta')}
                                    <ArrowRight className="rtl:rotate-0 ltr:rotate-180" size={20} />
                                </motion.a>
                            </Link>
                            <motion.a
                                href="https://wa.me/970599994455"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 md:px-12 py-4 md:py-5 bg-[#25D366] text-white rounded-2xl font-black shadow-xl shadow-[#25D366]/20 flex items-center gap-3 text-lg"
                            >
                                {i18n.language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
                                <Globe size={20} />
                            </motion.a>
                        </div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
};
