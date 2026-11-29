import { useEffect, useState } from 'react';

interface ProjectImageProps {
    src: string;
    alt: string;
    isDarkMode: boolean;
}

export const ProjectImage = ({ src, alt, isDarkMode }: ProjectImageProps) => {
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
        </div>
    );
};
