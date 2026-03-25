import { motion } from "motion/react";
import { Globe, LogIn, Share2, Compass, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

export function GlobePage() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0 pointer-events-none z-10"
    >
      <div className="absolute top-0 left-0 right-0 pointer-events-auto">
        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-b from-white/60 via-white/30 to-transparent">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0A6847] rounded-lg flex items-center justify-center shadow-sm">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <span
                className="text-[15px] text-[#0A0A14] tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                KURILLO
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-[#0A0A14]/40">
              <span className="text-[#0A0A14]/60">World</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[#0A6847]">Abu Dhabi</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <button className="flex items-center gap-1.5 text-[12px] text-[#0A0A14]/50 hover:text-[#0A0A14]/80 transition">
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
            <button className="flex items-center gap-1.5 text-[12px] text-white bg-[#0A0A14] hover:bg-[#1a1a2e] px-4 py-2 rounded-full transition shadow-sm">
              <LogIn className="w-3.5 h-3.5" /> Log In
            </button>
          </div>
        </div>
      </div>
      <div className="absolute top-[11%] sm:top-[9%] left-0 right-0 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p className="text-[11px] text-[#0A6847] tracking-[0.15em] uppercase mb-2">
            Interactive Masterplan
          </p>
          <h1
            className="text-[28px] sm:text-[40px] text-[#0A0A14] tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            AL HUDAYRIYAT ISLAND
          </h1>
          <p className="text-[13px] sm:text-[15px] text-[#0A0A14]/40 mt-2 max-w-lg mx-auto">
            Explore destinations, developments, and experiences across Abu Dhabi
          </p>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-auto">
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          onClick={() => navigate("/city")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/90 border border-[#0A6847]/20 rounded-full text-[13px] text-[#0A6847] hover:bg-white hover:border-[#0A6847]/40 hover:shadow-lg transition-all shadow-sm backdrop-blur-sm"
        >
          <Globe className="w-4 h-4" />
          Click UAE on the globe to explore
        </motion.button>
      </div>
    </motion.div>
  );
}
