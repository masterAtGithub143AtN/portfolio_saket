import React from "react"
import { education } from "../../constants"

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-28 px-[10vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient"
    >
      {/* Title */}
      <div className="text-center mb-24">
        <h2 className="text-5xl font-bold text-white tracking-wide">
          My Education
        </h2>
        <div className="w-40 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-6 rounded-full" />
        <p className="text-gray-400 mt-6 text-lg max-w-xl mx-auto">
          A timeline of my academic growth, knowledge, and professional foundation.
        </p>
      </div>

      {/* Vertical timeline */}
      <div className="absolute left-1/2 top-[280px] bottom-0 w-[2px] bg-gradient-to-b from-purple-500 via-purple-700 to-transparent"></div>

      {/* Education Cards */}
      <div className="relative space-y-24">
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`group relative w-full sm:w-[480px] ${
                index % 2 === 0 ? "sm:mr-auto sm:ml-12" : "sm:ml-auto sm:mr-12"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute -left-[68px] top-12 hidden sm:flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-purple-500 animate-ping absolute"></div>
                <div className="w-5 h-5 rounded-full bg-purple-400 border-4 border-white z-10"></div>
              </div>

              {/* Card */}
              <div className="relative bg-gray-900 rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl backdrop-blur-md overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_0_40px_5px_rgba(130,69,236,0.5)]">
                
                {/* Glow layer */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-purple-400 shadow-md">
                      <img
                        src={edu.img}
                        alt={edu.school}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-gray-400 text-sm">{edu.school}</p>
                      <p className="text-purple-400 text-sm mt-1">{edu.date}</p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-6 h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full w-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full group-hover:w-full transition-all duration-[1500ms]"></div>
                  </div>

                  <p className="mt-4 text-gray-300 font-semibold">
                    Grade: <span className="text-purple-400">{edu.grade}</span>
                  </p>

                  <p className="mt-4 text-gray-400 leading-relaxed">
                    {edu.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education
