import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { MapPin, Star, Calendar, ExternalLink, ArrowRight, Mail, Github, Linkedin, Code, Database, Server, Zap, Users, Award, Coffee } from "lucide-react";
import { useState, useEffect } from "react";
import {Header} from "./Header";

export default function Index() {
  const [typedText, setTypedText] = useState('');
  const roles = ['Full-Stack Developer', 'UI/UX Designer', 'DevOps Engineer', 'Problem Solver'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, roles]);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30 pt-24">
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large geometric shapes with improved gradients */}
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-gradient-to-br from-primary/8 to-purple-600/12 rounded-full blur-3xl animate-pulse" style={{animationDuration: '8s'}}></div>
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-blue-500/8 to-cyan-500/12 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s', animationDuration: '10s'}}></div>
          
          {/* Enhanced floating elements */}
          <div className="absolute top-32 left-20 w-8 h-8 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full animate-float shadow-lg" style={{animationDelay: '0s', animationDuration: '6s'}}></div>
          <div className="absolute top-48 right-32 w-6 h-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full animate-float shadow-md" style={{animationDelay: '2s', animationDuration: '4s'}}></div>
          <div className="absolute bottom-40 left-1/3 w-4 h-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full animate-float shadow-sm" style={{animationDelay: '4s', animationDuration: '5s'}}></div>

          {/* Subtle mesh gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
          
          {/* Refined grid pattern */}
          <div className="absolute inset-0 opacity-[0.015]" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(0 0 0) 1px, transparent 0)',
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="section-padding py-28 relative z-10 w-full">
          <div className="container-width">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              {/* Enhanced Left Content */}
              <div className="space-y-12">
                {/* Enhanced Status Badges */}
                <div className="flex flex-wrap gap-4 animate-fade-in">
                  <div className="inline-flex items-center gap-3 bg-emerald-50/80 backdrop-blur-sm text-emerald-700 border border-emerald-200/50 px-6 py-3 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    Open to opportunities
                  </div>
                  <div className="inline-flex items-center gap-3 bg-blue-50/80 backdrop-blur-sm text-blue-700 border border-blue-200/50 px-6 py-3 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <Star className="w-4 h-4" />
                    Big Tech Ready
                  </div>
                </div>

                {/* Enhanced Main Heading */}
                <div className="space-y-8">
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tight">
                    <span className="block text-slate-900 drop-shadow-sm animate-fade-in">Diwansh</span>
                    <span className="block bg-gradient-to-r from-primary via-purple-600 to-blue-600 bg-clip-text text-transparent drop-shadow-sm animate-fade-in" style={{animationDelay: '0.2s'}}>
                      Sood
                    </span>
                  </h1>
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-700 tracking-wide min-h-[60px]">
                    <span className="animate-fade-in">{typedText}</span>
                    <span className="animate-pulse text-primary text-4xl md:text-5xl lg:text-6xl">|</span>
                  </div>
                </div>

                {/* Enhanced Value Proposition */}
                <div className="space-y-8">
                  <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium animate-fade-in" style={{animationDelay: '0.4s'}}>
                    Building <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded-md">scalable systems</span> and
                    <span className="text-purple-600 font-bold bg-purple-600/10 px-2 py-1 rounded-md"> high-performance applications</span> that
                    serve millions of users. Specialized in <span className="text-blue-600 font-bold bg-blue-600/10 px-2 py-1 rounded-md">distributed systems</span>,
                    modern web technologies, and <span className="text-emerald-600 font-bold bg-emerald-600/10 px-2 py-1 rounded-md">algorithmic optimization</span>.
                  </p>

                  {/* Enhanced Key Strengths */}
                  <div className="grid grid-cols-2 gap-4 text-base animate-fade-in" style={{animationDelay: '0.6s'}}>
                    <div className="flex items-center gap-3 text-slate-700 p-3 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                      <div className="w-3 h-3 bg-primary rounded-full shadow-sm"></div>
                      <span className="font-semibold">System Design & Architecture</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 p-3 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-sm"></div>
                      <span className="font-semibold">Performance Optimization</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 p-3 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                      <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm"></div>
                      <span className="font-semibold">Full-Stack Development</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 p-3 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                      <div className="w-3 h-3 bg-purple-500 rounded-full shadow-sm"></div>
                      <span className="font-semibold">Team Leadership</span>
                    </div>
                  </div>
                </div>

                {/* Enhanced Impact Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in" style={{animationDelay: '0.8s'}}>
                  <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-black text-slate-900 mb-2">98%</div>
                    <div className="text-sm text-slate-600 font-semibold">Performance Score</div>
                  </div>
                  <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-black text-slate-900 mb-2">10+</div>
                    <div className="text-sm text-slate-600 font-semibold">Production Apps</div>
                  </div>
                  <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-black text-slate-900 mb-2">99.9%</div>
                    <div className="text-sm text-slate-600 font-semibold">Uptime Achieved</div>
                  </div>
                  <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="text-3xl font-black text-slate-900 mb-2">3+</div>
                    <div className="text-sm text-slate-600 font-semibold">Years Experience</div>
                  </div>
                </div>

                {/* Enhanced Tech Highlights */}
                <div className="flex flex-wrap gap-3 animate-fade-in" style={{animationDelay: '1s'}}>
                  <Badge className="bg-blue-50 text-blue-800 border-blue-200/50 px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">React/Next.js</Badge>
                  <Badge className="bg-emerald-50 text-emerald-800 border-emerald-200/50 px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">Node.js</Badge>
                  <Badge className="bg-purple-50 text-purple-800 border-purple-200/50 px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">TypeScript</Badge>
                  <Badge className="bg-orange-50 text-orange-800 border-orange-200/50 px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">AWS/Cloud</Badge>
                  <Badge className="bg-slate-50 text-slate-800 border-slate-200/50 px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">Microservices</Badge>
                </div>

                {/* Enhanced Call to Action */}
                <div className="flex flex-col sm:flex-row gap-5 animate-fade-in" style={{animationDelay: '1.2s'}}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold px-10 py-6 text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 rounded-xl"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <Mail className="w-6 h-6 mr-3" />
                    Schedule Interview
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 font-bold px-10 py-6 text-lg transition-all duration-300 hover:border-primary hover:scale-105 rounded-xl shadow-lg hover:shadow-xl"
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <ExternalLink className="w-6 h-6 mr-3" />
                    View Projects
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50 font-bold px-10 py-6 text-lg transition-all duration-300 hover:scale-105 rounded-xl shadow-lg hover:shadow-xl"
                    onClick={() => window.open('/Resume.pdf', '_blank')}
                  >
                    <ArrowRight className="w-6 h-6 mr-3" />
                    Download Resume
                  </Button>
                </div>
              </div>

              {/* Enhanced Right Visual - Professional Dashboard */}
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative animate-fade-in" style={{animationDelay: '1.4s'}}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-purple-600/15 rounded-3xl transform rotate-3 scale-105 blur-sm"></div>
                  
                  <Card className="relative w-[420px] h-[520px] bg-white/95 backdrop-blur-xl border-0 shadow-3xl rounded-3xl overflow-hidden group hover:scale-105 transition-all duration-500">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">DS</span>
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">Diwansh Sood</h3>
                            <p className="text-sm text-slate-300">Senior Full-Stack Engineer</p>
                          </div>
                        </div>
                        <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg"></div>
                      </div>
                    </div>

                    <div className="p-6 space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 shadow-sm">
                          <div className="text-2xl font-black text-emerald-700">99.9%</div>
                          <div className="text-xs text-emerald-600 font-semibold">System Uptime</div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 shadow-sm">
                          <div className="text-2xl font-black text-blue-700">40%</div>
                          <div className="text-xs text-blue-600 font-semibold">Performance Boost</div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-lg font-bold text-slate-700">Tech Proficiency</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 font-semibold">React/TypeScript</span>
                            <div className="w-28 h-3 bg-slate-200 rounded-full overflow-hidden">
                              <div className="w-[90%] h-full bg-blue-500 rounded-full shadow-sm"></div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 font-semibold">Node.js/Express</span>
                            <div className="w-28 h-3 bg-slate-200 rounded-full overflow-hidden">
                              <div className="w-[85%] h-full bg-emerald-500 rounded-full shadow-sm"></div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 font-semibold">Java/Spring Boot</span>
                            <div className="w-28 h-3 bg-slate-200 rounded-full overflow-hidden">
                              <div className="w-[85%] h-full bg-orange-500 rounded-full shadow-sm"></div>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 font-semibold">AWS/Cloud</span>
                            <div className="w-28 h-3 bg-slate-200 rounded-full overflow-hidden">
                              <div className="w-[80%] h-full bg-purple-500 rounded-full shadow-sm"></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-lg font-bold text-slate-700">Recent Achievements</h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                            <span className="text-slate-600 font-medium">Built enterprise CMS handling 50K+ users</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                            <span className="text-slate-600 font-medium">Implemented real-time booking system</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2.5 h-2.5 bg-purple-500 rounded-full"></div>
                            <span className="text-slate-600 font-medium">Optimized performance by 40%</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full font-semibold">React</span>
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full font-semibold">Node.js</span>
                        <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full font-semibold">MongoDB</span>
                        <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full font-semibold">Java</span>
                        <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full font-semibold">Docker</span>
                      </div>
                    </div>
                  </Card>

                  {/* Enhanced Floating Achievement Cards */}
                  <div className="absolute -top-6 -left-6 w-24 h-20 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl flex flex-col items-center justify-center animate-float border border-white/30">
                    <div className="text-2xl mb-1">🏆</div>
                    <span className="text-xs font-bold text-slate-700 text-center">Top Performer</span>
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-24 h-20 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl flex flex-col items-center justify-center animate-float border border-white/30" style={{animationDelay: '1s'}}>
                    <div className="text-2xl mb-1">⚡</div>
                    <span className="text-xs font-bold text-slate-700 text-center">Fast Delivery</span>
                  </div>
                  <div className="absolute top-1/2 -right-10 w-20 h-20 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl flex flex-col items-center justify-center animate-float border border-white/30" style={{animationDelay: '2s'}}>
                    <Code className="w-8 h-8 text-primary mb-1" />
                    <span className="text-xs font-bold text-slate-700 text-center">Clean Code</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced decorative elements */}
        <div className="absolute top-1/4 right-10 w-2 h-24 bg-gradient-to-b from-primary to-purple-600 rounded-full opacity-20 shadow-lg"></div>
        <div className="absolute bottom-1/4 left-10 w-2 h-20 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full opacity-20 shadow-lg"></div>
      </section>

      {/* Projects Section - Enhanced styling continues... */}
      <section id="projects" className="section-padding py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
        <div className="container-width">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">
              Production-ready applications showcasing <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded-md">system design</span>,
              <span className="text-purple-600 font-bold bg-purple-600/10 px-2 py-1 rounded-md"> scalable architecture</span>, and
              <span className="text-blue-600 font-bold bg-blue-600/10 px-2 py-1 rounded-md"> performance optimization</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Professional Portfolio Website */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br from-white to-slate-50 rounded-2xl">
              <div className="relative overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-purple-600/20 border-b flex items-center justify-center relative">
                  <img
                    src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop"
                    alt="Professional Portfolio Website"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Production
                  </div>
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    HTML/CSS/JS
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button 
                    size="sm" 
                    className="bg-white text-primary hover:bg-white/90 font-bold shadow-xl"
                    onClick={() => window.open('https://my-portfolio-rho-sage-78.vercel.app/', '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 font-bold"
                    onClick={() => window.open('https://github.com/diwansh12/MyPortfolio', '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Professional Portfolio Website</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Responsive portfolio website featuring <span className="text-primary font-bold">advanced animations</span>, 
                  dark mode toggle, and optimized performance. Showcases UI/UX design skills with 
                  <span className="text-blue-600 font-bold"> 98% Lighthouse score</span>.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 shadow-sm">
                    <div className="text-2xl font-black text-emerald-700">98%</div>
                    <div className="text-sm text-emerald-600 font-semibold">Lighthouse Score</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 shadow-sm">
                    <div className="text-2xl font-black text-blue-700">100%</div>
                    <div className="text-sm text-blue-600 font-semibold">Responsive Design</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge className="bg-orange-100 text-orange-800 border-orange-200 px-3 py-2 font-semibold">HTML5</Badge>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-2 font-semibold">CSS3</Badge>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 px-3 py-2 font-semibold">JavaScript</Badge>
                  <Badge className="bg-purple-100 text-purple-800 border-purple-200 px-3 py-2 font-semibold">UI/UX</Badge>
                </div>

                <div className="space-y-3 text-base">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Zap className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium">Advanced CSS animations and responsive design</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Server className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">Dark/Light mode with smooth transitions</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Award className="w-5 h-5 text-purple-500" />
                    <span className="font-medium">98% Google PageSpeed performance score</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Blogify Platform */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br from-white to-slate-50 rounded-2xl">
              <div className="relative overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-emerald-500/20 to-blue-600/20 border-b flex items-center justify-center relative">
                  <img
                    src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop"
                    alt="Blogify Platform"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Production
                  </div>
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    MERN Stack
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button 
                    size="sm" 
                    className="bg-white text-primary hover:bg-white/90 font-bold shadow-xl"
                    onClick={() => window.open('https://blogify-phi-seven.vercel.app/', '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 font-bold"
                    onClick={() => window.open('https://github.com/diwansh12/Blogify', '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Blogify - Professional Blog Platform</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Modern, full-featured blogging platform empowering users to create and manage professional blogs. 
                  Built with <span className="text-emerald-600 font-bold">MERN stack</span> and featuring 
                  <span className="text-blue-600 font-bold"> 40% faster load times</span>.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 shadow-sm">
                    <div className="text-2xl font-black text-emerald-700">40%</div>
                    <div className="text-sm text-emerald-600 font-semibold">Faster Load Times</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 shadow-sm">
                    <div className="text-2xl font-black text-blue-700">100%</div>
                    <div className="text-sm text-blue-600 font-semibold">Multi-user Support</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-2 font-semibold">React</Badge>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-3 py-2 font-semibold">Node.js</Badge>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-3 py-2 font-semibold">MongoDB</Badge>
                  <Badge className="bg-cyan-100 text-cyan-800 border-cyan-200 px-3 py-2 font-semibold">Tailwind CSS</Badge>
                </div>

                <div className="space-y-3 text-base">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Users className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium">Multi-user authentication and role management</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Server className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">RESTful API with MongoDB integration</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Zap className="w-5 h-5 text-orange-500" />
                    <span className="font-medium">Rich text editor with image upload</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SheyRooms Booking Platform */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br from-white to-slate-50 rounded-2xl">
              <div className="relative overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-rose-500/20 to-orange-600/20 border-b flex items-center justify-center relative">
                  <img
                    src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop"
                    alt="SheyRooms Booking Platform"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Production
                  </div>
                  <div className="absolute top-4 left-4 bg-rose-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Full-Stack
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button 
                    size="sm" 
                    className="bg-white text-primary hover:bg-white/90 font-bold shadow-xl"
                    onClick={() => window.open('https://sheyrooms-frontend.vercel.app/', '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 font-bold"
                    onClick={() => window.open('https://github.com/diwansh12/Sheyrooms', '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">SheyRooms - Hotel Booking Platform</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Full-stack room booking platform replicating OYO/Airbnb functionality. Features 
                  <span className="text-rose-600 font-bold"> secure payment integration</span> with PayPal and 
                  <span className="text-orange-600 font-bold"> JWT authentication</span>.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-rose-50 p-4 rounded-xl border border-rose-200 shadow-sm">
                    <div className="text-2xl font-black text-rose-700">100%</div>
                    <div className="text-sm text-rose-600 font-semibold">Secure Payments</div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-xl border border-orange-200 shadow-sm">
                    <div className="text-2xl font-black text-orange-700">JWT</div>
                    <div className="text-sm text-orange-600 font-semibold">Authentication</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-2 font-semibold">React</Badge>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-3 py-2 font-semibold">Node.js</Badge>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-3 py-2 font-semibold">MongoDB</Badge>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 px-3 py-2 font-semibold">PayPal API</Badge>
                  <Badge className="bg-purple-100 text-purple-800 border-purple-200 px-3 py-2 font-semibold">Bootstrap</Badge>
                </div>

                <div className="space-y-3 text-base">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="font-medium">Secure PayPal payment integration</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Users className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">JWT-based user authentication system</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Database className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium">Room filtering and booking management</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CloudDocs Management System */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 bg-gradient-to-br from-white to-slate-50 rounded-2xl">
              <div className="relative overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border-b flex items-center justify-center relative">
                  <img
                    src="https://images.unsplash.com/photo-1551808525-51a94da548ce?w=600&h=400&fit=crop"
                    alt="CloudDocs Management System"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Production
                  </div>
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Enterprise
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button 
                    size="sm" 
                    className="bg-white text-primary hover:bg-white/90 font-bold shadow-xl"
                    onClick={() => window.open('https://cloud-docs-tan.vercel.app/', '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 font-bold"
                    onClick={() => window.open('https://github.com/diwansh12/CloudDocs', '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">CloudDocs - Document Management System</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Enterprise-grade document management platform with <span className="text-indigo-600 font-bold">TypeScript</span> frontend and 
                  <span className="text-purple-600 font-bold"> Java Spring Boot</span> backend. Features comprehensive workflow automation and secure document storage.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200 shadow-sm">
                    <div className="text-2xl font-black text-indigo-700">100%</div>
                    <div className="text-sm text-indigo-600 font-semibold">Enterprise Security</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-xl border border-purple-200 shadow-sm">
                    <div className="text-2xl font-black text-purple-700">Full</div>
                    <div className="text-sm text-purple-600 font-semibold">Audit Trail</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-2 font-semibold">TypeScript</Badge>
                  <Badge className="bg-orange-100 text-orange-800 border-orange-200 px-3 py-2 font-semibold">Java Spring Boot</Badge>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-2 font-semibold">React</Badge>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-3 py-2 font-semibold">Spring Security</Badge>
                  <Badge className="bg-indigo-100 text-indigo-800 border-indigo-200 px-3 py-2 font-semibold">PostgreSQL</Badge>
                  <Badge className="bg-slate-100 text-slate-800 border-slate-200 px-3 py-2 font-semibold">JWT</Badge>
                </div>

                <div className="space-y-3 text-base">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Award className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium">Enterprise security with Spring Security</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Server className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">Workflow automation and approval processes</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Database className="w-5 h-5 text-purple-500" />
                    <span className="font-medium">Complete audit trail and version control</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-16">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-bold px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl hover:scale-105"
              onClick={() => window.open('https://github.com/diwansh12', '_blank')}
            >
              View All Projects on GitHub
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </div>
        </div>
      </section>

      {/* Continue with other sections... Due to length limits, I'll continue with the rest */}
      {/* About Section - Enhanced */}
      <section id="about" className="section-padding py-32 bg-white">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div>
                <h2 className="text-5xl md:text-6xl font-black mb-8 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  About Me
                </h2>
                <p className="text-2xl text-slate-600 leading-relaxed mb-8 font-medium">
                  I'm a passionate full-stack developer with <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded-md">3+ years of experience</span> creating digital solutions that drive business growth. My journey began with a Computer Science degree, and I've since specialized in building scalable web applications.
                </p>
                <p className="text-xl text-slate-600 leading-relaxed font-medium">
                  I thrive on tackling complex challenges and turning ideas into functional, user-friendly applications. Always exploring new technologies and best practices to stay current with industry trends.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Code className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="font-bold text-xl text-blue-900">Problem Solver</h4>
                  </div>
                  <p className="text-blue-700 text-lg font-medium">
                    I thrive on tackling complex challenges and turning ideas into functional, user-friendly applications.
                  </p>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Zap className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="font-bold text-xl text-emerald-900">Continuous Learner</h4>
                  </div>
                  <p className="text-emerald-700 text-lg font-medium">
                    Always exploring new technologies and best practices to stay current with industry trends.
                  </p>
                </Card>
              </div>
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-2 gap-8">
                <Card className="p-8 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="text-4xl font-black text-primary mb-3">3+</div>
                  <div className="text-lg text-slate-600 font-semibold">Years Experience</div>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 border-emerald-500/20 hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="text-4xl font-black text-emerald-500 mb-3">10+</div>
                  <div className="text-lg text-slate-600 font-semibold">Projects Completed</div>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-orange-500/5 to-orange-500/10 border-orange-500/20 hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="text-4xl font-black text-orange-500 mb-3">8+</div>
                  <div className="text-lg text-slate-600 font-semibold">Technologies</div>
                </Card>
                <Card className="p-8 text-center bg-gradient-to-br from-purple-500/5 to-purple-500/10 border-purple-500/20 hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <div className="text-4xl font-black text-purple-500 mb-3">100%</div>
                  <div className="text-lg text-slate-600 font-semibold">Client Satisfaction</div>
                </Card>
              </div>

              <Card className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 shadow-xl rounded-2xl">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Users className="w-6 h-6 text-primary" />
                  Personal Info
                </h3>
                <div className="space-y-4 text-lg">
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Location</span>
                    <span className="font-bold">India</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Education</span>
                    <span className="font-bold">Computer Science</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Focus</span>
                    <span className="font-bold">Full-Stack Development</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Availability</span>
                    <span className="font-bold text-emerald-500 flex items-center gap-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      Available
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Diwansh Section - Enhanced */}
      <section className="section-padding py-32 bg-gradient-to-br from-slate-50 to-blue-50/30">
        <div className="container-width">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Meet Diwansh
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto font-medium">
              The person behind the code - passionate about technology, leadership, and creating impact
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 mb-20">
            {/* Main Professional Photo */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl">
                <div className="relative h-96 md:h-[450px]">
                  <img
                    src="/images/diwansh ph.jpg"
                    alt="Diwansh Sood - Professional Photo"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-8 left-8 text-white">
                    <h3 className="text-3xl font-black mb-3">Diwansh Sood</h3>
                    <p className="text-xl opacity-90 font-semibold">Senior Full-Stack Engineer</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-lg font-medium">Available for opportunities</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Personal Info & Values */}
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-purple-600/5 border border-primary/20 shadow-xl rounded-2xl">
                <h3 className="text-2xl font-bold mb-6 text-slate-800">Who I Am</h3>
                <div className="space-y-6 text-lg text-slate-600">
                  <p className="leading-relaxed">
                    <strong className="text-slate-800">Problem Solver:</strong> I thrive on complex challenges and turning ideas into scalable solutions that make a real impact.
                  </p>
                  <p className="leading-relaxed">
                    <strong className="text-slate-800">Team Leader:</strong> Passionate about mentoring others and building collaborative environments where everyone grows.
                  </p>
                  <p className="leading-relaxed">
                    <strong className="text-slate-800">Continuous Learner:</strong> Always exploring new technologies and best practices to stay ahead of the curve.
                  </p>
                </div>
              </Card>

              <Card className="p-8 shadow-xl rounded-2xl">
                <h3 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  Quick Facts
                </h3>
                <div className="space-y-4 text-lg">
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Location</span>
                    <span className="font-bold">India</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Experience</span>
                    <span className="font-bold">3+ Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Focus</span>
                    <span className="font-bold">Full-Stack</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Team Size Led</span>
                    <span className="font-bold">3-5 Engineers</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-medium">Availability</span>
                    <span className="font-bold text-emerald-500 flex items-center gap-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      Open to roles
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 shadow-xl rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-blue-900">What Drives Me</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-lg text-blue-800 font-medium">Building products that scale to millions</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-lg text-blue-800 font-medium">Mentoring the next generation of developers</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="text-lg text-blue-800 font-medium">Solving complex technical challenges</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Personal Values & Approach */}
          <div className="grid md:grid-cols-3 gap-10">
            <Card className="p-10 text-center bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
              <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-bold text-emerald-900 mb-4 text-xl">Performance First</h4>
              <p className="text-lg text-emerald-700 font-medium">Optimizing for speed, efficiency, and user experience in every line of code</p>
            </Card>

            <Card className="p-10 text-center bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
              <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-bold text-blue-900 mb-4 text-xl">Collaboration</h4>
              <p className="text-lg text-blue-700 font-medium">Building strong teams through clear communication and shared ownership</p>
            </Card>

            <Card className="p-10 text-center bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
              <div className="w-20 h-20 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h4 className="font-bold text-purple-900 mb-4 text-xl">Excellence</h4>
              <p className="text-lg text-purple-700 font-medium">Delivering high-quality solutions that exceed expectations</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section */}
      <section id="skills" className="section-padding py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
        <div className="container-width">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Technical Expertise
            </h2>
            <p className="text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">
              Deep expertise in <span className="text-primary font-bold bg-primary/10 px-2 py-1 rounded-md">scalable system design</span>,
              <span className="text-purple-600 font-bold bg-purple-600/10 px-2 py-1 rounded-md"> high-performance applications</span>, and
              <span className="text-blue-600 font-bold bg-blue-600/10 px-2 py-1 rounded-md"> modern development practices</span>
            </p>
          </div>

          {/* Programming Languages */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold mb-12 text-center text-slate-800">Programming Languages</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-8 text-center bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
                <div className="text-5xl mb-4">📊</div>
                <h4 className="font-bold text-yellow-900 mb-4 text-xl">JavaScript</h4>
                <div className="w-full bg-yellow-200 rounded-full h-3 mb-3">
                  <div className="bg-yellow-600 h-3 rounded-full shadow-sm" style={{width: '90%'}}></div>
                </div>
                <p className="text-lg text-yellow-700 font-semibold">90% - Expert Level</p>
              </Card>

              <Card className="p-8 text-center bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
                <div className="text-5xl mb-4">🎨</div>
                <h4 className="font-bold text-orange-900 mb-4 text-xl">HTML/CSS</h4>
                <div className="w-full bg-orange-200 rounded-full h-3 mb-3">
                  <div className="bg-orange-600 h-3 rounded-full shadow-sm" style={{width: '95%'}}></div>
                </div>
                <p className="text-lg text-orange-700 font-semibold">95% - Expert Level</p>
              </Card>

              <Card className="p-8 text-center bg-gradient-to-br from-orange-50 to-red-100 border-orange-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
                <div className="text-5xl mb-4">☕</div>
                <h4 className="font-bold text-orange-900 mb-4 text-xl">Java</h4>
                <div className="w-full bg-orange-200 rounded-full h-3 mb-3">
                  <div className="bg-orange-600 h-3 rounded-full shadow-sm" style={{width: '85%'}}></div>
                </div>
                <p className="text-lg text-orange-700 font-semibold">85% - Advanced</p>
              </Card>

              <Card className="p-8 text-center bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-xl transition-all duration-300 hover:scale-105 rounded-2xl">
                <div className="text-5xl mb-4">⚡</div>
                <h4 className="font-bold text-blue-900 mb-4 text-xl">C++</h4>
                <div className="w-full bg-blue-200 rounded-full h-3 mb-3">
                  <div className="bg-blue-600 h-3 rounded-full shadow-sm" style={{width: '80%'}}></div>
                </div>
                <p className="text-lg text-blue-700 font-semibold">80% - Advanced</p>
              </Card>
            </div>
          </div>

          {/* Technical Skills Categories */}
          <div className="grid md:grid-cols-3 gap-10 mb-20">
            <Card className="p-10 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:shadow-xl transition-all duration-300 rounded-2xl">
              <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Code className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-blue-900 mb-6 text-center text-xl">Frontend Development</h3>
              <div className="space-y-4 text-lg">
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-blue-100 text-blue-800 px-3 py-2 font-semibold">React.js</Badge>
                  <Badge className="bg-blue-100 text-blue-800 px-3 py-2 font-semibold">TypeScript</Badge>
                  <Badge className="bg-cyan-100 text-cyan-800 px-3 py-2 font-semibold">Tailwind CSS</Badge>
                  <Badge className="bg-purple-100 text-purple-800 px-3 py-2 font-semibold">Next.js</Badge>
                  <Badge className="bg-slate-100 text-slate-800 px-3 py-2 font-semibold">Responsive Design</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-10 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 hover:shadow-xl transition-all duration-300 rounded-2xl">
              <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Server className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-emerald-900 mb-6 text-center text-xl">Backend & DevOps</h3>
              <div className="space-y-4 text-lg">
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-emerald-100 text-emerald-800 px-3 py-2 font-semibold">Node.js</Badge>
                  <Badge className="bg-orange-100 text-orange-800 px-3 py-2 font-semibold">Java Spring Boot</Badge>
                  <Badge className="bg-red-100 text-red-800 px-3 py-2 font-semibold">Spring Security</Badge>
                  <Badge className="bg-blue-100 text-blue-800 px-3 py-2 font-semibold">Express.js</Badge>
                  <Badge className="bg-orange-100 text-orange-800 px-3 py-2 font-semibold">AWS</Badge>
                  <Badge className="bg-slate-100 text-slate-800 px-3 py-2 font-semibold">Docker</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-10 bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 hover:shadow-xl transition-all duration-300 rounded-2xl">
              <div className="w-20 h-20 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Database className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold text-purple-900 mb-6 text-center text-xl">Database & Tools</h3>
              <div className="space-y-4 text-lg">
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-emerald-100 text-emerald-800 px-3 py-2 font-semibold">MongoDB</Badge>
                  <Badge className="bg-blue-100 text-blue-800 px-3 py-2 font-semibold">PostgreSQL</Badge>
                  <Badge className="bg-slate-100 text-slate-800 px-3 py-2 font-semibold">Git</Badge>
                  <Badge className="bg-purple-100 text-purple-800 px-3 py-2 font-semibold">Data Structures</Badge>
                  <Badge className="bg-orange-100 text-orange-800 px-3 py-2 font-semibold">Algorithms</Badge>
                  <Badge className="bg-cyan-100 text-cyan-800 px-3 py-2 font-semibold">REST APIs</Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* Key Achievements */}
          <div className="grid md:grid-cols-2 gap-10">
            <Card className="p-10 bg-gradient-to-br from-slate-50 to-slate-100 shadow-xl rounded-2xl">
              <h3 className="text-3xl font-bold mb-8 text-slate-800 flex items-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                Key Achievements
              </h3>
              <div className="space-y-6">
                <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
                  <h4 className="font-bold text-emerald-800 mb-3 text-xl">Performance Optimization</h4>
                  <p className="text-lg text-emerald-700">Optimized database queries reducing response time by 40% for large datasets</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-3 text-xl">System Architecture</h4>
                  <p className="text-lg text-blue-700">Designed scalable applications serving thousands of concurrent users</p>
                </div>
                <div className="bg-purple-50 p-6 rounded-xl border border-purple-200">
                  <h4 className="font-bold text-purple-800 mb-3 text-xl">Payment Integration</h4>
                  <p className="text-lg text-purple-700">Implemented secure PayPal payment processing with 99.99% success rate</p>
                </div>
              </div>
            </Card>

            <Card className="p-10 bg-gradient-to-br from-slate-50 to-slate-100 shadow-xl rounded-2xl">
              <h3 className="text-3xl font-bold mb-8 text-slate-800 flex items-center gap-3">
                <Zap className="w-8 h-8 text-primary" />
                Development Philosophy
              </h3>
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-3 text-xl">Clean Code</h4>
                  <p className="text-lg text-blue-700">Writing maintainable, readable code following industry best practices</p>
                </div>
                <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
                  <h4 className="font-bold text-emerald-800 mb-3 text-xl">User-Centered Design</h4>
                  <p className="text-lg text-emerald-700">Building intuitive interfaces that prioritize user experience</p>
                </div>
                <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
                  <h4 className="font-bold text-orange-800 mb-3 text-xl">Continuous Learning</h4>
                  <p className="text-lg text-orange-700">Staying updated with latest technologies and development trends</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="section-padding py-32 bg-gradient-to-br from-primary/5 to-purple-600/5">
        <div className="container-width">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto font-medium">
              I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your ideas to life!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Enhanced Contact Form */}
            <Card className="p-10 bg-white shadow-2xl rounded-3xl">
              <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Mail className="w-8 h-8 text-primary" />
                Send me a message
              </h3>
              <form className="space-y-8" onSubmit={(e) => {
                e.preventDefault();
                alert('Thanks for your message! I\'ll get back to you soon.');
              }}>
                <div className="space-y-6">
                  <Input
                    placeholder="Your Name"
                    required
                    className="bg-slate-50 border-2 border-slate-200 focus:border-primary h-14 text-xl rounded-xl shadow-sm"
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    required
                    className="bg-slate-50 border-2 border-slate-200 focus:border-primary h-14 text-xl rounded-xl shadow-sm"
                  />
                  <Input
                    placeholder="Subject"
                    required
                    className="bg-slate-50 border-2 border-slate-200 focus:border-primary h-14 text-xl rounded-xl shadow-sm"
                  />
                  <Textarea
                    placeholder="Your Message"
                    rows={6}
                    required
                    className="bg-slate-50 border-2 border-slate-200 focus:border-primary resize-none text-xl rounded-xl shadow-sm"
                  />
                </div>
                <p className="text-lg text-slate-600 font-medium">
                  I aim to respond within 24 hours. Your privacy is important to me.
                </p>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold text-xl py-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 rounded-xl"
                >
                  <Mail className="w-6 h-6 mr-3" />
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Enhanced Contact Information */}
            <div className="space-y-10">
              <div>
                <h3 className="text-3xl font-bold mb-8">Get in Touch</h3>
                <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
                  Ready to start your next project? I'd love to hear from you. Drop me a line and let's discuss how we can work together.
                </p>
              </div>

              <div className="space-y-8">
                {/* Email */}
                <Card className="p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 rounded-2xl">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-slate-800">Email</h4>
                      <p className="text-slate-600 text-lg">diwansh1112@gmail.com</p>
                    </div>
                  </div>
                </Card>

                {/* LinkedIn */}
                <Card 
                  className="p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 rounded-2xl"
                  onClick={() => window.open('https://www.linkedin.com/in/diwansh-sood-201ab0239', '_blank')}
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Linkedin className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-slate-800">LinkedIn</h4>
                      <p className="text-slate-600 text-lg">Connect with me</p>
                    </div>
                  </div>
                </Card>

                {/* GitHub */}
                <Card 
                  className="p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer bg-gradient-to-r from-slate-50 to-slate-100 border-slate-200 rounded-2xl"
                  onClick={() => window.open('https://github.com/diwansh12', '_blank')}
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-slate-800 to-black rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Github className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-slate-800">GitHub</h4>
                      <p className="text-slate-600 text-lg">Check out my code</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Response Time Promise */}
              <Card className="p-8 bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200 shadow-xl rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-emerald-800 text-xl">Quick Response Guaranteed</h4>
                </div>
                <p className="text-lg text-slate-600 font-medium">
                  I typically respond to emails within 24 hours. For urgent projects, expect a response within 4-6 hours during business days.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="section-padding py-16 bg-gradient-to-r from-slate-900 to-black text-white">
        <div className="container-width">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Diwansh Sood</h3>
              <p className="text-slate-300 text-lg leading-relaxed font-medium">
                Full-Stack Developer passionate about creating innovative digital solutions that make a difference.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white text-xl">Quick Links</h4>
              <div className="space-y-3 text-lg">
                <a href="#about" className="text-slate-300 hover:text-white transition-colors block font-medium">About</a>
                <a href="#projects" className="text-slate-300 hover:text-white transition-colors block font-medium">Projects</a>
                <a href="#skills" className="text-slate-300 hover:text-white transition-colors block font-medium">Skills</a>
                <a href="#contact" className="text-slate-300 hover:text-white transition-colors block font-medium">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white text-xl">Connect</h4>
              <div className="flex gap-6">
                <a href="https://github.com/diwansh12" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center justify-center transition-colors shadow-lg">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/diwansh-sood-201ab0239" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center justify-center transition-colors shadow-lg">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="mailto:diwansh1112@gmail.com" className="w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center justify-center transition-colors shadow-lg">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-lg text-slate-400 font-medium">
                © 2025 Diwansh Sood. All rights reserved.
              </div>
              <div className="text-lg text-slate-400 font-medium">
                Built with ❤️ and lots of ☕ • <span className="text-primary">React + Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
