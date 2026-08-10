import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { CATEGORIES, PRODUCTS, type Product } from '../data/products';
import { InteractivePhoto } from '../components/InteractivePhoto';
import { QuickViewModal } from '../components/QuickViewModal';
import { useCart } from '../contexts/CartContext';

const CATEGORY_COPY: Record<string, { ar: string; en: string }> = {
    whole: {
        ar: 'المكوّن الخام بشكله الأصلي غير المطحون — يحتفظ بزيوته العطرية لفترة أطول، ويُطحن عند الطلب لضمان أعلى نكهة ممكنة.',
        en: 'The raw ingredient in its unground form — holds its aromatic oils longer, and is milled on demand for the highest possible flavour.',
    },
    ground: {
        ar: 'جاهزة للاستخدام المباشر في خطوط الإنتاج والمطابخ التجارية، بطحن دقيق ومتجانس يضمن نفس النكهة من شحنة لأخرى.',
        en: 'Ready for direct use on production lines and in commercial kitchens, milled fine and even so the flavour holds steady shipment after shipment.',
    },
    enhancers: {
        ar: 'مساحيق نكهة متخصصة من جيوفيدان، مصمّمة للمقرمشات والوجبات الخفيفة والمنتجات المصنّعة.',
        en: 'Specialist Giovidan flavour powders, engineered for crisps, snacks and processed food products.',
    },
};

export const SpiceJourney = () => {
    const { t, i18n } = useTranslation();
    const language = i18n.language === 'en' ? 'en' : 'ar';
    const { addToCart, setIsCartOpen } = useCart();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const handleAddToCart = (product: Product) => {
        addToCart({ id: product.id, slug: product.slug, image: `/shop/${product.slug}.jpg` });
        setIsCartOpen(true);
    };

    return (
        <div className="min-h-screen bg-background px-6 pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-28">
            <div className="mx-auto max-w-7xl">
                <header className="mb-20 md:mb-28 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-black uppercase tracking-widest text-[10px] mb-6 border border-secondary/20"
                    >
                        <Compass size={14} />
                        {language === 'ar' ? 'رحلة البهارات' : 'The Spice Journey'}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight leading-[1.1]"
                    >
                        {language === 'ar' ? 'من المنشأ' : 'From origin'} <span className="text-primary italic">{language === 'ar' ? 'إلى مائدتك' : 'to your table'}</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed"
                    >
                        {language === 'ar'
                            ? 'عشرون صنفاً من البهارات والتوابل ومكسبات الطعام، من سوريا والمكسيك والبرازيل ومدغشقر ومصر — مقسّمة هنا حسب الشكل والاستخدام، لا حسب الصف والعمود.'
                            : 'Twenty spices, herbs and flavour enhancers, sourced from Syria, Mexico, Brazil, Madagascar and Egypt — organised here by form and use, not by a grid of rows and columns.'}
                    </motion.p>
                </header>

                {CATEGORIES.map((category, catIdx) => {
                    const items = PRODUCTS.filter((p) => p.category === category.key);
                    return (
                        <section key={category.key} className={catIdx > 0 ? 'mt-24 md:mt-32 pt-16 md:pt-20 border-t border-border' : ''}>
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
                                <div className="max-w-2xl text-start">
                                    <div className="text-xs font-black uppercase tracking-widest text-primary mb-3">
                                        {String(catIdx + 1).padStart(2, '0')} / {String(CATEGORIES.length).padStart(2, '0')}
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">{category.label[language]}</h2>
                                    <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                                        {CATEGORY_COPY[category.key][language]}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
                                {items.map((product, i) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (i % 8) * 0.05 }}
                                    >
                                        <InteractivePhoto
                                            src={`/shop/${product.slug}.jpg`}
                                            alt={product.name[language]}
                                            caption={product.name[language]}
                                            eyebrow={product.origin?.[language]}
                                            className="aspect-square"
                                            onClick={() => setSelectedProduct(product)}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    );
                })}

                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 md:mt-32 p-10 md:p-16 lg:p-24 rounded-[2rem] md:rounded-[4rem] bg-foreground text-background text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
                            {language === 'ar' ? 'شفت اللي بيعجبك؟' : 'Seen something you like?'}
                        </h2>
                        <p className="text-lg opacity-70 font-medium mb-10">
                            {language === 'ar'
                                ? 'شاهد العرض السينمائي الكامل لكل الأصناف، أو تصفح المتجر مباشرة.'
                                : 'Watch the full cinematic showcase of every item, or browse the shop directly.'}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/showcase"
                                className="px-8 py-4 rounded-2xl bg-primary text-white font-black flex items-center gap-3 shadow-xl shadow-primary/30"
                            >
                                {language === 'ar' ? 'العرض السينمائي' : 'Cinematic Showcase'}
                                <ArrowRight size={18} className="rtl:rotate-0 ltr:rotate-180" />
                            </Link>
                            <Link
                                href="/shop"
                                className="px-8 py-4 rounded-2xl bg-white/10 border border-white/20 font-black flex items-center gap-3"
                            >
                                <ShoppingBag size={18} />
                                {t('nav.shop')}
                            </Link>
                            <a
                                href="https://wa.me/970599994455"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 rounded-2xl bg-[#25D366] text-white font-black flex items-center gap-3"
                            >
                                <MessageCircle size={18} />
                                {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                            </a>
                        </div>
                    </div>
                </motion.section>
            </div>

            <QuickViewModal
                product={selectedProduct}
                onClose={() => setSelectedProduct(null)}
                onAddToCart={handleAddToCart}
            />
        </div>
    );
};
