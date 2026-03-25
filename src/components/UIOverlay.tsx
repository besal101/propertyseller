import { useState } from "react";
import { Search, SlidersHorizontal, Heart, RotateCcw, MapPin, X, Building2, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { zones, buildings, getAvailableCount, formatPrice, type Building } from "../data/masterplan";

interface UIOverlayProps {
  onZoneFilter: (zoneId: string | null) => void;
  onBuildingSelect: (buildingId: string) => void;
  onReset: () => void;
  onEnquiry: () => void;
  activeZoneFilter: string | null;
  hideHeader?: boolean;
  theme?: "day" | "night";
  onThemeToggle?: () => void;
}

export function UIOverlay({ onZoneFilter, onBuildingSelect, onReset, onEnquiry, activeZoneFilter, hideHeader, theme = "day", onThemeToggle }: UIOverlayProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBuildings = searchQuery.length > 0
    ? buildings.filter(
        (b) =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const totalUnits = buildings.reduce((sum, b) => sum + b.units.length, 0);
  const totalAvailable = buildings.reduce((sum, b) => sum + getAvailableCount(b.units), 0);

  return (
    <>
      {/* Top Bar */}
      {!hideHeader && (
      <div className="fixed top-0 left-0 right-0 z-30 pointer-events-none">
        <div className="flex items-center justify-between px-4 lg:px-6 py-3">
          {/* Logo */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0A0A14] flex items-center justify-center">
              <MapPin className="w-4 h-4 text-amber-400" />
            </div>
            <div className="hidden sm:block">
              <p className="text-[15px] text-[#0A0A14] tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Al Hudayriyat Island
              </p>
              <p className="text-[10px] text-[#0A0A14]/40 tracking-wider uppercase">Interactive Masterplan</p>
            </div>
          </div>

          {/* Stats + Actions */}
          <div className="pointer-events-auto flex items-center gap-2">
            <div className="hidden md:flex items-center gap-4 mr-4 bg-white/80 backdrop-blur-md rounded-full px-5 py-2 shadow-sm">
              <div className="text-center">
                <p className="text-[14px] text-[#0A0A14]">{totalUnits}</p>
                <p className="text-[9px] text-[#0A0A14]/35 uppercase">Total Units</p>
              </div>
              <div className="w-px h-6 bg-[#0A0A14]/10" />
              <div className="text-center">
                <p className="text-[14px] text-emerald-600">{totalAvailable}</p>
                <p className="text-[9px] text-[#0A0A14]/35 uppercase">Available</p>
              </div>
              <div className="w-px h-6 bg-[#0A0A14]/10" />
              <div className="text-center">
                <p className="text-[14px] text-[#0A0A14]">{zones.length}</p>
                <p className="text-[9px] text-[#0A0A14]/35 uppercase">Districts</p>
              </div>
            </div>
            <button
              onClick={onEnquiry}
              className="px-4 py-2 bg-[#0A0A14] text-white text-[12px] rounded-full hover:bg-[#1a1a2e] transition shadow-lg"
            >
              Register Interest
            </button>
          </div>
        </div>
      </div>
      )}

      {/* Bottom Action Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30">
        <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl px-2 py-2 border border-[#0A0A14]/5">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-[#0A0A14]/5 transition"
          >
            <Search className="w-4 h-4 text-[#0A0A14]/50" />
            <span className="text-[12px] text-[#0A0A14]/50 hidden sm:inline">Search</span>
          </button>

          <div className="w-px h-6 bg-[#0A0A14]/10" />

          {/* Zone Filters */}
          <div className="flex items-center gap-1 px-1">
            {zones.map((z) => (
              <button
                key={z.id}
                onClick={() => onZoneFilter(activeZoneFilter === z.id ? null : z.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] transition whitespace-nowrap ${
                  activeZoneFilter === z.id
                    ? "bg-[#0A0A14] text-white"
                    : "text-[#0A0A14]/50 hover:bg-[#0A0A14]/5"
                }`}
              >
                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: z.color }} />
                <span className="hidden md:inline">{z.name}</span>
              </button>
            ))}
          </div>

          <div className="w-px h-6 bg-[#0A0A14]/10" />

          {/* Theme Toggle */}
          {onThemeToggle && (
            <button
              onClick={onThemeToggle}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-[#0A0A14]/5 transition"
              title="Toggle Day/Night"
            >
              {theme === "day" ? <Moon className="w-4 h-4 text-[#0A0A14]/50" /> : <Sun className="w-4 h-4 text-[#0A0A14]/50" />}
            </button>
          )}

          <div className="w-px h-6 bg-[#0A0A14]/10" />

          {/* Reset */}
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-[#0A0A14]/5 transition"
            title="Reset view"
          >
            <RotateCcw className="w-4 h-4 text-[#0A0A14]/50" />
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="relative max-w-lg mx-auto mt-4 sm:mt-20"
            >
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mx-4">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-[#0A0A14]/8">
                  <Search className="w-5 h-5 text-[#0A0A14]/30" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search buildings, zones, amenities..."
                    className="flex-1 text-[15px] bg-transparent outline-none placeholder:text-[#0A0A14]/25"
                  />
                  <button
                    onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                    className="w-7 h-7 rounded-full bg-[#0A0A14]/5 flex items-center justify-center hover:bg-[#0A0A14]/10 transition"
                  >
                    <X className="w-3.5 h-3.5 text-[#0A0A14]/40" />
                  </button>
                </div>

                {searchQuery.length === 0 ? (
                  <div className="p-4">
                    <p className="text-[11px] text-[#0A0A14]/30 uppercase tracking-wider mb-3">Quick Access — Districts</p>
                    <div className="space-y-1">
                      {zones.map((z) => (
                        <button
                          key={z.id}
                          onClick={() => { onZoneFilter(z.id); setSearchOpen(false); setSearchQuery(""); }}
                          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#0A0A14]/5 transition text-left"
                        >
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: z.color }} />
                          <div>
                            <p className="text-[13px] text-[#0A0A14]">{z.name}</p>
                            <p className="text-[11px] text-[#0A0A14]/35">{z.tagline}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 max-h-80 overflow-y-auto">
                    {filteredBuildings.length > 0 ? (
                      <>
                        <p className="text-[11px] text-[#0A0A14]/30 uppercase tracking-wider mb-2">
                          {filteredBuildings.length} Results
                        </p>
                        <div className="space-y-1">
                          {filteredBuildings.map((b) => (
                            <button
                              key={b.id}
                              onClick={() => { onBuildingSelect(b.id); setSearchOpen(false); setSearchQuery(""); }}
                              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#0A0A14]/5 transition text-left"
                            >
                              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                <img src={b.image} alt={b.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[13px] text-[#0A0A14] truncate">{b.name}</p>
                                <p className="text-[11px] text-[#0A0A14]/35">
                                  {b.floors} floors · {getAvailableCount(b.units)} available · from {formatPrice(Math.min(...b.units.map((u) => u.price)))}
                                </p>
                              </div>
                              <Building2 className="w-4 h-4 text-[#0A0A14]/20 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="py-8 text-center">
                        <p className="text-[13px] text-[#0A0A14]/40">No results for "{searchQuery}"</p>
                        <p className="text-[11px] text-[#0A0A14]/25 mt-1">Try searching by building name or district</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}