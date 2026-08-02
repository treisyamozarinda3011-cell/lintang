import Image from "next/image";

export default function Slide4() {
  return (
    <div className="flex flex-col h-full overflow-y-auto bg-racing-black text-white relative p-4 pb-28 red-gradient">
      
      {/* Header */}
      <div className="flex justify-between items-center py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 text-racing-red">
            <svg viewBox="0 0 24 24">
              {/* Pole */}
              <rect x="3" y="2" width="2" height="20" fill="currentColor" />
              
              {/* Red Boxes */}
              <rect x="5" y="4" width="4" height="6" fill="currentColor" />
              <rect x="13" y="4" width="4" height="6" fill="currentColor" />
              <rect x="9" y="10" width="4" height="6" fill="currentColor" />
              <rect x="17" y="10" width="4" height="6" fill="currentColor" />
              
              {/* White Boxes */}
              <rect x="9" y="4" width="4" height="6" fill="white" />
              <rect x="17" y="4" width="4" height="6" fill="white" />
              <rect x="5" y="10" width="4" height="6" fill="white" />
              <rect x="13" y="10" width="4" height="6" fill="white" />
            </svg>
          </div>
          <h1 className="f1-text text-white text-xl tracking-wide">
            LINTANG <span className="text-racing-red">BIRTHDAY</span>
          </h1>
        </div>
        <div className="text-racing-yellow">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
        </div>
      </div>

      <div className="flex flex-col flex-1 mt-6">
        
        {/* Edition Tag */}
        <div className="self-start skew-box bg-racing-yellow px-4 py-1 mb-4 border-l-4 border-white flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-black unskew-content"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          <span className="unskew-content block text-black f1-text text-[10px] tracking-widest">
            WORLD CHAMPION EDITION
          </span>
        </div>

        {/* Title */}
        <h1 className="f1-text text-white text-[2.75rem] leading-[0.9] italic drop-shadow-md">
          HAPPY
        </h1>
        <h1 className="f1-text text-white text-[2.75rem] leading-[0.9] italic drop-shadow-md">
          BIRTHDAY
        </h1>
        <h1 className="f1-text text-racing-yellow text-[2.75rem] leading-[0.9] italic drop-shadow-md shadow-racing-red/20 mb-6">
          CHAMP!
        </h1>

        {/* Photos */}
        <div className="flex flex-col gap-3 relative">
          
          {/* Main Selfie */}
          <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border-2 border-racing-yellow/20 photo-glow">
            <Image src="/images/7.jpg" alt="Birthday Selfie" fill className="object-cover" />
            
            <div className="absolute bottom-4 left-4 bg-black/80 p-2 flex items-center justify-between min-w-[200px] border-l-2 border-racing-red backdrop-blur-sm">
              <div>
                <span className="block text-[8px] text-gray-400 f1-text tracking-widest mb-0.5">DRIVER STATUS</span>
                <span className="block text-white f1-text text-lg">LEGENDARY</span>
              </div>
              <div className="bg-racing-red p-2 rounded">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </div>
            </div>
          </div>

          {/* F1 Car */}
          <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-white/10 mt-2">
            <Image src="/images/F14.jpg" alt="F1 Car" fill className="object-cover" />
            <div className="absolute bottom-2 left-3">
              <span className="text-[10px] text-racing-yellow f1-text tracking-widest text-shadow">PURE PERFORMANCE</span>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-8 border-l-4 border-racing-red relative overflow-hidden">
          {/* Background diagonal split */}
          <div className="absolute inset-0 bg-[#1a1a1a]"></div>
          <div className="absolute inset-0 bg-[#0a0a0a]" style={{ clipPath: "polygon(65% 0, 100% 0, 100% 100%, 45% 100%)" }}></div>
          
          <div className="relative z-10 px-4 py-5">
            <div className="text-right text-[9px] text-gray-500 font-mono tracking-wider mb-4">
              SEASON_LOG: 2026.0
            </div>
            
            <p className="text-[15px] text-gray-200 font-medium leading-relaxed text-center px-2">
              "Every lap, every late night, every challenge brought you here. Now it's time to enjoy the view from the podium. This is only the beginning of an even greater race!"
            </p>
            
            <div className="w-[85%] mx-auto h-px bg-white/10 my-6"></div>
            
            <div className="text-center">
              <h3 className="f1-text text-racing-red text-[22px] tracking-wide mb-1.5">LINTANG CHAMP!</h3>
              <p className="text-[10px] text-gray-400 font-mono tracking-[0.15em] uppercase">Have the best day at full speed</p>
              
              <div className="flex justify-center items-center gap-6 mt-7 pb-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-racing-yellow">
                  <path d="M4 20l7-11 5 5-11 7z" />
                  <path d="M9 11l4 4" />
                  <path d="M14 6c1-2 4-2 5 0" />
                  <path d="M18 10c2-1 2-4 0-5" />
                  <path d="M15 5l3-3" />
                </svg>
                
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-racing-red">
                  <circle cx="12" cy="13" r="8" />
                  <path d="M12 2v3" />
                  <path d="M18 4l-2.5 2.5" />
                  <path d="M12 9v4" />
                </svg>
                
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-racing-yellow">
                  <path d="M7 4h10v4c0 2.8-2.2 5-5 5s-5-2.2-5-5V4z" />
                  <path d="M12 13v7" />
                  <path d="M8 20h8" />
                  <path d="M7 5H4c-1.1 0-2 .9-2 2s.9 2 2 2h3" />
                  <path d="M17 5h3c1.1 0 2 .9 2 2s-.9 2-2 2h-3" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3 mt-8">
          <div className="bg-racing-gray/40 border border-white/5 rounded-lg p-3">
            <div className="text-[8px] text-gray-500 f1-text tracking-widest mb-1">CURRENT PACE</div>
            <div className="flex items-baseline gap-1">
              <span className="f1-text text-racing-yellow text-3xl italic">99</span>
              <span className="text-[10px] text-white/50 font-bold">XP</span>
            </div>
          </div>
          <div className="bg-racing-gray/40 border border-white/5 rounded-lg p-3 flex flex-col justify-center">
            <div className="text-[8px] text-gray-500 f1-text tracking-widest mb-2">CELEBRATION METER</div>
            <div className="h-1.5 w-full bg-black rounded-full overflow-hidden mb-1">
              <div className="h-full bg-racing-red w-[95%] rounded-full shadow-[0_0_8px_rgba(227,38,54,0.8)]"></div>
            </div>
            <div className="text-[8px] text-racing-red f1-text tracking-widest">MAX CAPACITY</div>
          </div>
        </div>

      </div>
    </div>
  );
}
