import { Heart, MapPin, BedDouble, Bath, Maximize, Eye, Camera, Download } from "lucide-react";
import { type Unit, type Building, type Zone, formatPrice, IMAGES } from "../../../data/masterplan";
import { motion } from "motion/react";

interface InfoSidebarProps {
  unit: Unit;
  building: Building;
  zone: Zone | undefined;
  isSaved: boolean;
  onToggleSave: () => void;
  onEnquiry: (unit: Unit) => void;
  onTourClick: () => void;
}

export function InfoSidebar({
  unit,
  building,
  zone,
  isSaved,
  onToggleSave,
  onEnquiry,
  onTourClick,
}: InfoSidebarProps) {
  const areaInSqm = (unit.area * 0.0929).toFixed(1);
  const unitImage = unit.view.includes("Marina")
    ? IMAGES.marina
    : unit.view.includes("Sea")
      ? IMAGES.aerial
      : unit.view.includes("Pool")
        ? IMAGES.pool
        : IMAGES.interior;

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.4 }}
      className="w-full sm:w-[380px] h-full bg-white sm:border-l border-[#0A0A14]/5 shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.05)] z-40 flex flex-col overflow-y-auto"
    >
      {/* Cover Image */}
      <div className="relative h-56 shrink-0 w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#0A0A14]/20 z-10"></div>
        <img
          src={unitImage}
          alt={unit.type}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>

        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <button
            onClick={onToggleSave}
            className="w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-[#0A0A14] hover:bg-white transition shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-red-500 text-red-500" : ""}`} />
          </button>
        </div>

        <div className="absolute bottom-4 left-6 z-20">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase rounded-full text-[#0A0A14] shadow-sm flex items-center gap-1.5 w-fit mb-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${unit.status === "available" ? "bg-emerald-500" : unit.status === "reserved" ? "bg-amber-500" : "bg-rose-500"}`}
            ></span>
            {unit.status}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        {/* Header Info */}
        <div className="mb-6">
          <h2
            className="text-3xl text-[#0A0A14] mb-1 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {unit.type === "Penthouse" || unit.type === "Studio"
              ? unit.type
              : `${unit.bedrooms} Bedroom ${unit.type}`}
          </h2>
          <div className="flex items-center text-[13px] text-[#0A0A14]/50 gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              Unit {unit.id}, {building.name}, {zone?.name}
            </span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
              <BedDouble className="w-4 h-4 text-[#0A0A14]/70" />
            </div>
            <div>
              <span className="block text-[11px] text-[#0A0A14]/50 uppercase tracking-wider font-semibold mb-0.5">
                Bedrooms
              </span>
              <span className="text-[14px] font-semibold text-[#0A0A14]">
                {unit.bedrooms === 0 ? "Studio" : unit.bedrooms}
              </span>
            </div>
          </div>
          <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
              <Bath className="w-4 h-4 text-[#0A0A14]/70" />
            </div>
            <div>
              <span className="block text-[11px] text-[#0A0A14]/50 uppercase tracking-wider font-semibold mb-0.5">
                Bathrooms
              </span>
              <span className="text-[14px] font-semibold text-[#0A0A14]">
                {unit.bathrooms}
              </span>
            </div>
          </div>
          <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
              <Maximize className="w-4 h-4 text-[#0A0A14]/70" />
            </div>
            <div>
              <span className="block text-[11px] text-[#0A0A14]/50 uppercase tracking-wider font-semibold mb-0.5">
                Total Area
              </span>
              <span className="text-[14px] font-semibold text-[#0A0A14]">
                {areaInSqm}{" "}
                <span className="text-[11px] font-normal text-[#0A0A14]/50">
                  sqm
                </span>
              </span>
            </div>
          </div>
          <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#0A0A14]/5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
              <Eye className="w-4 h-4 text-[#0A0A14]/70" />
            </div>
            <div>
              <span className="block text-[11px] text-[#0A0A14]/50 uppercase tracking-wider font-semibold mb-0.5">
                Primary View
              </span>
              <span className="text-[14px] font-semibold text-[#0A0A14]">
                {unit.view}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-auto pt-6 border-t border-[#0A0A14]/5 space-y-4">
          <div className="flex items-end justify-between mb-4">
            <div>
              <span className="block text-[12px] text-[#0A0A14]/50 font-medium mb-1">
                Starting Price
              </span>
              <div
                className="text-3xl text-[#0A0A14]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {unit.status === "sold" ? "SOLD" : formatPrice(unit.price)}
              </div>
            </div>
            <div className="text-right">
              <span className="block text-[11px] text-[#0A0A14]/40 mb-1">
                Estimated Handover
              </span>
              <span className="text-[13px] font-medium text-[#0A0A14]">
                Q4 2027
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={() => onEnquiry(unit)}
              className="w-full py-3.5 bg-[#0A0A14] text-white text-[14px] font-medium rounded-xl hover:bg-[#1a1a2e] transition shadow-[0_8px_20px_rgba(10,10,20,0.15)] hover:shadow-[0_8px_25px_rgba(10,10,20,0.25)] flex items-center justify-center gap-2"
              disabled={unit.status === "sold"}
            >
              {unit.status === "sold"
                ? "Currently Unavailable"
                : "Register Interest"}
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onTourClick}
                className="py-3 bg-white border border-[#0A0A14]/10 text-[#0A0A14] text-[13px] font-medium rounded-xl hover:bg-[#0A0A14]/5 transition flex items-center justify-center gap-2"
              >
                <Camera className="w-4 h-4" /> 3D Tour
              </button>
              <button className="py-3 bg-white border border-[#0A0A14]/10 text-[#0A0A14] text-[13px] font-medium rounded-xl hover:bg-[#0A0A14]/5 transition flex items-center justify-center gap-2">
                <Download className="w-4 h-4" /> Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
