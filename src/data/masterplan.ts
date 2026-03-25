export interface Unit {
  id: string;
  type: string;
  floor: number;
  area: number;
  plotArea: number;
  price: number;
  bedrooms: number;
  bathrooms: number;
  status: "available" | "reserved" | "sold";
  view: string;
  plotCenter: [number, number];
}

export interface Building {
  id: string;
  name: string;
  zoneId: string;
  floors: number;
  height: number;
  color: string;
  hoverColor: string;
  units: Unit[];
  image: string;
  description: string;
  footprint: [number, number][];
  center: [number, number];
  yearBuilt?: number;
  developer?: string;
  amenities?: string[];
}

export interface Zone {
  id: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  center: [number, number];
  amenities: string[];
  image: string;
  boundary: [number, number][];
}

export const IMAGES = {
  aerial: "https://images.unsplash.com/photo-1717940749812-c202bec41ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRlcmZyb250JTIwZGV2ZWxvcG1lbnQlMjBhZXJpYWx8ZW58MXx8fHwxNzczMzExODY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  interior: "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzMyNzQ1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  tower: "https://images.unsplash.com/photo-1746046936854-b3432592b1a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNpZGVudGlhbCUyMHRvd2VyJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzczMzExODcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  pool: "https://images.unsplash.com/photo-1713936597999-ce0fbfb52c5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBzd2ltbWluZyUyMHBvb2wlMjBhbWVuaXR5fGVufDF8fHx8MTc3MzMxMTg3MHww&ixlib=rb-4.1.0&q=80&w=1080",
  penthouse: "https://images.unsplash.com/photo-1642976975710-1d8890dbf5ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZW50aG91c2UlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc3MzI0NzAwMnww&ixlib=rb-4.1.0&q=80&w=1080",
  marina: "https://images.unsplash.com/photo-1718350811967-7f0d37693a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZyb250JTIwbWFyaW5hJTIwYm9hdHMlMjBsdXh1cnl8ZW58MXx8fHwxNzczMzExODcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
};

function makeFootprint(center: [number, number], widthM: number, depthM: number, rotationDeg = 0): [number, number][] {
  const latFactor = 1 / 111320;
  const lngFactor = 1 / (111320 * Math.cos((center[1] * Math.PI) / 180));
  const hw = (widthM / 2) * lngFactor;
  const hd = (depthM / 2) * latFactor;
  const angle = (rotationDeg * Math.PI) / 180;
  const corners: [number, number][] = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
  return corners.map(([dx, dy]) => {
    const rx = dx * Math.cos(angle) - dy * Math.sin(angle);
    const ry = dx * Math.sin(angle) + dy * Math.cos(angle);
    return [center[0] + rx, center[1] + ry];
  });
}

function generateUnits(buildingId: string, floors: number, basePrice: number): Unit[] {
  const types = ["Studio", "1 Bedroom", "2 Bedroom", "3 Bedroom", "Penthouse"];
  const views = ["Sea View", "Garden View", "Marina View", "City View", "Pool View"];
  const units: Unit[] = [];
  for (let f = 1; f <= floors; f++) {
    const unitsPerFloor = f === floors ? 1 : Math.floor(Math.random() * 2) + 2;
    for (let u = 0; u < unitsPerFloor; u++) {
      const typeIdx = f === floors ? 4 : Math.min(Math.floor(Math.random() * 4), 3);
      const bedrooms = typeIdx === 0 ? 0 : typeIdx === 4 ? 4 : typeIdx;
      const area = 450 + typeIdx * 350 + Math.floor(Math.random() * 200);
      const plotArea = Math.round(area * (1.1 + Math.random() * 0.3));
      const price = Math.round((basePrice + typeIdx * 250000 + f * 15000 + Math.random() * 100000) / 1000) * 1000;
      const rand = Math.random();
      const status: Unit["status"] = rand > 0.3 ? "available" : rand > 0.1 ? "reserved" : "sold";
      units.push({
        id: `${buildingId}-${f}${String.fromCharCode(65 + u)}`,
        type: types[typeIdx],
        floor: f,
        area,
        plotArea,
        price,
        bedrooms,
        bathrooms: Math.max(1, bedrooms),
        status,
        view: views[Math.floor(Math.random() * views.length)],
        plotCenter: [0, 0], // Will be assigned after buildings are created
      });
    }
  }
  return units;
}

// ─── Zones ───
export const zones: Zone[] = [
  {
    id: "marina", name: "Marina District", tagline: "Waterfront luxury living",
    description: "An exclusive waterfront community on the western shore of Al Hudayriyat Island, featuring luxury residences with direct marina access, fine dining, and premium retail.",
    color: "#3B82F6", center: [54.4015, 24.4310],
    amenities: ["Private Marina", "Yacht Club", "Waterfront Promenade", "Fine Dining", "Luxury Retail"],
    image: IMAGES.marina,
    boundary: [[54.3970, 24.4340], [54.4060, 24.4340], [54.4060, 24.4280], [54.3970, 24.4280]],
  },
  {
    id: "residential", name: "The Residences", tagline: "Modern island living",
    description: "Contemporary residential towers set along the eastern ridge of Al Hudayriyat, with landscaped gardens, tree-lined boulevards, and panoramic views of the Abu Dhabi skyline.",
    color: "#10B981", center: [54.4175, 24.4290],
    amenities: ["Infinity Pool", "Fitness Center", "Children's Play Area", "Community Garden", "Jogging Track"],
    image: IMAGES.tower,
    boundary: [[54.4130, 24.4330], [54.4220, 24.4330], [54.4220, 24.4260], [54.4130, 24.4260]],
  },
  {
    id: "leisure", name: "Leisure Bay", tagline: "Resort-style recreation",
    description: "A vibrant destination on the southern coast of Al Hudayriyat, home to the island's beach clubs, sports facilities, and adventure parks.",
    color: "#F59E0B", center: [54.4080, 24.4220],
    amenities: ["Beach Club", "Spa & Wellness", "Sports Courts", "Adventure Park", "Amphitheater"],
    image: IMAGES.pool,
    boundary: [[54.4030, 24.4250], [54.4130, 24.4250], [54.4130, 24.4185], [54.4030, 24.4185]],
  },
  {
    id: "commercial", name: "Central Hub", tagline: "Work, shop, connect",
    description: "The beating heart of the development — a mixed-use hub connected to the mainland bridge, featuring premium office space, world-class retail, and vibrant public plazas.",
    color: "#8B5CF6", center: [54.4100, 24.4340],
    amenities: ["Business Center", "Co-working Space", "Shopping Mall", "Gourmet Market", "Event Plaza"],
    image: IMAGES.aerial,
    boundary: [[54.4060, 24.4375], [54.4140, 24.4375], [54.4140, 24.4310], [54.4060, 24.4310]],
  },
];

// ─── Buildings ───
export const buildings: Building[] = [
  // Marina District
  { id: "marina-tower-a", name: "Azure Tower", zoneId: "marina", floors: 28, height: 95, color: "#2563EB", hoverColor: "#60A5FA", units: generateUnits("AZR", 28, 1200000), image: IMAGES.tower, description: "The tallest tower in Marina District, rising 95m above the Arabian Gulf.", center: [54.3990, 24.4320], footprint: makeFootprint([54.3990, 24.4320], 35, 35, 15) },
  { id: "marina-tower-b", name: "Coral Residence", zoneId: "marina", floors: 22, height: 75, color: "#3B82F6", hoverColor: "#93C5FD", units: generateUnits("CRL", 22, 980000), image: IMAGES.marina, description: "Elegant waterfront living with private terraces overlooking the marina.", center: [54.4020, 24.4305], footprint: makeFootprint([54.4020, 24.4305], 40, 30, -10) },
  { id: "marina-tower-c", name: "Pearl Heights", zoneId: "marina", floors: 18, height: 62, color: "#1D4ED8", hoverColor: "#60A5FA", units: generateUnits("PRL", 18, 850000), image: IMAGES.interior, description: "Boutique residences with curated interiors and direct yacht club access.", center: [54.4040, 24.4315], footprint: makeFootprint([54.4040, 24.4315], 30, 25, 5) },
  // The Residences
  { id: "res-tower-a", name: "Garden Tower", zoneId: "residential", floors: 24, height: 82, color: "#059669", hoverColor: "#34D399", units: generateUnits("GDN", 24, 750000), image: IMAGES.tower, description: "Set within lush botanical gardens with Abu Dhabi skyline views.", center: [54.4160, 24.4300], footprint: makeFootprint([54.4160, 24.4300], 38, 38, 0) },
  { id: "res-tower-b", name: "Skyline One", zoneId: "residential", floors: 32, height: 110, color: "#10B981", hoverColor: "#6EE7B7", units: generateUnits("SKY", 32, 1100000), image: IMAGES.penthouse, description: "The flagship residential tower — 32 floors of iconic modern design.", center: [54.4190, 24.4285], footprint: makeFootprint([54.4190, 24.4285], 32, 32, 20) },
  { id: "res-tower-c", name: "Palm Villa Collection", zoneId: "residential", floors: 4, height: 14, color: "#047857", hoverColor: "#34D399", units: generateUnits("PLM", 4, 2200000), image: IMAGES.interior, description: "Exclusive low-rise villa collection with private gardens.", center: [54.4200, 24.4270], footprint: makeFootprint([54.4200, 24.4270], 55, 25, -5) },
  { id: "res-tower-d", name: "Oasis Heights", zoneId: "residential", floors: 20, height: 68, color: "#0D9488", hoverColor: "#5EEAD4", units: generateUnits("OAS", 20, 680000), image: IMAGES.marina, description: "Residences wrapped around a central oasis courtyard.", center: [54.4150, 24.4275], footprint: makeFootprint([54.4150, 24.4275], 35, 28, 10) },
  // Leisure Bay
  { id: "leisure-a", name: "Beach House", zoneId: "leisure", floors: 8, height: 28, color: "#D97706", hoverColor: "#FCD34D", units: generateUnits("BCH", 8, 1500000), image: IMAGES.pool, description: "Beachfront residences with direct access to the private beach club.", center: [54.4060, 24.4225], footprint: makeFootprint([54.4060, 24.4225], 50, 22, -15) },
  { id: "leisure-b", name: "Wave Residence", zoneId: "leisure", floors: 14, height: 48, color: "#F59E0B", hoverColor: "#FDE68A", units: generateUnits("WAV", 14, 920000), image: IMAGES.aerial, description: "Curved design inspired by ocean waves, with panoramic Gulf views.", center: [54.4095, 24.4210], footprint: makeFootprint([54.4095, 24.4210], 38, 28, 5) },
  { id: "leisure-c", name: "Sunset Lofts", zoneId: "leisure", floors: 10, height: 35, color: "#B45309", hoverColor: "#FBBF24", units: generateUnits("SNS", 10, 780000), image: IMAGES.penthouse, description: "West-facing lofts capturing golden hour light every evening.", center: [54.4050, 24.4200], footprint: makeFootprint([54.4050, 24.4200], 30, 30, 25) },
  // Central Hub
  { id: "hub-tower", name: "Nexus Tower", zoneId: "commercial", floors: 26, height: 90, color: "#7C3AED", hoverColor: "#A78BFA", units: generateUnits("NXS", 26, 1350000), image: IMAGES.tower, description: "Mixed-use landmark at the island gateway with bridge and skyline views.", center: [54.4090, 24.4345], footprint: makeFootprint([54.4090, 24.4345], 40, 40, 0) },
  { id: "hub-retail", name: "The Gallery", zoneId: "commercial", floors: 5, height: 18, color: "#6D28D9", hoverColor: "#C4B5FD", units: generateUnits("GAL", 5, 550000), image: IMAGES.interior, description: "Curated retail and cultural destination with gallery spaces.", center: [54.4120, 24.4350], footprint: makeFootprint([54.4120, 24.4350], 60, 30, -5) },
  { id: "hub-office", name: "Commerce Plaza", zoneId: "commercial", floors: 16, height: 55, color: "#5B21B6", hoverColor: "#8B5CF6", units: generateUnits("CMR", 16, 480000), image: IMAGES.aerial, description: "Grade A office spaces with smart building technology.", center: [54.4105, 24.4330], footprint: makeFootprint([54.4105, 24.4330], 35, 30, 10) },
];

// ─── Assign plot positions to units after buildings exist ───
(function () {
  const latFactor = 1 / 111320;
  const lngFactor = 1 / (111320 * Math.cos((24.428 * Math.PI) / 180));
  buildings.forEach((building) => {
    const cx = building.center[0];
    const cy = building.center[1];
    const count = building.units.length;
    const cols = Math.ceil(Math.sqrt(count));
    const spacingX = 14 * lngFactor;
    const spacingY = 12 * latFactor;
    const offsetX = -((cols - 1) * spacingX) / 2;
    const offsetY = -30 * latFactor;
    building.units.forEach((unit, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const rows = Math.ceil(count / cols);
      unit.plotCenter = [
        cx + offsetX + col * spacingX + (Math.random() - 0.5) * spacingX * 0.1,
        cy + offsetY - ((rows - 1) * spacingY) / 2 + row * spacingY + (Math.random() - 0.5) * spacingY * 0.1,
      ];
    });
  });
})();

// ─── Assign mock stats to buildings ───
buildings.forEach((b, i) => {
  b.yearBuilt = 2026 + (i % 3);
  b.developer = ["Aldar Properties", "Emaar", "Damac Properties"][i % 3];
  b.amenities = [
    "Swimming Pool", 
    "Gymnasium", 
    "24/7 Concierge", 
    b.floors > 10 ? "High-Speed Elevators" : "Private Garden",
    "Smart Home Integration"
  ].filter(Boolean) as string[];
});

// ─── Helper functions ───
export function getZoneBuildings(zoneId: string): Building[] { return buildings.filter((b) => b.zoneId === zoneId); }
export function getBuildingById(id: string): Building | undefined { return buildings.find((b) => b.id === id); }
export function getZoneById(id: string): Zone | undefined { return zones.find((z) => z.id === id); }
export function formatPrice(price: number): string { return price >= 1000000 ? `AED ${(price / 1000000).toFixed(1)}M` : `AED ${(price / 1000).toFixed(0)}K`; }
export function getAvailableCount(units: Unit[]): number { return units.filter((u) => u.status === "available").length; }

export function getUnitById(unitId: string): { unit: Unit; building: Building } | undefined {
  for (const b of buildings) {
    const u = b.units.find((u) => u.id === unitId);
    if (u) return { unit: u, building: b };
  }
  return undefined;
}

// ─── Unit plots GeoJSON builder ───
export function buildUnitPlotsGeoJSON(filterZoneId: string | null, selectedBuildingId: string | null) {
  const latFactor = 1 / 111320;
  const lngFactor = 1 / (111320 * Math.cos((24.428 * Math.PI) / 180));
  const features: any[] = [];
  const targetBuildings = selectedBuildingId
    ? buildings.filter((b) => b.id === selectedBuildingId)
    : filterZoneId
    ? buildings.filter((b) => b.zoneId === filterZoneId)
    : buildings;

  targetBuildings.forEach((building) => {
    const zone = zones.find((z) => z.id === building.zoneId);
    building.units.forEach((unit) => {
      const sm = unit.type === "Penthouse" ? 1.4 : unit.type === "3 Bedroom" ? 1.2 : unit.type === "Studio" ? 0.7 : 1;
      const plotW = 5.5 * sm * lngFactor;
      const plotH = 4.5 * sm * latFactor;
      const cx = unit.plotCenter[0];
      const cy = unit.plotCenter[1];
      const statusColor = unit.status === "available" ? (zone?.color || "#10B981") : unit.status === "reserved" ? "#F59E0B" : "#9CA3AF";
      features.push({
        type: "Feature",
        properties: {
          id: unit.id, buildingId: building.id, buildingName: building.name,
          unitType: unit.type, bedrooms: unit.bedrooms, bathrooms: unit.bathrooms,
          area: unit.area, plotArea: unit.plotArea, price: unit.price,
          status: unit.status, view: unit.view, floor: unit.floor, color: statusColor,
        },
        geometry: {
          type: "Polygon",
          coordinates: [[[cx - plotW, cy - plotH], [cx + plotW, cy - plotH], [cx + plotW, cy + plotH], [cx - plotW, cy + plotH], [cx - plotW, cy - plotH]]],
        },
      });
    });
  });
  return { type: "FeatureCollection", features };
}

export function buildUnitLabelsGeoJSON(filterZoneId: string | null, selectedBuildingId: string | null) {
  const features: any[] = [];
  const targetBuildings = selectedBuildingId
    ? buildings.filter((b) => b.id === selectedBuildingId)
    : filterZoneId
    ? buildings.filter((b) => b.zoneId === filterZoneId)
    : buildings;
  targetBuildings.forEach((building) => {
    building.units.forEach((unit) => {
      features.push({
        type: "Feature",
        properties: { id: unit.id, label: unit.id },
        geometry: { type: "Point", coordinates: unit.plotCenter },
      });
    });
  });
  return { type: "FeatureCollection", features };
}
