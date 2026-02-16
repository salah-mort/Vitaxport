import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

type Language = 'ar' | 'en';
type Direction = 'rtl' | 'ltr';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    direction: Direction;
    t: (key: string, options?: any) => string;
    dir: (lang: string) => Direction;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const { t, i18n } = useTranslation();
    const [language, setLanguageState] = useState<Language>(() => {
        const stored = localStorage.getItem('language');
        return (stored === 'ar' || stored === 'en') ? stored : 'ar';
    });

    useEffect(() => {
        const handleLanguageChange = (lng: string) => {
            const validLang = (lng === 'ar' || lng === 'en') ? lng as Language : 'ar';
            setLanguageState(validLang);

            const dir = validLang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.dir = dir;
            document.documentElement.lang = validLang;
            localStorage.setItem('language', validLang);
        };

        // Initialize
        if (i18n.language !== language) {
            i18n.changeLanguage(language);
        }

        const dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = language;

        i18n.on('languageChanged', handleLanguageChange);
        return () => {
            i18n.off('languageChanged', handleLanguageChange);
        };
    }, [language, i18n]);

    const setLanguage = (lang: Language) => {
        i18n.changeLanguage(lang);
    };

    const dir = (lang: string): Direction => {
        return lang === 'ar' ? 'rtl' : 'ltr';
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, direction: language === 'ar' ? 'rtl' : 'ltr', t, dir }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
}

