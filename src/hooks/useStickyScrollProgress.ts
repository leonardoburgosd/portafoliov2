import { useEffect, useRef, type RefObject } from 'react';

export interface StickyScrollState {
    progress: number;
    scrolled: number;
    scrollable: number;
}

type ProgressHandler = (state: StickyScrollState) => void;

export const useStickyScrollProgress = (
    sectionRef: RefObject<HTMLElement>,
    onProgress: ProgressHandler,
) => {
    const callbackRef = useRef(onProgress);

    useEffect(() => {
        callbackRef.current = onProgress;
    }, [onProgress]);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        let frameId = 0;
        let isRunning = false;

        const update = () => {
            const scrollable = section.offsetHeight - window.innerHeight;
            const scrolled = Math.max(0, -section.getBoundingClientRect().top);
            const progress = scrollable > 0 ? Math.min(1, scrolled / scrollable) : 0;

            callbackRef.current({ progress, scrolled, scrollable });
            frameId = requestAnimationFrame(update);
        };

        const start = () => {
            if (isRunning) return;
            isRunning = true;
            frameId = requestAnimationFrame(update);
        };

        const stop = () => {
            isRunning = false;
            cancelAnimationFrame(frameId);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) start();
                else stop();
            },
            { rootMargin: '100px 0px' },
        );

        observer.observe(section);

        return () => {
            observer.disconnect();
            stop();
        };
    }, [sectionRef]);
};
