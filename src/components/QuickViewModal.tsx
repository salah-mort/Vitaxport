import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

interface Product {
    id: number;
    name: string;
    price: string;
    image: string;
    category: string;
    desc?: string;
    badge?: string;
    color: string;
}

interface QuickViewModalProps {
    product: Product | null;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
}

export const QuickViewModal = ({ product, onClose, onAddToCart }: QuickViewModalProps) => {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    if (!product) return null;

    return (
        <AnimatePresence>
            {product && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-5xl bg-background rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl border border-border flex flex-col md:flex-row"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white md:text-foreground md:bg-muted md:hover:bg-muted/80 backdrop-blur-md transition-all"
                        >
                            <X size={24} />
                        </button>

                        {/* Image Section */}
                        <div className="md:w-1/2 h-[300px] md:h-auto relative bg-muted self-stretch">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                            {product.badge && (
                                <div className="absolute top-8 left-8 px-4 py-2 rounded-full bg-primary text-white text-xs font-black uppercase tracking-widest shadow-lg">
                                    {product.badge}
                                </div>
                            )}
                        </div>

                        {/* Info Section */}
                        <div className="md:w-1/2 p-8 md:p-14 flex flex-col justify-center">
                            <div className="flex items-center gap-2 mb-6">
                                <span className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                    product.color === 'primary' ? "bg-primary/10 text-primary border-primary/20" :
                                        product.color === 'secondary' ? "bg-secondary/10 text-secondary border-secondary/20" :
                                            "bg-accent/10 text-accent border-accent/20"
                                )}>
                                    {product.category}
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 tracking-tight leading-none">
                                {product.name}
                            </h2>

                            <div className="text-4xl font-black text-primary mb-8 tracking-tighter">
                                {product.price}
                            </div>

                            <p className="text-xl text-muted-foreground font-medium leading-relaxed mb-10">
                                {product.desc}
                            </p>

                            <div className="space-y-4 mb-10">
                                <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                                    <CheckCircle2 size={18} className="text-primary" />
                                    {isRtl ? 'منتج طبيعي 100%' : '100% Natural Product'}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                                    <CheckCircle2 size={18} className="text-primary" />
                                    {isRtl ? 'جودة مستوردة فاخرة' : 'Premium Imported Quality'}
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    onAddToCart(product);
                                    onClose();
                                }}
                                className="w-full py-6 bg-primary text-white rounded-2xl font-black text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-4 group"
                            >
                                <ShoppingBag size={24} />
                                {t('shop.buy')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
