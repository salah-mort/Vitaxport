import { motion } from 'framer-motion';
import { Target, Users, HeartHandshake, ArrowRight, ShieldCheck, Globe, Star } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';

export const StoryPage = () => {
    const { t, i18n } = useTranslation();

    return (
        <div className="pt-40 pb-32 px-6 min-h-screen bg-background selection:bg-primary selection:text-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Navigation Back */}
                <Link href="/">
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ x: -8 }}
                        className="flex items-center gap-4 text-foreground font-black mb-20 cursor-pointer group bg-card px-8 py-4 rounded-2xl border border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all"
                    >
                        <ArrowRight className="rtl:rotate-0 ltr:rotate-180 group-hover:scale-110 transition-transform text-primary" size={22} />
                        {t('story_page.back')}
                    </motion.button>
                </Link>

                <header className="mb-32 text-start">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent font-black uppercase tracking-widest text-[10px] mb-8 border border-accent/20"
                    >
                        <ShieldCheck size={14} />
                        <span>{t('story_page.badge')}</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-9xl font-black mb-10 leading-[0.9] tracking-tighter"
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

                <section className="grid lg:grid-cols-2 gap-24 items-start border-b border-border pb-32">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-12 text-2xl md:text-3xl text-muted-foreground leading-relaxed font-medium text-start"
                    >
                        <p className="border-s-8 border-primary/20 ps-10">
                            <span className="text-foreground font-black text-5xl md:text-6xl block mb-6">{t('story_page.intro_title')}</span>
                            {t('story_page.intro_text1')}
                        </p>
                        <p className="relative">
                            {t('story_page.intro_text2')}
                        </p>
                        <div className="p-12 rounded-[4rem] bg-card border border-border relative overflow-hidden group shadow-2xl">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-accent" />
                            <Globe size={120} className="absolute -bottom-10 -right-10 text-primary/10 group-hover:scale-125 transition-transform duration-1000 rotate-12" />
                            <p className="relative z-10 text-foreground font-black italic text-4xl leading-snug">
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
                        <div className="relative rounded-[5rem] overflow-hidden border border-border shadow-3xl bg-card p-12 ring-1 ring-white/10">
                            <div className="aspect-[4/3] bg-background rounded-[4rem] flex items-center justify-center p-16 overflow-hidden relative">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 opacity-5"
                                >
                                    <Globe size={400} />
                                </motion.div>
                                <img
                                    src="/logo.jpeg"
                                    alt="Logo"
                                    className="w-4/5 h-4/5 object-contain group-hover:scale-110 transition-all duration-1000 relative z-10 scale-125"
                                    style={{ filter: 'drop-shadow(0 4px 20px rgba(16, 185, 129, 0.25))' }}
                                />
                            </div>
                        </div>
                        <motion.div
                            initial={{ rotate: 10, y: 20 }}
                            whileInView={{ rotate: -5, y: 0 }}
                            className="absolute -bottom-12 -right-12 bg-foreground text-background p-10 rounded-[3rem] shadow-3xl z-20 border border-white/10"
                        >
                            <div className="text-7xl font-black text-primary mb-2">2018</div>
                            <div className="text-xs uppercase font-black opacity-60 tracking-[0.3em] leading-none">{t('story_page.established')}</div>
                        </motion.div>
                    </motion.div>
                </section>

                <section className="py-32">
                    <div className="text-center mb-24">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-8 border border-primary/20"
                        >
                            <Star size={14} fill="currentColor" />
                            <span>{t('story_page.pillars_badge')}</span>
                        </motion.div>
                        <h2 className="text-5xl md:text-7xl font-black mb-8 italic tracking-tight">
                            {t('story_page.pillars_title_why')} <span className="text-primary underline decoration-primary/20 decoration-8 underline-offset-8">{t('story_page.pillars_title_us')}</span>
                        </h2>
                        <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">{t('story_page.pillars_desc')}</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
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
                                className="p-14 rounded-[4rem] bg-card border border-border hover:border-primary/40 transition-all group shadow-sm hover:shadow-2xl relative overflow-hidden text-start"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700">
                                    {item.icon}
                                </div>
                                <div className="p-6 bg-background rounded-3xl w-fit mb-10 shadow-lg border border-border group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    {item.icon}
                                </div>
                                <h3 className="text-3xl font-black mb-6 tracking-tight">{item.title}</h3>
                                <p className="text-muted-foreground text-lg leading-relaxed font-bold opacity-80">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 p-12 md:p-24 rounded-[4rem] bg-card border border-border shadow-3xl text-center relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">
                            {i18n.language === 'ar' ? 'هل أنت مستعد لنكون جزءاً من قصتك؟' : 'Ready to be part of your story?'}
                        </h2>
                        <p className="text-xl text-muted-foreground mb-12 font-medium">
                            {i18n.language === 'ar'
                                ? 'نحن هنا لدعمك وتوفير أفضل حلول التوريد الغذائي لشركتك أو مؤسستك. تواصل معنا اليوم لنبدأ العمل معاً.'
                                : 'We are here to support you and provide the best food supply solutions for your company or organization. Contact us today to start working together.'}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Link href="/">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-12 py-5 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 flex items-center gap-3 text-lg"
                                >
                                    {t('hero.cta_start')}
                                    <ArrowRight className="rtl:rotate-0 ltr:rotate-180" size={20} />
                                </motion.button>
                            </Link>
                            <motion.a
                                href="https://wa.me/970599994455"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-12 py-5 bg-[#25D366] text-white rounded-2xl font-black shadow-xl shadow-[#25D366]/20 flex items-center gap-3 text-lg"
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

