"use client"

import { useState } from "react"
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  function toggleTheme() {
    const root = document.documentElement
    const theme = root.dataset.theme === "light" ? "dark" : "light"
    root.dataset.theme = theme
    try { localStorage.setItem("theme", theme) } catch {}
  }
  return <header onKeyDown={e => { if (e.key === "Escape") setOpen(false) }}>
    <div className="wrap bar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><b>&gt;_</b> Jenson T Rajan</a>
      <nav id="links" className={open ? "opened" : ""} onClick={() => setOpen(false)}>
        {["Home","About","Experience","Projects"].map(label =>
          <a key={label} href={"#" + label.toLowerCase()}>{label}</a>)}
        <a className="resume" href="/Jenson_Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15}/></a>
      </nav>
      <button onClick={toggleTheme} aria-label="Toggle light and dark mode"><Sun/><Moon/></button>
      <button className="hamburger" aria-label="Toggle navigation" aria-controls="links" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
