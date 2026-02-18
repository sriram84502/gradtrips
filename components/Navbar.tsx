import React, { useState, useEffect } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Discover', href: '#discover' },
  { label: 'Bootcamps', href: '#bootcamps' },
  { label: 'Stories', href: '#stories' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-12">
          <a href="/" className="group relative z-50">
             <div className="font-display font-semibold text-2xl tracking-tight flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-orange-500 animate-pulse" />
                Odyssey
             </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-secondary hover:text-white transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-secondary group-focus-within:text-white transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search experiences..."
              className="bg-white/5 border border-transparent focus:border-white/10 hover:bg-white/10 transition-all rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none w-64"
            />
          </div>
          
          <a href="#login" className="text-sm font-medium text-white px-4 py-2 rounded-full hover:bg-white/5 transition-colors">
            Log in
          </a>
          <a href="#signup" className="text-sm font-medium bg-white text-black px-5 py-2.5 rounded-full hover:bg-gray-200 transition-colors">
            Sign up
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-50 p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#050505] z-40 transition-transform duration-500 ease-out-expo md:hidden flex flex-col justify-center px-8 ${
          mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex flex-col gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-4xl font-display font-light text-white/80 hover:text-white hover:pl-4 transition-all duration-300"
              >
                {item.label}
              </a>
            ))}
             <div className="h-px bg-white/10 my-4" />
             <a href="#login" className="text-xl font-medium text-white">Log in</a>
             <a href="#signup" className="text-xl font-medium text-indigo-400">Sign up</a>
        </div>
      </div>
    </nav>
  );
};