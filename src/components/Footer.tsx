import { motion } from 'framer-motion';
import { Mail, MapPin, Facebook, Instagram, Heart, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
    const { t, i18n } = useTranslation();

    return (
        <footer className="bg-card pt-16 md:pt-20 lg:pt-32 pb-16 px-6 relative overflow-hidden border-t border-border">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-secondary/5 blur-[100px] rounded-full -translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-4 gap-10 md:gap-16 lg:gap-20 mb-16 md:mb-24">
                    <div className="lg:col-span-2 text-start">
                        <div className="flex items-center gap-4 mb-10 group cursor-pointer w-fit">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-500 relative bg-white/10 p-2">
                                <img
                                    src="/logo.jpeg"
                                    alt="VitaXport"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain drop-shadow-sm"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-black italic tracking-tighter bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent leading-none">VitaXport</span>
                                <span className="text-[10px] uppercase font-black tracking-[0.3em] opacity-40">
                                    {i18n.language === 'ar' ? 'فيتاكسبورت' : 'EXPORT GROUP'}
                                </span>
                            </div>
                        </div>
                        <p className="text-muted-foreground max-w-sm leading-relaxed mb-12 text-xl font-medium border-s-4 border-primary/20 ps-6">
                            {t('footer.about')}
                        </p>
                        <div className="flex gap-4">
                            {[
                                { Icon: Facebook, href: 'https://www.facebook.com/vitaxport', color: '#1877F2', name: 'Facebook' },
                                { Icon: Instagram, href: 'https://www.instagram.com/vitaxport.ps', color: '#E4405F', name: 'Instagram' },
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center hover:text-white transition-all cursor-pointer shadow-sm hover:shadow-xl relative group overflow-hidden"
                                    title={social.name}
                                >
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                        style={{ backgroundColor: social.color }}
                                    />
                                    <social.Icon size={22} className="relative z-10 group-hover:scale-110 transition-transform" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div className="text-start">
                        <h4 className="font-black mb-10 uppercase tracking-[0.2em] text-[10px] text-primary/60">{t('footer.sitemap')}</h4>
                        <ul className="space-y-6 text-lg font-black">
                            <li><Link href="/" className="hover:text-primary transition-colors flex items-center gap-3 group">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                                {t('nav.home')}
                            </Link></li>
                            <li><Link href="/story" className="hover:text-primary transition-colors flex items-center gap-3 group">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                                {t('nav.story')}
                            </Link></li>
                            <li><Link href="/shop" className="hover:text-primary transition-colors flex items-center gap-3 group">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                                {t('nav.shop')}
                            </Link></li>
                            <li><Link href="/showcase" className="hover:text-primary transition-colors flex items-center gap-3 group">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                                {t('nav.showcase')}
                            </Link></li>
                            <li><Link href="/spice-journey" className="hover:text-primary transition-colors flex items-center gap-3 group">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                                {t('nav.spice-journey')}
                            </Link></li>
                        </ul>
                    </div>

                    <div className="text-start">
                        <h4 className="font-black mb-10 uppercase tracking-[0.2em] text-[10px] text-primary/60">{t('footer.direct')}</h4>
                        <ul className="space-y-8 text-lg font-black">
                            <li className="flex items-center gap-5 group cursor-pointer hover:text-primary transition-colors">
                                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 border border-transparent group-hover:border-primary/20 transition-all">
                                    <Mail size={20} />
                                </div>
                                <span className="font-bold tracking-tight">info@vitaxport.com</span>
                            </li>
                            <li className="flex items-center gap-5 group cursor-pointer hover:text-primary transition-colors">
                                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 border border-transparent group-hover:border-primary/20 transition-all">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <div className="text-[10px] uppercase font-black opacity-40 mb-1">{t('footer.offices')}</div>
                                    <span className="font-bold">{t('footer.location')}</span>
                                </div>
                            </li>
                            <li className="flex items-center gap-5 group cursor-pointer hover:text-primary transition-colors">
                                <a href="https://wa.me/970599994455" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-[#25D366]/5 flex items-center justify-center group-hover:bg-[#25D366]/10 border border-transparent group-hover:border-[#25D366]/20 transition-all">
                                        <MessageCircle size={20} className="text-[#25D366]" />
                                    </div>
                                    <span className="font-bold tracking-tight">+970 59 999 4455</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-sm font-black opacity-40 uppercase tracking-widest flex items-center gap-2">
                        <span>© ٢٠٢٦ Proco Tech.</span>
                        <span className="hidden md:inline">{t('footer.rights')}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-black opacity-40 italic group cursor-default">
                        {t('footer.made')} <Heart size={14} className="text-primary group-hover:fill-primary group-hover:scale-125 transition-all inline-block mx-1" /> {t('footer.in')}
                    </div>
                </div>
            </div>
        </footer>
    );
};

