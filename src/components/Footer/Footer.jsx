import React from "react"
import { FaLinkedin } from "react-icons/fa"

const Footer = () => {
  const year = new Date().getFullYear()

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-[#0b0617] border-t border-white/10 py-6">
      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-4">

        {/* Name */}
        <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Saket Suman
        </h2>

        {/* Nav */}
        <nav className="flex flex-wrap justify-center gap-20 text-xs text-gray-400 uppercase tracking-wide">
          {["about", "skills", "experience", "projects", "education"].map((item) => (
            <button
              key={item}
              onClick={() => handleScroll(item)}
              className="hover:text-purple-400 transition"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Social */}
        <a
          href="https://www.linkedin.com/in/saaketsuman/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-purple-500 transition"
        >
          <FaLinkedin className="text-purple-400 text-sm" />
        </a>

        {/* Divider */}
        <div className="w-full h-px bg-white/10" />

        {/* Copyright */}
        <p className="text-[11px] text-gray-500">
          © {year} Saket Suman — Crafted with passion and precision.
        </p>

      </div>
    </footer>
  )
}

export default Footer
