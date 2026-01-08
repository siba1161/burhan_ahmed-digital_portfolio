import ProjectCard from './components/ProjectCard';

export default function Home() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with real-time inventory, Stripe payments, and an admin dashboard.',
      tags: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind'],
      demoUrl: '#',
      repoUrl: '#',
      highlight: false,
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task manager with drag-and-drop boards, team workspaces, and deadline notifications.',
      tags: ['React', 'Framer Motion', 'Firebase'],
      demoUrl: '#',
      repoUrl: '#',
      highlight: true, // Showcasing the "Featured" style from reference
    },
    {
      title: 'AI Content Generator',
      description: 'SaaS application leveraging OpenAI API to help marketers generate blog posts and social media copy.',
      tags: ['OpenAI', 'Node.js', 'PostgreSQL'],
      demoUrl: '#',
      repoUrl: '#',
      highlight: false,
    },
  ];

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section - Reference Clone */}
      {/* Background Image with Dark Blue Overlay */}
      <section className="relative flex min-h-[85vh] w-full flex-col items-center justify-center text-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center bg-no-repeat"
        ></div>
        {/* Overlay - Reference Color: rgba(30, 58, 138, 0.85) */}
        <div className="absolute inset-0 z-10 bg-blue-900/90 mix-blend-multiply"></div>
        {/* Additional Gradient for depth */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-blue-950/50 to-blue-900/90"></div>

        <div className="relative z-20 max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="mb-6 inline-block rounded-full bg-blue-800/50 border border-blue-400/30 px-6 py-2 text-sm font-semibold tracking-wider text-blue-100 uppercase backdrop-blur-sm">
            Available for immediate hire
          </span>
          <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            Software solutions that <br />
            <span className="text-yellow-400">drive growth.</span>
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-xl text-blue-100 leading-relaxed">
            I help businesses solve complex problems with elegant, high-performance code. currently focused on Next.js and Cloud Architecture.
          </p>
          <div className="flex flex-col justify-center gap-5 sm:flex-row">
            <a
              href="#projects"
              className="rounded-md bg-yellow-400 px-10 py-4 text-base font-bold text-blue-900 shadow-lg transition-all hover:scale-105 hover:bg-yellow-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border-2 border-white/20 bg-white/10 px-10 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white/40"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Curve Decorator at bottom (Optional but nice touch for modern feel) */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-24 bg-gradient-to-b from-transparent to-white"></div>
      </section>


      {/* Projects Section (Styled as 'Services' grid from reference) */}
      <section id="projects" className="relative z-30 -mt-20 w-full px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3 items-start">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Why Us Section - Alternating Background (White) */}
      <section id="about" className="w-full bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="mb-12 lg:mb-0">
              <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">Why work with me?</h2>
              <h3 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Clean code, <br />
                Scalable architecture.
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Like the reference site structure, I focus on clarity and professionalism. I don't just write code; I build sustainable digital assets.
              </p>
              <ul className="space-y-4">
                {[
                  'Type-Safe reliability with TypeScript',
                  'Lightning fast Next.js performance',
                  'Modern, responsive UI/UX',
                  'SEO optimized from the ground up'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Image/Graphic */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gray-100 overflow-hidden shadow-2xl border-4 border-white">
                {/* Visual placeholder for 'About' image */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                  <div className="text-blue-200">
                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Decorative blob */}
              <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Reference Style CTA Banner */}
      <section id="contact" className="w-full bg-gray-50 py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-blue-900 px-6 py-20 text-center shadow-2xl sm:px-12">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

            <h2 className="relative z-10 mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
              Ready to elevate your digital presence?
            </h2>
            <p className="relative z-10 mx-auto max-w-xl text-lg text-blue-100 mb-10">
              Let's discuss how I can help bring your project to life with the same quality and attention to detail.
            </p>
            <div className="relative z-10">
              <a
                href="mailto:contact@example.com"
                className="inline-block rounded-md bg-yellow-400 px-8 py-4 text-base font-bold text-blue-900 shadow-md transition-all hover:bg-yellow-300 hover:scale-105"
              >
                Start a Conversation
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
