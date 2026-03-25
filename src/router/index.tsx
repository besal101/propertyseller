import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AppLayout } from "../layouts/AppLayout";
import { GlobePage } from "../pages/GlobePage";
import { CityPage } from "../pages/CityPage";
import { MasterplanPage, ZonePage } from "../pages/MasterplanPage";
import { UnitPage } from "../pages/UnitPage";
import { BuildingPage } from "../pages/BuildingPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<GlobePage />} />
          <Route path="/city" element={<CityPage />} />
          <Route path="/masterplan" element={<MasterplanPage />}>
            <Route path="zone/:zoneId" element={<ZonePage />} />
          </Route>
          <Route path="/building/:buildingId" element={<BuildingPage />} />
          <Route path="/unit/:unitId" element={<UnitPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
