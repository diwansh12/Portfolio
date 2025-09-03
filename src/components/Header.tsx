import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, Download, Github, Linkedin, Mail } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/50 shadow-xl'
        : 'bg-transparent'
    }`}>
      <div className="container-width section-padding">
        <div className="flex items-center justify-between h-24">
          {/* Enhanced Logo */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
              <span className="text-white font-black text-xl">D</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors duration-300">Diwansh</span>
              <span className="text-sm text-slate-600 font-semibold">Full-Stack Developer</span>
            </div>
          </div>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {[
              { label: 'About', id: 'about' },
              { label: 'Projects', id: 'projects' },
              { label: 'Skills', id: 'skills' },
              { label: 'Contact', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-slate-600 hover:text-slate-900 transition-all duration-300 font-bold text-lg group"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-primary to-purple-600 rounded-full transition-all duration-300 group-hover:w-full shadow-lg" />
              </button>
            ))}

            {/* Enhanced Social Icons */}
            <div className="flex items-center gap-4 ml-6 pl-6 border-l border-slate-200">
              <a
                href="https://github.com/diwansh12"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-slate-100 hover:bg-slate-900 text-slate-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md hover:shadow-lg"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/diwansh-sood-201ab0239"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md hover:shadow-lg"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:diwansh1112@gmail.com"
                className="w-11 h-11 bg-slate-100 hover:bg-emerald-600 text-slate-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md hover:shadow-lg"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <Button
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold px-8 py-3 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-xl"
              onClick={() => window.open('/Resume.pdf', '_blank')}
            >
              <Download className="w-5 h-5 mr-2" />
              Resume
            </Button>
          </nav>

          {/* Enhanced Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-12 h-12 bg-slate-100 hover:bg-primary hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
          >
            {isMenuOpen ? <X size={24} className="font-bold" /> : <Menu size={24} className="font-bold" />}
          </button>
        </div>

        {/* Enhanced Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-24 left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200/50 shadow-2xl animate-slide-down rounded-b-2xl mx-4">
            <nav className="flex flex-col p-8 space-y-6">
              {[
                { label: 'About', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Skills', id: 'skills' },
                { label: 'Contact', id: 'contact' }
              ].map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-slate-600 hover:text-slate-900 transition-all duration-300 font-bold text-xl py-3 px-4 rounded-xl hover:bg-slate-50 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.label}
                </button>
              ))}

              <div className="border-t border-slate-200 pt-6 mt-6">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <a
                    href="https://github.com/diwansh12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-100 hover:bg-slate-900 text-slate-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/diwansh-sood-201ab0239"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href="mailto:diwansh1112@gmail.com"
                    className="w-12 h-12 bg-slate-100 hover:bg-emerald-600 text-slate-600 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <Mail className="w-6 h-6" />
                  </a>
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl"
                  onClick={() => window.open('/Resume.pdf', '_blank')}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
