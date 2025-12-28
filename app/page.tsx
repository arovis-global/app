'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, CheckCircle2, TrendingUp, Target, BarChart3, Zap, Users, Mail, Sparkles } from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(109, 76, 255, 0.4); }
          50% { box-shadow: 0 0 40px rgba(109, 76, 255, 0.6); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.6s ease-out forwards; }
        .animate-slide-in-left { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.8s ease-out forwards; }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }

        html { scroll-behavior: smooth; }

        .glass-effect {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .gradient-text {
          background: linear-gradient(135deg, #6d4cff 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      {/* Animated Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-blue-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="#home" className="text-2xl font-bold gradient-text tracking-tight flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#6d4cff]" />
                Arovis
              </a>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-sm font-medium text-gray-700 hover:text-[#6d4cff] transition-all duration-300 relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#about" className="text-sm font-medium text-gray-700 hover:text-[#6d4cff] transition-all duration-300 relative group">
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#services" className="text-sm font-medium text-gray-700 hover:text-[#6d4cff] transition-all duration-300 relative group">
                Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-[#6d4cff] transition-all duration-300 relative group">
                Contact Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] group-hover:w-full transition-all duration-300" />
              </a>
            </div>

            <div className="hidden md:block">
              <a
                href="#hiring"
                className="inline-flex items-center px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] rounded-full hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 animate-gradient"
              >
                We're hiring
              </a>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-[#6d4cff] transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden glass-effect border-t border-white/20 animate-fade-in">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a
                href="#home"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#6d4cff] hover:bg-purple-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#about"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#6d4cff] hover:bg-purple-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </a>
              <a
                href="#services"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#6d4cff] hover:bg-purple-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#6d4cff] hover:bg-purple-50 rounded-lg transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </a>
              <a
                href="#hiring"
                className="block px-3 py-2 text-base font-medium text-white bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] rounded-lg text-center mt-4 animate-gradient"
                onClick={() => setMobileMenuOpen(false)}
              >
                We're hiring
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto text-center relative z-10 w-full">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200 mb-8 animate-fade-in">
            <span className="text-sm font-medium gradient-text">Built for teams who hate guesswork</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            We build growth systems<br />
            <span className="gradient-text">that don't guess.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Arovis is AI-powered growth infrastructure for advertisers and publishers who care about real performance — not vanity metrics.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] rounded-full hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 animate-gradient animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            Let's get started
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>

          {/* Floating Elements */}
          <div className="absolute top-20 right-10 opacity-20 animate-float hidden lg:block">
            <TrendingUp className="w-16 h-16 text-[#6d4cff]" />
          </div>
          <div className="absolute bottom-20 left-10 opacity-20 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
            <Target className="w-16 h-16 text-[#8b5cf6]" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About <span className="gradient-text">Arovis</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We're a team of growth engineers, data scientists, and performance marketers who got tired of platforms that optimize for the wrong things. So we built something better.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Target className="w-6 h-6 text-[#6d4cff]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Precision-Driven</h3>
              <p className="text-gray-600 leading-relaxed">
                Every decision backed by real data, not vanity metrics. We optimize for outcomes that actually matter to your business.
              </p>
            </div>
            <div className="group bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500" style={{ animationDelay: '0.1s' }}>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Zap className="w-6 h-6 text-[#6d4cff]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered</h3>
              <p className="text-gray-600 leading-relaxed">
                Machine learning models that adapt in real-time, finding opportunities humans miss and scaling what works.
              </p>
            </div>
            <div className="group bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <TrendingUp className="w-6 h-6 text-[#6d4cff]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Growth-Focused</h3>
              <p className="text-gray-600 leading-relaxed">
                Built specifically for teams that need to move fast, test aggressively, and scale winners without the overhead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 1 */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-[#6d4cff] text-sm font-medium mb-4">
                Smart Automation
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Campaign Intelligence That <span className="gradient-text">Actually Works</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Stop wasting time on manual optimizations. Our AI analyzes thousands of data points in real-time to automatically adjust bids, targeting, and creative for maximum performance.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start group">
                  <CheckCircle2 className="w-6 h-6 text-[#6d4cff] mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-gray-700">Automated bid optimization across all major ad platforms</span>
                </li>
                <li className="flex items-start group">
                  <CheckCircle2 className="w-6 h-6 text-[#6d4cff] mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-gray-700">Real-time creative testing and rotation</span>
                </li>
                <li className="flex items-start group">
                  <CheckCircle2 className="w-6 h-6 text-[#6d4cff] mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-gray-700">Predictive budget allocation to winning campaigns</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-purple-400/30 via-blue-400/30 to-indigo-500/30 rounded-3xl flex items-center justify-center animate-gradient shadow-2xl shadow-purple-500/30 backdrop-blur-sm">
                <BarChart3 className="w-32 h-32 text-[#6d4cff] animate-float" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full blur-2xl opacity-60 animate-pulse" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full blur-2xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 2 */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 md:order-1">
              <div className="aspect-square bg-gradient-to-br from-indigo-400/30 via-purple-400/30 to-pink-500/30 rounded-3xl flex items-center justify-center animate-gradient shadow-2xl shadow-indigo-500/30 backdrop-blur-sm">
                <Users className="w-32 h-32 text-[#6d4cff] animate-float" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full blur-2xl opacity-60 animate-pulse" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-indigo-400 to-blue-600 rounded-full blur-2xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 text-[#6d4cff] text-sm font-medium mb-4">
                Deep Analytics
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Insights You Can <span className="gradient-text">Actually Use</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Move beyond surface-level metrics. Get actionable insights that tell you not just what happened, but why it happened and what to do next.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start group">
                  <CheckCircle2 className="w-6 h-6 text-[#6d4cff] mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-gray-700">Attribution modeling that actually reflects customer journeys</span>
                </li>
                <li className="flex items-start group">
                  <CheckCircle2 className="w-6 h-6 text-[#6d4cff] mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-gray-700">Cohort analysis and lifetime value predictions</span>
                </li>
                <li className="flex items-start group">
                  <CheckCircle2 className="w-6 h-6 text-[#6d4cff] mr-3 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-gray-700">Custom dashboards that show what matters to you</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative bg-gradient-to-br from-[#6d4cff] via-[#8b5cf6] to-[#a78bfa] rounded-3xl p-12 sm:p-16 overflow-hidden animate-gradient shadow-2xl shadow-purple-500/50">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
            <div className="absolute top-10 right-10 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse" />
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to stop guessing?</h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Join the teams already using Arovis to drive real, measurable growth.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 text-base font-semibold text-[#6d4cff] bg-white rounded-full hover:bg-gray-50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Get started today
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Arovis */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="gradient-text">Arovis</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We're not just another analytics platform. We're your growth partner, built by people who've actually scaled businesses.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-[#6d4cff] hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500">
              <div className="text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">10x</div>
              <div className="text-sm font-medium text-gray-900 mb-2">Faster Optimization</div>
              <p className="text-sm text-gray-600">Make decisions in minutes, not weeks</p>
            </div>
            <div className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-[#6d4cff] hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className="text-sm font-medium text-gray-900 mb-2">Automated Monitoring</div>
              <p className="text-sm text-gray-600">Never miss an opportunity or threat</p>
            </div>
            <div className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-[#6d4cff] hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className="text-sm font-medium text-gray-900 mb-2">Integrations</div>
              <p className="text-sm text-gray-600">Connect all your marketing tools</p>
            </div>
            <div className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-[#6d4cff] hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2 transition-all duration-500" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">99.9%</div>
              <div className="text-sm font-medium text-gray-900 mb-2">Uptime Guarantee</div>
              <p className="text-sm text-gray-600">Enterprise-grade reliability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-lg text-gray-600">
              Have questions? Want to see a demo? Let's talk about how Arovis can accelerate your growth.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-500">
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6d4cff] focus:border-transparent outline-none transition-all duration-300"
                placeholder="Your name"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6d4cff] focus:border-transparent outline-none transition-all duration-300"
                placeholder="your@email.com"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6d4cff] focus:border-transparent outline-none transition-all duration-300 resize-none"
                placeholder="Tell us about your growth goals..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] rounded-lg hover:shadow-xl hover:shadow-purple-500/50 hover:scale-[1.02] transition-all duration-300 animate-gradient"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Hiring Section */}
      <section id="hiring" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZG90cyIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSI1IiBjeT0iNSIgcj0iMiIgZmlsbD0iIzZkNGNmZiIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2RvdHMpIi8+PC9zdmc+')] opacity-50" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200 mb-6">
            <span className="text-sm font-medium gradient-text">Join Our Team</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">We're <span className="gradient-text">Hiring</span></h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Looking for talented engineers, data scientists, and growth marketers who want to build the future of performance marketing. Remote-friendly, competitive compensation, and real impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] rounded-full hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 animate-gradient"
            >
              View Open Positions
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-[#0b0f19] to-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#6d4cff]" />
                Arovis
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                AI-powered growth infrastructure for teams who care about real performance.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">Company</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#hiring" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    Case Studies
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm hover:translate-x-1 inline-block duration-300">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-300">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-4">Get growth insights delivered to your inbox.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#6d4cff] focus:border-transparent outline-none text-sm transition-all duration-300"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-[#6d4cff] to-[#8b5cf6] text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-sm font-medium flex items-center justify-center animate-gradient"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Arovis. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-[#6d4cff] transition-colors text-sm">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
