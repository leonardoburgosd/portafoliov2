const DOT_BASE_CLASS = 'h-1.5 rounded-full transition-all duration-300';

const dotColorClass = (active: boolean, isDarkMode: boolean): string => {
    if (active) {
        return isDarkMode ? 'bg-white' : 'bg-gray-900';
    }
    return isDarkMode ? 'bg-[#333]' : 'bg-gray-300';
};

export const buildDots = (
    container: HTMLElement,
    count: number,
    isDarkMode: boolean,
): void => {
    container.innerHTML = '';

    for (let index = 0; index < count; index++) {
        const dot = document.createElement('div');
        dot.className = `${DOT_BASE_CLASS} ${dotColorClass(false, isDarkMode)}`;
        dot.style.width = '6px';
        container.appendChild(dot);
    }
};

export const setActiveDot = (
    container: HTMLElement,
    activeIndex: number,
    isDarkMode: boolean,
): void => {
    Array.from(container.children).forEach((child, index) => {
        const dot = child as HTMLElement;
        const isActive = index === activeIndex;

        dot.className = `${DOT_BASE_CLASS} ${dotColorClass(isActive, isDarkMode)}`;
        dot.style.width = isActive ? '20px' : '6px';
    });
};
