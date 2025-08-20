import React from 'react'

export default function Skills() {
  const skills = {
    "Programming": ["JavaScript", "React", "Python", "HTML/CSS", "Tailwind CSS"],
    "Design": ["Photoshop", "Illustrator", "UI/UX Design", "Branding"],
    "Video & Media": ["Video Editing", "Photography", "Content Creation"],
    "Soft Skills": ["Communication", "Team Work", "Problem Solving", "Self-Motivated"]
  }

  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Skills & Expertise
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={index} className="bg-gray-800/30 p-6 rounded-xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">{category}</h3>
              <div className="space-y-3">
                {items.map((skill, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-gray-300">{skill}</span>
                    <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        style={{ width: `${Math.random() * 30 + 70}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}