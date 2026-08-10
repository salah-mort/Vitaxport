import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Shield, CheckCircle2, AlertTriangle, Clock, Building2, Truck, MessageCircle, Star, Send, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { InteractivePhoto } from './InteractivePhoto';

const STEP_SLUGS = ['cloves', 'ginger-whole', 'chili-flakes'];

export const ProblemSection = () => {
    const { t } = useTranslation();
    const items = t('problem.items', { returnObjects: true }) as { icon: string; text: string }[];

    return (
        <section id="problem" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden bg-muted/20">
            <div className="absolute inset-0 z-0">
                <img
                    src="/photos/cargo-port.jpg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-[0.07] dark:opacity-[0.1]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-muted/20 to-muted/20" />
            </div>
            <div className="max-w-5xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 text-destructive font-black uppercase tracking-widest text-[10px] mb-6 border border-destructive/20"
                    >
                        <AlertTriangle size={12} />
                        {t('problem.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
                    >
                        {t('problem.title')} <span className="text-destructive italic">{t('problem.highlight')}</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-12">
                    {items.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start gap-5 p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-destructive/30 hover:shadow-lg transition-all group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <p className="text-lg font-medium leading-relaxed pt-1">{item.text}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.03, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-10 py-5 bg-destructive text-destructive-foreground rounded-2xl font-black shadow-2xl shadow-destructive/30 flex items-center gap-3 text-lg mx-auto group"
                    >
                        <span>{t('problem.cta')}</span>
                        <ArrowLeft size={20} className="rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-[-5px] transition-transform" />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export const SolutionSection = () => {
    const { t } = useTranslation();
    const steps = t('solution.steps', { returnObjects: true }) as { num: string; title: string; desc: string }[];

    return (
        <section id="solution" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-6 border border-primary/20"
                    >
                        <Shield size={12} />
                        {t('solution.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
                    >
                        {t('solution.title')} <span className="text-primary italic">{t('solution.highlight')}</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6 md:gap-10">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            className="relative group"
                        >
                            <div className="rounded-xl md:rounded-[2.5rem] bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl relative overflow-hidden">
                                <InteractivePhoto
                                    src={`/shop/${STEP_SLUGS[idx]}.jpg`}
                                    alt={step.title}
                                    className="aspect-[16/10] rounded-none border-0"
                                />
                                <div className="p-8 md:p-10 relative">
                                    <div className="text-6xl md:text-7xl font-black text-primary/10 absolute top-4 right-6 leading-none select-none">
                                        {step.num}
                                    </div>
                                    <div className="w-16 h-16 -mt-16 mb-6 rounded-2xl bg-primary text-white shadow-xl shadow-primary/30 flex items-center justify-center text-3xl relative z-10 group-hover:scale-110 transition-all duration-500">
                                        {idx === 0 ? '🌍' : idx === 1 ? '📦' : '🚚'}
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black mb-4">{step.title}</h3>
                                    <p className="text-muted-foreground text-lg leading-relaxed font-medium">{step.desc}</p>
                                </div>
                            </div>
                            {idx < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-5 text-primary/30 text-3xl transform -translate-y-1/2 z-20">
                                    ←
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/5 border border-primary/10 text-sm font-bold text-primary">
                        <CheckCircle2 size={16} />
                        {t('solution.note')}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const BENEFIT_ICON_IMAGES = ['/icons/speed.jpg', '/icons/quality.jpg', '/icons/variety.jpg'];

export const BenefitsSection = () => {
    const { t } = useTranslation();
    const items = t('benefits.items', { returnObjects: true }) as { icon: string; title: string; desc: string }[];

    return (
        <section id="benefits" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-black uppercase tracking-widest text-[10px] mb-6 border border-secondary/20"
                    >
                        <Star size={12} fill="currentColor" />
                        {t('benefits.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
                    >
                        {t('benefits.title')}
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {items.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="p-6 md:p-8 lg:p-12 rounded-2xl md:rounded-[3rem] bg-card border border-border text-center group cursor-default relative overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right" />
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-[2rem] overflow-hidden mx-auto mb-6 md:mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                                <img src={BENEFIT_ICON_IMAGES[idx]} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-2xl font-black mb-4 group-hover:text-secondary transition-colors">{item.title}</h3>
                            <p className="text-muted-foreground font-medium leading-relaxed text-lg">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const PLAN_ICON_IMAGES: (string | null)[] = ['/icons/chat.jpg', '/icons/inquiry.jpg', null];

export const PlanSection = () => {
    const { t } = useTranslation();
    const steps = t('plan.steps', { returnObjects: true }) as { icon: string; title: string; desc: string }[];

    return (
        <section id="plan" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-6 border border-primary/20"
                    >
                        <Truck size={12} />
                        {t('plan.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
                    >
                        {t('plan.title')} <span className="text-primary italic">{t('plan.highlight')}</span>
                    </motion.h2>
                </div>

                <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-6 md:gap-4 max-w-4xl mx-auto">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex md:flex-col items-center gap-5 md:gap-6 md:text-center flex-1 w-full"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl flex-shrink-0 overflow-hidden shadow-lg">
                                {PLAN_ICON_IMAGES[idx] ? (
                                    <img src={PLAN_ICON_IMAGES[idx]!} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                ) : (
                                    step.icon
                                )}
                            </div>
                            <div className="md:text-center text-start">
                                <div className="text-sm font-black text-primary uppercase tracking-wider mb-1">0{idx + 1}</div>
                                <h3 className="text-xl font-black mb-1">{step.title}</h3>
                                <p className="text-muted-foreground text-base font-medium">{step.desc}</p>
                            </div>
                            {idx < steps.length - 1 && (
                                <div className="hidden md:block text-primary/20 text-4xl flex-shrink-0">→</div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <motion.button
                        whileHover={{ scale: 1.03, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-8 md:px-12 py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 flex items-center gap-3 text-lg mx-auto group"
                    >
                        <span>{t('plan.cta')}</span>
                        <ArrowLeft size={20} className="rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-[-5px] transition-transform" />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export const ComparisonSection = () => {
    const { t } = useTranslation();
    const rows = t('comparison.rows', { returnObjects: true }) as { label: string; us: boolean; them: boolean }[];

    return (
        <section id="comparison" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden bg-muted/30">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-black uppercase tracking-widest text-[10px] mb-6 border border-secondary/20"
                    >
                        <Building2 size={12} />
                        {t('comparison.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
                    >
                        {t('comparison.title')} <br className="md:hidden" />
                        <span className="text-secondary italic">{t('comparison.highlight')}</span>
                    </motion.h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-card rounded-2xl md:rounded-[3rem] border border-border overflow-hidden shadow-lg"
                >
                    <div className="hidden md:grid grid-cols-3 gap-0">
                        <div className="p-6 md:p-8 font-black text-lg border-b border-border bg-muted/50" />
                        <div className="p-6 md:p-8 font-black text-lg text-center border-b border-border bg-primary/5 text-primary">VitaXport</div>
                        <div className="p-6 md:p-8 font-black text-lg text-center border-b border-border bg-muted/50 text-muted-foreground">DIY / غير موثوق</div>
                    </div>

                    {rows.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-0">
                            <div className={cn(
                                "p-5 md:p-7 font-bold text-base md:text-lg border-b border-border/50 flex items-center justify-between md:justify-start",
                                idx === rows.length - 1 && "border-b-0"
                            )}>
                                <span>{row.label}</span>
                                <span className="flex md:hidden items-center gap-2">
                                    <span className="w-7 h-7 rounded-md bg-primary/10 text-primary flex items-center justify-center text-xs">✓</span>
                                    <span className="w-7 h-7 rounded-md bg-destructive/10 text-destructive flex items-center justify-center text-xs">✕</span>
                                </span>
                            </div>
                            <div className={cn(
                                "hidden md:flex p-5 md:p-7 items-center justify-center border-b border-border/50 text-2xl",
                                idx === rows.length - 1 && "border-b-0"
                            )}>
                                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">✓</span>
                            </div>
                            <div className={cn(
                                "hidden md:flex p-5 md:p-7 items-center justify-center border-b border-border/50 text-2xl text-muted-foreground",
                                idx === rows.length - 1 && "border-b-0"
                            )}>
                                <span className="w-10 h-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">✕</span>
                            </div>
                        </div>
                    ))}
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-10 text-xl font-bold text-muted-foreground"
                >
                    {t('comparison.footer')}
                </motion.p>
            </div>
        </section>
    );
};

export const UrgencySection = () => {
    const { t } = useTranslation();
    const reasons = t('urgency.reasons', { returnObjects: true }) as string[];

    return (
        <section id="urgency" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-destructive/5 to-transparent pointer-events-none" />
            <div className="max-w-5xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 text-destructive font-black uppercase tracking-widest text-[10px] mb-6 border border-destructive/20"
                    >
                        <Clock size={12} />
                        {t('urgency.badge')}
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
                    >
                        {t('urgency.title')} <span className="text-destructive italic">{t('urgency.highlight')}</span>
                    </motion.h2>
                </div>

                <div className="max-w-3xl mx-auto space-y-5 mb-14">
                    {reasons.map((reason, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start gap-5 p-6 md:p-7 rounded-2xl bg-card border border-destructive/10 hover:border-destructive/30 transition-all"
                        >
                            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive font-black flex-shrink-0 text-lg">
                                {idx + 1}
                            </div>
                            <p className="text-lg md:text-xl font-medium leading-relaxed pt-1">{reason}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.03, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => window.open('https://wa.me/970599994455', '_blank')}
                        className="px-8 md:px-12 py-5 bg-destructive text-destructive-foreground rounded-2xl font-black shadow-2xl shadow-destructive/30 flex items-center gap-3 text-lg mx-auto group"
                    >
                        <MessageCircle size={22} />
                        <span>{t('urgency.cta')}</span>
                    </motion.button>
                    <p className="text-muted-foreground text-sm font-medium mt-4">{t('urgency.cta_sub')}</p>
                </motion.div>
            </div>
        </section>
    );
};

export const FinalCTA = () => {
    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const message = [
            `${t('contact.form.name')}: ${formData.name}`,
            `${t('contact.form.email')}: ${formData.email}`,
            `${t('contact.form.message')}: ${formData.message}`,
        ].join('\n');

        const whatsappUrl = `https://wa.me/970599994455?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setIsSuccess(false), 5000);
        }, 800);
    };

    return (
        <section id="contact" className="py-14 md:py-20 lg:py-32 px-6 relative overflow-hidden bg-gradient-to-b from-primary/5 to-primary/10">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-6 border border-primary/20"
                >
                    <MessageCircle size={12} />
                    {t('final_cta.badge')}
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
                >
                    {t('final_cta.title')}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-medium leading-relaxed"
                >
                    {t('final_cta.desc')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/5 border border-primary/10 text-sm font-bold text-primary mb-12"
                >
                    <Shield size={16} />
                    {t('final_cta.guarantee')}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
                >
                    <motion.a
                        whileHover={{ scale: 1.03, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        href="https://wa.me/970599994455"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-10 py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 flex items-center gap-3 text-lg group justify-center"
                    >
                        <MessageCircle size={22} />
                        <span>{t('final_cta.cta_whatsapp')}</span>
                        <ArrowLeft size={20} className="rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-[-5px] transition-transform" />
                    </motion.a>
                    <motion.button
                        whileHover={{ scale: 1.03, y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                            document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-10 py-5 glass border border-border rounded-2xl font-black flex items-center gap-3 text-lg group justify-center"
                    >
                        <span>{t('final_cta.cta_form')}</span>
                    </motion.button>
                </motion.div>

                <motion.div
                    id="contact-form"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-lg mx-auto glass-dark p-8 md:p-10 rounded-xl md:rounded-[2.5rem] border border-border text-start"
                >
                    <AnimatePresence mode="wait">
                        {isSuccess ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="py-16 text-center"
                            >
                                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                                    <CheckCircle2 size={40} className="text-primary" />
                                </div>
                                <h3 className="text-2xl font-black mb-2">{t('contact.success_title')}</h3>
                                <p className="text-muted-foreground font-medium">{t('contact.success_desc')}</p>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-5"
                                onSubmit={handleSubmit}
                            >
                                <div className="space-y-1.5">
                                    <label htmlFor="finalcta-name" className="text-[10px] font-black uppercase tracking-widest opacity-60 mx-3">{t('contact.form.name')}</label>
                                    <input
                                        id="finalcta-name"
                                        name="name"
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder={t('contact.form.name_placeholder')}
                                        className="w-full p-4 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-base"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="finalcta-email" className="text-[10px] font-black uppercase tracking-widest opacity-60 mx-3">{t('contact.form.email')}</label>
                                    <input
                                        id="finalcta-email"
                                        name="email"
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder={t('contact.form.email_placeholder')}
                                        className="w-full p-4 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-base"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="finalcta-message" className="text-[10px] font-black uppercase tracking-widest opacity-60 mx-3">{t('contact.form.message')}</label>
                                    <textarea
                                        id="finalcta-message"
                                        name="message"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder={t('contact.form.message_placeholder')}
                                        rows={3}
                                        className="w-full p-4 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-base resize-none"
                                    />
                                </div>
                                <motion.button
                                    disabled={isSubmitting}
                                    whileHover={isSubmitting ? {} : { scale: 1.02 }}
                                    whileTap={isSubmitting ? {} : { scale: 0.98 }}
                                    className={cn(
                                        "w-full py-4 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-3 transition-all duration-300",
                                        isSubmitting ? "bg-muted text-muted-foreground" : "bg-primary text-white shadow-primary/30"
                                    )}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            <span>...</span>
                                        </>
                                    ) : (
                                        <>
                                            {t('contact.form.submit')}
                                            <Send size={18} />
                                        </>
                                    )}
                                </motion.button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-8 text-muted-foreground font-medium"
                >
                    {t('final_cta.phone')} — {t('contact.info.whatsapp')}
                </motion.p>
            </div>
        </section>
    );
};

export const Services = () => {
    return null;
};
