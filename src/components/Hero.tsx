import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Hero = () => {
    const { t } = useTranslation();

    return (
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px]"
                />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-start flex flex-col items-start md:items-start order-2 lg:order-1"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary/10 text-primary text-xs font-black mb-10 border border-primary/30 backdrop-blur-md uppercase tracking-[0.2em]"
                    >
                        <ShieldCheck size={16} />
                        <span>{t('hero.badge')}</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] mb-8 text-balance">
                        <span className="block italic opacity-40 text-2xl md:text-3xl mb-4 font-bold tracking-[0.3em] uppercase">
                            {t('hero.title_prefix')}
                        </span>
                        <span className="relative">
                            {t('hero.title_main')}
                            <br />
                            <span className="text-primary tracking-tighter drop-shadow-sm inline-flex items-center gap-4 mt-2">
                                {t('hero.title_highlight')}
                                <motion.div
                                    animate={{ width: [0, 60, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="h-2 bg-primary/20 rounded-full hidden md:block"
                                />
                            </span>
                        </span>
                    </h1>

                    <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-xl leading-relaxed font-medium border-s-4 border-primary/20 ps-6">
                        {t('hero.desc')}
                    </p>

                    <div className="flex flex-wrap gap-6 w-full md:w-auto">
                        <motion.button
                            whileHover={{ scale: 1.02, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-12 py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 flex items-center gap-3 text-lg group w-full md:w-auto justify-center"
                        >
                            {t('hero.cta_start')}
                            <ArrowLeft size={22} className="rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-[-5px] transition-transform" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: "var(--color-muted)" }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-12 py-5 glass border border-border rounded-2xl font-black flex items-center gap-3 text-lg w-full md:w-auto justify-center"
                        >
                            {t('hero.cta_services')}
                            <Globe size={22} className="opacity-60" />
                        </motion.button>
                    </div>

                    <div className="mt-20 flex items-center gap-8 md:gap-16 border-t border-border pt-10 w-full overflow-x-auto pb-4 hide-scrollbar">
                        <div className="flex-shrink-0">
                            <div className="text-4xl lg:text-5xl font-black text-primary mb-1">+150</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black italic">{t('hero.stats.points')}</div>
                        </div>
                        <div className="h-12 w-[1px] bg-border flex-shrink-0" />
                        <div className="flex-shrink-0">
                            <div className="text-4xl lg:text-5xl font-black text-primary mb-1">24/7</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black italic">{t('hero.stats.support')}</div>
                        </div>
                        <div className="h-12 w-[1px] bg-border flex-shrink-0" />
                        <div className="flex-shrink-0">
                            <div className="text-4xl lg:text-5xl font-black text-primary mb-1">100%</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black italic">{t('hero.stats.quality')}</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative order-1 lg:order-2 px-4 md:px-0"
                >
                    <div className="relative z-10 w-full aspect-square rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[1px] border-white/10 bg-gradient-to-br from-primary/20 via-background to-secondary/10 backdrop-blur-3xl flex items-center justify-center p-12 lg:p-20 group">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 border-2 border-dashed border-primary/10 rounded-full scale-110 pointer-events-none"
                        />
                        <div className="text-center group-hover:scale-110 transition-transform duration-1000">
                            <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white rounded-[3rem] flex items-center justify-center mx-auto mb-10 shadow-2xl overflow-hidden p-8 ring-1 ring-black/5 relative">
                                <img src="/logo.jpeg" alt="VitaXport" className="w-full h-full object-contain drop-shadow-md" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
                            </div>
                            <div className="space-y-4 opacity-50">
                                <div className="h-2 w-48 lg:w-72 bg-primary/20 rounded-full mx-auto" />
                                <div className="h-2 w-32 lg:w-48 bg-secondary/20 rounded-full mx-auto" />
                            </div>
                        </div>
                    </div>

                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-6 -right-6 lg:-top-12 lg:-right-12 glass p-6 rounded-[2.5rem] z-20 shadow-2xl border border-border min-w-[200px]"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center shadow-lg text-xl">📦</div>
                            <div>
                                <div className="text-sm font-black">{t('hero.status.new_shipment')}</div>
                                <div className="text-[10px] font-bold opacity-60">{t('hero.status.shipment_desc')}</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -bottom-6 -left-6 lg:-bottom-12 lg:-left-12 glass p-6 rounded-[2.5rem] z-20 shadow-2xl border border-border min-w-[200px]"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg text-xl">✅</div>
                            <div>
                                <div className="text-sm font-black">{t('hero.status.quality_check')}</div>
                                <div className="text-[10px] font-bold opacity-60">{t('hero.status.quality_desc')}</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

