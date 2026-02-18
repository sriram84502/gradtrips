import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] text-white pt-32 pb-12 border-t border-white/5">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8">
        
        {/* Large CTA */}
        <div className="mb-32 flex flex-col items-center text-center">
            <h2 className="text-6xl md:text-9xl font-display font-medium tracking-tighter mb-8">
                Ready to depart?
            </h2>
            <button className="px-10 py-5 bg-white text-black rounded-full font-medium text-xl hover:bg-gray-200 transition-colors">
                Apply for Summer 2025
            </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
            <div className="col-span-2 lg:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-5 h-5 rounded-full bg-white" />
                    <span className="font-display font-semibold text-xl">Odyssey</span>
                </div>
                <p className="text-secondary max-w-sm font-light">
                    Redefining education through travel. We build the bridges between where you are and where you want to be.
                </p>
            </div>
            
            <div className="flex flex-col gap-4">
                <h4 className="font-medium text-white">Platform</h4>
                <a href="#" className="text-secondary hover:text-white transition-colors">Browse Trips</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">How it Works</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">Pricing</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">For Enterprise</a>
            </div>

            <div className="flex flex-col gap-4">
                <h4 className="font-medium text-white">Company</h4>
                <a href="#" className="text-secondary hover:text-white transition-colors">About Us</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">Careers</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">Manifesto</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">Contact</a>
            </div>
            
            <div className="flex flex-col gap-4">
                <h4 className="font-medium text-white">Social</h4>
                <a href="#" className="text-secondary hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">Twitter</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">LinkedIn</a>
            </div>

            <div className="flex flex-col gap-4">
                <h4 className="font-medium text-white">Legal</h4>
                <a href="#" className="text-secondary hover:text-white transition-colors">Privacy</a>
                <a href="#" className="text-secondary hover:text-white transition-colors">Terms</a>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-secondary text-sm">
            <p>© 2025 Odyssey Education Inc.</p>
            <div className="flex items-center gap-8 mt-4 md:mt-0">
                <span>Designed with Purpose.</span>
            </div>
        </div>
      </div>
    </footer>
  );
};