import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type Theme = 'dark' | 'light' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: 'dark' | 'light';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>(() => {
        const stored = localStorage.getItem('theme') as Theme;
        return stored || 'dark';
    });

    const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>('dark');

    useEffect(() => {
        const root = document.documentElement;

        const removeOld = () => root.classList.remove('light', 'dark');

        if (theme === 'system') {
            const media = window.matchMedia('(prefers-color-scheme: dark)');

            const applySystem = () => {
                const newTheme = media.matches ? 'dark' : 'light';
                removeOld();
                root.classList.add(newTheme);
                setResolvedTheme(newTheme);
            };

            applySystem();
            media.addEventListener('change', applySystem);
            return () => media.removeEventListener('change', applySystem);
        }

        removeOld();
        root.classList.add(theme);
        setResolvedTheme(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}
