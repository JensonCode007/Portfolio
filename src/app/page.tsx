import Image from "next/image"
import { ArrowUpRight, Pin, Mail, ArrowDown } from "lucide-react"
import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa6"
import Navbar from "@/components/ui/Navbar"
import projects from "@/data/projects.json"

const email = "mailto:jensonrajan321@gmail.com"
const jobs = [
  ["Popkon Creatives","Website Design & Development Intern","Jul - Sep 2026","Designed and launched client websites, improved page speed and fixed mobile layout issues on live sites."],
  ["Cochin University of Science and Technology (CUSAT)","Student Researcher","May - Jun 2025","Created a dataset and character mappings for historical Malayalam manuscripts and trained CNN and Transformer models to transliterate them."]
]

export default function Home() {
  return <>
    <Navbar/>
    <main>
      <section id="home">
        <div className="wrap intro">
          <div>
            <div className="status"><i/> Open to work</div>
            <p className="hello">Hey there, I’m</p>
            <h1>Jenson<span>.</span></h1>
            <p className="bio">Software engineer building reliable backends, AI systems and interactive web experiences.</p>
            <div className="actions">
              <a className="primary" href={email+"?subject=Hello%20Jenson"}><Mail size={17}/> Say hello</a>
              <a aria-label="GitHub" href="https://github.com/JensonCode007"><FaGithub/></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/jenson-t-rajan/"><FaLinkedin/></a>
              <a aria-label="Medium" href="https://medium.com/@jensonrajan321"><FaMedium/></a>
            </div>
          </div>
          <figure>
            <figcaption><i/> <i/> <i/> <span>jenson@home:~</span></figcaption>
            <Image src="/ascii_output_my_image.png" width={1324} height={1726} sizes="300px" alt="ASCII portrait of Jenson T Rajan" preload/>
            <code>@jensoncode007<span>_</span></code>
            <svg className="cat" viewBox="0 0 26 20" aria-hidden="true" shapeRendering="crispEdges">
              <path fill="currentColor" d="M2 1h2v2h2v2h7V3h2V1h2v10h2v5h3v-6h2V8h2v9h-2v2H2v-2H0V7h2z"/>
              <path fill="var(--bg)" d="M4 8h2v3H4zm8 0h2v3h-2zm-5 5h4v1H7zm0 4h2v2H7z"/>
            </svg>
          </figure>
        </div>
        <a className="down" href="#projects" aria-label="Skip to projects"><ArrowDown/></a>
      </section>
      <section className="wrap block" id="projects">
        <h2>/projects</h2>
        <div className="cards">{projects.map(p =>
          <article key={p.id} className={p.pinned ? "pinned" : ""}>
            <h3>{p.title}{p.pinned && <Pin aria-label="Pinned" size={17}/>}</h3>
            <p>{p.description}</p>
            <small>{p.tags.join(" · ")}</small>
            {p.githubUrl && <div className="links">
              <a href={p.githubUrl}>View code <ArrowUpRight/></a>
              {p.demo && <a href={p.demo}>{p.id==="termkit" ? "Gallery" : "Releases"} <ArrowUpRight/></a>}
            </div>}
          </article>)}</div>
      </section>
      <section id="about" className="wrap block">
        <h2>/about</h2>
        <p>I’m Jenson, a final-year computer science student. I love building tools, researching how things work and reading in my spare time.</p>
      </section>
      <section id="experience" className="wrap block">
        <h2>/experience</h2>
        {jobs.map(([name,role,date,work]) => <div className="job" key={name}>
          <small>{date}</small><h3>{name}</h3><strong>{role}</strong><p>{work}</p>
        </div>)}
      </section>
    </main>
    <footer className="wrap">© 2026 Jenson T Rajan <a href="#home">Back to top ↑</a></footer>
  </>
}
