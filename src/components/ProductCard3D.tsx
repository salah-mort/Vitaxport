import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { BADGES, formatPrice, type Product } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductCard3DProps {
    product: Product;
    index: number;
    onQuickView: (product: Product) => void;
    onAddToCart: (product: Product) => void;
}

/** How far the card tilts, in degrees, at the very edge of the card. */
const MAX_TILT = 11;

export const ProductCard3D = ({ product, index, onQuickView, onAddToCart }: ProductCard3DProps) => {
    const { language, t } = useLanguage();
    const reduceMotion = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const [isPointerInside, setIsPointerInside] = useState(false);

    // -1..1 across each axis, driven by the pointer
    const px = useMotionValue(0);
    const py = useMotionValue(0);

    const spring = { stiffness: 260, damping: 24, mass: 0.6 };
    const rotateX = useSpring(useTransform(py, [-1, 1], [MAX_TILT, -MAX_TILT]), spring);
    const rotateY = useSpring(useTransform(px, [-1, 1], [-MAX_TILT, MAX_TILT]), spring);

    // Specular highlight tracks the pointer across the card face.
    const glareX = useTransform(px, [-1, 1], [0, 100]);
    const glareY = useTransform(py, [-1, 1], [0, 100]);
    const glare = useTransform(
        [glareX, glareY],
        ([x, y]: number[]) =>
            `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.30), rgba(255,255,255,0) 55%)`
    );

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (reduceMotion || e.pointerType === 'touch') return;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        px.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
        py.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const resetTilt = () => {
        setIsPointerInside(false);
        px.set(0);
        py.set(0);
    };

    const name = product.name[language];
    const badge = product.badge ? BADGES[product.badge][language] : null;
    const origin = product.origin?.[language];

    return (
        <div style={{ perspective: 1200 }} className="group/card h-full">
            <motion.div
                ref={ref}
                onPointerMove={handlePointerMove}
                onPointerEnter={() => setIsPointerInside(true)}
                onPointerLeave={resetTilt}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative flex h-full flex-col rounded-[2rem] bg-card border border-border/70 shadow-[0_2px_10px_-4px_rgb(0_0_0/0.15)] hover:shadow-[0_36px_60px_-24px_rgb(0_0_0/0.28)] transition-shadow duration-500 will-change-transform"
            >
                {/* Media plate — lifted toward the viewer so it separates from the card */}
                <div
                    style={{ transform: 'translateZ(38px)', transformStyle: 'preserve-3d' }}
                    className="relative m-3 mb-0 aspect-square shrink-0 overflow-hidden rounded-[1.5rem] bg-muted"
                >
                    <img
                        src={`/shop/${product.slug}.jpg`}
                        alt={name}
                        width={900}
                        height={900}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-[1.06]"
                    />

                    {badge && (
                        <div
                            style={{ transform: 'translateZ(30px)' }}
                            className="absolute top-4 end-4 rounded-full bg-background/90 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest shadow-lg backdrop-blur-md"
                        >
                            {badge}
                        </div>
                    )}

                    {origin && (
                        <div
                            style={{ transform: 'translateZ(30px)' }}
                            className="absolute bottom-4 start-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[10px] font-black tracking-wide text-white shadow-lg backdrop-blur-md"
                        >
                            {origin}
                        </div>
                    )}

                    {/* Specular sheen; only painted while the pointer is over the card */}
                    <motion.div
                        aria-hidden
                        style={{
                            opacity: isPointerInside && !reduceMotion ? 1 : 0,
                            background: glare,
                        }}
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-soft-light"
                    />
                </div>

                {/* Copy */}
                <div style={{ transform: 'translateZ(26px)' }} className="flex flex-1 flex-col p-6 text-start">
                    <button
                        onClick={() => onQuickView(product)}
                        className="group/title flex w-full items-start justify-between gap-3 text-start"
                    >
                        <h3 className="text-xl font-black leading-[1.45] tracking-normal transition-colors group-hover/title:text-primary">
                            {name}
                        </h3>
                        <ArrowUpRight
                            size={18}
                            className="mt-1 shrink-0 text-muted-foreground transition-all group-hover/title:text-primary group-hover/title:-translate-y-0.5 rtl:-scale-x-100"
                        />
                    </button>

                    <p className="mt-3 mb-5 line-clamp-2 text-sm font-medium leading-[1.9] text-muted-foreground">
                        {product.desc[language]}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-5">
                        <span className="text-sm font-black text-primary">{formatPrice(product.price, language)}</span>
                        <button
                            onClick={() => onAddToCart(product)}
                            aria-label={`${t('shop.buy')} — ${name}`}
                            className={cn(
                                'flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-black text-white',
                                'shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95'
                            )}
                        >
                            <ShoppingBag size={15} />
                            {t('shop.buy')}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
