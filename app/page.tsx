"use client";

import { useState } from "react";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Brand Identity Design",
      category: "branding",
      description: "Complete brand identity system for tech startup",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 2,
      title: "Magazine Editorial",
      category: "editorial",
      description: "Fashion magazine spread design and layout",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 3,
      title: "Product Packaging",
      category: "packaging",
      description: "Eco-friendly packaging design for organic products",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 4,
      title: "Digital Marketing Campaign",
      category: "digital",
      description: "Social media campaign for fashion brand",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 5,
      title: "Corporate Branding",
      category: "branding",
      description: "Visual identity for financial services company",
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: 6,
      title: "Restaurant Menu Design",
      category: "print",
      description: "Elegant menu design for upscale restaurant",
      color: "from-amber-500 to-orange-500",
    },
    {
      id: 7,
      title: "App Interface Design",
      category: "digital",
      description: "Mobile app UI/UX for fitness application",
      color: "from-teal-500 to-green-500",
    },
    {
      id: 8,
      title: "Book Cover Design",
      category: "editorial",
      description: "Cover design for contemporary fiction novel",
      color: "from-rose-500 to-pink-500",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "branding", label: "Branding" },
    { id: "editorial", label: "Editorial" },
    { id: "packaging", label: "Packaging" },
    { id: "digital", label: "Digital" },
    { id: "print", label: "Print" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Creative Studio
            </h1>
            <div className="flex gap-6">
              <a href="#work" className="hover:text-purple-600 transition-colors">
                Work
              </a>
              <a href="#about" className="hover:text-purple-600 transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-purple-600 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Graphic Designer
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Creating visual experiences that inspire, engage, and communicate
            powerful stories through design
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all">
            View My Work
          </button>
        </div>
      </section>

      {/* Filter Section */}
      <section id="work" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === cat.id
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div
                className={`h-64 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                <div className="relative z-10 text-white text-center p-6">
                  <div className="text-6xl mb-4">🎨</div>
                  <p className="text-sm font-medium opacity-90">
                    {project.category.toUpperCase()}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-xl">
          <h2 className="text-4xl font-bold mb-6 text-center">About Me</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              I'm a passionate graphic designer with over 8 years of experience
              creating compelling visual identities, marketing materials, and
              digital experiences. My approach combines strategic thinking with
              creative execution to deliver designs that not only look beautiful
              but also achieve business objectives.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">150+</div>
                <div className="text-gray-600 dark:text-gray-400">Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-600 mb-2">50+</div>
                <div className="text-gray-600 dark:text-gray-400">Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">15</div>
                <div className="text-gray-600 dark:text-gray-400">Awards</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-600 mb-2">8+</div>
                <div className="text-gray-600 dark:text-gray-400">Years</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Get in touch and
            let's create something amazing together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@example.com"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Email Me
            </a>
            <a
              href="#"
              className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all border border-gray-200 dark:border-gray-700"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-600 dark:text-gray-400">
              © 2024 Creative Studio. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-colors"
              >
                Behance
              </a>
              <a
                href="#"
                className="text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-colors"
              >
                Dribbble
              </a>
              <a
                href="#"
                className="text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
