import { motion } from "motion/react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import {
  Outlet,
  useNavigate,
  useSearchParams,
  useOutletContext,
  useParams,
} from "react-router";
import { UIOverlay } from "../components/UIOverlay";
import { DetailPanel } from "../components/DetailPanel";
import { type Unit } from "../data/masterplan";

export function MasterplanPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { handleEnquiry, theme, setTheme } = useOutletContext<{
    handleEnquiry: (unit?: Unit) => void;
    theme: "day" | "night";
    setTheme: (t: "day" | "night") => void;
  }>();

  const filterZoneId = searchParams.get("filterZone") || null;

  const handleZoneFilter = (id: string | null) => {
    if (id) setSearchParams({ filterZone: id });
    else setSearchParams({});
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pointer-events-none z-10 w-full h-full"
    >
      <div className="absolute top-0 left-0 right-0 pointer-events-auto z-20">
        <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-b from-white/70 via-white/40 to-transparent">
          <button
            onClick={() => navigate("/city")}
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
            <span
              className="cursor-pointer hover:text-[#0A0A14]/70 transition"
              onClick={() => navigate("/city")}
            >
              Abu Dhabi
            </span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0A0A14]">Al Hudayriyat</span>
          </div>
        </div>
      </div>
      <div className="pointer-events-auto">
        <UIOverlay
          onZoneFilter={handleZoneFilter}
          onBuildingSelect={(id) => navigate(`/building/${id}`)}
          onReset={() => {
            setSearchParams({});
            navigate("/masterplan");
          }}
          onEnquiry={() => handleEnquiry()}
          activeZoneFilter={filterZoneId}
          hideHeader
          theme={theme}
          onThemeToggle={() => setTheme(theme === "day" ? "night" : "day")}
        />
        <Outlet context={{ handleEnquiry }} />
      </div>
    </motion.div>
  );
}

export function ZonePage() {
  const { zoneId } = useParams();
  const navigate = useNavigate();
  const { handleEnquiry } = useOutletContext<{
    handleEnquiry: (unit?: Unit) => void;
  }>();

  return (
    <DetailPanel
      selectedZoneId={zoneId || null}
      selectedBuildingId={null}
      onClose={() => navigate("/masterplan")}
      onBuildingSelect={(id) => navigate(`/building/${id}`)}
      onBack={() => navigate("/masterplan")}
      onEnquiry={handleEnquiry}
    />
  );
}
