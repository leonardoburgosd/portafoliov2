import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { Project } from '../../types/project';

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: Project | null;
}

export const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        setCurrentImageIndex(0);
    }, [isOpen, project?.title]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen || !project) return null;

    const gallery = project.gallery || [];
    const hasGallery = gallery.length > 0;
    const projectUrl = project.projectUrl?.trim();
    const hasProjectUrl = Boolean(projectUrl && projectUrl !== '#');
    const showProjectLink = Boolean(project.isModal && hasProjectUrl && hasGallery);

    const nextImage = () => {
        if (!hasGallery) return;
        setCurrentImageIndex((prev) => (prev + 1) % gallery.length);
    };

    const prevImage = () => {
        if (!hasGallery) return;
        setCurrentImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    };

    return (
        <div
            className="fixed inset-0 z-[200] flex items-center justify-center opacity-100 pointer-events-auto transition-opacity duration-300"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={onClose}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/90 backdrop-blur-[10px]" />

            {/* Content */}
            <div
                className="relative z-1 bg-[#111] border border-white/[0.06] rounded-[10px] max-w-[1280px] w-[94%] max-md:w-[96%] max-h-[94vh] overflow-y-auto p-8 max-md:p-5 pb-6"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar"
                    className="absolute top-4 right-5 w-9 h-9 flex items-center justify-center rounded-full text-[#666] hover:text-white hover:bg-white/[0.08] transition-all z-10"
                >
                    <X size={22} />
                </button>

                {/* Title */}
                <h3 className="flex items-center gap-2 text-xl md:text-2xl font-bold tracking-[4px] text-white mb-5">
                    <span>{project.title.toUpperCase()}</span>
                    {showProjectLink && projectUrl && (
                        <a
                            href={projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Abrir ${project.title} en una nueva pestaña`}
                            title="Abrir proyecto en una nueva pestaña"
                            className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[#777] hover:text-white hover:bg-white/[0.08] transition-all"
                        >
                            <ExternalLink size={18} />
                        </a>
                    )}
                </h3>

                {/* Carousel */}
                {hasGallery && (
                    <div className="relative mb-4 bg-[#0a0a0a] rounded-lg overflow-hidden flex items-center justify-center">
                        <img
                            src={gallery[currentImageIndex].url}
                            alt={gallery[currentImageIndex].title}
                            className="w-full max-h-[64vh] object-contain bg-[#0a0a0a]"
                        />

                        {/* Counter */}
                        <div className="absolute top-3 right-3 text-[0.65rem] font-medium tracking-[1px] text-[#888] bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-[4px] z-10">
                            {currentImageIndex + 1} / {gallery.length}
                        </div>

                        {/* Prev button */}
                        <button
                            type="button"
                            onClick={prevImage}
                            aria-label="Imagen anterior"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.1] text-white flex items-center justify-center cursor-pointer hover:bg-white/[0.18] transition-all backdrop-blur-[4px] z-10"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        {/* Next button */}
                        <button
                            type="button"
                            onClick={nextImage}
                            aria-label="Imagen siguiente"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.1] text-white flex items-center justify-center cursor-pointer hover:bg-white/[0.18] transition-all backdrop-blur-[4px] z-10"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                )}

                {/* Dots */}
                {hasGallery && (
                    <div className="flex justify-center gap-1.5 mb-5">
                        {gallery.map((image, index) => (
                            <button
                                key={image.url}
                                type="button"
                                onClick={() => setCurrentImageIndex(index)}
                                aria-label={`Ver imagen ${index + 1}`}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    index === currentImageIndex
                                        ? 'bg-white w-4'
                                        : 'bg-[#333] w-1.5'
                                }`}
                            />
                        ))}
                    </div>
                )}

                {/* Feature tags */}
                {project.features && project.features.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.features.map((feature) => (
                            <span
                                key={feature}
                                className="text-[0.68rem] px-3 py-1 rounded-full bg-white/[0.06] text-[#999]"
                            >
                                {feature}
                            </span>
                        ))}
                    </div>
                )}

                {/* Description */}
                <p className="text-sm md:text-[0.95rem] text-[#7a7a7a] leading-[1.75] max-w-[90ch]">
                    {project.fullDescription || project.description}
                </p>
            </div>
        </div>
    );
};
