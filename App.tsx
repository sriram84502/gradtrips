import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { TripGrid } from './components/TripGrid';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <TripGrid />
        {/* Additional sections could go here, like 'Why Us', 'Testimonials' */}
        
        <section className="py-40 px-4 md:px-8 border-t border-white/5">
             <div className="max-w-[1920px] mx-auto flex flex-col items-center justify-center text-center">
                <h3 className="text-2xl md:text-3xl text-secondary font-light mb-12">Trusted by alumni from</h3>
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale">
                    {/* Simple Text Placeholders for Logos to keep it clean */}
                    <span className="text-2xl font-display font-bold">Google</span>
                    <span className="text-2xl font-display font-bold">Spotify</span>
                    <span className="text-2xl font-display font-bold">Airbnb</span>
                    <span className="text-2xl font-display font-bold">Tesla</span>
                    <span className="text-2xl font-display font-bold">IDEO</span>
                </div>
             </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default App;