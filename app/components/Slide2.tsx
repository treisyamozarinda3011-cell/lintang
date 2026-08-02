import Image from "next/image";

export default function Slide2() {
  return (
    <div className="flex flex-col h-full overflow-y-auto bg-racing-black text-white relative p-4 pb-28">
      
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
          <h1 className="f1-text text-racing-red text-2xl tracking-wide">DOUBLE PODIUM</h1>
        </div>
        <div className="text-white/50">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </div>
      </div>

      <div className="flex flex-col flex-1 mt-4">
        
        {/* Title */}
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1 h-4 bg-racing-red"></div>
          <span className="text-[10px] text-racing-red font-bold tracking-widest f1-text">RACE RESULT: P1</span>
        </div>
        <h1 className="f1-text text-white text-4xl italic leading-none">LINTANG</h1>
        <h1 className="f1-text text-racing-red text-4xl italic leading-none">GRADUATE</h1>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
            <Image src="/images/2.jpg" alt="Graduation" fill className="object-cover" />
            <div className="absolute bottom-2 left-2 bg-racing-yellow px-2 py-0.5 skew-box">
              <span className="unskew-content text-black f1-text text-[10px]">P1 FINISH</span>
            </div>
          </div>
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
            <Image src="/images/F11.jpg" alt="F1 Driver" fill className="object-cover" />
          </div>
          <div className="col-span-2 relative aspect-[21/9] rounded-lg overflow-hidden border border-white/10 mt-1">
            <Image src="/images/F12.jpg" alt="Scuderia Spirit" fill className="object-cover" />
            <div className="absolute bottom-2 left-2 px-2 py-0.5">
              <span className="text-racing-yellow f1-text text-sm">SCUDERIA SPIRIT</span>
            </div>
          </div>
        </div>

        {/* Champion's Log Panel */}
        <div className="mt-6 border border-white/10 bg-racing-gray/30 rounded-lg p-3 flex flex-col gap-2">
          <div className="flex justify-between items-center border-b border-racing-yellow/30 pb-2">
            <span className="text-[10px] text-gray-400 tracking-widest f1-text">CHAMPION'S LOG</span>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-racing-red"></div>
              <span className="text-[9px] text-racing-red tracking-widest f1-text">MISSION COMPLETE</span>
            </div>
          </div>

          <div className="flex justify-between items-center bg-black/40 p-2 border-l-2 border-racing-red mt-1">
            <div>
              <div className="text-[9px] text-gray-400 f1-text tracking-wider">ACADEMIC STINT</div>
              <div className="text-white font-bold text-sm">Thesis Defense</div>
            </div>
            <div className="text-racing-red w-5 h-5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
              </svg>
            </div>
          </div>

          <div className="flex justify-between items-center bg-black/40 p-2 border-l-2 border-racing-yellow">
            <div>
              <div className="text-[9px] text-gray-400 f1-text tracking-wider">FLAG STATUS</div>
              <div className="text-racing-yellow f1-text text-sm">CHECKERED FLAG</div>
            </div>
            <div className="text-racing-yellow w-5 h-5 flex-shrink-0">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Campioni Text Box */}
        <div className="mt-4 border border-white/10 bg-white/5 rounded-xl p-6 text-center shadow-lg">
          <h2 className="f1-text text-racing-red text-xl mb-3">CAMPIONI!</h2>
          <p className="text-sm text-gray-300 font-medium leading-relaxed">
            You really cooked. <br/>
            From late-night grind sessions to crossing the finish line, you made it look worth every second. This win is all yours.
          </p>
          <div className="mt-4 flex justify-center items-center gap-2">
            <div className="w-3 h-3 text-racing-yellow flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
              </svg>
            </div>
            <span className="text-[9px] text-racing-yellow tracking-widest f1-text">CLASS OF 2026 • BIRTHDAY CHAMPION</span>
          </div>
        </div>

        {/* Career Progress */}
        <div className="mt-6 px-2">
          <div className="flex justify-between text-[10px] f1-text text-gray-400 mb-2 tracking-widest">
            <span>CAREER LAP 1</span>
            <span>100% POTENTIAL</span>
          </div>
          <div className="flex gap-1">
            {[1,2,3,4,5,6,7,8].map((i) => (
              <div key={i} className="h-2 flex-1 bg-racing-yellow" />
            ))}
          </div>
        </div>

        {/* Footer text */}
        <div className="mt-6 text-center flex flex-col items-center">
          <span className="text-[10px] text-gray-400 tracking-widest f1-text">READY FOR THE NEXT RACE OF LIFE</span>
          <div className="relative w-64 h-16 mt-3">
            <Image src="/images/Container.png" alt="Footer icons" fill className="object-contain" />
          </div>
        </div>

      </div>
    </div>
  );
}