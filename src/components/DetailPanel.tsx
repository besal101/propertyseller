import { useState } from "react";
import {
  X,
  ChevronLeft,
  Building2,
  Bed,
  Bath,
  Maximize,
  Heart,
  Share2,
  MapPin,
  Eye,
  Layers,
  Calendar,
  Hammer,
  Percent,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  type Building,
  type Zone,
  type Unit,
  getZoneBuildings,
  getZoneById,
  getBuildingById,
  formatPrice,
  getAvailableCount,
} from "../data/masterplan";

interface DetailPanelProps {
  selectedZoneId: string | null;
  selectedBuildingId: string | null;
  onClose: () => void;
  onBuildingSelect: (buildingId: string) => void;
  onBack: () => void;
  onEnquiry: (unit?: Unit) => void;
}

function StatusDot({ status }: { status: Unit["status"] }) {
  const colors = { available: "bg-emerald-400", reserved: "bg-amber-400", sold: "bg-gray-400" };
  return <div className={`w-2 h-2 rounded-full ${colors[status]}`} />;
}

function ZoneView({
  zone,
  onBuildingSelect,
  onClose,
}: {
  zone: Zone;
  onBuildingSelect: (id: string) => void;
  onClose: () => void;
}) {
  const zoneBuildings = getZoneBuildings(zone.id);

  return (
    <div className="h-full flex flex-col">
      {/* Header Image */}
      <div className="relative h-44 shrink-0">
        <img src={zone.image} alt={zone.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-[10px] tracking-[0.15em] uppercase text-white/60 mb-1">
            {zone.amenities.length} Amenities · Al Hudayriyat Island
          </p>
          <h2 className="text-[22px] text-white tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            {zone.name}
          </h2>
          <p className="text-[12px] text-white/70">{zone.tagline}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        <p className="text-[13px] text-[#0A0A14]/60 leading-relaxed">{zone.description}</p>

        {/* Amenities */}
        <div>
          <h3 className="text-[12px] text-[#0A0A14]/40 uppercase tracking-wider mb-2">Amenities</h3>
          <div className="flex flex-wrap gap-1.5">
            {zone.amenities.map((a) => (
              <span key={a} className="px-2.5 py-1 bg-[#0A0A14]/5 rounded-full text-[11px] text-[#0A0A14]/60">
                {a}
              </span>
            ))}
          </div>
        </div>

        {/* Buildings */}
        <div>
          <h3 className="text-[12px] text-[#0A0A14]/40 uppercase tracking-wider mb-3">
            Buildings ({zoneBuildings.length})
          </h3>
          <div className="space-y-2">
            {zoneBuildings.map((b) => {
              const available = getAvailableCount(b.units);
              return (
                <button
                  key={b.id}
                  onClick={() => onBuildingSelect(b.id)}
                  className="w-full flex items-center gap-3 p-3 bg-white border border-[#0A0A14]/8 rounded-xl hover:border-[#0A0A14]/20 hover:shadow-sm transition-all text-left group"
                >
                  <img src={b.image} alt={b.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] text-[#0A0A14] truncate">{b.name}</p>
                    <p className="text-[11px] text-[#0A0A14]/40 mb-1">
                      {b.floors} Floors · {b.units.length} Units
                    </p>
                    <div className="flex items-center gap-1.5">
                      <StatusDot status="available" />
                      <span className="text-[11px] text-emerald-600">{available} available</span>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-[#0A0A14]/20 rotate-180 group-hover:translate-x-0.5 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function BuildingView({
  building,
  onBack,
  onClose,
  onEnquiry,
}: {
  building: Building;
  onBack: () => void;
  onClose: () => void;
  onEnquiry: (unit?: Unit) => void;
}) {
  const [tab, setTab] = useState<"units" | "info">("units");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [floorFilter, setFloorFilter] = useState<number | "all">("all");
  const [savedUnits, setSavedUnits] = useState<Set<string>>(new Set());

  const zone = getZoneById(building.zoneId);
  const available = getAvailableCount(building.units);

  const unitTypes = [...new Set(building.units.map((u) => u.type))];
  const unitFloors = [...new Set(building.units.map((u) => u.floor))].sort((a, b) => b - a);
  
  const filteredUnits = building.units.filter((u) => {
    if (statusFilter !== "all" && u.status !== statusFilter) return false;
    if (typeFilter !== "all" && u.type !== typeFilter) return false;
    if (floorFilter !== "all" && u.floor !== floorFilter) return false;
    return true;
  });

  const toggleSave = (unitId: string) => {
    setSavedUnits((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) next.delete(unitId);
      else next.add(unitId);
      return next;
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="relative h-48 shrink-0">
        <img src={building.image} alt={building.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          {zone && (
            <p className="text-[10px] tracking-[0.15em] uppercase text-white/50 mb-1">
              <MapPin className="w-3 h-3 inline mr-1" />
              {zone.name}
            </p>
          )}
          <h2 className="text-[22px] text-white tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            {building.name}
          </h2>
        </div>
      </div>

      {/* Stats bar */}
      <div className="flex items-center justify-around py-3 border-b border-[#0A0A14]/8 bg-white shrink-0">
        {[
          { icon: <Layers className="w-3.5 h-3.5" />, value: `${building.floors}`, label: "Floors" },
          { icon: <Building2 className="w-3.5 h-3.5" />, value: `${building.units.length}`, label: "Units" },
          { icon: <Eye className="w-3.5 h-3.5" />, value: `${available}`, label: "Available" },
          {
            icon: <Maximize className="w-3.5 h-3.5" />,
            value: formatPrice(Math.min(...building.units.map((u) => u.price))),
            label: "From",
          },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="flex items-center justify-center gap-1 text-[#0A0A14]/40 mb-0.5">{s.icon}</div>
            <p className="text-[14px] text-[#0A0A14]">{s.value}</p>
            <p className="text-[10px] text-[#0A0A14]/35">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#0A0A14]/8 bg-white shrink-0">
        {(["units", "info"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 text-[13px] capitalize transition ${
              tab === t
                ? "text-[#0A0A14] border-b-2 border-[#0A0A14]"
                : "text-[#0A0A14]/40 hover:text-[#0A0A14]/60"
            }`}
          >
            {t === "units" ? `Units (${filteredUnits.length})` : "About"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {tab === "units" && (
          <div className="p-4">
            {/* Filters */}
            <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
              {["all", "available", "reserved", "sold"].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition ${
                    statusFilter === s
                      ? "bg-[#0A0A14] text-white"
                      : "bg-[#0A0A14]/5 text-[#0A0A14]/50 hover:bg-[#0A0A14]/10"
                  }`}
                >
                  {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              <button
                onClick={() => setTypeFilter("all")}
                className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition ${
                  typeFilter === "all"
                    ? "bg-[#0A0A14] text-white"
                    : "bg-[#0A0A14]/5 text-[#0A0A14]/50 hover:bg-[#0A0A14]/10"
                }`}
              >
                All Types
              </button>
              {unitTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition ${
                    typeFilter === t
                      ? "bg-[#0A0A14] text-white"
                      : "bg-[#0A0A14]/5 text-[#0A0A14]/50 hover:bg-[#0A0A14]/10"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              <button
                onClick={() => setFloorFilter("all")}
                className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition ${
                  floorFilter === "all"
                    ? "bg-[#0A0A14] text-white"
                    : "bg-[#0A0A14]/5 text-[#0A0A14]/50 hover:bg-[#0A0A14]/10"
                }`}
              >
                All Floors
              </button>
              {unitFloors.map((f) => (
                <button
                  key={f}
                  onClick={() => setFloorFilter(f)}
                  className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition ${
                    floorFilter === f
                      ? "bg-[#0A0A14] text-white"
                      : "bg-[#0A0A14]/5 text-[#0A0A14]/50 hover:bg-[#0A0A14]/10"
                  }`}
                >
                  Floor {f}
                </button>
              ))}
            </div>

            {/* Unit List */}
            <div className="space-y-2">
              {filteredUnits.map((unit) => (
                <div
                  key={unit.id}
                  className={`p-3 rounded-xl border transition ${
                    unit.status === "sold"
                      ? "bg-gray-50 border-gray-200 opacity-60"
                      : "bg-white border-[#0A0A14]/8 hover:border-[#0A0A14]/15 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-[13px] text-[#0A0A14]">{unit.id}</p>
                      <p className="text-[11px] text-[#0A0A14]/40">{unit.type} · Floor {unit.floor}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <StatusDot status={unit.status} />
                      <span className="text-[10px] text-[#0A0A14]/40 capitalize">{unit.status}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-[#0A0A14]/50 mb-2.5">
                    <span className="flex items-center gap-1">
                      <Bed className="w-3 h-3" /> {unit.bedrooms === 0 ? "Studio" : unit.bedrooms}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-3 h-3" /> {unit.bathrooms}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize className="w-3 h-3" /> {unit.area} sqft
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" /> {unit.view}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-[15px] text-[#0A0A14]">{formatPrice(unit.price)}</p>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => toggleSave(unit.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                          savedUnits.has(unit.id)
                            ? "bg-rose-50 text-rose-500"
                            : "bg-[#0A0A14]/5 text-[#0A0A14]/30 hover:text-rose-400"
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${savedUnits.has(unit.id) ? "fill-current" : ""}`} />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-[#0A0A14]/5 flex items-center justify-center text-[#0A0A14]/30 hover:text-[#0A0A14]/50 transition">
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      {unit.status === "available" && (
                        <button
                          onClick={() => onEnquiry(unit)}
                          className="px-3 py-1.5 bg-[#0A0A14] text-white text-[11px] rounded-lg hover:bg-[#1a1a2e] transition"
                        >
                          Enquire
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "info" && (
          <div className="p-4 space-y-4">
            <p className="text-[13px] text-[#0A0A14]/60 leading-relaxed">{building.description}</p>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5">
                <div className="flex items-center gap-2 mb-1 text-[#0A0A14]/40">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold">Year Built</span>
                </div>
                <p className="text-[14px] text-[#0A0A14]">{building.yearBuilt || 2027}</p>
              </div>
              <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5">
                <div className="flex items-center gap-2 mb-1 text-[#0A0A14]/40">
                  <Percent className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold">Occupancy Rate</span>
                </div>
                <p className="text-[14px] text-[#0A0A14]">
                  {Math.round(((building.units.length - available) / building.units.length) * 100)}% Sold
                </p>
              </div>
              <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5 col-span-2">
                <div className="flex items-center gap-2 mb-1 text-[#0A0A14]/40">
                  <Hammer className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold">Developer</span>
                </div>
                <p className="text-[14px] text-[#0A0A14]">{building.developer || "Premium Properties"}</p>
              </div>
            </div>

            {building.amenities && building.amenities.length > 0 && (
              <div>
                <h3 className="text-[12px] text-[#0A0A14]/40 uppercase tracking-wider mb-2">Building Amenities</h3>
                <div className="flex flex-wrap gap-1.5">
                  {building.amenities.map((a) => (
                    <span key={a} className="px-2.5 py-1 bg-[#0A0A14]/5 rounded-full text-[11px] text-[#0A0A14]/60">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {zone && (
              <div className="bg-[#0A0A14]/5 rounded-xl p-4 mt-4">
                <p className="text-[12px] text-[#0A0A14]/40 mb-1">Located in</p>
                <p className="text-[14px] text-[#0A0A14]">{zone.name}</p>
                <p className="text-[12px] text-[#0A0A14]/50 mt-1">{zone.tagline}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function DetailPanel({
  selectedZoneId,
  selectedBuildingId,
  onClose,
  onBuildingSelect,
  onBack,
  onEnquiry,
}: DetailPanelProps) {
  const isOpen = selectedZoneId !== null || selectedBuildingId !== null;
  const building = selectedBuildingId ? getBuildingById(selectedBuildingId) : null;
  const zone = selectedZoneId ? getZoneById(selectedZoneId) : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile: Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 h-[85vh] bg-[#FAFAFA] rounded-t-3xl shadow-2xl z-40 flex flex-col overflow-hidden"
          >
            <div className="w-10 h-1 bg-[#0A0A14]/15 rounded-full mx-auto mt-2 mb-1 shrink-0" />
            {building ? (
              <BuildingView building={building} onBack={onBack} onClose={onClose} onEnquiry={onEnquiry} />
            ) : zone ? (
              <ZoneView zone={zone} onBuildingSelect={onBuildingSelect} onClose={onClose} />
            ) : null}
          </motion.div>

          {/* Desktop: Side Panel */}
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="hidden lg:flex fixed top-0 right-0 h-full w-[420px] bg-[#FAFAFA] shadow-2xl z-40 flex-col overflow-hidden"
          >
            {building ? (
              <BuildingView building={building} onBack={onBack} onClose={onClose} onEnquiry={onEnquiry} />
            ) : zone ? (
              <ZoneView zone={zone} onBuildingSelect={onBuildingSelect} onClose={onClose} />
            ) : null}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}