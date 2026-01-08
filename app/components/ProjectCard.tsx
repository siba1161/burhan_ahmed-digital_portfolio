import Link from 'next/link';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string; // Kept optional, but specific style focuses on text/icon
  demoUrl?: string;
  repoUrl?: string;
  highlight?: boolean; // New prop for the "Empfehlung" style
}

export default function ProjectCard({
  title,
  description,
  tags,
  demoUrl,
  repoUrl,
  highlight = false,
}: ProjectCardProps) {
  return (
    <div
      className={`
        group flex flex-col h-full bg-white p-8 transition-all duration-300
        ${highlight
          ? 'border-2 border-blue-600 shadow-xl scale-105 relative z-10 rounded-2xl'
          : 'border-t-4 border-blue-500 shadow-sm hover:shadow-lg rounded-2xl'
        }
      `}
    >
      {highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Featured
        </div>
      )}

      {/* Icon Placeholder - Reference has icons at top */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      </div>

      <h3 className="mb-3 text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>

      <p className="mb-6 flex-1 text-gray-600 leading-relaxed text-base">
        {description}
      </p>

      <div className="mb-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-md bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex gap-3">
        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue-700 shadow-sm"
          >
            Live Demo
          </a>
        )}
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg border-2 border-gray-100 bg-white px-4 py-3 text-center text-sm font-bold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
          >
            Code
          </a>
        )}
      </div>
    </div>
  );
}
