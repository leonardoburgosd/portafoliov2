import { useCallback, useState } from 'react';

const THEME_STORAGE_KEY = 'portfolio-theme';

const getInitialDarkMode = (): boolean => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme ? storedTheme === 'dark' : true;
};

export const useTheme = () => {
    const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode);

    const toggleTheme = useCallback(() => {
        setIsDarkMode((previous) => {
            const next = !previous;
            localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
            return next;
        });
    }, []);

    return { isDarkMode, toggleTheme };
};
