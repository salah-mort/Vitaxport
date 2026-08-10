import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

export const WhatsAppButton = () => {
    const { language } = useLanguage();
    const { isCartOpen } = useCart();
    const whatsappNumber = "+970599994455"; // Example number
    const message = language === 'ar'
        ? "مرحباً فيتاكسبورت، أود الاستفسار عن خدماتكم."
        : "Hello VitaXport, I would like to inquire about your services.";

    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
                scale: isCartOpen ? 0 : 1,
                opacity: isCartOpen ? 0 : 1
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 ltr:right-8 rtl:left-8 z-40 w-16 h-16 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-[#25D366]/30 group"
            title={language === 'ar' ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'}
            aria-label={language === 'ar' ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'}
        >
            <MessageCircle size={32} fill="currentColor" stroke="none" />

            {/* Tooltip */}
            <div className="absolute ltr:right-full rtl:left-full mx-4 py-2 px-4 bg-foreground text-background text-xs font-black rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
                {language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
            </div>

            {/* Pulsing Ring */}
            <div className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-20 -z-10" />
        </motion.a>
    );
};
