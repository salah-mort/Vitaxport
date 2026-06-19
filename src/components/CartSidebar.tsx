import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

export const CartSidebar = () => {
    const { cartItems, removeFromCart, updateQuantity, totalPrice, totalCount, isCartOpen, setIsCartOpen } = useCart();
    const { t, language } = useLanguage();

    const onClose = () => setIsCartOpen(false);

    const isRtl = language === 'ar';

    const handleCheckout = () => {
        const cartDetails = cartItems
            .map(item => `- ${item.name} (${item.quantity}x)`)
            .join('\n');

        const message = `${t('cart.checkout_msg')}\n\n${cartDetails}\n\n${t('cart.total')}: ${totalPrice.toFixed(2)} $`;
        const whatsappUrl = `https://wa.me/970599994455?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1001]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: isRtl ? '-100%' : '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: isRtl ? '-100%' : '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={cn(
                            "fixed top-0 bottom-0 w-full max-w-md bg-white dark:bg-[#0c0f17] z-[1002] shadow-2xl flex flex-col",
                            isRtl ? "left-0" : "right-0"
                        )}
                    >
                        {/* Header */}
                        <div className="p-6 md:p-8 border-b border-border flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                    <ShoppingBag size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black tracking-tight">{t('cart.title')}</h2>
                                    <p className="text-sm font-bold text-muted-foreground">{totalCount} {t('cart.items')}</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-3 rounded-2xl hover:bg-muted transition-all"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-muted-foreground/30">
                                        <ShoppingBag size={48} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black mb-2">{t('cart.empty')}</h3>
                                        <button
                                            onClick={onClose}
                                            className="text-primary font-bold hover:underline"
                                        >
                                            {t('cart.continue')}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex gap-6 group"
                                    >
                                        <div className="w-24 h-24 rounded-2xl overflow-hidden bg-muted shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex justify-between items-start gap-4">
                                                    <h4 className="font-black text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">{item.name}</h4>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                                <p className="text-primary font-black mt-1">{item.price}</p>
                                            </div>

                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center bg-muted rounded-xl p-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-3 hover:bg-background rounded-lg transition-all"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-3 hover:bg-background rounded-lg transition-all"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cartItems.length > 0 && (
                            <div className="p-6 md:p-8 border-t border-border bg-card/50 backdrop-blur-xl">
                                <div className="flex items-center justify-between mb-8">
                                    <span className="text-muted-foreground font-bold">{t('cart.total')}</span>
                                    <span className="text-3xl font-black tracking-tighter text-primary">
                                        {totalPrice.toFixed(2)} $
                                    </span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-6 bg-primary text-white rounded-[2rem] font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group"
                                >
                                    {t('cart.checkout')}
                                    <ArrowRight size={20} className={cn("transition-transform group-hover:translate-x-1", isRtl && "rotate-180 group-hover:-translate-x-1")} />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
