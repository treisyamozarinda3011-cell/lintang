import Image from "next/image";

export default function Slide1() {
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
          <h1 className="f1-text text-racing-red text-2xl tracking-wide">DOUBLE PODIUM</h1>
        </div>
        <div className="text-white">
          <svg className="w-5 h-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M6 21v-7M6 10V3M12 21v-9M12 8V3M18 21v-5M18 12V3" />
            <rect x="4" y="10" width="4" height="4" rx="0.5" />
            <rect x="10" y="8" width="4" height="4" rx="0.5" />
            <rect x="16" y="12" width="4" height="4" rx="0.5" />
          </svg>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-1 mt-6 gap-6">
        
        {/* Status Tag */}
        <div className="self-center skew-box bg-racing-yellow px-4 py-1 mb-2">
          <span className="unskew-content block text-black f1-text text-xs tracking-wider">
            P1 STATUS ACHIEVED
          </span>
        </div>

        {/* Main Photo with glow */}
        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden photo-glow border border-racing-red/40">
          <Image 
            src="/images/1.jpg" 
            alt="Graduation Celebration" 
            fill 
            className="object-cover"
          />
          {/* Photo Overlays */}
          <div className="absolute top-4 left-4 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-300"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          </div>
          
          <div className="absolute bottom-4 left-4 flex flex-col items-start gap-1">
            <div className="bg-black/80 px-3 py-1 skew-box border-l-4 border-white">
              <span className="unskew-content block text-white f1-text text-sm">CLASS OF 2026</span>
            </div>
            <div className="bg-racing-yellow px-3 py-1 skew-box">
              <span className="unskew-content block text-black f1-text text-xs">BIRTHDAY GP</span>
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="text-center mt-2">
          <h2 className="f1-text text-racing-red text-3xl leading-none">DOUBLE PODIUM</h2>
          <h2 className="f1-text text-white text-3xl italic">FINISH</h2>
          
          <p className="mt-4 text-sm text-gray-300 font-light px-2">
            Two big wins, one unforgettable day. <br />
            <span className="text-racing-yellow font-medium">Wrapped up the thesis</span> and <span className="text-racing-yellow font-medium">leveled up</span> another year.<br />
            Life's looking pretty fast.
          </p>
        </div>

        {/* Action Button */}
        <button className="skew-box bg-racing-red py-4 px-8 mt-2 mx-4 border-b-4 border-racing-red-dark shadow-lg shadow-racing-red/20 active:translate-y-1 active:border-b-0 transition-all">
          <span className="unskew-content block text-white f1-text text-xl">
            VIEW TELEMETRY
          </span>
        </button>

        {/* Stats */}
        <div className="flex w-full mt-4 bg-racing-gray/50 border-y border-white/10 p-2">
          <div className="flex-1 flex flex-col items-center justify-center border-r border-white/20 border-l-4 border-l-racing-red">
            <span className="text-[10px] text-gray-400 font-bold tracking-widest">LAPS</span>
            <span className="f1-text text-racing-red text-xl">22</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center border-r border-white/20 border-l-4 border-l-racing-yellow">
            <span className="text-[10px] text-gray-400 font-bold tracking-widest">SECTOR</span>
            <span className="f1-text text-racing-yellow text-xl">S3</span>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center border-l-4 border-l-white">
            <span className="text-[10px] text-gray-400 font-bold tracking-widest">SPEED</span>
            <span className="f1-text text-white text-xl">MAX</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-auto px-2 pt-4">
          <div className="flex justify-between text-[10px] f1-text text-gray-400 mb-2 tracking-widest">
            <span>DEGREE COMPLETION</span>
            <span className="text-racing-yellow">100% - CHEQUERED FLAG</span>
          </div>
          <div className="flex gap-1">
            {[1,2,3,4,5,6,7,8,9,10].map((i) => (
              <div key={i} className="h-4 flex-1 bg-racing-yellow" />
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}
