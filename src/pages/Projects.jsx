import Layout from "../components/Layout"
import ProjectCard from "../components/ProjectCard"
import { useTheme } from "../context/ThemeContext"
import { ProjectsData } from "../constants/projects"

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
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>

          <p className="text-[12px] mt-12 text-center opacity-60">more projects brewing...</p>
        </div>
      </section>
    </Layout>
  )
}

export default Projects
