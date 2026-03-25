import { useState, useEffect, useMemo } from "react";
import { Outlet, useLocation, useNavigate, useSearchParams, useMatch } from "react-router";
import { Scene3D, type Stage } from "../components/3d/Scene3D";
import { EnquiryModal } from "../components/EnquiryModal";
import { getBuildingById, getZoneById, getUnitById, type Unit } from "../data/masterplan";

export function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [theme, setTheme] = useState<"day" | "night">("day");

  // Define Stage
  let stage: Stage = "globe";
  if (location.pathname.startsWith("/city")) stage = "city";
  else if (location.pathname.startsWith("/masterplan") || location.pathname.startsWith("/unit") || location.pathname.startsWith("/building")) stage = "masterplan";

  // Define Selection State
  const zoneMatch = useMatch("/masterplan/zone/:zoneId");
  const buildingMatch = useMatch("/building/:buildingId");
  const unitMatch = useMatch("/unit/:unitId");

  const filterZoneId = searchParams.get("filterZone") || null;
  const exploringUnitId = unitMatch?.params.unitId || null;

  const selectedBuildingId = useMemo(() => {
    if (buildingMatch?.params.buildingId) return buildingMatch.params.buildingId;
    if (exploringUnitId) {
      const data = getUnitById(exploringUnitId);
      return data?.building.id || null;
    }
    return null;
  }, [buildingMatch, exploringUnitId]);

  const selectedZoneId = useMemo(() => {
    if (zoneMatch?.params.zoneId) return zoneMatch.params.zoneId;
    if (selectedBuildingId) {
      const b = getBuildingById(selectedBuildingId);
      return b?.zoneId || null;
    }
    return null;
  }, [zoneMatch, selectedBuildingId]);

  // Compute Focus Target precisely when route changes
  const [focusTarget, setFocusTarget] = useState<{
    center: [number, number];
    zoom: number;
    pitch?: number;
    bearing?: number;
  } | null>(null);

  useEffect(() => {
    if (selectedBuildingId) {
      const b = getBuildingById(selectedBuildingId);
      if (b) {
        setFocusTarget({ center: b.center, zoom: 17, pitch: 65, bearing: 20 });
      }
    } else if (selectedZoneId) {
      const z = getZoneById(selectedZoneId);
      if (z) {
        setFocusTarget({ center: z.center, zoom: 15.5, pitch: 60, bearing: -15 });
      }
    } else if (filterZoneId) {
      const z = getZoneById(filterZoneId);
      if (z) {
        setFocusTarget({ center: z.center, zoom: 15.2, pitch: 55, bearing: -25 });
      }
    } else {
      setFocusTarget(null);
    }
  }, [selectedBuildingId, selectedZoneId, filterZoneId]);

  // Enquiry State Modal (Managed at Root level since it overlays everything)
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryUnit, setEnquiryUnit] = useState<Unit | null>(null);

  const handleEnquiry = (unit?: Unit) => {
    setEnquiryUnit(unit || null);
    setEnquiryOpen(true);
  };

  return (
    <div className="w-full h-screen overflow-hidden relative bg-[#e8ecf0]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Scene3D
        stage={stage}
        theme={theme}
        onStageChange={(s) => {
          if (s === "globe") navigate("/");
          else if (s === "city") navigate("/city");
          else if (s === "masterplan") navigate("/masterplan");
        }}
        onDevelopmentClick={(id) => {
          if (id === "hudayriyat") navigate("/masterplan");
        }}
        onBuildingClick={(id) => navigate(`/building/${id}`)}
        onZoneClick={(id) => navigate(`/masterplan/zone/${id}`)}
        onUnitExplore={(id) => navigate(`/unit/${id}`)}
        selectedBuildingId={selectedBuildingId}
        selectedZoneId={selectedZoneId}
        filterZoneId={filterZoneId}
        focusTarget={focusTarget}
      />
      
      {/* Route-specific Overlays */}
      <Outlet context={{ handleEnquiry, theme, setTheme }} />

      {/* Global Modals */}
      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} unit={enquiryUnit} />
    </div>
  );
}
