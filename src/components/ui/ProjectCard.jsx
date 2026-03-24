import React from "react";
import { ExternalLink, Github, TrendingUp } from "lucide-react";

const ProjectCard = ({ project }) => {
  const {
    title,
    description,
    image,
    technologies,
    metrics,
    demoUrl,
    githubUrl,
  } = project;

  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#FD5108]/30 transition-all duration-300 flex flex-col h-full">
      {/* Image section */}
      <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden flex-shrink-0 bg-black">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* Action buttons */}
        <div className="absolute bottom-4 right-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="View Demo"
            >
              <ExternalLink className="w-4 h-4 text-white" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              title="View Code"
            >
              <Github className="w-4 h-4 text-white" />
            </a>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="text-xs px-3 py-1 bg-[#FD5108]/20 backdrop-blur-sm border border-[#FD5108]/30 rounded-full text-[#FD5108] font-medium">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content section */}
      <div className="p-4 sm:p-5 space-y-3 flex flex-col flex-grow">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-[#FD5108] transition-colors">
            {title}
          </h3>
          <p className="text-sm text-white/60">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="text-xs px-3 py-1 bg-white/10 rounded-full text-[#FD5108] font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        {metrics && (
          <div className="flex items-center gap-2 pt-2 border-t border-white/10 mt-auto">
            <TrendingUp className="w-4 h-4 text-[#FD5108] flex-shrink-0" />
            <p className="text-sm text-[#FD5108] font-medium">{metrics}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;