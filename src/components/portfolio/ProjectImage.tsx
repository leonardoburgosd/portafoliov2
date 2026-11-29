import { useEffect, useState } from 'react';

interface ProjectImageProps {
    src: string;
    alt: string;
    isDarkMode: boolean;
    madeWithAI?: boolean;
}

export const ProjectImage = ({ src, alt, isDarkMode, madeWithAI }: ProjectImageProps) => {
    const [hasFailed, setHasFailed] = useState(false);

    useEffect(() => {
        setHasFailed(false);
    }, [src]);

    return (
        <div
            className={`w-full h-60 max-md:h-56 rounded-lg overflow-hidden relative mb-4 ${
                isDarkMode ? 'bg-[#151515]' : 'bg-gray-100'
            }`}
        >
            {hasFailed ? (
                <div
                    className={`absolute inset-0 flex items-center justify-center ${
                        isDarkMode
                            ? 'bg-gradient-to-br from-[#1a1a1a] to-[#111]'
                            : 'bg-gradient-to-br from-gray-100 to-gray-200'
                    }`}
                >
                    <span className={`text-2xl font-bold ${isDarkMode ? 'text-[#333]' : 'text-gray-300'}`}>
                        &lt;/&gt;
                    </span>
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={() => setHasFailed(true)}
                />
            )}

            {madeWithAI && (
                <span
                    className={`absolute top-2 right-2 z-10 inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[0.55rem] font-semibold tracking-wide shadow-sm backdrop-blur-sm ${
                        isDarkMode
                            ? 'border-white/15 bg-black/60 text-white'
                            : 'border-black/10 bg-white/85 text-gray-900'
                    }`}
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-3 h-3"
                    >
                        <path d="M12 2.5l1.9 5.1 5.1 1.9-5.1 1.9L12 16.5l-1.9-5.1L5 9.5l5.1-1.9L12 2.5z" />
                        <path d="M19 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
                    </svg>
                    Asistido con IA
                </span>
            )}
        </div>
    );
};
