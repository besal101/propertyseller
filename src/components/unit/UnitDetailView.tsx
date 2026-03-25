import { useState } from "react";
import { X, ArrowLeft, ChevronRight, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { type Unit, type Building, getZoneById } from "../../data/masterplan";

import { MediaTabs } from "./components/MediaTabs";
import { Floorplan } from "./components/Floorplan";
import { Tour } from "./components/Tour";
import { Gallery } from "./components/Gallery";
import { InfoSidebar } from "./components/InfoSidebar";

export interface UnitDetailViewProps {
  unit: Unit;
  building: Building;
  onClose: () => void;
  onBack: () => void;
  onEnquiry: (unit: Unit) => void;
}

export function UnitDetailView({
  unit,
  building,
  onClose,
  onBack,
  onEnquiry,
}: UnitDetailViewProps) {
  const [activeMediaTab, setActiveMediaTab] = useState<"floorplan" | "3dtour" | "gallery">("floorplan");
  const [isSaved, setIsSaved] = useState(false);
  const zone = getZoneById(building.zoneId);

  const floors =
    unit.bedrooms >= 3
      ? ["BF", "GF", "1F"]
      : unit.bedrooms >= 1
        ? ["GF", "1F"]
        : ["GF"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#f4f6f8] overflow-hidden flex flex-col sm:flex-row"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top navigation bar */}
      <div className="absolute top-0 left-0 right-0 z-30 pointer-events-none">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-[13px] text-[#0A0A14]/70 hover:text-[#0A0A14] transition bg-white/90 hover:bg-white backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-white/20 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Back</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-[13px] text-[#0A0A14]/50 bg-white/60 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
              <span className="cursor-pointer hover:text-[#0A0A14] transition font-medium" onClick={onClose}>
                World
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="cursor-pointer hover:text-[#0A0A14] transition font-medium" onClick={onClose}>
                Abu Dhabi
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="cursor-pointer hover:text-[#0A0A14] transition font-medium" onClick={onBack}>
                Al Hudayriyat
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="cursor-pointer hover:text-[#0A0A14] transition font-medium" onClick={onBack}>
                {building.name}
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#0A0A14] font-semibold">
                Unit {unit.id}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <button className="w-10 h-10 rounded-2xl bg-white/90 hover:bg-white border border-white/20 flex items-center justify-center shadow-sm transition group">
              <Share2 className="w-4 h-4 text-[#0A0A14]/50 group-hover:text-[#0A0A14] transition" />
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-2xl bg-white/90 hover:bg-white border border-white/20 flex items-center justify-center shadow-sm transition group"
            >
              <X className="w-4 h-4 text-[#0A0A14]/50 group-hover:text-[#0A0A14] transition" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area (Media Display) */}
      <div className="relative flex-1 h-full flex flex-col items-center justify-center bg-transparent pt-20 sm:pt-24 pb-8 sm:pb-12 z-20 min-h-0">
        
        {/* Media Tabs strictly above the safe content bounds */}
        <div className="mb-6 z-40 pointer-events-auto shrink-0">
          <MediaTabs activeTab={activeMediaTab} onChange={setActiveMediaTab} />
        </div>

        <div className="relative w-full flex-1 min-h-0 max-w-6xl max-h-[75vh] sm:px-12 px-4 flex items-center justify-center">
          {activeMediaTab === "floorplan" && <Floorplan unit={unit} floors={floors} />}
          {activeMediaTab === "3dtour" && <Tour />}
          {activeMediaTab === "gallery" && <Gallery />}
        </div>
      </div>

      <InfoSidebar
        unit={unit}
        building={building}
        zone={zone}
        isSaved={isSaved}
        onToggleSave={() => setIsSaved(!isSaved)}
        onEnquiry={onEnquiry}
        onTourClick={() => setActiveMediaTab("3dtour")}
      />
    </motion.div>
  );
}
