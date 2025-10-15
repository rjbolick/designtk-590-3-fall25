export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-8 py-16">
        {/* Header Section */}
        <header className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">Ryan Bolick</h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-light">
            Designer • Developer • Dreamer
          </p>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto">
          {/* About Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
              About Me
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Hey there! I&apos;m Ryan, a passionate designer and developer
                who loves creating beautiful, functional experiences. When
                I&apos;m not coding or designing, you&apos;ll find me exploring
                new technologies, sketching ideas, or enjoying a good cup of
                coffee.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                I believe in the power of thoughtful design and clean code to
                solve real problems and make the world a little more delightful.
              </p>
            </div>
          </section>

          {/* Fun Facts Grid */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
              Fun Facts
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="font-bold text-lg mb-2">Design Enthusiast</h3>
                <p className="text-blue-100">
                  Love exploring color theory and typography
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
                <div className="text-3xl mb-3">💻</div>
                <h3 className="font-bold text-lg mb-2">Code Craftsman</h3>
                <p className="text-purple-100">
                  Building things that matter, one line at a time
                </p>
              </div>

              <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
                <div className="text-3xl mb-3">☕</div>
                <h3 className="font-bold text-lg mb-2">
                  Not a Coffee Connoisseur
                </h3>
                <p className="text-pink-100">
                  Fueling creativity with the perfect brew
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
                <div className="text-3xl mb-3">🚀</div>
                <h3 className="font-bold text-lg mb-2">Innovation Seeker</h3>
                <p className="text-green-100">
                  Always excited about what&apos;s next in tech
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
                <div className="text-3xl mb-3">📚</div>
                <h3 className="font-bold text-lg mb-2">Lifelong Learner</h3>
                <p className="text-orange-100">
                  Constantly expanding my knowledge horizons
                </p>
              </div>

              <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-bold text-lg mb-2">Problem Solver</h3>
                <p className="text-teal-100">
                  Turning complex challenges into elegant solutions
                </p>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
              What I Love Working With
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Figma",
                "Design Systems",
                "User Experience",
                "Web Development",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-lg">
              <h2 className="text-2xl font-bold mb-4">
                Let&apos;s Create Something Amazing Together!
              </h2>
              <p className="text-blue-100 mb-6">
                I&apos;m always excited to collaborate on interesting projects
                and learn new things.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <a
                  href="mailto:ryan@example.com"
                  className="bg-white text-blue-600 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
                >
                  Get in Touch
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-blue-600 transition-colors"
                >
                  View My Work
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p>Built with ❤️ using Next.js and Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}
