import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { PRODUCTS, BADGES } from '../data/products';
import { InteractivePhoto } from './InteractivePhoto';

const STRIP_SLUGS = ['sumac', 'black-pepper', 'cloves', 'garlic-powder', 'chili-flakes', 'fe-bbq'];
const stripProducts = STRIP_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!);

export const Hero = () => {
    const { t, i18n } = useTranslation();
    const language = i18n.language === 'en' ? 'en' : 'ar';

    return (
        <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-24 md:pt-32 pb-16 md:pb-20">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 -left-1/4 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 -right-1/4 w-[300px] h-[300px] md:w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px]"
                />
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
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary text-xs font-black mb-8 border border-primary/30 backdrop-blur-md uppercase tracking-[0.2em]"
                    >
                        <ShieldCheck size={14} />
                        <span>{t('hero.badge')}</span>
                    </motion.div>

                    <h1 className="text-4xl md:text-5xl lg:text-8xl font-black leading-[1.05] mb-6 text-balance">
                        <span className="text-foreground">{t('hero.title')}</span>
                        <br />
                        <span className="text-primary">{t('hero.subtitle')}</span>
                    </h1>

                    <p className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-xl leading-relaxed font-medium">
                        {t('hero.desc')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <motion.button
                            whileHover={{ scale: 1.03, y: -3 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 md:px-10 py-4 md:py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 flex items-center gap-3 text-lg group w-full sm:w-auto justify-center text-center"
                        >
                            <span>{t('hero.cta')}</span>
                            <ArrowLeft size={20} className="rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-[-5px] transition-transform" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-5 glass border border-border rounded-2xl font-black flex items-center gap-2 text-lg w-full sm:w-auto justify-center text-center"
                        >
                            {t('problem.cta')}
                        </motion.button>
                    </div>

                    <div className="mt-16 flex items-center gap-8 md:gap-12 border-t border-border pt-8 w-full">
                        <div className="flex-shrink-0">
                            <div className="text-3xl lg:text-4xl font-black text-primary mb-1">2018</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black">{t('hero.trust_1')}</div>
                        </div>
                        <div className="h-10 w-[1px] bg-border flex-shrink-0" />
                        <div className="flex-shrink-0">
                            <div className="text-3xl lg:text-4xl font-black text-primary mb-1">+150</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black">{t('hero.trust_2')}</div>
                        </div>
                        <div className="h-10 w-[1px] bg-border flex-shrink-0" />
                        <div className="flex-shrink-0">
                            <div className="text-3xl lg:text-4xl font-black text-primary mb-1">100%</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black">{t('hero.trust_3')}</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative order-1 lg:order-2 px-4 md:px-0"
                >
                    <div className="relative z-10 w-full aspect-[4/3] rounded-2xl md:rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border border-white/10">
                        <img
                            src="/photos/spice-market.jpg"
                            alt={language === 'ar' ? 'سوق بهارات شرق أوسطي' : 'Middle Eastern spice market'}
                            loading="eager"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden p-2.5 ring-1 ring-black/5">
                            <img src="/logo.jpeg" alt="VitaXport" className="w-full h-full object-contain" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Real product strip — interactive teaser into the catalogue */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative z-10 mt-16 md:mt-24 w-full max-w-7xl mx-auto px-6"
            >
                <div className="flex items-center justify-between mb-6 px-1">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
                        {language === 'ar' ? 'من كتالوجنا' : 'From our catalogue'}
                    </span>
                    <Link href="/showcase" className="text-sm font-black text-primary hover:underline">
                        {language === 'ar' ? 'شاهد المعرض ←' : 'View Showcase →'}
                    </Link>
                </div>
                <div className="flex gap-4 md:gap-5 overflow-x-auto pb-3 no-scrollbar snap-x snap-mandatory">
                    {stripProducts.map((product) => (
                        <Link
                            key={product.id}
                            href="/showcase"
                            className="shrink-0 w-[150px] md:w-[190px] snap-start"
                        >
                            <InteractivePhoto
                                src={`/shop/${product.slug}.jpg`}
                                alt={product.name[language]}
                                caption={product.name[language]}
                                eyebrow={product.badge ? BADGES[product.badge][language] : undefined}
                                className="aspect-[3/4]"
                                rounded="rounded-[1.5rem]"
                            />
                        </Link>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};
