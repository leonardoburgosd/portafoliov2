import { useEffect, useRef } from 'react';
import type { Project } from '../../types/project';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useStickyScrollProgress } from '../../hooks/useStickyScrollProgress';
import { buildDots, setActiveDot } from '../../lib/indicatorDots';
import { ProjectCard } from '../portfolio/ProjectCard';

interface PortfolioSectionProps {
    isDarkMode: boolean;
    projects: Project[];
    onProjectClick: (project: Project) => void;
}

const GAP = 32;
const DESKTOP_SLIDE_WIDTH = 350;
const DESKTOP_VISIBLE_SLIDES = 3;
const MOBILE_VIEWPORT_PADDING = 48;

export const PortfolioSection = ({ isDarkMode, projects, onProjectClick }: PortfolioSectionProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const dotsRef = useRef<HTMLDivElement>(null);
    const isMobile = useMediaQuery('(max-width: 767px)');

    const totalDots = isMobile
        ? projects.length
        : Math.max(0, projects.length - (DESKTOP_VISIBLE_SLIDES - 1));

    useEffect(() => {
        if (dotsRef.current) {
            buildDots(dotsRef.current, totalDots, isDarkMode);
        }
    }, [totalDots, isDarkMode]);

    useStickyScrollProgress(sectionRef, ({ progress }) => {
        const track = trackRef.current;
        if (!track) return;

        const slideWidth = isMobile
            ? window.innerWidth - MOBILE_VIEWPORT_PADDING
            : DESKTOP_SLIDE_WIDTH;
        const visibleSlides = isMobile ? 1 : DESKTOP_VISIBLE_SLIDES;
        const totalSlides = projects.length;
        const slideStep = slideWidth + GAP;
        const maxTranslate = (totalSlides - visibleSlides) * slideStep;

        const visibleWidth = visibleSlides * slideWidth + (visibleSlides - 1) * GAP;
        const centerOffset = (window.innerWidth - visibleWidth) / 2;
        const translateX = centerOffset - progress * maxTranslate;

        track.style.transform = `translate3d(${translateX}px, 0, 0)`;

        const activeIndex = Math.min(totalDots - 1, Math.floor(progress * totalDots));

        if (dotsRef.current) {
            setActiveDot(dotsRef.current, activeIndex, isDarkMode);
        }

        Array.from(track.children).forEach((child, index) => {
            const slide = child as HTMLElement;
            const isVisible = index >= activeIndex && index < activeIndex + visibleSlides;

            slide.style.width = `${slideWidth}px`;
            slide.style.opacity = isVisible ? '1' : '0.25';
            slide.style.transform = isVisible ? 'scale(1)' : 'scale(0.88)';
        });
    });

    const totalHeight = projects.length * 100;

    return (
        <section
            ref={sectionRef}
            id="proyectos"
            className={`relative ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'}`}
            style={{ height: `${totalHeight}vh` }}
        >
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                {/* Header */}
                <div className="text-center px-8 pt-24 pb-8 flex-shrink-0 max-md:pb-4">
                    <h2
                        className={`font-extrabold tracking-[6px] mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                        style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                    >
                        MI PORTAFOLIO
                    </h2>
                    <p className={`text-xs tracking-[2px] mb-4 ${isDarkMode ? 'text-[#555]' : 'text-gray-400'}`}>
                        Leonardo Burgos - Desarrollador Fullstack
                    </p>
                    <div className={`w-12 h-0.5 mx-auto ${isDarkMode ? 'bg-[#333]' : 'bg-gray-300'}`} />
                </div>

                {/* Viewport */}
                <div className="flex-1 overflow-hidden flex items-center px-6 md:px-12">
                    <div
                        ref={trackRef}
                        className="flex"
                        style={{ gap: `${GAP}px`, willChange: 'transform' }}
                    >
                        {projects.map((project) => (
                            <div
                                key={project.title}
                                className="flex-shrink-0"
                                style={{
                                    width: `${DESKTOP_SLIDE_WIDTH}px`,
                                    transition: 'opacity 0.5s ease, transform 0.5s ease, width 0.3s ease',
                                }}
                            >
                                <ProjectCard
                                    project={project}
                                    isDarkMode={isDarkMode}
                                    onProjectClick={onProjectClick}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Indicators */}
                <div ref={dotsRef} className="flex justify-center gap-2 pt-6 flex-shrink-0" />
            </div>
        </section>
    );
};
