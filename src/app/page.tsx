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
    <div className="scene" aria-hidden="true">
      <div className="river"/>
      <span/><span/><span/>
    </div>
    <main>
      <section id="home">
        <div className="wrap intro">
          <div>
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
            <Image src="/ascii_output_my_image.png" width={1324} height={1726} sizes="320px" quality={75} alt="ASCII portrait of Jenson T Rajan" preload/>
          </figure>
        </div>
        <a className="down" href="#about" aria-label="Skip to about"><ArrowDown/></a>
      </section>
      <section id="about" className="wrap block">
        <h2>/about</h2>
        <p>I’m Jenson, a final-year computer science student. I love building tools, researching how things work and reading in my spare time. I just like to explore sys designs, build them to learn, implement them and sometimes just create a project out of it. If you ask me, why? I guess I just love to build things. </p>
      </section>
      <section id="experience" className="wrap block">
        <h2>/experience</h2>
        {jobs.map(([name,role,date,work]) => <div className="job" key={name}>
          <small>{date}</small><h3>{name}</h3><strong>{role}</strong><p>{work}</p>
        </div>)}
      </section>
      <section className="wrap block" id="projects">
        <h2>/projects</h2>
        <div className="cards">{projects.map(p =>
          <article key={p.id} className={p.pinned ? "pinned" : ["titan", "uotf"].includes(p.id) ? "building" : ""}>
            <h3>{p.title}{p.pinned && <Pin aria-label="Pinned" size={17}/>}</h3>
            <p>{p.description}</p>
            <small>{p.tags.join(" · ")}</small>
            {p.githubUrl && <div className="links">
              <a href={p.githubUrl}>View code <ArrowUpRight/></a>
              {p.demo && <a href={p.demo}>{p.id==="termkit" ? "Gallery" : "Releases"} <ArrowUpRight/></a>}
            </div>}
          </article>)}</div>
      </section>
    </main>
    <footer className="wrap">© 2026 Jenson T Rajan <a href="#home">Back to top ↑</a></footer>
  </>
}
