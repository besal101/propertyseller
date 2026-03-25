import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router";
import { ChevronLeft, MapPin, Hammer, Calendar, Layers } from "lucide-react";
import { motion } from "motion/react";
import {
  getBuildingById,
  getAvailableCount,
  getZoneById,
} from "../data/masterplan";

export function BuildingPage() {
  const { buildingId } = useParams();
  const navigate = useNavigate();
  const building = useMemo(
    () => getBuildingById(buildingId || ""),
    [buildingId],
  );
  const [imageLoaded, setImageLoaded] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState<number | "all">("all");

  useEffect(() => {
    // If no building found, go back
    if (!building && buildingId) navigate("/masterplan");
  }, [building, buildingId, navigate]);

  if (!building) return null;

  const zone = getZoneById(building.zoneId);
  const availableCount = getAvailableCount(building.units);
  const floors = [...new Set(building.units.map((u) => u.floor))].sort(
    (a, b) => b - a,
  );

  const filteredUnits = building.units.filter(
    (u) => selectedFloor === "all" || u.floor === selectedFloor,
  );

  return (
    <div className="w-full h-screen overflow-hidden bg-[#FAFAFA] relative font-sans">
      <motion.div
        className="absolute inset-0 z-0 origin-center"
        initial={{ scale: 1.3 }}
        animate={{ scale: imageLoaded ? 1.05 : 1.3 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img
          src={building.image}
          alt={building.name}
          className="w-full h-full object-cover opacity-90"
          onLoad={() => setImageLoaded(true)}
        />
        {/* Gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA]/90 via-[#FAFAFA]/20 to-[#FAFAFA]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFA]/95 via-transparent to-transparent" />
      </motion.div>

      {/* Nav Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6 flex justify-between items-center pointer-events-none">
        <button
          onClick={() => navigate("/masterplan")}
          className="pointer-events-auto flex items-center gap-2 text-[#0A0A14]/70 hover:text-[#0A0A14] transition group bg-white/60 hover:bg-white backdrop-blur-md px-4 py-2.5 rounded-full border border-[#0A0A14]/8 shadow-sm"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[13px] font-medium tracking-wide">
            Back to Masterplan
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-4 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-[#0A0A14]/8 shadow-sm">
          <div className="text-right">
            <p className="text-[14px] text-emerald-600 font-semibold">
              {availableCount}
            </p>
            <p className="text-[10px] text-[#0A0A14]/40 uppercase tracking-widest">
              Available Units
            </p>
          </div>
          <div className="w-px h-6 bg-[#0A0A14]/15" />
          <div className="text-right">
            <p className="text-[14px] text-[#0A0A14] font-semibold">
              {building.floors}
            </p>
            <p className="text-[10px] text-[#0A0A14]/40 uppercase tracking-widest">
              Floors
            </p>
          </div>
        </div>
      </div>

      {/* Hero Content (Left side) */}
      <div className="absolute top-[45%] left-8 md:left-16 -translate-y-1/2 z-20 max-w-xl pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: imageLoaded ? 1 : 0, x: imageLoaded ? 0 : -30 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="flex items-center gap-2 text-emerald-600 mb-5 px-3 py-1.5 bg-emerald-500/10 rounded-full w-max border border-emerald-500/20 shadow-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-[11px] uppercase tracking-widest font-semibold">
              {zone?.name}
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl text-[#0A0A14] mb-6 leading-[1.1]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {building.name}
          </h1>
          <p className="text-[15px] md:text-[16px] text-[#0A0A14]/70 leading-relaxed max-w-md mb-10">
            {building.description}
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-sm pointer-events-auto">
            <div className="bg-white/60 backdrop-blur-sm border border-[#0A0A14]/8 p-5 rounded-2xl shadow-sm hover:bg-white transition">
              <Calendar className="w-4 h-4 text-emerald-600 mb-3" />
              <p className="text-[10px] text-[#0A0A14]/40 uppercase tracking-widest mb-1.5 font-medium">
                Year Built
              </p>
              <p className="text-[16px] text-[#0A0A14] font-semibold">
                {building.yearBuilt || "2027"}
              </p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-[#0A0A14]/8 p-5 rounded-2xl shadow-sm hover:bg-white transition">
              <Hammer className="w-4 h-4 text-emerald-600 mb-3" />
              <p className="text-[10px] text-[#0A0A14]/40 uppercase tracking-widest mb-1.5 font-medium">
                Developer
              </p>
              <p
                className="text-[16px] text-[#0A0A14] font-semibold truncate"
                title={building.developer}
              >
                {building.developer || "Premium Properties"}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sidebar: Units Explorer (Right side) */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: imageLoaded ? 1 : 0, x: imageLoaded ? 0 : 50 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="absolute top-0 right-0 bottom-0 w-full sm:w-[420px] bg-white/80 backdrop-blur-3xl border-l border-[#0A0A14]/5 z-20 flex flex-col pt-24 pb-6 px-6 shadow-2xl"
      >
        <h2
          className="text-2xl text-[#0A0A14] mb-6 font-medium tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Explore Units
        </h2>

        {/* Floor Navigation */}
        <div className="mb-6">
          <p className="text-[10px] text-[#0A0A14]/40 uppercase tracking-widest mb-3 font-semibold">
            Select Floor
          </p>
          <div
            className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <button
              onClick={() => setSelectedFloor("all")}
              className={`px-4 py-2 rounded-xl text-[12px] whitespace-nowrap transition-all shadow-sm border ${
                selectedFloor === "all"
                  ? "bg-[#0A0A14] text-white border-[#0A0A14]"
                  : "bg-white text-[#0A0A14]/60 hover:text-[#0A0A14] border-[#0A0A14]/5 hover:border-[#0A0A14]/15"
              }`}
            >
              All Floors
            </button>
            {floors.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFloor(f)}
                className={`px-4 py-2 rounded-xl text-[12px] whitespace-nowrap transition-all shadow-sm border ${
                  selectedFloor === f
                    ? "bg-[#0A0A14] text-white border-[#0A0A14]"
                    : "bg-white text-[#0A0A14]/60 hover:text-[#0A0A14] border-[#0A0A14]/5 hover:border-[#0A0A14]/15"
                }`}
              >
                Floor {f}
              </button>
            ))}
          </div>
        </div>

        {/* Unit List */}
        <div
          className="flex-1 overflow-y-auto pr-2 space-y-3"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(10,10,20,0.1) transparent",
          }}
        >
          {filteredUnits.length > 0 ? (
            filteredUnits.map((u) => (
              <div
                key={u.id}
                onClick={() => navigate(`/unit/${u.id}`)}
                className="group relative bg-white hover:bg-gray-50 border border-[#0A0A14]/5 hover:border-[#0A0A14]/15 transition-all rounded-2xl p-4 cursor-pointer overflow-hidden shadow-sm"
              >
                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg text-[#0A0A14] font-semibold mb-1 tracking-tight">
                      Unit {u.id}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] text-[#0A0A14]/50 bg-[#0A0A14]/5 px-2 py-0.5 rounded-md w-max">
                      <span>Floor {u.floor}</span>
                      <span className="w-1 h-1 rounded-full bg-[#0A0A14]/20" />
                      <span>{u.type}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] text-emerald-600 font-bold tracking-tight">
                      {u.price >= 1000000
                        ? `AED ${(u.price / 1000000).toFixed(1)}M`
                        : `AED ${u.price.toLocaleString()}`}
                    </p>
                    <div className="inline-block mt-1.5 px-2 py-0.5 rounded leading-none border border-emerald-500/20 text-emerald-600 text-[9px] uppercase tracking-widest font-semibold bg-emerald-500/5">
                      {u.status}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4 pt-3 border-t border-[#0A0A14]/5">
                  <div>
                    <p className="text-[9px] text-[#0A0A14]/40 uppercase tracking-widest mb-1 font-semibold">
                      Total Area
                    </p>
                    <p className="text-[13px] text-[#0A0A14]/90 font-medium">
                      {u.area}{" "}
                      <span className="text-[10px] text-[#0A0A14]/40">
                        sq.ft
                      </span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] text-[#0A0A14]/40 uppercase tracking-widest mb-1 font-semibold">
                      Bedrooms
                    </p>
                    <p className="text-[13px] text-[#0A0A14]/90 font-medium">
                      {u.bedrooms === 0 ? "Studio" : `${u.bedrooms} Bed`}
                    </p>
                  </div>
                </div>

                {/* Subtle hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))
          ) : (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 bg-[#0A0A14]/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Layers className="w-6 h-6 text-[#0A0A14]/20" />
              </div>
              <p className="text-[#0A0A14]/60 text-[14px] font-medium mb-1">
                No units available
              </p>
              <p className="text-[#0A0A14]/30 text-[12px]">
                Try selecting a different floor from above.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
