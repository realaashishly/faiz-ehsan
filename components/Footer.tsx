import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-forest-800 text-cream py-20 px-6 md:px-12 border-t border-gold/20 relative overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-12">
          <div className="font-display text-4xl md:text-6xl leading-none tracking-tight">
            <span className="block text-gold/40">Integrated</span>
            <span className="block text-cream">Marketing</span>
          </div>
          
          <div className="text-right hidden md:block">
             <p className="text-[10px] font-mono text-gold/40 mb-2 uppercase tracking-widest">System Status: Online</p>
             <button className="bg-gold/10 hover:bg-gold/20 text-gold px-6 py-3 font-mono text-xs uppercase tracking-widest border border-gold/20 transition-all">
                Initiate Contact
             </button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gold/20 mb-12 relative overflow-hidden">
             <div className="absolute top-0 left-0 h-full w-1/4 bg-gold/30 animate-[slide_4s_infinite]"></div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between text-xs font-mono text-gold/50 leading-relaxed uppercase tracking-widest">
          <div className="flex flex-col gap-2 mb-8 md:mb-0">
             <span>Faiz Ehsan</span>
             <span>Portfolio V2.0</span>
          </div>

          <div className="flex flex-col gap-2 text-left md:text-right">
            <a href="mailto:hello@faizehsan.com" className="hover:text-gold transition-colors">hello@faizehsan.com</a>
            <span>©2025 All Systems Normal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;