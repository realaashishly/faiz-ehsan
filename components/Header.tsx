import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { ArrowLeft, Linkedin, Mail, Send, MessageCircle } from 'lucide-react';

interface HeaderProps {
  currentProject?: Project | null;
  onLogoClick: () => void;
  viewState: 'list' | 'detail';
}

const Header: React.FC<HeaderProps> = ({ currentProject, onLogoClick, viewState }) => {
  const [isHoveringContact, setIsHoveringContact] = useState(false);

  const contactOptions = [
    { label: 'LinkedIn', icon: Linkedin, href: '#' },
    { label: 'Email', icon: Mail, href: 'mailto:hello@faizehsan.com' },
    { label: 'WhatsApp', icon: MessageCircle, href: '#' },
    { label: 'Telegram', icon: Send, href: '#' },
  ];

  return (
    <>
      <motion.header 
        className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo - Text Only */}
        <div className="pointer-events-auto cursor-pointer group" onClick={onLogoClick}>
            <span className="font-display text-xl font-bold tracking-tight text-cream drop-shadow-md">FAIZ EHSAN</span>
        </div>

        {/* Right Actions */}
        <div className="pointer-events-auto flex items-center gap-6 relative">
             {viewState === 'detail' && (
                <button 
                    onClick={onLogoClick}
                    className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-white transition-colors bg-forest-900/50 px-3 py-2 rounded backdrop-blur-md"
                >
                    <ArrowLeft size={14} /> Back
                </button>
             )}

            {/* Contact Dropdown Container */}
            <div 
                className="relative"
                onMouseEnter={() => setIsHoveringContact(true)}
                onMouseLeave={() => setIsHoveringContact(false)}
            >
                <button 
                    className={`bg-cream text-forest-800 px-6 py-2 rounded font-mono text-xs uppercase tracking-widest font-bold hover:bg-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] ${isHoveringContact ? 'rounded-b-none' : ''}`}
                >
                    Contact
                </button>

                <AnimatePresence>
                    {isHoveringContact && (
                        <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute right-0 top-full w-48 bg-cream text-forest-800 rounded-b-lg shadow-xl overflow-hidden flex flex-col pt-2 pb-2"
                        >
                            {contactOptions.map((opt) => (
                                <a 
                                    key={opt.label}
                                    href={opt.href}
                                    className="flex items-center gap-3 px-6 py-3 hover:bg-forest-800 hover:text-cream transition-colors group"
                                >
                                    <opt.icon size={14} className="opacity-50 group-hover:opacity-100" />
                                    <span className="font-mono text-xs font-bold uppercase tracking-wide">{opt.label}</span>
                                </a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
      </motion.header>
    </>
  );
};

export default Header;