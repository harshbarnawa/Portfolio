import { useState } from "react"
import Layout from "../components/Layout"
import { useTheme } from "../context/ThemeContext"
import { ProjectsData } from "../constants/projects"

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

function Projects() {
  const { isDark: darkMode } = useTheme()

  return (
    <Layout>
      <section className={`relative z-10 border-t min-h-screen ${darkMode ? "border-[#262626]" : "border-[#d8d8d8]"}`}>
        <div className="max-w-6xl mx-auto px-5 md:px-6 pt-32 md:pt-40 pb-24">
          <div className="mb-8 md:mb-10">
            <h1 className="text-[11px] uppercase tracking-[3px] font-semibold">Projects</h1>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Selected work</h2>
              <span className="text-xs opacity-70">{ProjectsData.length} projects</span>
            </div>
          </div>

          <div className="project-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {ProjectsData.map((project) => (
              <article
                key={project.title}
                className={`project-tile design-surface group flex flex-col min-w-0 border rounded-[20px] overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-1 ${darkMode ? "border-[#262626] bg-[#151515]/70" : "border-[#d8d8d8] bg-[#efefef]/70"}`}
              >
                <ProjectPreview project={project} />
                <div className="project-info flex flex-1 flex-col min-w-0 p-5 gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">{project.category}</span>
                    {project.status && (
                      <span className="text-[10px] font-medium border border-current/20 rounded-full px-2 py-0.5">{project.status}</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-[18px] leading-tight tracking-[-0.02em] break-words">{project.title}</h3>
                  <p className="text-[13px] leading-[1.65] opacity-80">{project.desc}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-3 border-t border-current/10 text-[12px] font-medium">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" aria-label={`View ${project.title} live site`} className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Live demo ↗</a>
                    )}
                    <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source code`} className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Source code ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-[12px] mt-12 text-center opacity-60">more projects brewing...</p>
        </div>
      </section>
    </Layout>
  )
}

export default Projects
