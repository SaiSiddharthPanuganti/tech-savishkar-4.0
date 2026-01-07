import React, { useState, useEffect, useRef } from 'react';
import { Code, Leaf, Heart, Satellite, Lightbulb, Mail, Instagram, Linkedin, ChevronLeft, ChevronRight, CheckCircle, Menu, X, Trophy, Calendar, Users, Target, Award, BookOpen, Zap } from 'lucide-react';

// Main Router Component
const Router = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1e3f] via-[#213a56] to-[#0f1e3f]">
      <Header currentPage={currentPage} navigate={navigate} scrollToSection={scrollToSection} />
      {currentPage === 'home' && <HomePage navigate={navigate} />}
      <Footer scrollToSection={scrollToSection} navigate={navigate} />
    </div>
  );
};

// Header Component
const Header = ({ currentPage, navigate, scrollToSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'rounds', 'domains', 'rewards', 'timeline', 'previous-editions', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'About', id: 'about' },
    { label: 'Rounds', id: 'rounds' },
    { label: 'Domains', id: 'domains' },
    { label: 'Rewards', id: 'rewards' },
    { label: 'Timeline', id: 'timeline' },
    { label: 'Registration',id: 'registration',},
    { label: 'Previous Editions', id: 'previous-editions' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f1e3f]/95 backdrop-blur-md shadow-lg shadow-[#cdaa80]/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { navigate('home'); window.scrollTo(0, 0); }}>
          <div className="w-12 h-12 bg-gradient-to-br from-[#cdaa80] to-[#997953] rounded-lg flex items-center justify-center">
            <Code className="w-7 h-7 text-[#0f1e3f]" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">Vasavi College of Engineering</h1>
            <p className="text-xs text-[#cdaa80]">Department of Information Technology</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center space-x-6">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => item.action ? item.action() : scrollToSection(item.id)}
              className={`text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:text-[#cdaa80] relative group ${activeSection === item.id ? 'text-[#cdaa80]' : 'text-white'}`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-[#cdaa80] transition-all duration-300 group-hover:w-full ${activeSection === item.id ? 'w-full' : ''}`}></span>
            </button>
          ))}
        </nav>

        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f1e3f]/98 backdrop-blur-md border-t border-[#cdaa80]/20">
          <nav className="flex flex-col px-6 py-4 space-y-4">
            {menuItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => { 
                  item.action ? item.action() : scrollToSection(item.id); 
                  setMobileMenuOpen(false); 
                }}
                className={`text-left text-sm font-medium uppercase tracking-wider transition-all duration-300 ${activeSection === item.id ? 'text-[#cdaa80]' : 'text-white'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

// Home Page Component
const HomePage = ({ navigate }) => {
  return (
    <div>
      <HeroSection navigate={navigate} />
      <AboutSection />
      <RoundsSection />
      <DomainsSection />
      <RewardsSection />
      <TimelineSection />
      <RegistrationDetailsSection navigate={navigate} />
      <PreviousEditionsSection />
      <CoordinatorsSection />
      <ContactSection />
    </div>
  );
};

// Hero Section
const HeroSection = ({ navigate }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1e3f] via-[#213a56] to-[#0f1e3f] opacity-90"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(205, 170, 128, 0.1) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className={`relative z-10 text-center px-6 max-w-6xl transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h1 className="text-7xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Vasavi College of Engineering <span className="text-[#cdaa80]">(A)</span>
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-300 mb-3">
          Department of Information Technology
        </p>
        
        <p className="text-xl md:text-2xl text-[#cdaa80] mb-8 font-light italic">
          presents
        </p>
        
        <h2 className="text-5xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Tech Savishkar <span className="text-[#cdaa80]">4.0</span>
        </h2>
        
        <p className="text-3xl md:text-4xl text-[#cdaa80] mb-8 font-light italic">
          Where Creativity Meets Code
        </p>
        
        <div className="inline-block bg-gradient-to-r from-[#cdaa80] to-[#997953] rounded-full px-6 py-3 mb-12">
          <p className="text-[#0f1e3f] font-bold text-lg flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Jan – Feb 2026
          </p>
        </div>
        
        <div>
          <button
            onClick={() => { navigate('home'); scrollToSection('registration'); }}
            className="bg-gradient-to-r from-[#cdaa80] to-[#997953] text-[#0f1e3f] px-12 py-5 rounded-xl text-xl font-bold hover:shadow-2xl hover:shadow-[#cdaa80]/50 transition-all duration-300 hover:scale-110 hover:brightness-110"
          >
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-5xl font-bold text-white mb-16 text-center">About Tech Savishkar</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-[#213a56]/40 backdrop-blur-sm border border-[#cdaa80]/20 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-[#cdaa80] mb-6">About Tech Savishkar 4.0</h3>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Tech Savishkar 4.0 is a national-level hackathon bringing together engineering students from across India to showcase their innovative ideas and technical prowess.
              </p>
              <p>
                Focused on real-world problem solving, innovation, teamwork, and rapid prototyping, this event challenges participants to push boundaries and create impactful technology solutions.
              </p>
              <p>
                We encourage creativity, interdisciplinary collaboration, and the development of solutions that address pressing challenges in various domains.
              </p>
            </div>
          </div>

          <div className="bg-[#213a56]/40 backdrop-blur-sm border border-[#cdaa80]/20 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-[#cdaa80] mb-6">Organized By</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#cdaa80] to-[#997953] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Code className="w-10 h-10 text-[#0f1e3f]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Department of Information Technology</h4>
                  <p className="text-gray-300">Leading innovation in technology education</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#997953] to-[#cdaa80] rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-10 h-10 text-[#0f1e3f]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Vasavi College of Engineering</h4>
                  <p className="text-gray-300">Autonomous institution of excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Rounds Section
const RoundsSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  const rounds = [
    {
      number: '01',
      title: 'Online Test',
      date: '25 January 2026',
      duration: '3 Hours',
      description: 'Online aptitude and technical evaluation',
      icon: Target
    },
    {
      number: '02',
      title: 'PPT Submission',
      date: '7 February 2026',
      duration: 'Deadline',
      description: 'Evaluation based on innovation, feasibility, and clarity',
      icon: Award
    },
    {
      number: '03',
      title: 'Final Hackathon',
      date: '21 February 2026',
      duration: 'Full Day',
      description: 'Offline prototype development and presentation',
      icon: Zap
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="rounds" ref={ref} className="py-24 px-6 bg-[#0f1e3f]/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-6 text-center">Hackathon Rounds</h2>
        <p className="text-center text-[#cdaa80] text-xl mb-16">All rounds are elimination rounds</p>
        
        <div className="space-y-8">
          {rounds.map((round, idx) => {
            const Icon = round.icon;
            return (
              <div
                key={idx}
                className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${idx * 200}ms` }}
              >
                <div className="bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8 hover:border-[#cdaa80] hover:shadow-2xl hover:shadow-[#cdaa80]/20 transition-all duration-300 hover:scale-105">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gradient-to-br from-[#cdaa80] to-[#997953] rounded-xl flex items-center justify-center">
                        <Icon className="w-12 h-12 text-[#0f1e3f]" />
                      </div>
                      <div className="text-center mt-3">
                        <span className="text-[#cdaa80] font-bold text-3xl">{round.number}</span>
                      </div>
                    </div>
                    
                    <div className="flex-grow">
                      <h3 className="text-3xl font-bold text-white mb-3">{round.title}</h3>
                      <div className="flex flex-wrap gap-4 mb-4">
                        <span className="bg-[#cdaa80]/20 border border-[#cdaa80]/40 rounded-full px-4 py-2 text-[#cdaa80] font-semibold text-sm">
                          📅 {round.date}
                        </span>
                        <span className="bg-[#cdaa80]/20 border border-[#cdaa80]/40 rounded-full px-4 py-2 text-[#cdaa80] font-semibold text-sm">
                          ⏱️ {round.duration}
                        </span>
                      </div>
                      <p className="text-gray-300 text-lg">{round.description}</p>
                    </div>
                  </div>
                </div>
                
                {idx < rounds.length - 1 && (
                  <div className="flex justify-center my-4">
                    <div className="w-1 h-8 bg-gradient-to-b from-[#cdaa80] to-transparent"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Domains Section
const DomainsSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  const domains = [
    { icon: Leaf, title: 'Agritech', desc: 'Innovative solutions for modern agriculture and sustainable farming practices' },
    { icon: Leaf, title: 'Environment & Sustainability', desc: 'Green technologies for a sustainable and eco-friendly future' },
    { icon: Satellite, title: 'Remote Sensing & Geospatial', desc: 'Leveraging spatial data and satellite technology for insights' },
    { icon: Heart, title: 'HealthTech', desc: 'Technology-driven healthcare innovations and medical solutions' },
    { icon: Lightbulb, title: 'Student Innovation', desc: 'Creative solutions for everyday challenges and campus life' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="domains" ref={ref} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 text-center">Hackathon Domains</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <div
                key={idx}
                className={`bg-[#213a56]/40 backdrop-blur-sm border border-[#cdaa80]/20 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#cdaa80]/30 hover:border-[#cdaa80]/50 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#cdaa80] to-[#997953] rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-[#0f1e3f]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{domain.title}</h3>
                <p className="text-gray-300">{domain.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Rewards Section
const RewardsSection = () => {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { 
        if (entry.isIntersecting) {
          setVisible(true);
          let start = 0;
          const end = 125000;
          const duration = 2000;
          const increment = end / (duration / 50);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 50);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="rewards" ref={ref} className="py-24 px-6 bg-[#0f1e3f]/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 text-center">Rewards & Recognition</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className={`bg-gradient-to-br from-[#cdaa80] to-[#997953] rounded-2xl p-8 text-center transition-all duration-1000 hover:scale-105 hover:shadow-2xl ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <Trophy className="w-16 h-16 text-[#0f1e3f] mx-auto mb-4" />
            <h3 className="text-5xl font-bold text-[#0f1e3f] mb-2">
              ₹{count.toLocaleString('en-IN')}
            </h3>
            <p className="text-[#0f1e3f] font-semibold text-lg">Total Cash Prizes</p>
          </div>
          
          <div className={`bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8 text-center transition-all duration-1000 hover:scale-105 hover:border-[#cdaa80] hover:shadow-2xl ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '200ms' }}>
            <Award className="w-16 h-16 text-[#cdaa80] mx-auto mb-4" />
            <h3 className="text-4xl font-bold text-white mb-2">5 Domains</h3>
            <p className="text-gray-300 font-semibold">Prizes distributed across all domains</p>
          </div>
          
          <div className={`bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8 text-center transition-all duration-1000 hover:scale-105 hover:border-[#cdaa80] hover:shadow-2xl ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '400ms' }}>
            <CheckCircle className="w-16 h-16 text-[#cdaa80] mx-auto mb-4" />
            <h3 className="text-4xl font-bold text-white mb-2">Certificates</h3>
            <p className="text-gray-300 font-semibold">For all participating teams</p>
          </div>
        </div>
        
        <div className={`mt-12 text-center transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
          <p className="text-xl text-[#cdaa80] font-semibold">Plus academic & industry recognition</p>
        </div>
      </div>
    </section>
  );
};

// Timeline Section
const TimelineSection = () => {
  const [activeStep, setActiveStep] = useState(-1);
  const ref = useRef();

  const timeline = [
    { title: 'Registrations Open', date: '7 Jan 2026' },
    { title: 'Registrations Close', date: '24 Jan 2026' },
    { title: 'Online Test', date: '25 Jan 2026' },
    { title: 'Online Test Results', date: '29 Jan 2026' },
    { title: 'PPT Submission Closes', date: '7 Feb 2026' },
    { title: 'Final Shortlists', date: '12 Feb 2026' },
    { title: 'Final Hackathon', date: '21 Feb 2026' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.index);
            setActiveStep(idx);
          }
        });
      },
      { threshold: 0.7 }
    );

    const elements = ref.current?.querySelectorAll('[data-index]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-20 text-center">Event Timeline 2026</h2>
        
        {/* Desktop Horizontal Timeline */}
        <div className="hidden md:block">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#cdaa80]/30"></div>
            <div className="flex justify-between items-center relative">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  data-index={idx}
                  className="flex flex-col items-center"
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${activeStep >= idx ? 'bg-gradient-to-br from-[#cdaa80] to-[#997953] scale-110 shadow-xl shadow-[#cdaa80]/50' : 'bg-[#213a56] border-2 border-[#cdaa80]/30'}`}>
                    <span className={`font-bold ${activeStep >= idx ? 'text-[#0f1e3f]' : 'text-[#cdaa80]'}`}>{idx + 1}</span>
                  </div>
                  <div className={`text-center transition-all duration-500 ${activeStep >= idx ? 'opacity-100' : 'opacity-60'}`}>
                    <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                    <p className="text-[#cdaa80] text-xs">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden space-y-8">
          {timeline.map((item, idx) => (
            <div
              key={idx}
              data-index={idx}
              className="flex items-start space-x-4"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${activeStep >= idx ? 'bg-gradient-to-br from-[#cdaa80] to-[#997953] scale-110' : 'bg-[#213a56] border-2 border-[#cdaa80]/30'}`}>
                <span className={`font-bold ${activeStep >= idx ? 'text-[#0f1e3f]' : 'text-[#cdaa80]'}`}>{idx + 1}</span>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">{item.title}</p>
                <p className="text-[#cdaa80]">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Registration Details Section
const RegistrationDetailsSection = ({ navigate }) => {
  return (
    <section id="registration" className="py-24 px-6 bg-[#0f1e3f]/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 text-center">Registration & Participation</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-[#cdaa80] mb-6">Participation Rules</h3>
            <div className="space-y-4 text-gray-300 text-lg">
              <div className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-[#cdaa80] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Team Size: 1-5 members</p>
                  <p className="text-sm">Form your team with up to 5 participants</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-[#cdaa80] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Round 1 & 2: Free</p>
                  <p className="text-sm">No fees for initial rounds</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Trophy className="w-6 h-6 text-[#cdaa80] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Entry Fee: ₹1000 per team</p>
                  <p className="text-sm">Only for teams advancing to final round</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#cdaa80] to-[#997953] rounded-2xl p-8 flex flex-col justify-center items-center text-center">
            <Calendar className="w-20 h-20 text-[#0f1e3f] mb-6" />
            <h3 className="text-3xl font-bold text-[#0f1e3f] mb-4">Registration Deadline</h3>
            <p className="text-[#0f1e3f] text-xl font-semibold mb-8">17 January 2026</p>
            <button
              onClick={() => { navigate('home'); scrollToSection('registration'); }}
              className="bg-[#0f1e3f] text-[#cdaa80] px-10 py-4 rounded-xl text-lg font-bold hover:bg-[#213a56] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Register Now
            </button>
            <div className="mt-8 w-32 h-32 bg-white/90 rounded-xl flex items-center justify-center">
              <p className="text-[#0f1e3f] text-xs font-semibold">QR Code<br/>Placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Previous Editions Section
const PreviousEditionsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  const editions = [
    { title: 'Tech Savishkar 1.0', images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800'
    ]},
    { title: 'Tech Savishkar 2.0', images: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800'
    ]},
    { title: 'Tech Savishkar 3.0', images: [
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800'
    ]}
  ];

  const allImages = editions.flatMap((edition, editionIdx) => 
    edition.images.map((img, imgIdx) => ({ 
      url: img, 
      year: edition.title 
    }))
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % allImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % allImages.length);

  return (
    <section id="previous-editions" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 text-center">Previous Editions of Tech Savishkar</h2>
        
        <div className={`relative group transition-all duration-1000 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            {allImages.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'}`}
              >
                <img src={img.url} alt={img.year} className="w-full h-full object-cover" />
                <div className="absolute top-6 left-6">
                  <div className="bg-[#cdaa80] text-[#0f1e3f] px-4 py-2 rounded-lg font-bold text-sm">
                    {img.year}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#cdaa80]/90 backdrop-blur-sm p-4 rounded-full text-[#0f1e3f] hover:bg-[#cdaa80] transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#cdaa80]/90 backdrop-blur-sm p-4 rounded-full text-[#0f1e3f] hover:bg-[#cdaa80] transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
          >
            <ChevronRight size={28} />
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {allImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-[#cdaa80] w-10' : 'bg-gray-500 w-2'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Coordinators Section
const CoordinatorsSection = () => {
  const coordinators = [
    { role: 'Principal', name: 'Dr. [Name Placeholder]', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300' },
    { role: 'Head of Department', name: 'Dr. [Name Placeholder]', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300' },
    { role: 'Faculty Coordinator', name: 'Prof. [Name Placeholder]', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300' }
  ];

  return (
    <section className="py-24 px-6 bg-[#0f1e3f]/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 text-center">Event Coordinators</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coordinators.map((coordinator, idx) => (
            <div
              key={idx}
              className="bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-6 text-center hover:border-[#cdaa80] hover:shadow-2xl hover:shadow-[#cdaa80]/20 transition-all duration-300 hover:scale-105"
            >
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-[#cdaa80]">
                <img src={coordinator.image} alt={coordinator.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-[#cdaa80] mb-2">{coordinator.role}</h3>
              <p className="text-white font-semibold">{coordinator.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const studentCoordinators = [
    { name: 'Student Coordinator 1', phone: '+91 XXXXXXXXXX', email: 'studentcoordinator1@vce.ac.in' },
    { name: 'Student Coordinator 2', phone: '+91 XXXXXXXXXX', email: 'studentcoordinator2@vce.ac.in' },
    { name: 'Student Coordinator 3', phone: '+91 XXXXXXXXXX', email: 'studentcoordinator3@vce.ac.in' }
  ];

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white mb-16 text-center">Contact Us</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[#cdaa80] mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Mail className="w-6 h-6 text-[#cdaa80]" />
                <a href="mailto:techsavishkar4.0@vce.ac.in" className="text-white hover:text-[#cdaa80] transition-colors">
                  techsavishkar4.0@vce.ac.in
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <Instagram className="w-6 h-6 text-[#cdaa80]" />
                <a href="https://instagram.com/dsacitvce" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#cdaa80] transition-colors">
                  @dsacitvce
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <Linkedin className="w-6 h-6 text-[#cdaa80]" />
                <p className="text-white">Vasavi College of Engineering – IT Department</p>
              </div>
            </div>
          </div>

          <div className="bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[#cdaa80] mb-6">Follow Us</h3>
            <div className="flex space-x-6">
              <a href="https://instagram.com/dsacitvce" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-[#cdaa80]/20 rounded-full flex items-center justify-center text-[#cdaa80] hover:bg-[#cdaa80] hover:text-[#0f1e3f] transition-all hover:scale-110">
                <Instagram size={24} />
              </a>
              <a href="#" className="w-14 h-14 bg-[#cdaa80]/20 rounded-full flex items-center justify-center text-[#cdaa80] hover:bg-[#cdaa80] hover:text-[#0f1e3f] transition-all hover:scale-110">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#213a56]/60 backdrop-blur-sm border border-[#cdaa80]/30 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-[#cdaa80] mb-6">Student Coordinators</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studentCoordinators.map((coordinator, idx) => (
              <div
                key={idx}
                className="bg-[#0f1e3f]/50 border border-[#cdaa80]/20 rounded-xl p-6 hover:border-[#cdaa80] hover:shadow-lg hover:shadow-[#cdaa80]/20 transition-all hover:-translate-y-1"
              >
                <h4 className="text-white font-bold text-lg mb-3">{coordinator.name}</h4>
                <p className="text-gray-300 text-sm mb-2">📞 {coordinator.phone}</p>
                <p className="text-gray-300 text-sm">✉ {coordinator.email}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = ({ scrollToSection, navigate }) => {
  return (
    <footer className="bg-[#0f1e3f] border-t border-[#cdaa80]/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-[#cdaa80] font-bold text-xl mb-4">Tech Savishkar 4.0</h3>
            <p className="text-gray-400 text-sm mb-2">Department of Information Technology</p>
            <p className="text-gray-400 text-sm mb-2">Vasavi College of Engineering (Autonomous)</p>
            <p className="text-gray-400 text-sm">Hyderabad – 500031</p>
          </div>
          
          <div>
            <h3 className="text-[#cdaa80] font-bold text-xl mb-4">Quick Links</h3>
            <div className="space-y-2">
              <button onClick={() => { navigate('home'); scrollToSection('about'); }} className="block text-gray-400 hover:text-[#cdaa80] transition-colors text-sm">About</button>
              <button onClick={() => { navigate('home'); scrollToSection('rounds'); }} className="block text-gray-400 hover:text-[#cdaa80] transition-colors text-sm">Rounds</button>
              <button onClick={() => { navigate('home'); scrollToSection('domains'); }} className="block text-gray-400 hover:text-[#cdaa80] transition-colors text-sm">Domains</button>
              <button onClick={() => navigate('registration')} className="block text-gray-400 hover:text-[#cdaa80] transition-colors text-sm">Registration</button>
              <button onClick={() => { navigate('home'); scrollToSection('contact'); }} className="block text-gray-400 hover:text-[#cdaa80] transition-colors text-sm">Contact</button>
            </div>
          </div>
          
          <div>
            <h3 className="text-[#cdaa80] font-bold text-xl mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a href="https://instagram.com/dsacitvce" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#cdaa80]/20 rounded-full flex items-center justify-center text-[#cdaa80] hover:bg-[#cdaa80] hover:text-[#0f1e3f] transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#cdaa80]/20 rounded-full flex items-center justify-center text-[#cdaa80] hover:bg-[#cdaa80] hover:text-[#0f1e3f] transition-all">
                <Linkedin size={20} />
              </a>
            </div>
            <p className="text-gray-400 text-sm">techsavishkar4.0@vce.ac.in</p>
          </div>
        </div>
        
        <div className="border-t border-[#cdaa80]/20 pt-8 text-center">
          <p className="text-gray-400 text-sm">© 2026 Tech Savishkar 4.0. All rights reserved. Organized by Department of IT, VCE.</p>
        </div>
      </div>
    </footer>
  );
};

export default Router;