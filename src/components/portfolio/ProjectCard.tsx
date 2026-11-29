import type { Project } from '../../types/project';
import { ProjectImage } from './ProjectImage';

interface ProjectCardProps {
    project: Project;
    isDarkMode: boolean;
    onProjectClick: (project: Project) => void;
}

export const ProjectCard = ({ project, isDarkMode, onProjectClick }: ProjectCardProps) => (
    <>
        <ProjectImage
            src={project.imageUrl}
            alt={project.title}
            isDarkMode={isDarkMode}
            madeWithAI={project.madeWithAI}
        />

        <div>
            <h3 className={`text-sm font-bold tracking-[3px] mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {project.title.toUpperCase()}
            </h3>
            <p className={`text-xs leading-[1.5] mb-3 ${isDarkMode ? 'text-[#777]' : 'text-gray-400'}`}>
                {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((tech) => (
                    <span
                        key={tech}
                        className={`text-[0.52rem] px-2 py-0.5 rounded-full ${
                            isDarkMode
                                ? 'bg-white/[0.06] text-[#888]'
                                : 'bg-gray-100 text-gray-500'
                        }`}
                    >
                        {tech}
                    </span>
                ))}
            </div>
            <button
                type="button"
                onClick={() => onProjectClick(project)}
                className={`inline-block text-[0.58rem] font-semibold tracking-[2px] px-5 py-2 rounded-[3px] transition-all duration-300 uppercase cursor-pointer ${
                    isDarkMode
                        ? 'text-white border border-white/15 hover:bg-white hover:text-[#0a0a0a]'
                        : 'text-gray-900 border border-gray-300 hover:bg-gray-900 hover:text-white'
                }`}
            >
                VER PROYECTO
            </button>
        </div>
    </>
);
