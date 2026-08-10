import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { BADGES, formatPrice, type Product } from '../data/products';

interface QuickViewModalProps {
    product: Product | null;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
}

export const QuickViewModal = ({ product, onClose, onAddToCart }: QuickViewModalProps) => {
    const { t, language } = useLanguage();

    useEffect(() => {
        if (!product) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [product, onClose]);

    return (
        /* No AnimatePresence — see CartSidebar: its exit never completes here, which
         * would leave the modal permanently on screen. */
        <>
            {product && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-6">
                    <div
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={product.name[language]}
                        initial={{ opacity: 0, scale: 0.94, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl md:flex-row"
                    >
                        <button
                            onClick={onClose}
                            aria-label={t('cart.close')}
                            className="absolute end-5 top-5 z-10 rounded-full bg-black/40 p-2.5 text-white backdrop-blur-md transition-all hover:bg-black/60 md:bg-muted md:text-foreground md:hover:bg-muted/80"
                        >
                            <X size={20} />
                        </button>

                        <div className="relative h-[240px] shrink-0 bg-muted md:h-auto md:w-1/2">
                            <img
                                src={`/shop/${product.slug}.jpg`}
                                alt={product.name[language]}
                                width={900}
                                height={900}
                                className="h-full w-full object-cover"
                            />
                            {product.badge && (
                                <div className="absolute start-6 top-6 rounded-full bg-primary px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
                                    {BADGES[product.badge][language]}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col justify-center overflow-y-auto p-8 text-start md:w-1/2 md:p-12">
                            {product.origin && (
                                <span className="mb-5 w-fit rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest text-primary">
                                    {product.origin[language]}
                                </span>
                            )}

                            <h2 className="mb-5 text-2xl font-black leading-[1.4] md:text-4xl">
                                {product.name[language]}
                            </h2>

                            <p className="mb-8 text-base font-medium leading-[2] text-muted-foreground md:text-lg">
                                {product.desc[language]}
                            </p>

                            <div className="mb-8 space-y-3">
                                <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                                    <CheckCircle2 size={17} className="shrink-0 text-primary" />
                                    {language === 'ar' ? 'مستورد من المنشأ مباشرة' : 'Imported direct from origin'}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                                    <CheckCircle2 size={17} className="shrink-0 text-primary" />
                                    {language === 'ar' ? 'متوفر بكميات الجملة' : 'Available in wholesale quantities'}
                                </div>
                            </div>

                            <div className="mb-6 text-lg font-black text-primary">{formatPrice(product.price, language)}</div>

                            <button
                                onClick={() => {
                                    onAddToCart(product);
                                    onClose();
                                }}
                                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary py-5 text-lg font-black text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]"
                            >
                                <ShoppingBag size={20} />
                                {t('shop.buy')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </>
    );
};
