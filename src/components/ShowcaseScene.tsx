import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { BADGES, formatPrice, type Product } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';

interface ShowcaseSceneProps {
    product: Product;
    index: number;
    total: number;
    onAddToCart: (product: Product) => void;
    onQuickView: (product: Product) => void;
    registerRef: (el: HTMLElement | null) => void;
}

/**
 * One full-bleed "frame" in the cinematic catalogue. The image runs a slow
 * continuous Ken Burns zoom driven by scroll position (not a timer), so it
 * reads as motion-picture footage rather than a static photo with a hover
 * effect — the illusion holds even for a visitor who never touches anything.
 */
export const ShowcaseScene = ({ product, index, total, onAddToCart, onQuickView, registerRef }: ShowcaseSceneProps) => {
    const { language, t } = useLanguage();
    const reduceMotion = useReducedMotion();
    const ref = useRef<HTMLElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [1.05, 1.18, 1.3]);
    const contentY = useTransform(scrollYProgress, [0.15, 0.5], [60, 0]);
    const contentOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);
    const indexOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    const align = index % 2 === 0 ? 'items-end text-end' : 'items-start text-start';

    return (
        <section
            ref={(el) => {
                ref.current = el;
                registerRef(el);
            }}
            data-showcase-index={index}
            className="relative flex h-[92vh] min-h-[560px] w-full items-center overflow-hidden bg-black md:h-screen"
        >
            <motion.img
                src={`/shop/${product.slug}.jpg`}
                alt={product.name[language]}
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ scale: imageScale }}
                className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

            <motion.div style={{ opacity: indexOpacity }} className="pointer-events-none absolute top-8 start-8 text-sm font-black tracking-widest text-white/50 md:top-12 md:start-12">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </motion.div>

            <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 pb-16 md:px-12 md:pb-20">
                <motion.div style={{ y: contentY, opacity: contentOpacity }} className={`flex flex-col gap-5 ${align} max-w-xl`}>
                    {product.origin && (
                        <span className="w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white backdrop-blur-md">
                            {product.origin[language]}
                        </span>
                    )}
                    {product.badge && (
                        <span className="w-fit rounded-full bg-primary px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white">
                            {BADGES[product.badge][language]}
                        </span>
                    )}
                    <h2 className="text-4xl font-black leading-[1.1] text-white md:text-6xl lg:text-7xl">
                        {product.name[language]}
                    </h2>
                    <p className="text-base font-medium leading-[1.9] text-white/70 md:text-lg">
                        {product.desc[language]}
                    </p>
                    <div className="text-xl font-black text-primary md:text-2xl">
                        {formatPrice(product.price, language)}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => onAddToCart(product)}
                            className="flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
                        >
                            <ShoppingBag size={17} />
                            {t('shop.buy')}
                        </button>
                        <button
                            onClick={() => onQuickView(product)}
                            className="flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-black text-white backdrop-blur-md transition-all hover:bg-white/20"
                        >
                            <Eye size={17} />
                            {language === 'ar' ? 'التفاصيل' : 'Details'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
