import Image from "next/image";

export default function Slide3() {
  return (
    <div className="flex flex-col min-h-full bg-racing-black text-white relative p-4 pb-6 justify-between">
      
      <div className="flex items-center gap-2 mb-1 mt-4">
        <div className="w-1 h-4 bg-racing-red"></div>
        <span className="text-[10px] text-racing-yellow font-bold tracking-widest f1-text">SESSION: MEMORY_LANE</span>
      </div>
      
      <h1 className="f1-text text-white text-3xl italic leading-none mb-2">THE PIT STOP</h1>
      <p className="text-xs text-gray-400 mb-6">
        The best moments. The biggest smiles. <br/>
        Every photo tells part of the story.
      </p>

      {/* Collage Grid */}
      <div className="flex flex-col gap-3">
        {/* Top large image */}
        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-white/10">
          <Image src="/images/3.jpg" alt="Memory" fill className="object-cover" />
          <div className="absolute top-2 left-2 bg-pink-200 text-racing-red text-[10px] f1-text px-2 py-0.5 rounded-sm">
            LAP 01
          </div>
        </div>

        {/* 2-col row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-white/10">
            <Image src="/images/F14.jpg" alt="F1 Car" fill className="object-cover" />
          </div>
          <div className="relative aspect-square rounded-xl overflow-hidden border border-white/10">
            <Image src="/images/4.jpg" alt="Graduation moment" fill className="object-cover" />
          </div>
        </div>

        {/* Wide row */}
        <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-white/10">
          <Image src="/images/F13.jpg" alt="F1 Overhead" fill className="object-cover" />
        </div>

        {/* 2-col row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10">
            <Image src="/images/F11.jpg" alt="Leclerc" fill className="object-cover" />
          </div>
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10">
            <Image src="/images/5.jpg" alt="Graduation moment 2" fill className="object-cover" />
          </div>
        </div>

        {/* Large square selfie */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-white/10">
          <Image src="/images/6.jpg" alt="Selfie" fill className="object-cover" />
          <div className="absolute top-4 right-4 text-white/50 text-2xl f1-text">
            #01
          </div>
        </div>

        {/* Wide row with text */}
        <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-white/10">
          <Image src="/images/F12.jpg" alt="Mechanic" fill className="object-cover" />
          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm px-3 py-1">
            <span className="text-[10px] text-white f1-text tracking-widest">FOCUS IN THE BOX</span>
          </div>
        </div>

        {/* Bottom verified banner — built with code, no image */}
        <div className="relative w-full rounded-xl p-4 overflow-hidden border border-white/10 bg-gradient-to-br from-racing-red via-red-800 to-black">
          <div className="flex justify-between items-start relative z-10 mb-4">
            <div>
              <h2 className="f1-text text-[#ffcccc] text-[28px] leading-none italic tracking-wide drop-shadow-sm">
                PODIUM READY
              </h2>
              <p className="text-[9px] text-[#ffcccc]/80 font-mono uppercase tracking-[0.15em] mt-2">
                Verified Memory Collection
              </p>
            </div>
            <div className="text-racing-yellow flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                <path d="M8 2h8v10l-4 3-4-3V2zm3 2v6h2V4h-2z" fillRule="evenodd" />
                <path d="M12 22l-3-1.5-3 1.5.5-3-2.5-2 3.5-.5L12 14l1.5 2.5 3.5.5-2.5 2 .5 3z" />
              </svg>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 relative z-10">
            <div className="bg-[#3a3a3a] px-3 py-2 rounded-md flex items-center gap-2 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#ffb5b5] flex-shrink-0">
                <path d="M3 20h18" />
                <path d="M5 20v-5h14v5" />
                <path d="M8 15v-4h8v4" />
                <path d="M12 11V7" />
                <path d="M12 4h.01" />
              </svg>
              <span className="text-[10px] text-gray-200 font-mono tracking-wider whitespace-nowrap">BIRTHDAY GIRL</span>
            </div>

            <div className="bg-[#3a3a3a] px-3 py-2 rounded-md flex items-center gap-2 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#e6db4c] flex-shrink-0">
                <path d="M12 3a9 9 0 0 0-9 9v7h18v-7a9 9 0 0 0-9-9z" />
                <path d="M3 14h8v-5H4.5" />
              </svg>
              <span className="text-[10px] text-gray-200 font-mono tracking-wider whitespace-nowrap">GRADUATE</span>
            </div>

            <div className="bg-[#3a3a3a] px-3 py-2 rounded-md flex items-center gap-2 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#ffb5b5] flex-shrink-0">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span className="text-[10px] text-gray-200 font-mono tracking-wider whitespace-nowrap">DOUBLE PODIUM</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}