import { Link } from "react-router-dom"
import { ProjectsData, featuredProjects } from "../constants/projects"
import { skillGroups } from "../constants/skills"
import ContributionGraph from "./ContributionGraph"
import ProjectCard from "./ProjectCard"

function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="design-surface compact-surface scroll-mt-28">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="about-heading" className="profile-label">About</h2>
        <Link to="/contact" className="work-link inline-flex gap-2 items-center text-[13px] font-medium">
          <span className="availability-dot" aria-hidden="true" />
          Open to Software Engineering roles
        </Link>
      </div>
      <p className="mt-3 text-[21px] leading-tight font-semibold tracking-tight">Hi, I&apos;m Harsh Barnawa.</p>
      <p className="mt-2 text-[15px] leading-relaxed">
        I’m a full-stack developer and computer science undergraduate building developer tools,
        real-time applications and interactive learning platforms.
      </p>
      <p className="mt-2 text-[15px] leading-relaxed">
        I created <a className="profile-link" href="https://marketplace.visualstudio.com/items?itemName=HarshBarnawa.openguido" target="_blank" rel="noopener noreferrer">OpenGuido</a>,
        a published VS Code extension with 1,150+ offline snippets, and{" "}
        <a className="profile-link" href="https://bnb-learning.vercel.app/" target="_blank" rel="noopener noreferrer">BNB Learning</a>,
        where students learn to code by building projects step by step. The platform automatically verifies coding submissions from GitHub and gives feedback on each task.
      </p>
    </section>
  )
}

function FeaturedWork() {
  return (
    <section id="featured" className="scroll-mt-28" aria-labelledby="featured-heading">
      <div className="mb-5 flex flex-wrap justify-between items-baseline gap-3">
        <h2 id="featured-heading" className="profile-heading">Featured projects</h2>
        <Link className="work-link text-[13px] font-medium" to="/projects">View all {ProjectsData.length} projects →</Link>
      </div>
      <div className="project-grid grid grid-cols-1 sm:grid-cols-2 items-stretch gap-5">
        {featuredProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="profile-heading mb-5">Technical skills</h2>
      <dl className="design-surface compact-surface">
        {skillGroups.map(([group, skills]) => (
          <div key={group} className="skill-line">
            <dt className="text-[13px] font-medium">{group}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {skills.map((skill) => <span className="skill-name" key={skill}>{skill}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Background() {
  return (
    <section aria-labelledby="background-heading">
      <h2 id="background-heading" className="profile-heading mb-5">Education &amp; community</h2>
      <div className="design-surface compact-surface">
        <div className="flex flex-wrap justify-between gap-2 items-center">
          <h3 className="text-[16px] font-semibold">B.Tech in Computer Science and Engineering</h3>
          <span className="text-[13px]">Expected June 2028</span>
        </div>
        <p className="mt-1 text-sm">Sri Aurobindo Institute of Technology, Indore · RGPV</p>
        <div className="mt-5 pt-5 border-t border-current/15 grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="text-[15px] font-semibold">
              <a className="work-link" href="https://x.com/harshbarnawa/status/1958236925476712811?s=20" target="_blank" rel="noopener noreferrer">Google Student Ambassador ↗</a>
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed">I helped students on campus discover Google tools and student programs.</p>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold">
              <a className="work-link" href="https://x.com/harshbarnawa/status/2134541664387727678" target="_blank" rel="noopener noreferrer">TiE Global Summit 2026 ↗</a>
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed">I volunteered with the event team in Indore and met founders from around the world.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomeSections() {
  return (
    <div className="home-sections">
      <About />
      <FeaturedWork />
      <section aria-labelledby="achievements-heading">
        <h2 id="achievements-heading" className="profile-heading mb-5">Achievements</h2>
        <div className="design-surface compact-surface text-[14px] leading-relaxed">
          <p>Solved 200+ problems on <a href="https://codeforces.com/profile/harshbarnawa.info" className="profile-link" target="_blank" rel="noopener noreferrer">Codeforces</a> (1100+ rating) and 100+ on <a href="https://leetcode.com/u/harshtemp/" className="profile-link" target="_blank" rel="noopener noreferrer">LeetCode</a>.</p>
          <p className="mt-2">Published <a className="profile-link" target="_blank" rel="noopener noreferrer" href="https://marketplace.visualstudio.com/items?itemName=HarshBarnawa.openguido">OpenGuido on the VS Code Marketplace</a> and expanded its searchable catalog by 20%.</p>
        </div>
      </section>
      <Skills />
      <Background />
      <section aria-labelledby="activity-heading">
        <div className="flex flex-wrap gap-2 items-baseline justify-between mb-5">
          <h2 id="activity-heading" className="profile-heading">GitHub activity</h2>
          <a href="https://github.com/harshbarnawa" className="work-link text-[13px]" target="_blank" rel="noopener noreferrer">View profile ↗</a>
        </div>
        <div className="design-surface compact-surface"><ContributionGraph /></div>
      </section>
      <section className="design-surface compact-surface flex flex-wrap gap-4 items-center justify-between" aria-labelledby="connect-heading">
        <div className="min-w-0">
          <h2 id="connect-heading" className="profile-heading">Get in touch</h2>
          <a className="work-link inline-block mt-2 break-all" href="mailto:harshbarnawa.info@gmail.com">harshbarnawa.info@gmail.com</a>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-[14px] font-medium">
          <a className="work-link" href="https://www.linkedin.com/in/harsh-barnawa/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <Link className="work-link" to="/contact">Contact →</Link>
        </div>
      </section>
    </div>
  )
}

export default HomeSections
