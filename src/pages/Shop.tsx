import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Filter, Search, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { ProductCard3D } from '../components/ProductCard3D';
import { CATEGORIES, PRODUCTS, type CategoryKey, type Product } from '../data/products';

/** 'all' is a UI-only pseudo-category; real ones come from the catalogue. */
type Filterkey = CategoryKey | 'all';

export const Shop = () => {
    const { t, language } = useLanguage();
    const { addToCart, setIsCartOpen } = useCart();

    // Stored as a stable key, never a translated label — otherwise switching
    // language would leave the filter pointing at a string that no longer exists.
    const [activeCategory, setActiveCategory] = useState<Filterkey>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showToast, setShowToast] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const handleAddToCart = (product: Product) => {
        addToCart({ id: product.id, slug: product.slug, image: `/shop/${product.slug}.jpg` });
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
            setIsCartOpen(true);
        }, 800);
    };

    const filteredProducts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return PRODUCTS.filter((p) => {
            const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
            if (!matchesCategory) return false;
            if (!q) return true;
            // Search both languages so a customer can paste either name.
            return `${p.name.ar} ${p.name.en}`.toLowerCase().includes(q);
        });
    }, [activeCategory, searchQuery]);

    const filters: { key: Filterkey; label: string }[] = [
        { key: 'all', label: t('shop.all') },
        ...CATEGORIES.map((c) => ({ key: c.key as Filterkey, label: c.label[language] })),
    ];

    return (
        <div className="min-h-screen bg-background px-6 pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-28">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-12 flex flex-col gap-10 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl text-start">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-primary"
                        >
                            <Sparkles size={12} fill="currentColor" />
                            {PRODUCTS.length} {t('shop.count_label')}
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.08 }}
                            className="mb-6 text-4xl font-black leading-[1.35] md:text-6xl lg:text-7xl"
                        >
                            {t('shop.title')}
                        </motion.h1>
                        <p className="border-s-4 border-primary/20 ps-6 text-lg font-medium leading-[1.9] text-muted-foreground">
                            {t('shop.desc')}
                        </p>
                    </div>

                    <div className="group relative w-full lg:w-[380px]">
                        <Search
                            size={20}
                            className="pointer-events-none absolute start-5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary"
                        />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t('shop.search')}
                            aria-label={t('shop.search')}
                            className="w-full rounded-2xl border border-border bg-card py-4 pe-5 ps-14 text-base font-bold shadow-sm outline-none transition-all focus:border-primary/40 focus:ring-4 focus:ring-primary/10"
                        />
                    </div>
                </div>

                {/* Filters */}
                <div className="mb-10 flex flex-wrap items-center gap-3 lg:mb-14">
                    <div className="flex shrink-0 items-center gap-2 rounded-xl bg-foreground px-4 py-3 text-background shadow-lg">
                        <Filter size={16} />
                        <span className="text-xs font-black">{t('shop.filter')}</span>
                    </div>
                    {filters.map((f) => (
                        <button
                            key={f.key}
                            onClick={() => setActiveCategory(f.key)}
                            aria-pressed={activeCategory === f.key}
                            className={cn(
                                'shrink-0 rounded-xl border-2 px-6 py-3 text-xs font-black transition-all',
                                activeCategory === f.key
                                    ? 'border-primary bg-primary text-white shadow-lg shadow-primary/25'
                                    : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                            )}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {/*
                  * Rendered without AnimatePresence on purpose: wrapping these cards in it
                  * left filtered-out items mounted at full opacity, so the grid never
                  * actually narrowed. Correct filtering beats an exit animation.
                  */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.map((product, idx) => (
                        <motion.div
                            key={`${activeCategory}-${product.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: Math.min(idx, 7) * 0.04 }}
                            className="h-full"
                        >
                            <ProductCard3D
                                product={product}
                                index={idx}
                                onQuickView={setSelectedProduct}
                                onAddToCart={handleAddToCart}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Empty state */}
                {filteredProducts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 rounded-[2rem] border-2 border-dashed border-border bg-card py-20 text-center md:py-28"
                    >
                        <div className="mb-8 text-7xl">🏜️</div>
                        <h3 className="mb-4 text-3xl font-black leading-[1.4]">{t('shop.empty.title')}</h3>
                        <p className="mx-auto max-w-sm text-lg font-medium leading-[1.9] text-muted-foreground">
                            {t('shop.empty.desc')}
                        </p>
                        <button
                            onClick={() => {
                                setActiveCategory('all');
                                setSearchQuery('');
                            }}
                            className="mt-10 rounded-2xl bg-primary px-10 py-4 font-black text-white shadow-xl"
                        >
                            {t('shop.empty.reset')}
                        </button>
                    </motion.div>
                )}

                {/* Toast */}
                {showToast && (
                    <motion.div
                        role="status"
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="fixed bottom-10 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/20 bg-primary px-7 py-4 font-black text-white shadow-2xl"
                    >
                        <ShoppingBag size={18} />
                        {language === 'ar' ? 'تمت الإضافة للطلب!' : 'Added to your order!'}
                    </motion.div>
                )}

                <QuickViewModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={handleAddToCart}
                />
            </div>
        </div>
    );
};
