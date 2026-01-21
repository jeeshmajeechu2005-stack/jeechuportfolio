
import React, { useState } from 'react';
import { PERSONAL_INFO, EDUCATIONS, SKILLS, CERTIFICATIONS, EXTRA_CURRICULAR } from './constants';
import GeminiAssistant from './components/GeminiAssistant';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-white/5 px-6 py-4">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <h1 className="text-xl font-bold gradient-text tracking-tighter uppercase">Jeeshma C</h1>
      <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
        <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
        <a href="#education" className="hover:text-teal-400 transition-colors">Education</a>
        <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
        <a href="#extra" className="hover:text-teal-400 transition-colors">Extra-Curricular</a>
        <a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
    <div className="inline-block px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-xs font-bold uppercase tracking-widest mb-6">
      Aspiring Computer Scientist
    </div>
    <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight">
      Building <span className="gradient-text">Solutions</span><br />
      with <span className="mono">Code.</span>
    </h1>
    <p className="max-w-2xl text-slate-400 text-lg md:text-xl leading-relaxed mb-10">
      {PERSONAL_INFO.objective}
    </p>
    <div className="flex flex-wrap justify-center gap-4">
      <a href="#contact" className="px-8 py-3 bg-teal-600 hover:bg-teal-500 text-white rounded-lg font-bold transition-all transform hover:scale-105 shadow-lg shadow-teal-500/20">
        Get In Touch
      </a>
      <a href="#education" className="px-8 py-3 glass-card hover:bg-white/5 text-white rounded-lg font-bold transition-all">
        View Journey
      </a>
    </div>
  </section>
);

const SkillCard = ({ name, level, category }: { name: string, level: number, category: string }) => (
  <div className="p-4 glass-card rounded-xl group transition-all hover:border-teal-500/50">
    <div className="flex justify-between items-center mb-3">
      <span className="font-semibold text-slate-200">{name}</span>
      <span className="text-xs font-mono text-teal-400">{level}%</span>
    </div>
    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
      <div 
        className="h-full bg-gradient-to-right from-teal-500 to-blue-500 group-hover:from-teal-400 group-hover:to-blue-400 transition-all duration-1000"
        style={{ width: `${level}%` }}
      ></div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Programming', 'Web', 'Database', 'Tools', 'Soft Skills'];

  const filteredSkills = activeCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <div className="relative min-h-screen selection:bg-teal-500/30">
      <Navbar />
      
      <main className="max-w-6xl mx-auto">
        <Hero />

        {/* About & Education */}
        <section id="about" className="py-24 px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="text-teal-500">01.</span> About Me
              </h2>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  I am a passionate BSC Computer Science student at <strong>Nallamuthu Gounder Mahalingam College</strong>. 
                  My journey in technology is driven by a deep curiosity for how real-time software solutions can solve complex problems.
                </p>
                <p>
                  Beyond coding, I am a dedicated <strong>NCC Cadet</strong> (27(k) BN NCC PALAKKAD), which has instilled in me 
                  a high sense of discipline, teamwork, and leadership. I believe these qualities are just as crucial in 
                  software development as technical proficiency.
                </p>
                <div className="pt-4 grid grid-cols-2 gap-4 text-sm font-mono">
                  <div><span className="text-teal-400">DOB:</span> {PERSONAL_INFO.dob}</div>
                  <div><span className="text-teal-400">Gender:</span> {PERSONAL_INFO.gender}</div>
                  <div className="col-span-2">
                    <span className="text-teal-400">Languages:</span> {PERSONAL_INFO.languages.join(', ')}
                  </div>
                </div>
              </div>
            </div>

            <div id="education">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="text-teal-500">02.</span> Education
              </h2>
              <div className="space-y-8 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
                {EDUCATIONS.map((edu, idx) => (
                  <div key={idx} className="relative pl-10 group">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-teal-500 bg-slate-900 z-10 group-hover:bg-teal-500 transition-colors"></div>
                    <div className="glass-card p-6 rounded-xl transition-all hover:translate-x-2">
                      <span className="text-xs text-teal-400 font-mono mb-2 block">{edu.period}</span>
                      <h3 className="text-xl font-bold text-slate-100">{edu.degree}</h3>
                      <p className="text-teal-500 font-medium">{edu.institution}</p>
                      <p className="text-slate-400 text-sm mt-1">{edu.location}</p>
                      <div className="mt-4 flex items-center gap-2">
                        <span className="px-2 py-1 rounded bg-teal-500/10 text-teal-400 text-xs font-bold">Score: {edu.percentage}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-24 px-6">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-4">
            <span className="text-teal-500">03.</span> Technical Proficiency
          </h2>
          <p className="text-slate-400 mb-10 max-w-2xl">
            My diverse toolkit spans core programming languages, modern web technologies, and essential productivity tools.
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat 
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredSkills.map((skill, idx) => (
              <SkillCard key={idx} {...skill} />
            ))}
          </div>
        </section>

        {/* Certifications & Extra Curricular */}
        <section id="extra" className="py-24 px-6 bg-slate-950/30">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="text-teal-500">04.</span> Certifications
              </h2>
              <div className="grid gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="glass-card p-5 rounded-xl border-l-4 border-teal-500 hover:bg-slate-800/80 transition-all">
                    <h3 className="font-bold text-slate-100">{cert.title}</h3>
                    <div className="flex justify-between items-center mt-2 text-sm">
                      <span className="text-slate-400">{cert.issuer}</span>
                      {cert.score && <span className="text-teal-400 font-mono">{cert.score}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="text-teal-500">05.</span> Extra-Curricular
              </h2>
              <div className="grid gap-6">
                {EXTRA_CURRICULAR.map((item, idx) => (
                  <div key={idx} className="glass-card p-6 rounded-xl hover:translate-y-[-4px] transition-all duration-300">
                    <h3 className="text-xl font-bold text-teal-400 mb-1">{item.title}</h3>
                    <p className="text-sm font-medium text-slate-300 mb-3">{item.org}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6 text-center">
          <div className="max-w-3xl mx-auto glass-card p-12 rounded-3xl border border-teal-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-600/10 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>
            
            <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
            <p className="text-slate-400 mb-10 text-lg">
              I am always open to discussing new opportunities, creative projects, or simply chatting about tech.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center justify-center gap-3 p-4 bg-slate-800/50 hover:bg-teal-600/20 rounded-xl transition-all border border-white/5 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-500 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">{PERSONAL_INFO.email}</span>
              </a>
              <a href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-3 p-4 bg-slate-800/50 hover:bg-teal-600/20 rounded-xl transition-all border border-white/5 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-500 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="font-medium">{PERSONAL_INFO.phone}</span>
              </a>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/5 text-slate-500 text-sm">
              <p>{PERSONAL_INFO.address}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} JEESHMA C. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">Built with React, Tailwind CSS & Google Gemini</p>
      </footer>

      <GeminiAssistant />
    </div>
  );
};

export default App;
