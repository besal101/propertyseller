import { motion } from "motion/react";
import { ArrowLeft, ChevronRight, MapPin } from "lucide-react";
import { useNavigate } from "react-router";

export function CityPage() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 pointer-events-none z-10"
    >
      <div className="absolute top-0 left-0 right-0 pointer-events-auto">
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-b from-white/70 via-white/40 to-transparent">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1.5 text-[13px] text-[#0A0A14]/60 hover:text-[#0A0A14] transition bg-white/80 hover:bg-white backdrop-blur-md px-3 py-2 rounded-xl border border-[#0A0A14]/8 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="flex items-center gap-1.5 text-[12px] text-[#0A0A14]/40">
              <span
                className="cursor-pointer hover:text-[#0A0A14]/70 transition"
                onClick={() => navigate("/")}
              >
                World
              </span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[#0A0A14]">Abu Dhabi</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            {["Landmarks", "Retail", "Parks", "Beach", "Marina"].map((c) => (
              <button
                key={c}
                className="px-3 py-1.5 text-[11px] text-[#0A0A14]/40 hover:text-[#0A0A14]/70 hover:bg-white/60 rounded-lg transition border border-transparent hover:border-[#0A0A14]/8"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-md rounded-full text-[12px] text-[#0A0A14]/50 border border-[#0A0A14]/6 shadow-sm"
        >
          <MapPin className="w-3.5 h-3.5 text-[#8BC34A]" />
          Select a highlighted development to explore
        </motion.div>
      </div>
    </motion.div>
  );
}
