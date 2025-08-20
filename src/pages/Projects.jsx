import React from 'react'

export default function Projects() {
  const projects = [
    {
      title: "Stranger Bird YouTube Channel",
      role: "Editor & Presenter",
      description: "Created and edited engaging video content, managed channel growth and audience engagement",
      tech: ["Video Editing", "Content Creation", "Presenting"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "NAHS Creative Solutions",
      role: "Graphic Designer",
      description: "Designed visual content for various clients, created brand identities and marketing materials",
      tech: ["Photoshop", "Illustrator", "Branding"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Clioscape Cinematography",
      role: "Photographer",
      description: "Captured professional photographs for events and commercial projects",
      tech: ["Photography", "Photo Editing", "Visual Storytelling"],
      color: "from-green-500 to-teal-500"
    }
  ]

  return (
    <section id="projects" className="min-h-screen py-20 px-4 bg-gray-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Projects & Experience
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl blur-xl"
                   style={{ backgroundImage: `linear-gradient(to right, ${project.color.split(' ')[1]}, ${project.color.split(' ')[3]})` }}></div>
              <div className="relative bg-gray-900/90 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-all duration-300">
                <h3 className={`text-2xl font-bold mb-2 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                  {project.title}
                </h3>
                <p className="text-purple-400 text-sm mb-4">{project.role}</p>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}