import { useState } from "react"
import { useTheme } from "../context/ThemeContext"

function ProjectPreview({ project }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <a
      href={project.live || project.repo}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} ${project.live ? "live site" : "repository"}`}
      className="project-preview block aspect-video relative overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={project.coverAccent ? { "--project-accent": project.coverAccent } : undefined}
    >
      <div className="project-cover absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center" aria-hidden="true">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">{project.category}</span>
        <span className="text-2xl sm:text-3xl font-semibold tracking-tight">{project.title}</span>
        <span className="project-cover-mark" />
      </div>
      {project.image && !imageFailed && (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 w-full h-full transition-transform duration-500 motion-safe:group-hover:scale-105 ${project.imageFit === "contain" ? "object-contain p-5 project-brand-image" : "object-cover object-top"}`}
        />
      )}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
        <span className="text-white text-[11px] uppercase tracking-[2px] border border-white/40 px-4 py-2 rounded-full backdrop-blur-sm">
          {project.live ? "View project ↗" : "View repository ↗"}
        </span>
      </div>
    </a>
  )
}

function ProjectLink({ project, href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       aria-label={children + " for " + project.title} className="work-link">
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}

export default function ProjectCard({ project }) {
  const { isDark } = useTheme()
  return (
    <article className={`project-tile design-surface group flex flex-col min-w-0 border rounded-[20px] overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-1 ${isDark ? "border-[#262626] bg-[#151515]/70" : "border-[#d8d8d8] bg-[#efefef]/70"}`}>
      <ProjectPreview project={project} />
      <div className="project-info flex flex-1 flex-col min-w-0 p-5 gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-wider opacity-75">
          {project.category}
          {project.status && <span className="border border-current/20 rounded-full px-2 py-0.5">{project.status}</span>}
        </div>
        <h3 className="font-semibold text-[19px] leading-tight tracking-tight break-words">{project.title}</h3>
        <p className="text-[14px] leading-relaxed opacity-90">{project.desc}</p>
        {project.metric && <p className="text-[13px] font-semibold">{project.metric}</p>}
        {project.stack && <p className="text-[12px] leading-relaxed opacity-80">{project.stack.join(" · ")}</p>}
        {project.study && (
          <details className="work-study text-[13px] leading-relaxed">
            <summary className="cursor-pointer font-medium py-1">
              Technical case study<span className="sr-only"> for {project.title}</span>
            </summary>
            {project.study.map((paragraph) => <p key={paragraph} className="mt-3">{paragraph}</p>)}
          </details>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 border-t border-current/10 text-[13px] font-medium">
          {project.marketplace && <ProjectLink project={project} href={project.marketplace}>VS Code Marketplace</ProjectLink>}
          {project.live && <ProjectLink project={project} href={project.live}>{project.marketplace ? "Website" : "Live demo"}</ProjectLink>}
          <ProjectLink project={project} href={project.repo}>Source code</ProjectLink>
        </div>
      </div>
    </article>
  )
}
