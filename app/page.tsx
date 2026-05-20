export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 scroll-smooth">

      {/* ✅ UNDER CONSTRUCTION BANNER */}
      <div className="fixed top-0 w-full bg-red-600 text-white text-center py-2 z-[100] font-semibold">
        🚧 Website Under Construction — New features coming soon 🚧
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-10 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="font-bold text-lg">Dr. Chaki</h1>
          <div className="space-x-6 text-sm">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#skills" className="hover:text-blue-600">Skills</a>
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center pt-44 pb-28 px-6 bg-gradient-to-br from-indigo-600 via-blue-500 to-purple-600 text-white">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
          Dr. Chaki
        </h1>

        <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-2xl mx-auto">
          Engineer • Data Specialist • Building Scalable Digital Solutions
        </p>

        <div className="flex justify-center gap-4">
          <a href="#contact">
            <button className="px-8 py-3 rounded-full bg-white text-black font-semibold shadow-lg hover:scale-105 transition">
              Contact Me
            </button>
          </a>

          <a href="#services">
            <button className="px-8 py-3 rounded-full border border-white hover:bg-white hover:text-black transition">
              My Services
            </button>
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>

        <p className="text-gray-600 text-lg leading-relaxed">
          I am an engineering professional focused on designing scalable systems,
          managing data efficiently, and solving real-world technical challenges.
          This platform will evolve into a full engineering and digital services hub.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6 bg-white">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {["Engineering", "Databases", "System Design", "Data Analysis"].map(
            (skill) => (
              <div
                key={skill}
                className="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition text-center font-medium"
              >
                {skill}
              </div>
            )
          )}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Services (Coming Soon)
        </h2>

        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
          {[
            "Engineering Consulting",
            "Data System Design",
            "Custom Technical Solutions",
          ].map((item) => (
            <div
              key={item}
              className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition text-center"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-gray-100">
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>

        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">Project 1</h3>
            <p className="text-gray-600 text-sm">
              Database-driven system for managing structured data efficiently.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">Project 2</h3>
            <p className="text-gray-600 text-sm">
              Engineering solution focused on optimizing workflows and automation.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="font-semibold text-lg mb-2">Project 3</h3>
            <p className="text-gray-600 text-sm">
              Data analysis project providing insights and visualization tools.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-28 px-6 text-center bg-gray-900 text-white"
      >
        <h2 className="text-4xl font-bold mb-6">Contact</h2>

        <p className="mb-8 text-gray-400 text-lg">
          Open for collaborations and future service inquiries
        </p>

        <a href="mailto:your@email.com">
          <button className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition">
            Email Me
          </button>
        </a>
      </section>

    </main>
  );
}