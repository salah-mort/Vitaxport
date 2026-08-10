import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PRODUCTS, formatPrice } from '../data/products';
import { cn } from '../lib/utils';

export const CartSidebar = () => {
    const { cartItems, removeFromCart, updateQuantity, totalCount, totalPrice, isCartOpen, setIsCartOpen } = useCart();
    const { t, language } = useLanguage();

    const onClose = () => setIsCartOpen(false);
    const isRtl = language === 'ar';
    const priceFor = (id: number) => PRODUCTS.find((p) => p.id === id)?.price ?? 0;

    // Close on Escape and lock the page behind the panel while it is open.
    useEffect(() => {
        if (!isCartOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsCartOpen(false);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isCartOpen, setIsCartOpen]);

    const nameFor = (id: number) => PRODUCTS.find((p) => p.id === id)?.name[language] ?? '';

    const handleCheckout = () => {
        const kg = language === 'ar' ? 'كغ' : 'kg';
        const lines = cartItems
            .map((item) => `- ${nameFor(item.id)}: ${item.quantity} ${kg} × ${priceFor(item.id)} ₪ = ${priceFor(item.id) * item.quantity} ₪`)
            .join('\n');
        const message = `${t('cart.checkout_msg')}\n\n${lines}\n\n${t('cart.total')}: ${totalPrice} ₪`;
        window.open(`https://wa.me/970599994455?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        /*
         * Deliberately not wrapped in AnimatePresence. Its exit never completes in this
         * app, which left the panel mounted and on screen — the cart could not be closed
         * by the X, by Escape, or by the backdrop. A plain conditional guarantees it
         * unmounts; only the opening animation is kept.
         */
        <>
            {isCartOpen && (
                <>
                    <div
                        onClick={onClose}
                        className="fixed inset-0 z-[1001] bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={t('cart.title')}
                        initial={{ x: isRtl ? '-100%' : '100%' }}
                        animate={{ x: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={cn(
                            'fixed top-0 bottom-0 z-[1002] flex w-full max-w-md flex-col bg-background shadow-2xl',
                            isRtl ? 'left-0' : 'right-0'
                        )}
                    >
                        <div className="flex items-center justify-between border-b border-border p-6 md:p-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                    <ShoppingBag size={22} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black leading-[1.4]">{t('cart.title')}</h2>
                                    <p className="text-sm font-bold text-muted-foreground">
                                        {totalCount} {t('shop.count_label')}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                aria-label={t('cart.close')}
                                className="rounded-2xl p-3 transition-all hover:bg-muted"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        <div className="flex-1 space-y-6 overflow-y-auto p-6 md:p-8">
                            {cartItems.length === 0 ? (
                                <div className="flex h-full flex-col items-center justify-center space-y-6 text-center">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted text-muted-foreground/30">
                                        <ShoppingBag size={44} />
                                    </div>
                                    <div>
                                        <h3 className="mb-2 text-lg font-black leading-[1.5]">{t('cart.empty')}</h3>
                                        <button onClick={onClose} className="font-bold text-primary hover:underline">
                                            {t('cart.continue')}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <motion.div key={item.id} layout className="group flex gap-5">
                                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-muted">
                                            <img
                                                src={item.image}
                                                alt={nameFor(item.id)}
                                                width={96}
                                                height={96}
                                                loading="lazy"
                                                decoding="async"
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col justify-between py-0.5">
                                            <div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <h4 className="text-base font-black leading-[1.5]">
                                                        {nameFor(item.id)}
                                                    </h4>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        aria-label={`${t('cart.remove')} — ${nameFor(item.id)}`}
                                                        className="shrink-0 p-1.5 text-muted-foreground transition-colors hover:text-destructive"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                                <p className="mt-1 text-sm font-black text-primary">
                                                    {formatPrice(priceFor(item.id), language)}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-between gap-3">
                                                <div className="flex items-center rounded-xl bg-muted p-1 w-fit">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        aria-label="-"
                                                        className="rounded-lg p-2.5 transition-all hover:bg-background disabled:opacity-40"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-14 text-center text-sm font-bold">
                                                        {item.quantity} {language === 'ar' ? 'كغ' : 'kg'}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        aria-label="+"
                                                        className="rounded-lg p-2.5 transition-all hover:bg-background"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <span className="text-sm font-black">
                                                    {priceFor(item.id) * item.quantity} ₪
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="border-t border-border bg-card/50 p-6 backdrop-blur-xl md:p-8">
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="font-bold text-muted-foreground">{t('cart.total')}</span>
                                    <span className="text-2xl font-black tracking-tight text-primary">{totalPrice} ₪</span>
                                </div>
                                <p className="mb-6 text-sm font-medium leading-[1.9] text-muted-foreground">
                                    {t('cart.quote_note')}
                                </p>
                                <button
                                    onClick={handleCheckout}
                                    className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-primary py-5 text-base font-black text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]"
                                >
                                    {t('cart.checkout')}
                                    <ArrowRight
                                        size={18}
                                        className={cn('transition-transform group-hover:translate-x-1', isRtl && 'rotate-180 group-hover:-translate-x-1')}
                                    />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </>
    );
};
