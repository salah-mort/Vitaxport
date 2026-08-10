import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Film, ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryKey, type Product } from '../data/products';
import { ShowcaseScene } from '../components/ShowcaseScene';
import { QuickViewModal } from '../components/QuickViewModal';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

export const Showcase = () => {
    const { language, t } = useLanguage();
    const { addToCart, setIsCartOpen } = useCart();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const sceneRefs = useRef<Map<number, HTMLElement>>(new Map());

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) {
                    const idx = Number((visible.target as HTMLElement).dataset.showcaseIndex);
                    if (!Number.isNaN(idx)) setActiveIndex(idx);
                }
            },
            { threshold: [0.5] }
        );
        sceneRefs.current.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const handleAddToCart = (product: Product) => {
        addToCart({ id: product.id, slug: product.slug, image: `/shop/${product.slug}.jpg` });
        setIsCartOpen(true);
    };

    const jumpToCategory = (key: CategoryKey) => {
        const firstIndex = PRODUCTS.findIndex((p) => p.category === key);
        const el = sceneRefs.current.get(firstIndex);
        el?.scrollIntoView({ behavior: 'smooth' });
    };

    const activeProduct = PRODUCTS[activeIndex];

    return (
        <div className="relative bg-black">
            {/* Intro frame */}
            <div className="relative flex h-[70vh] min-h-[480px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-black px-6 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-primary)/15,transparent_60%)]" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 max-w-2xl"
                >
                    <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-primary">
                        <Film size={13} />
                        {language === 'ar' ? 'المعرض السينمائي' : 'Cinematic Showcase'}
                    </div>
                    <h1 className="mb-6 text-4xl font-black leading-[1.1] tracking-tight md:text-6xl">
                        {language === 'ar' ? '20 صنفاً،' : '20 items,'}{' '}
                        <span className="text-primary italic">{language === 'ar' ? 'مشهد مشهد' : 'scene by scene'}</span>
                    </h1>
                    <p className="mb-10 text-lg font-medium text-muted-foreground">
                        {language === 'ar'
                            ? 'مرر للأسفل لتتنقل بين كامل كتالوج فيتاكسبورت — كل منتج يأخذ الشاشة كاملة قبل أن يفسح المجال للتالي.'
                            : 'Scroll to move through the whole VitaXport catalogue — every product takes the full screen before making way for the next.'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {CATEGORIES.map((c) => (
                            <button
                                key={c.key}
                                onClick={() => jumpToCategory(c.key)}
                                className="rounded-xl border-2 border-border bg-card px-5 py-2.5 text-xs font-black text-muted-foreground transition-all hover:border-primary/40 hover:text-foreground"
                            >
                                {c.label[language]}
                            </button>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Fixed progress readout */}
            <div className="pointer-events-none fixed inset-x-0 top-20 z-30 flex justify-center md:top-24">
                <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-black/50 px-5 py-2.5 text-white shadow-2xl backdrop-blur-xl">
                    <span className="text-xs font-black tabular-nums text-primary">
                        {String(activeIndex + 1).padStart(2, '0')}/{String(PRODUCTS.length).padStart(2, '0')}
                    </span>
                    <span className="hidden max-w-[160px] truncate text-xs font-bold md:inline">
                        {activeProduct?.name[language]}
                    </span>
                </div>
            </div>

            {/* Scenes */}
            {PRODUCTS.map((product, index) => (
                <ShowcaseScene
                    key={product.id}
                    product={product}
                    index={index}
                    total={PRODUCTS.length}
                    onAddToCart={handleAddToCart}
                    onQuickView={setSelectedProduct}
                    registerRef={(el) => {
                        if (el) sceneRefs.current.set(index, el);
                        else sceneRefs.current.delete(index);
                    }}
                />
            ))}

            {/* Closing frame */}
            <div className="relative flex min-h-[70vh] w-full flex-col items-center justify-center gap-8 bg-black px-6 py-24 text-center text-white">
                <h2 className="max-w-xl text-3xl font-black leading-tight md:text-5xl">
                    {language === 'ar' ? 'هيك خلصنا الجولة.' : "That's the full tour."}
                </h2>
                <p className={cn('max-w-md text-white/60 font-medium')}>
                    {language === 'ar'
                        ? 'تصفح الكل بالبحث والفلاتر، أو ارجع لأي مشهد فوق.'
                        : 'Browse everything with search and filters, or scroll back up to any scene.'}
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Link
                        href="/shop"
                        className="flex items-center gap-3 rounded-2xl bg-primary px-8 py-4 font-black text-white shadow-xl shadow-primary/30"
                    >
                        {t('nav.shop')}
                        <ArrowRight size={18} className="rtl:rotate-0 ltr:rotate-180" />
                    </Link>
                    <a
                        href="https://wa.me/970599994455"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-black text-white backdrop-blur-md"
                    >
                        {language === 'ar' ? 'اطلب عبر واتساب' : 'Order on WhatsApp'}
                    </a>
                </div>
            </div>

            <QuickViewModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
                onAddToCart={handleAddToCart}
            />
        </div>
    );
};
