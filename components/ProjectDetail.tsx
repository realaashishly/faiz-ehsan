import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { Play, Globe, ExternalLink, ArrowRight, Info, Plus, Search, Bell, Check, ChevronDown, Smartphone, Film, LayoutGrid } from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Switch layouts based on project ID
  if (project.id === 'ai-videos') {
    return <NetflixLayout project={project} />;
  }

  return <StandardLayout project={project} />;
};

// --- 1. Netflix Layout (Exact Replica) ---

const NetflixLayout: React.FC<{ project: Project }> = ({ project }) => {
  const [isMuted, setIsMuted] = useState(true);

  // Mock Data for "AI Videos" (Previously Coming This Week)
  const aiVideos = [
    { title: "Product Showcase", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop", active: true },
    { title: "Brand Story", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop", active: false },
    { title: "Social Reels", img: "https://images.unsplash.com/photo-1532581140115-ca4d4e1a063e?q=80&w=800&auto=format&fit=crop", active: false },
    { title: "Campaign V1", img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop", active: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#141414] text-white font-sans overflow-x-hidden relative"
    >
      {/* Sidebar Navigation - Left Fixed */}
      <div className="fixed left-0 top-0 h-full w-[80px] z-50 flex flex-col items-center pt-24 gap-12 bg-black text-[#666] border-r border-[#ffffff10]">
         <div className="w-full flex justify-center hover:text-white transition-colors cursor-pointer group" title="Search">
            <Search size={24} strokeWidth={2} />
         </div>
         
         {/* UGC Content */}
         <div className="w-full flex flex-col items-center justify-center text-white cursor-pointer relative group gap-1">
            <Smartphone size={24} strokeWidth={2} fill="currentColor" />
            <span className="text-[9px] font-bold opacity-0 group-hover:opacity-100 absolute -bottom-4 transition-opacity whitespace-nowrap">UGC</span>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-full bg-[#E50914]"></div>
         </div>

         {/* Animations */}
         <div className="w-full flex flex-col items-center justify-center hover:text-white transition-colors cursor-pointer group relative gap-1">
            <Film size={24} strokeWidth={2} />
            <span className="text-[9px] font-bold opacity-0 group-hover:opacity-100 absolute -bottom-4 transition-opacity whitespace-nowrap">Animations</span>
         </div>

         {/* Others */}
         <div className="w-full flex flex-col items-center justify-center hover:text-white transition-colors cursor-pointer group relative gap-1">
            <LayoutGrid size={24} strokeWidth={2} />
            <span className="text-[9px] font-bold opacity-0 group-hover:opacity-100 absolute -bottom-4 transition-opacity whitespace-nowrap">Others</span>
         </div>

         <div className="w-full flex justify-center hover:text-white transition-colors cursor-pointer mt-auto pb-10">
            <Plus size={24} strokeWidth={2} />
         </div>
      </div>

      {/* Main Content Area */}
      <div className="pl-[80px] w-full">
          
          {/* Hero Section */}
          <div className="relative w-full h-[85vh] md:h-[95vh]">
            
            {/* Background Layer - VIDEO/GIF */}
            <div className="absolute inset-0 z-0">
                <video 
                    src={project.videoUrl} 
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="w-full h-full object-cover"
                />
                {/* Vignettes to match screenshot */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent w-3/4"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent h-1/2 bottom-0"></div>
            </div>

            {/* Content Layer */}
            <div className="absolute top-0 left-0 w-full h-full z-10 flex items-center">
                <div className="px-12 mt-12 max-w-[600px]">
                    
                    {/* N Series Logo */}
                    <div className="flex items-center gap-1 mb-6 opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
                        <span className="font-display font-black text-4xl text-[#E50914] tracking-tighter drop-shadow-lg">N</span>
                        <span className="font-sans text-[12px] tracking-[0.3em] text-gray-300 uppercase font-bold mt-1 shadow-black drop-shadow-md">Series</span>
                    </div>

                    {/* Title */}
                    <h1 className="font-display text-7xl md:text-8xl font-black leading-[0.85] tracking-tight text-white drop-shadow-2xl mb-6 uppercase opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
                        {project.title}
                    </h1>

                    {/* Meta Data Line - Matching Screenshot */}
                    <div className="flex items-center gap-3 text-sm font-bold text-gray-300 mb-6 opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards]">
                        <span className="text-[#46d369]">97% Match</span>
                        <span className="text-gray-400 font-normal">2024</span>
                        <span className="border border-gray-500 px-1 text-[10px] rounded-[2px] bg-black/20">4K</span>
                        <span className="text-gray-400 font-normal">AI Generated</span>
                        <span className="border border-gray-500 px-1 text-[10px] rounded-[2px] bg-black/20">HD</span>
                    </div>

                    {/* Description - Bold header then text */}
                    <div className="mb-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.5s_forwards]">
                        <h3 className="text-white font-bold text-lg mb-2">Watch the Showreel</h3>
                        <p className="text-sm md:text-base text-white/90 leading-normal drop-shadow-md font-normal">
                           {project.description} Creating cinematic experiences using the latest Generative AI models. From text-to-video to complex image-to-video workflows.
                        </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center gap-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]">
                        <button className="bg-white text-black px-8 py-2.5 rounded-[4px] flex items-center gap-3 font-bold hover:bg-white/90 transition-all text-lg">
                            <Play fill="currentColor" size={24} /> 
                            <span>Play</span>
                        </button>
                        <button className="bg-[rgba(109,109,110,0.7)] text-white px-8 py-2.5 rounded-[4px] flex items-center gap-3 font-bold hover:bg-[rgba(109,109,110,0.4)] transition-all backdrop-blur-sm text-lg">
                            <Info size={24} />
                            <span>More Info</span>
                        </button>
                    </div>
                </div>
            </div>
          </div>

          {/* Rows Container - Negative margin to pull up over hero */}
          <div className="relative z-20 -mt-32 pb-24 px-12 space-y-12">
              
              {/* Row 1: AI Videos */}
              <div>
                  <h3 className="text-xl font-bold text-[#e5e5e5] mb-3 drop-shadow-md hover:text-white transition-colors cursor-pointer">AI Videos</h3>
                  <div className="flex gap-2 overflow-x-visible">
                       {aiVideos.map((item, i) => (
                           <div key={i} className="flex-none w-[280px] group cursor-pointer">
                               {/* Image Area */}
                               <div className="relative aspect-video bg-[#222] overflow-hidden rounded-t-md">
                                    <img src={item.img} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <h4 className="font-display font-bold text-2xl uppercase text-white/90 drop-shadow-lg text-center px-4 leading-none">{item.title}</h4>
                                    </div>
                                    <div className="absolute top-2 left-2">
                                        <span className="font-display font-black text-red-600 text-lg">N</span>
                                    </div>
                               </div>
                               
                               {/* Footer Action Bar */}
                               {item.active ? (
                                   <div className="bg-white py-3 flex items-center justify-center gap-2 rounded-b-md">
                                       <Bell fill="black" size={16} className="text-black" />
                                       <span className="text-black font-bold text-sm uppercase tracking-wide">Remind me</span>
                                   </div>
                               ) : (
                                   <div className="bg-[#141414] py-3 flex items-center justify-center gap-2 rounded-b-md border-t border-gray-800">
                                       <Check size={16} className="text-gray-400" />
                                       <span className="text-gray-400 font-medium text-xs">Added to list</span>
                                   </div>
                               )}
                           </div>
                       ))}
                  </div>
              </div>

              {/* Removed Trending and Recommended sections as requested */}
          </div>
      </div>
    </motion.div>
  );
};


// --- 2. Standard Layout (Original Design) ---

const StandardLayout: React.FC<{ project: Project }> = ({ project }) => {
    return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-forest-800 text-cream relative pt-32 pb-20"
    >
        {/* Background Grids */}
        <div className="fixed inset-0 bg-technical-grid opacity-20 pointer-events-none"></div>
        
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
            
            {/* Technical Header */}
            <div className="flex flex-col mb-16 relative">
                 <div className="absolute left-0 top-0 w-full h-[1px] bg-gold/20"></div>
                 <div className="flex justify-between items-start py-6">
                     <div className="font-mono text-xs uppercase tracking-widest text-gold/50">
                        Project Index: {project.number}
                     </div>
                     <div className="font-mono text-xs uppercase tracking-widest text-gold/50">
                        Status: Deployed
                     </div>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
                     {/* Title & Description */}
                     <div className="lg:col-span-8">
                        <motion.h1 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-8 text-cream"
                        >
                            {project.title}
                        </motion.h1>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="font-sans text-lg md:text-xl text-cream/70 leading-relaxed max-w-2xl"
                        >
                            {project.description}
                        </motion.p>
                     </div>

                     {/* Stats Sidebar */}
                     <div className="lg:col-span-4 border-l border-gold/20 pl-8 flex flex-col justify-center">
                        <div className="space-y-8">
                             <div>
                                <span className="block font-mono text-[10px] uppercase text-gold/50 mb-1">Client</span>
                                <span className="block font-display text-xl">{project.client}</span>
                             </div>
                             {project.stats?.map((stat, i) => (
                                <div key={i}>
                                    <span className="block font-mono text-[10px] uppercase text-gold/50 mb-1">{stat.label}</span>
                                    <span className="block font-display text-xl">{stat.value}</span>
                                </div>
                             ))}
                        </div>
                     </div>
                 </div>
            </div>

            {/* Dynamic Content Layout */}
            <div className="w-full border-t border-gold/20 pt-16">
                {project.type === 'gallery' && <GalleryLayout project={project} />}
                {project.type === 'video' && <VideoLayout project={project} />}
                {project.type === 'website' && <WebsiteLayout project={project} />}
            </div>
        </div>
    </motion.div>
  );
};

// --- Sub Layouts for Standard View ---

const GalleryLayout: React.FC<{ project: Project }> = ({ project }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {project.images.map((img, i) => (
            <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative group border border-gold/20 p-2 bg-forest-900/50"
            >
                <div className="absolute top-2 left-2 px-2 py-1 bg-forest-800 border border-gold/30 z-10 font-mono text-[9px] uppercase text-gold">
                    Asset_0{i+1}
                </div>
                <div className="overflow-hidden">
                    <img src={img} alt={`Gallery ${i}`} className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
            </motion.div>
        ))}
    </div>
);

const VideoLayout: React.FC<{ project: Project }> = ({ project }) => (
    <div className="space-y-12">
        {/* Main Video Window */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-full aspect-video border border-gold/20 relative bg-black"
        >
             {/* Technical Overlay */}
             <div className="absolute inset-0 border-[0.5px] border-gold/10 pointer-events-none z-20 m-4">
                <div className="absolute top-0 left-0 border-t border-l border-gold w-4 h-4"></div>
                <div className="absolute top-0 right-0 border-t border-r border-gold w-4 h-4"></div>
                <div className="absolute bottom-0 left-0 border-b border-l border-gold w-4 h-4"></div>
                <div className="absolute bottom-0 right-0 border-b border-r border-gold w-4 h-4"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold/20">
                    <div className="w-12 h-12 border border-dashed border-gold/30 rounded-full"></div>
                </div>
             </div>

             <video 
                src={project.videoUrl} 
                className="w-full h-full object-cover opacity-90" 
                poster={project.heroImage}
                controls={false}
                autoPlay
                muted
                loop
             />
             
             <div className="absolute bottom-8 left-8 z-30 flex items-center gap-4">
                 <button className="w-12 h-12 rounded-full bg-gold text-forest-800 flex items-center justify-center hover:scale-110 transition-transform">
                     <Play size={18} fill="currentColor" className="ml-1" />
                 </button>
                 <div>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-gold/70">Playback Active</span>
                    <span className="block font-display text-sm tracking-wide text-gold">Primary Stream</span>
                 </div>
             </div>
        </motion.div>

        {/* Frame Sequence */}
        <div className="grid grid-cols-4 gap-4 border-t border-b border-gold/20 py-8">
             {[1, 2, 3, 4].map((_, i) => (
                 <div key={i} className="aspect-video bg-forest-900 border border-gold/10 flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-forest-700 transition-colors">
                     <span className="font-mono text-xs text-gold/30 group-hover:text-gold">SEQ_0{i+1}</span>
                     <div className="w-full h-[1px] bg-gold/10 w-1/2"></div>
                 </div>
             ))}
        </div>
    </div>
);

const WebsiteLayout: React.FC<{ project: Project }> = ({ project }) => (
    <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full min-h-[70vh] border border-gold/20 bg-forest-900/50 p-2 relative"
    >
        {/* Browser Chrome */}
        <div className="h-10 border-b border-gold/20 bg-forest-800 flex items-center px-4 justify-between mb-2">
            <div className="flex gap-2 opacity-50">
                <div className="w-2.5 h-2.5 rounded-full bg-gold"></div>
                <div className="w-2.5 h-2.5 rounded-full border border-gold"></div>
                <div className="w-2.5 h-2.5 rounded-full border border-gold"></div>
            </div>
            <div className="px-4 py-1 bg-forest-900 rounded border border-gold/10 font-mono text-[9px] text-gold/50 w-1/3 text-center truncate">
                https://{project.id}.deployment.app
            </div>
            <div className="w-10"></div>
        </div>

        {/* Content Area */}
        <div className="relative h-[60vh] overflow-hidden border border-gold/5 flex items-center justify-center bg-black/20">
             <div className="absolute inset-0 bg-technical-grid opacity-10"></div>
             
             <div className="text-center z-10 p-10 bg-forest-800/90 backdrop-blur border border-gold/20 shadow-2xl">
                 <Globe className="w-10 h-10 mx-auto mb-4 text-gold" strokeWidth={1} />
                 <h3 className="font-display text-2xl mb-2 text-cream">Live Preview</h3>
                 <p className="font-mono text-[10px] text-gold/50 mb-6 uppercase tracking-widest">
                    WebGPU Rendering Context
                 </p>
                 <a 
                    href={project.websiteUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-gold text-forest-800 font-mono text-xs uppercase tracking-widest hover:bg-white transition-colors font-bold"
                 >
                    Initialize <ArrowRight size={12} />
                 </a>
             </div>
             
             <img src={project.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none mix-blend-screen grayscale" />
        </div>
    </motion.div>
);

export default ProjectDetail;