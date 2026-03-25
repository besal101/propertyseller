import { useEffect } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router";
import { UnitDetailView } from "../components/unit";
import { getUnitById, type Unit } from "../data/masterplan";

export function UnitPage() {
  const { unitId } = useParams();
  const navigate = useNavigate();
  const { handleEnquiry } = useOutletContext<{ handleEnquiry: (unit?: Unit) => void }>();

  const data = unitId ? getUnitById(unitId) : undefined;

  useEffect(() => {
    if (!data) {
      navigate("/masterplan", { replace: true });
    }
  }, [data, navigate]);

  if (!data) return null;

  return (
    <UnitDetailView
      unit={data.unit}
      building={data.building}
      onClose={() => navigate("/")}
      onBack={() => navigate(-1)}
      onEnquiry={handleEnquiry}
    />
  );
}
