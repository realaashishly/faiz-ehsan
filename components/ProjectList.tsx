import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Project } from '../types';
import { Plus, Play, Music, Globe, Layers, Maximize } from 'lucide-react';

interface ProjectListProps {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
}

const QUOTES: Record<string, string> = {
  'ai-videos': "Everyone can make AI videos, but mine went viral on several platforms...",
  'ai-arts': "Typing a prompt and getting an art... I go beyond this to specify art styles to the smallest details like strength of brush stroke.",
  'ai-commercials': "Pure cinematic experience in cinemascope...",
  'ai-websites': "I vibe coded this website also :)",
  'ai-music': "Defining the song, the exact way client needs is an art in itself..."
};

const BRANDS = [
    { name: 'Sony', type: 'Entertainment' },
    { name: 'Universal', type: 'Music Group' },
    { name: 'Vogue', type: 'Editorial' },
    { name: 'Wired', type: 'Technology' },
    { name: 'Monad', type: 'Blockchain' },
    { name: 'Succinct', type: 'Labs' },
    { name: 'Adobe', type: 'Creative Suite' },
    { name: 'Spotify', type: 'Audio Streaming' },
    { name: 'Netflix', type: 'Originals' },
    { name: 'Nike', type: 'Apparel' },
    { name: 'Red Bull', type: 'Media House' },
    { name: 'Google', type: 'Innovation' },
];

const ProjectList: React.FC<ProjectListProps> = ({ projects, onProjectSelect }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });
  
  // Adjusted transform range for better spacing with wider cards
  const x = useTransform(smoothProgress, [0, 1], ["20%", "-90%"]);
  
  // Fade out opacity for the welcome text AND the brand grid
  const textOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={targetRef} className="relative h-[450vh] bg-forest-800">
      
      {/* Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col bg-forest-800">
        
        {/* --- BACKGROUND LAYER (Cleaned up) --- */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            {/* Radial Gradients only, no grid boxes */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] bg-radial-gradient from-forest-700/30 to-transparent opacity-60 rounded-full blur-3xl"></div>

            {/* Radar Arcs - Decorative */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-[80vh] h-[80vh] opacity-20">
                <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                    <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="4 2" className="text-gold" />
                    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.1" className="text-gold" />
                </svg>
            </div>
            
            {/* Horizontal Line across middle */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gold/20"></div>
        </div>

        {/* --- FADING HERO TEXT --- */}
        <motion.div 
            style={{ opacity: textOpacity }}
            className="absolute top-40 left-12 md:left-24 z-20 pointer-events-none max-w-3xl"
        >
            <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight text-cream drop-shadow-sm mb-6">
                Hi 👋🏻, I am Faiz Ehsan, and I am really glad to have a chance e-meeting you :)
            </h1>
            <div className="font-mono text-sm md:text-base text-cream/80 leading-relaxed space-y-4">
                <p>
                    In this Age of AI, where we are still discussing new job roles. I call myself a Generative Reality Engineer. I can vibe code complex to minimal websites like this one, I can make really beautiful ai arts, i can produce some really strong music and my best talent, I can create ai videos which brings millions of views...
                </p>
                <p>
                    I love being multidisciplinary and having knowledge of the smallest details in my different areas of interest.
                </p>
            </div>
        </motion.div>

        {/* --- BRANDING GRID SECTION (Fading) --- */}
        <motion.div
            style={{ opacity: textOpacity }}
            className="absolute bottom-24 left-12 md:left-24 z-20 hidden md:block"
        >
            <p className="font-mono text-[10px] uppercase tracking-widest text-gold/50 mb-4">Brands i have worked with</p>
            <div className="grid grid-cols-4 border-t border-l border-gold/20 bg-forest-900/30 backdrop-blur-sm">
                {BRANDS.map((brand) => (
                    <div key={brand.name} className="w-32 h-20 border-r border-b border-gold/20 flex flex-col justify-center px-4 hover:bg-forest-700/30 transition-colors duration-300">
                         <Globe size={14} className="text-cream/80 mb-1" />
                         <span className="font-display text-lg text-cream tracking-tight leading-none">{brand.name}</span>
                         <span className="font-mono text-[8px] uppercase text-gold/40 mt-1 truncate">{brand.type}</span>
                    </div>
                ))}
            </div>
        </motion.div>

        {/* --- HORIZONTAL SCROLL CONTENT --- */}
        <div className="relative flex-1 flex items-center z-10 w-full">
            <motion.div style={{ x }} className="flex items-center gap-12 md:gap-32 pl-12 pr-12">
                
                {/* Intro Title Card */}
                <div className="min-w-[80vw] md:min-w-[40vw] flex flex-col justify-center pl-12">
                     <h2 className="font-display text-6xl md:text-9xl font-bold leading-none mb-6 tracking-tighter">
                        SCROLL<br/>DOWN
                     </h2>
                     <p className="font-mono text-xs md:text-sm text-cream/70 max-w-md leading-relaxed mt-4 border-l-2 border-gold pl-4">
                        Welcome to my portfolio experience!
                     </p>
                     <div className="w-24 h-[1px] bg-gold mt-8"></div>
                </div>

                {/* Dynamic Project Cards */}
                {projects.map((project, index) => {
                    const CardComponent = getCardComponent(project.id);
                    const quote = QUOTES[project.id] || project.description;
                    
                    return (
                        <div key={project.id} className="flex flex-col gap-8 group">
                            <CardComponent 
                                project={project} 
                                index={index}
                                onClick={() => onProjectSelect(project)}
                            />
                            {/* Cursive Quote - Updated Font and Spacing */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="max-w-md"
                            >
                                <p className="font-cursive text-2xl md:text-3xl text-gold leading-relaxed drop-shadow-sm pl-2">
                                    "{quote}"
                                </p>
                            </motion.div>
                        </div>
                    );
                })}

                {/* End Card */}
                 <div className="min-w-[20vw] flex flex-col justify-center items-center opacity-50">
                    <div className="w-24 h-24 rounded-full border border-dashed border-gold/50 animate-spin-slow flex items-center justify-center">
                        <div className="w-2 h-2 bg-gold rounded-full"></div>
                    </div>
                    <span className="font-mono text-xs mt-4 uppercase tracking-widest text-gold">End of Stream</span>
                 </div>
            </motion.div>
        </div>

        {/* Bottom Banner */}
        <div className="relative z-20 w-full px-12 py-8 border-t border-gold/20 flex justify-between items-center bg-forest-800">
             <div className="flex gap-8">
                 <div className="flex items-center gap-2">
                     <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                     <span className="font-mono text-[10px] uppercase tracking-widest text-cream font-bold">Status - Online</span>
                 </div>
             </div>
             
             <div className="hidden md:block font-display text-sm tracking-widest uppercase text-cream/40">
                SCROLL TO NAVIGATE
             </div>
        </div>
      </div>
    </div>
  );
};

// --- Helper to switch card types ---
const getCardComponent = (id: string) => {
    if (id.includes('videos')) return VideoCard;
    if (id.includes('arts')) return ArtsCard;
    if (id.includes('commercials')) return CommercialCard;
    if (id.includes('websites')) return WebsiteCard;
    if (id.includes('music')) return MusicCard;
    return VideoCard; // Default
};


// --- 1. Video Card (Horizontal, Recording UI) ---
const VideoCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => (
    <div className="relative min-w-[85vw] md:min-w-[50vw] aspect-video group cursor-pointer" onClick={onClick}>
        <div className="w-full h-full relative overflow-hidden bg-forest-900 border border-gold/20">
            <img src={project.heroImage} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-700" alt={project.title} />
            
            {/* Recording UI Overlay */}
            <div className="absolute inset-4 border border-gold/30 flex flex-col justify-between p-4">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-gold">REC</span>
                    </div>
                    <span className="font-mono text-[10px] text-gold/80">00:04:20:12</span>
                </div>
                
                {/* Crosshair Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                     <div className="w-8 h-8 border-l border-r border-gold/50"></div>
                     <div className="w-8 h-1 absolute top-1/2 left-0 -translate-y-1/2 bg-gold/50"></div>
                </div>

                <div className="flex justify-between items-end">
                    <h3 className="font-display text-3xl">{project.title}</h3>
                    <Play className="opacity-0 group-hover:opacity-100 transition-opacity text-gold" />
                </div>
            </div>
        </div>
    </div>
);

// --- 2. Arts Card (Simpler, Clean Portrait) ---
const ArtsCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => (
    <div className="relative min-w-[70vw] md:min-w-[25vw] aspect-[3/4] flex items-center justify-center cursor-pointer group" onClick={onClick}>
        
        {/* Main Front Card - Removed Stacking Effects */}
        <div className="relative w-full h-full bg-forest-800 border border-gold/30 hover:border-gold p-3 shadow-xl transform transition-all duration-500 group-hover:-translate-y-2 z-10">
            <div className="w-full h-full overflow-hidden relative">
                <img src={project.heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={project.title} />
                
                {/* Overlay Text */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <h3 className="font-display text-2xl font-bold text-cream">{project.title}</h3>
                    <span className="font-mono text-[10px] uppercase text-gold tracking-widest mt-1">Fine Art Series</span>
                </div>
            </div>
        </div>
    </div>
);

// --- 3. Commercial Card (Ultra Wide) ---
const CommercialCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => (
    <div className="relative min-w-[90vw] md:min-w-[70vw] aspect-[21/9] cursor-pointer group" onClick={onClick}>
        <div className="w-full h-full relative overflow-hidden bg-black border-y border-gold/30">
            <img src={project.heroImage} className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-700" alt={project.title} />
            
            {/* Letterbox Bars Animation */}
            <div className="absolute top-0 left-0 w-full h-0 bg-black group-hover:h-[10%] transition-all duration-500 ease-out z-10"></div>
            <div className="absolute bottom-0 left-0 w-full h-0 bg-black group-hover:h-[10%] transition-all duration-500 ease-out z-10"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                <h3 className="font-display text-6xl md:text-8xl tracking-tight stroke-text group-hover:text-gold transition-colors duration-500">
                    {project.title.toUpperCase()}
                </h3>
                <div className="flex items-center gap-4 mt-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                    <span className="w-12 h-[1px] bg-gold"></span>
                    <span className="font-mono text-xs uppercase tracking-widest text-gold">Broadcast Ready</span>
                    <span className="w-12 h-[1px] bg-gold"></span>
                </div>
            </div>
        </div>
    </div>
);

// --- 4. Website Card (Infinite Scroll Loop - Fixed) ---
const WebsiteCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => (
    <div className="relative min-w-[85vw] md:min-w-[40vw] aspect-[4/3] cursor-pointer group" onClick={onClick}>
        
        {/* Monitor Frame */}
        <div className="w-full h-full bg-forest-900 border border-gold/20 p-4 relative flex flex-col">
            
            {/* Header Browser Bar */}
            <div className="h-6 flex items-center gap-2 mb-4 border-b border-gold/10 pb-2">
                <div className="w-2 h-2 rounded-full bg-gold/50"></div>
                <div className="w-2 h-2 rounded-full bg-gold/30"></div>
                <div className="w-full h-2 bg-gold/10 rounded-full ml-2"></div>
            </div>

            {/* Screen Container */}
            <div className="flex-1 bg-black relative overflow-hidden group-hover:border border-gold/40 transition-colors">
                {/* Scrolling Content */}
                <div className="w-full absolute top-0 left-0 group-hover:animate-scroll-y flex flex-col">
                     {/* Repeat Image for Loop - ensuring correct height ratio for seamless loop */}
                     <div className="w-full relative aspect-[3/4] shrink-0">
                        <img src={project.heroImage} className="w-full h-full object-cover opacity-80" />
                     </div>
                     <div className="w-full relative aspect-[3/4] shrink-0">
                        <img src={project.heroImage} className="w-full h-full object-cover opacity-80" />
                     </div>
                </div>

                {/* Overlay Text */}
                <div className="absolute inset-0 bg-forest-900/80 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-300 pointer-events-none">
                    <div className="text-center">
                        <Globe className="mx-auto mb-2 w-8 h-8 text-gold/70" />
                        <h3 className="font-display text-2xl">{project.title}</h3>
                        <span className="font-mono text-[9px] uppercase tracking-widest mt-2 block text-gold/70">Hover to Scroll</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// --- 5. Music Card (Visualizer) ---
const MusicCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => (
    <div className="relative min-w-[85vw] md:min-w-[35vw] aspect-square cursor-pointer group bg-forest-900 border border-gold/20 flex flex-col" onClick={onClick}>
        
        <div className="flex-1 relative flex items-center justify-center overflow-hidden">
            {/* Album Art Blur Background */}
            <img src={project.heroImage} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-md scale-110" />
            
            {/* Vinyl Record Graphic */}
            <div className="relative w-48 h-48 rounded-full bg-black border border-gold/20 flex items-center justify-center group-hover:animate-spin-slow">
                 <div className="absolute inset-0 rounded-full border border-gold/10 scale-90"></div>
                 <div className="absolute inset-0 rounded-full border border-gold/10 scale-75"></div>
                 <img src={project.thumbnail} className="w-20 h-20 rounded-full object-cover" />
            </div>

            {/* Visualizer Bars (CSS Animation) */}
            <div className="absolute bottom-0 left-0 w-full h-32 flex items-end justify-center gap-1 px-8 pb-8 opacity-50 group-hover:opacity-100 transition-opacity">
                 {[1,2,3,4,5,6,7,8,9,10].map(i => (
                     <div key={i} className="w-2 bg-gold bar-anim" style={{ animationDelay: `${i * 0.1}s` }}></div>
                 ))}
            </div>
        </div>

        <div className="h-16 border-t border-gold/10 flex items-center justify-between px-6 bg-forest-800">
             <div>
                <h3 className="font-display text-lg leading-none">{project.title}</h3>
                <span className="font-mono text-[9px] uppercase text-gold/50">Audio Experience</span>
             </div>
             <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center group-hover:bg-gold group-hover:text-forest-800 transition-colors">
                 <Play size={10} fill="currentColor" />
             </div>
        </div>
    </div>
);

export default ProjectList;