import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronRight, Filter, Search, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../contexts/CartContext';
import { QuickViewModal } from '../components/QuickViewModal';

export const Shop = () => {
    const { t, i18n } = useTranslation();
    const { addToCart, setIsCartOpen } = useCart();
    const categories = t('shop.categories', { returnObjects: true }) as string[];
    const transProducts = t('shop.products', { returnObjects: true }) as any[];

    // Merge product data with translations
    const products = [
        { id: 1, price: '15.99 $', image: '/shop/oil.avif', color: 'primary' },
        { id: 2, price: '12.50 $', image: '/shop/tammer.webp', color: 'secondary' },
        { id: 3, price: '3.45 $', image: '/shop/fola.webp', color: 'accent' },
        { id: 4, price: '2.90 $', image: '/shop/homase.png', color: 'primary' },
        { id: 5, price: '5.00 $', image: '/shop/zatar.jpg', color: 'secondary' }
    ].map((p, i) => ({ ...p, ...transProducts[i] }));

    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const [searchQuery, setSearchQuery] = useState('');
    const [showToast, setShowToast] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    const handleAddToCart = (product: any) => {
        addToCart(product);
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
            setIsCartOpen(true);
        }, 800);
    };

    const filteredProducts = products.filter(p => {
        const matchesCategory = activeCategory === categories[0] || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="pt-24 md:pt-32 lg:pt-40 pb-16 md:pb-20 lg:pb-32 px-6 min-h-screen bg-background transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row items-end justify-between mb-10 md:mb-16 lg:mb-20 gap-12">
                    <div className="max-w-2xl text-start">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] mb-6 border border-primary/20"
                        >
                            <Sparkles size={12} fill="currentColor" />
                            {i18n.language === 'ar' ? 'المنتجات المميزة' : 'Featured Products'}
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-6xl lg:text-8xl font-black tracking-tight leading-none mb-6"
                        >
                            {t('shop.title').split(' ')[0]} <span className="text-primary italic">{t('shop.title').split(' ').slice(1).join(' ')}</span>
                        </motion.h1>
                        <p className="text-xl text-muted-foreground font-medium border-s-4 border-primary/20 ps-6">
                            {t('shop.desc')}
                        </p>
                    </div>

                    <div className="relative group w-full lg:w-[400px]">
                        <Search className="absolute ltr:right-6 rtl:left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={22} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t('shop.search')}
                            className="w-full ltr:pl-8 ltr:pr-16 rtl:pr-8 rtl:pl-16 py-6 rounded-[2rem] bg-card border border-border focus:border-primary/30 focus:ring-4 focus:ring-primary/5 outline-none transition-all font-bold text-lg shadow-sm"
                        />
                    </div>
                </div>

                {/* Filters & Categories */}
                <div className="flex flex-wrap items-center gap-4 mb-10 md:mb-16 lg:mb-20">
                    <div className="flex items-center gap-3 px-6 py-4 bg-foreground text-background rounded-2xl shrink-0 shadow-xl">
                        <Filter size={20} />
                        <span className="text-sm font-black tracking-tight">{t('shop.filter')}</span>
                    </div>
                    <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-8 py-4 rounded-2xl text-sm font-black transition-all shrink-0 border-2",
                                    activeCategory === cat
                                        ? "bg-primary border-primary text-white shadow-2xl shadow-primary/30 scale-105"
                                        : "bg-card border-border hover:border-primary/30 text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 md:gap-14"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, idx) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: idx * 0.05 }}
                                whileHover={{ y: -15 }}
                                className="group relative text-start"
                            >
                                <div className="relative aspect-[4/5] rounded-2xl md:rounded-[3.5rem] overflow-hidden bg-card border border-border mb-8 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    {product.badge && (
                                        <div className="absolute top-8 ltr:right-8 rtl:left-8 px-5 py-2 bg-background/90 backdrop-blur-xl rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl border border-white/10">
                                            {product.badge}
                                        </div>
                                    )}

                                    <div className="absolute inset-x-8 bottom-8 translate-y-20 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleAddToCart(product)}
                                            className="w-full py-5 bg-white text-black rounded-[2rem] font-black flex items-center justify-center gap-3 shadow-3xl"
                                        >
                                            {t('shop.buy')}
                                            <ShoppingBag size={20} />
                                        </motion.button>
                                    </div>
                                </div>

                                <div className="px-6 cursor-pointer" onClick={() => setSelectedProduct(product)}>
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            product.color === 'primary' ? "bg-primary" :
                                                product.color === 'secondary' ? "bg-secondary" : "bg-accent"
                                        )} />
                                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{product.category}</span>
                                    </div>
                                    <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors tracking-tight">{product.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <div className="text-3xl font-black text-primary/80 tracking-tighter ltr:font-sans">{product.price}</div>
                                        <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all cursor-pointer">
                                            <ChevronRight size={20} className="rtl:rotate-180" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16 md:py-24 lg:py-40 bg-card rounded-2xl md:rounded-[4rem] border-2 border-dashed border-border mt-10"
                    >
                        <div className="text-8xl mb-10 animate-bounce">🏜️</div>
                        <h3 className="text-4xl font-black mb-4 tracking-tight">{t('shop.empty.title')}</h3>
                        <p className="text-xl text-muted-foreground font-medium max-w-sm mx-auto">{t('shop.empty.desc')}</p>
                        <button
                            onClick={() => { setActiveCategory(categories[0]); setSearchQuery(''); }}
                            className="mt-10 px-10 py-4 bg-primary text-white rounded-2xl font-black shadow-xl"
                        >
                            {t('shop.empty.reset')}
                        </button>
                    </motion.div>
                )}
                {/* Social Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 md:mt-24 lg:mt-32 p-8 md:p-12 lg:p-20 rounded-2xl md:rounded-[4rem] bg-foreground text-background relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-xl text-center md:text-start">
                            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-none">
                                {i18n.language === 'ar' ? 'تابعونا لتصلكم أحدث العروض!' : 'Follow us for the latest offers!'}
                            </h2>
                            <p className="text-xl opacity-60 font-medium"> @vitaxport </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-6">
                            {[
                                { name: 'Facebook', href: 'https://facebook.com/vitaxport' },
                                { name: 'Instagram', href: 'https://instagram.com/vitaxport' },
                                { name: 'Twitter', href: 'https://twitter.com/vitaxport' },
                                { name: 'LinkedIn', href: 'https://linkedin.com/company/vitaxport' }
                            ].map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-white/10 hover:bg-white text-white hover:text-black rounded-2xl font-black transition-all border border-white/10"
                                >
                                    {social.name}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Toast Notification */}
                <AnimatePresence>
                    {showToast && (
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 bg-primary text-white rounded-2xl font-black shadow-2xl flex items-center gap-3 backdrop-blur-xl border border-white/20"
                        >
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <ShoppingBag size={16} />
                            </div>
                            {i18n.language === 'ar' ? 'تمت الإضافة للسلة!' : 'Added to cart!'}
                        </motion.div>
                    )}
                </AnimatePresence>

                <QuickViewModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={handleAddToCart}
                />
            </div>
        </div>
    );
};

