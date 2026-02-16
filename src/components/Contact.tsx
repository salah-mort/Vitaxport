import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Mail, Phone, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

export const Contact = () => {
    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 5000);
        }, 2000);
    };

    return (
        <section id="contact" className="py-32 px-6 bg-muted/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,var(--color-primary)/10,transparent_40%)]" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="text-start">
                        <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tight">
                            {t('contact.title')} <br />
                            <span className="text-primary italic">{t('contact.highlight')}</span>
                        </h2>
                        <p className="text-xl text-muted-foreground mb-12 max-w-lg leading-relaxed font-medium">
                            {t('contact.desc')}
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: <MapPin className="text-primary" />, title: t('contact.info.offices'), desc: t('contact.info.offices_desc'), href: null },
                                { icon: <Mail className="text-primary" />, title: t('contact.info.email'), desc: 'info@vitaxport.com', href: 'mailto:info@vitaxport.com' },
                                { icon: <Phone className="text-primary" />, title: t('contact.info.phone'), desc: '+970 59 999 4455', href: 'tel:+970599994455' },
                                { icon: <MessageCircle className="text-[#25D366]" />, title: t('contact.info.whatsapp'), desc: '+970 59 999 4455', href: 'https://wa.me/970599994455' }
                            ].map((item, i) => (
                                <motion.a
                                    href={item.href || '#'}
                                    target={item.href?.startsWith('http') ? '_blank' : undefined}
                                    rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={i}
                                    className={cn(
                                        "flex items-center gap-6 group transition-all",
                                        item.href ? "cursor-pointer" : "cursor-default"
                                    )}
                                >
                                    <div className="w-14 h-14 bg-background rounded-2xl flex items-center justify-center shadow-lg border border-border group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        {item.icon}
                                    </div>
                                    <div className="text-start">
                                        <div className="text-sm font-black opacity-40 uppercase tracking-widest mb-1">{item.title}</div>
                                        <div className="text-lg font-bold">{item.desc}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="glass-dark p-10 lg:p-14 rounded-[4rem] border border-border shadow-3xl text-start relative overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            {isSuccess ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="py-20 text-center"
                                >
                                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-primary/20">
                                        <CheckCircle2 size={48} className="text-primary" />
                                    </div>
                                    <h3 className="text-3xl font-black mb-4">{t('contact.success_title') || (t('i18n.language') === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent Successfully!')}</h3>
                                    <p className="text-muted-foreground font-medium">{t('contact.success_desc') || (t('i18n.language') === 'ar' ? 'سنقوم بالرد عليك في أقرب وقت ممكن.' : 'We will get back to you as soon as possible.')}</p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="space-y-6"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest opacity-60 mx-4">{t('contact.form.name')}</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder={t('contact.form.name_placeholder')}
                                            className="w-full p-5 rounded-2xl bg-background/50 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest opacity-60 mx-4">{t('contact.form.email')}</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder={t('contact.form.email_placeholder')}
                                            className="w-full p-5 rounded-2xl bg-background/50 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest opacity-60 mx-4">{t('contact.form.message')}</label>
                                        <textarea
                                            required
                                            placeholder={t('contact.form.message_placeholder')}
                                            rows={4}
                                            className="w-full p-5 rounded-2xl bg-background/50 border border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all font-medium text-lg resize-none"
                                        ></textarea>
                                    </div>
                                    <motion.button
                                        disabled={isSubmitting}
                                        whileHover={isSubmitting ? {} : { scale: 1.02, y: -2 }}
                                        whileTap={isSubmitting ? {} : { scale: 0.98 }}
                                        className={cn(
                                            "w-full py-6 rounded-3xl font-black text-xl shadow-2xl flex items-center justify-center gap-3 group transition-all duration-300",
                                            isSubmitting ? "bg-muted text-muted-foreground" : "bg-primary text-white shadow-primary/40"
                                        )}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 size={24} className="animate-spin" />
                                                <span>...</span>
                                            </>
                                        ) : (
                                            <>
                                                {t('contact.form.submit')}
                                                <Send size={20} className="rtl:rotate-0 ltr:rotate-180 group-hover:translate-x-[-5px] group-hover:-translate-y-1 transition-transform" />
                                            </>
                                        )}
                                    </motion.button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

