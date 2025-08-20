import React from 'react'

export default function About() {
  return (
    <section id="about" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Dynamic and versatile professional with expertise in graphic design, video editing, 
              and software engineering. Known for blending creativity with technical precision to 
              craft visually compelling content and innovative solutions.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Currently pursuing a Bachelor of Science (Special) at Sri Lanka Institute of 
              Information Technology (SLIIT), I bring a unique combination of creative and 
              technical skills to every project.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/20">
                <h3 className="text-purple-400 font-semibold mb-2">Education</h3>
                <p className="text-sm text-gray-400">BSc (Special) - SLIIT</p>
                <p className="text-sm text-gray-400">A/L Physical Science</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-pink-500/20">
                <h3 className="text-pink-400 font-semibold mb-2">Experience</h3>
                <p className="text-sm text-gray-400">Graphic Designer</p>
                <p className="text-sm text-gray-400">Video Editor</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                  <span className="text-6xl">👨‍💻</span>
                </div>
                <p className="text-gray-400">Shanuka Sarathchandra</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}