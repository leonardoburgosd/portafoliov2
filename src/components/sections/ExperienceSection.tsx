import { useEffect, useRef } from 'react';
import { experiences } from '../../data/experiences';
import { useStickyScrollProgress } from '../../hooks/useStickyScrollProgress';
import { buildDots, setActiveDot } from '../../lib/indicatorDots';

interface ExperienceSectionProps {
    isDarkMode: boolean;
}

const SCROLL_PER_ITEM_VH = 75;
const STICKY_VIEWPORT_VH = 100;

export const ExperienceSection = ({ isDarkMode }: ExperienceSectionProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const itemsRef = useRef<HTMLDivElement>(null);
    const dotsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (dotsRef.current) {
            buildDots(dotsRef.current, experiences.length, isDarkMode);
        }
    }, [isDarkMode]);

    useStickyScrollProgress(sectionRef, ({ progress, scrolled, scrollable }) => {
        const itemsContainer = itemsRef.current;
        if (!itemsContainer) return;

        const totalItems = experiences.length;
        const itemHeight = scrollable / totalItems;
        if (itemHeight <= 0) return;

        const items = itemsContainer.querySelectorAll('[data-exp-item]');

        for (let index = 0; index < items.length; index++) {
            const item = items[index] as HTMLElement;
            const itemStart = index * itemHeight;
            const itemProgress = (scrolled - itemStart) / itemHeight;

            let opacity: number;
            let translateY: number;

            if (itemProgress < -0.1) {
                opacity = 0;
                translateY = 40;
            } else if (itemProgress < 0) {
                const t = 1 + itemProgress / 0.1;
                opacity = t;
                translateY = 40 * (1 - t);
            } else if (itemProgress <= 0.9) {
                opacity = 1;
                translateY = 0;
            } else if (itemProgress < 1) {
                const t = (itemProgress - 0.9) / 0.1;
                opacity = 1 - t;
                translateY = -40 * t;
            } else {
                opacity = 0;
                translateY = -40;
            }

            item.style.opacity = String(Math.max(0, Math.min(1, opacity)));
            item.style.transform = `translateY(${translateY}px)`;
            item.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
        }

        const activeIndex = Math.min(
            totalItems - 1,
            Math.round(progress * (totalItems - 1)),
        );

        if (dotsRef.current) {
            setActiveDot(dotsRef.current, activeIndex, isDarkMode);
        }
    });

    const totalHeight = experiences.length * SCROLL_PER_ITEM_VH + STICKY_VIEWPORT_VH;

    return (
        <section
            ref={sectionRef}
            id="experiencia"
            className={`relative ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'}`}
            style={{ height: `${totalHeight}vh` }}
        >
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                <div className="text-center px-4 sm:px-8 pt-24 pb-6 sm:pb-12 flex-shrink-0">
                    <h2
                        className={`font-extrabold tracking-[3px] sm:tracking-[5px] mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                        style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)' }}
                    >
                        EXPERIENCIA
                    </h2>
                    <p className={`text-[0.6rem] sm:text-xs tracking-[1px] sm:tracking-[2px] ${isDarkMode ? 'text-[#555]' : 'text-gray-400'}`}>
                        Mas de 6 años construyendo soluciones digitales
                    </p>
                </div>

                <div className="flex-1 flex items-center justify-center relative px-4 sm:px-8">
                    <div ref={itemsRef} className="relative w-full max-w-[980px] h-[400px]">
                        {experiences.map((experience, index) => (
                            <div
                                key={`${experience.company}-${experience.date}`}
                                data-exp-item
                                className="absolute top-0 left-0 w-full h-full flex items-center"
                                style={{
                                    opacity: index === 0 ? 1 : 0,
                                    transform: index === 0 ? 'translateY(0)' : 'translateY(40px)',
                                }}
                            >
                                {/* Desktop layout */}
                                <div className="hidden sm:grid items-center" style={{ gridTemplateColumns: '1fr 60px 1fr' }}>
                                    <div className="text-right pr-6">
                                        <span className={`text-sm font-medium tracking-[1.5px] ${isDarkMode ? 'text-[#777]' : 'text-gray-500'}`}>
                                            {experience.date}
                                        </span>
                                    </div>
                                    <div className="flex flex-col items-center h-full relative">
                                        <div className={`w-3.5 h-3.5 rounded-full border-[3px] relative z-20 mt-[50%] ${isDarkMode ? 'border-white shadow-[0_0_15px_rgba(255,255,255,0.15)]' : 'border-gray-900'}`} />
                                        <div className={`w-0.5 h-full absolute top-0 ${isDarkMode ? 'bg-gradient-to-b from-transparent via-[#333] to-transparent' : 'bg-gradient-to-b from-transparent via-gray-300 to-transparent'}`} />
                                    </div>
                                    <div className="pl-6">
                                        <span className={`text-[0.7rem] font-bold tracking-[2px] inline-block mb-2 px-2.5 py-1 rounded ${isDarkMode ? 'text-[#555] bg-white/[0.04]' : 'text-gray-500 bg-gray-100'}`}>
                                            {String(index).padStart(2, '0')}
                                        </span>
                                        <h3 className={`font-bold tracking-[1px] mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                                            {experience.role}
                                        </h3>
                                        <span className={`text-base font-medium block mb-3 ${isDarkMode ? 'text-[#999]' : 'text-gray-600'}`}>
                                            {experience.company}
                                        </span>
                                        <p className={`text-base leading-[1.7] mb-4 max-w-[480px] ${isDarkMode ? 'text-[#7a7a7a]' : 'text-gray-500'}`}>
                                            {experience.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {experience.tech.map((tech) => (
                                                <span key={tech} className={`text-[0.7rem] px-3 py-1 rounded-full ${isDarkMode ? 'bg-white/[0.05] text-[#888]' : 'bg-gray-100 text-gray-600'}`}>
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Mobile layout */}
                                <div className="sm:hidden">
                                    <div className="flex items-start gap-3">
                                        <div className="flex flex-col items-center pt-1 flex-shrink-0">
                                            <div className={`w-3 h-3 rounded-full border-2 ${isDarkMode ? 'border-white shadow-[0_0_10px_rgba(255,255,255,0.15)]' : 'border-gray-900'}`} />
                                            <div className={`w-px flex-1 mt-1 ${isDarkMode ? 'bg-[#333]' : 'bg-gray-300'}`} />
                                        </div>
                                        <div className="flex-1 pb-4">
                                            <span className={`text-[0.6rem] font-bold tracking-[1px] inline-block mb-1 px-2 py-0.5 rounded ${isDarkMode ? 'text-[#555] bg-white/[0.04]' : 'text-gray-500 bg-gray-100'}`}>
                                                {String(index).padStart(2, '0')}
                                            </span>
                                            <span className={`text-[0.62rem] font-medium tracking-[0.5px] ml-2 ${isDarkMode ? 'text-[#777]' : 'text-gray-500'}`}>
                                                {experience.date}
                                            </span>
                                            <h3 className={`text-base font-bold tracking-[0.5px] mb-1 mt-1.5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                {experience.role}
                                            </h3>
                                            <span className={`text-[0.75rem] font-medium block mb-2 ${isDarkMode ? 'text-[#999]' : 'text-gray-600'}`}>
                                                {experience.company}
                                            </span>
                                            <p className={`text-[0.8rem] leading-[1.6] mb-3 ${isDarkMode ? 'text-[#7a7a7a]' : 'text-gray-500'}`}>
                                                {experience.description}
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {experience.tech.map((tech) => (
                                                    <span key={tech} className={`text-[0.58rem] px-2 py-0.5 rounded-full ${isDarkMode ? 'bg-white/[0.05] text-[#888]' : 'bg-gray-100 text-gray-600'}`}>
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div ref={dotsRef} className="flex justify-center gap-2 pt-4 sm:pt-8 flex-shrink-0" />
            </div>
        </section>
    );
};
