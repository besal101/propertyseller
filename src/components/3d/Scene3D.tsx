import { useRef, useState, useEffect } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  buildings, zones, getAvailableCount, formatPrice,
} from "../../data/masterplan";
import {
  UAE_POLYGON, DEVELOPMENTS, ABU_DHABI_ISLAND_POLYGON,
  ABU_DHABI_CENTER, ABU_DHABI_ZOOM, UAE_CENTER, MASTERPLAN_CENTER,
} from "../../data/geo";

export type Stage = "globe" | "city" | "masterplan";

interface Scene3DProps {
  stage: Stage;
  theme: "day" | "night";
  onStageChange: (stage: Stage) => void;
  onDevelopmentClick: (id: string) => void;
  onBuildingClick: (buildingId: string) => void;
  onZoneClick: (zoneId: string) => void;
  onUnitExplore: (unitId: string) => void;
  selectedBuildingId: string | null;
  selectedZoneId: string | null;
  focusTarget: { center: [number, number]; zoom: number; pitch?: number; bearing?: number } | null;
  filterZoneId: string | null;
}

function dimColor(hex: string, amount: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const mix = (c: number) => Math.round(c * amount + 230 * (1 - amount));
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

function closedRing(c: [number, number][]): [number, number][] {
  if (c[0][0] === c[c.length - 1][0] && c[0][1] === c[c.length - 1][1]) return c;
  return [...c, c[0]];
}

function buildUAEGeoJSON() { return { type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [closedRing(UAE_POLYGON)] } }] }; }
function buildDevelopmentsGeoJSON() { return { type: "FeatureCollection", features: DEVELOPMENTS.map(d => ({ type: "Feature", properties: { id: d.id, color: d.color, available: d.available }, geometry: { type: "Polygon", coordinates: [closedRing(d.polygon)] } })) }; }
function buildAbuDhabiIslandGeoJSON() { return { type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [closedRing(ABU_DHABI_ISLAND_POLYGON)] } }] }; }

function buildZonesGeoJSON(sel: string | null, filt: string | null) {
  return { type: "FeatureCollection", features: zones.map(z => {
    const h = sel === z.id || filt === z.id;
    return { type: "Feature", properties: { id: z.id, name: z.name, color: z.color, opacity: h ? 0.25 : 0.08, lineOpacity: h ? 0.8 : 0.3 }, geometry: { type: "Polygon", coordinates: [closedRing(z.boundary)] } };
  }) };
}

function buildStackedFloorsGeoJSON(filt: string | null, sel: string | null) {
  const features: any[] = [];
  buildings.forEach(b => {
    const dim = filt !== null && b.zoneId !== filt;
    const isSel = sel === b.id;
    const floorHeight = b.height / b.floors;
    
    // Calculate availability per floor
    const unitsByFloor: Record<number, number> = {};
    for (const u of b.units) {
      if (!unitsByFloor[u.floor]) unitsByFloor[u.floor] = 0;
      if (u.status === "available") unitsByFloor[u.floor]++;
    }

    for (let f = 1; f <= b.floors; f++) {
      const avail = unitsByFloor[f] || 0;
      let col = b.color;
      
      if (avail === 0 && !isSel) {
        col = dimColor(col, 0.2); // Dim floors that are sold out completely
      } else if (avail > 0) {
        col = isSel ? b.hoverColor : b.color; // Keep bright for available
      } else {
        col = isSel ? b.hoverColor : col;
      }
      
      features.push({
        type: "Feature",
        properties: {
          id: `${b.id}-f${f}`,
          buildingId: b.id,
          name: b.name,
          zoneId: b.zoneId,
          floor: f,
          avail,
          height: dim ? (b.height * 0.6 / b.floors) * f : f * floorHeight,
          base: dim ? (b.height * 0.6 / b.floors) * (f - 1) : (f - 1) * floorHeight,
          floors: b.floors,
          color: dim ? dimColor(col, 0.3) : col,
        },
        geometry: { type: "Polygon", coordinates: [[...b.footprint, b.footprint[0]]] }
      });
    }
  });
  return { type: "FeatureCollection", features };
}

function buildRoadsGeoJSON() { return { type: "FeatureCollection", features: [
  { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [[54.410,24.445],[54.410,24.440],[54.408,24.436]] } },
  { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [[54.408,24.436],[54.402,24.438],[54.396,24.435],[54.393,24.430],[54.394,24.424],[54.398,24.420],[54.406,24.417],[54.414,24.417],[54.421,24.420],[54.424,24.426],[54.423,24.432],[54.418,24.437],[54.408,24.436]] } },
  { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [[54.396,24.435],[54.399,24.432],[54.408,24.428],[54.416,24.430]] } },
  { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [[54.406,24.417],[54.406,24.421],[54.408,24.424]] } },
] }; }

function buildParksGeoJSON() { return { type: "FeatureCollection", features: [
  { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[54.405,24.427],[54.411,24.427],[54.411,24.431],[54.405,24.431],[54.405,24.427]]] } },
  { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[54.416,24.426],[54.420,24.426],[54.420,24.430],[54.416,24.430],[54.416,24.426]]] } },
  { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[54.396,24.429],[54.401,24.429],[54.401,24.433],[54.396,24.433],[54.396,24.429]]] } },
] }; }

const GLOBE_LAYERS = ["uae-fill", "uae-outline", "uae-glow"];
const CITY_LAYERS = ["dev-fills", "dev-outlines", "dev-glow", "abudhabi-outline"];
const MASTERPLAN_LAYERS = ["zone-fills","zone-outlines","building-extrusions","building-outlines","roads-main","roads-glow","parks-fill","parks-outline"];

export function Scene3D({ stage, theme, onStageChange, onDevelopmentClick, onBuildingClick, onZoneClick, onUnitExplore, selectedBuildingId, selectedZoneId, focusTarget, filterZoneId }: Scene3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const propsRef = useRef({ stage, onStageChange, onDevelopmentClick, onBuildingClick, onZoneClick, onUnitExplore, selectedBuildingId, selectedZoneId, filterZoneId });
  propsRef.current = { stage, onStageChange, onDevelopmentClick, onBuildingClick, onZoneClick, onUnitExplore, selectedBuildingId, selectedZoneId, filterZoneId };

  useEffect(() => {
    if (!mapContainerRef.current) return;
    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: { "carto-light": { type: "raster", tiles: ["https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png","https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png","https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png"], tileSize: 256, maxzoom: 19 } },
        layers: [
          { id: "background", type: "background", paint: { "background-color": "#e8ecf0" } },
          { id: "carto", type: "raster", source: "carto-light", paint: { "raster-opacity": 1 } },
        ],
        glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
      },
      center: [45, 25], zoom: 2.5, pitch: 0, bearing: 0, maxPitch: 70, minZoom: 1.5, maxZoom: 18, antialias: true,
    });
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");

    map.on("load", () => {
      try { (map as any).setProjection({ type: "globe" }); (map as any).setFog?.({ range: [-1, 2], color: "#bdd0e8", "high-color": "#9ab5d6", "space-color": "#d0dce8", "horizon-blend": 0.04, "star-intensity": 0 }); } catch {}

      // GLOBE
      map.addSource("uae", { type: "geojson", data: buildUAEGeoJSON() as any });
      map.addLayer({ id: "uae-glow", type: "line", source: "uae", paint: { "line-color": "#0A6847", "line-width": 10, "line-opacity": 0.12, "line-blur": 8 } });
      map.addLayer({ id: "uae-fill", type: "fill", source: "uae", paint: { "fill-color": "#0A6847", "fill-opacity": 0.15 } });
      map.addLayer({ id: "uae-outline", type: "line", source: "uae", paint: { "line-color": "#0A6847", "line-width": 2.5, "line-opacity": 0.7 } });

      // CITY
      map.addSource("abudhabi-island", { type: "geojson", data: buildAbuDhabiIslandGeoJSON() as any });
      map.addLayer({ id: "abudhabi-outline", type: "line", source: "abudhabi-island", paint: { "line-color": "rgba(0,0,0,0.12)", "line-width": 1.5 }, layout: { visibility: "none" } });
      map.addSource("developments", { type: "geojson", data: buildDevelopmentsGeoJSON() as any });
      map.addLayer({ id: "dev-fills", type: "fill", source: "developments", paint: { "fill-color": ["get","color"], "fill-opacity": 0.15 }, layout: { visibility: "none" } });
      map.addLayer({ id: "dev-glow", type: "line", source: "developments", paint: { "line-color": ["get","color"], "line-width": 6, "line-opacity": 0.12, "line-blur": 4 }, layout: { visibility: "none" } });
      map.addLayer({ id: "dev-outlines", type: "line", source: "developments", paint: { "line-color": ["get","color"], "line-width": 2, "line-opacity": 0.7 }, layout: { visibility: "none" } });

      // MASTERPLAN
      map.addSource("zones", { type: "geojson", data: buildZonesGeoJSON(null, null) as any });
      map.addLayer({ id: "zone-fills", type: "fill", source: "zones", paint: { "fill-color": ["get","color"], "fill-opacity": ["get","opacity"] }, layout: { visibility: "none" } });
      map.addLayer({ id: "zone-outlines", type: "line", source: "zones", paint: { "line-color": ["get","color"], "line-width": 2, "line-opacity": ["get","lineOpacity"], "line-dasharray": [3,2] }, layout: { visibility: "none" } });

      map.addSource("roads", { type: "geojson", data: buildRoadsGeoJSON() as any });
      map.addLayer({ id: "roads-glow", type: "line", source: "roads", paint: { "line-color": "#c5cdd8", "line-width": 5, "line-opacity": 0.3, "line-blur": 3 }, layout: { visibility: "none" } });
      map.addLayer({ id: "roads-main", type: "line", source: "roads", paint: { "line-color": "#b0bac8", "line-width": 2.5 }, layout: { visibility: "none" } });

      map.addSource("parks", { type: "geojson", data: buildParksGeoJSON() as any });
      map.addLayer({ id: "parks-fill", type: "fill", source: "parks", paint: { "fill-color": "#c8e6c0", "fill-opacity": 0.5 }, layout: { visibility: "none" } });
      map.addLayer({ id: "parks-outline", type: "line", source: "parks", paint: { "line-color": "#8bc48a", "line-width": 1, "line-opacity": 0.5 }, layout: { visibility: "none" } });

      map.addSource("buildings", { type: "geojson", data: buildStackedFloorsGeoJSON(null, null) as any });
      map.addLayer({ id: "building-extrusions", type: "fill-extrusion", source: "buildings", paint: { "fill-extrusion-color": ["get","color"], "fill-extrusion-height": ["get","height"], "fill-extrusion-base": ["get","base"], "fill-extrusion-opacity": 0.95 }, layout: { visibility: "none" } });
      map.addLayer({ id: "building-outlines", type: "line", source: "buildings", paint: { "line-color": "rgba(0,0,0,0.15)", "line-width": 1 }, layout: { visibility: "none" } });


      // ── Interactions ──
      map.on("click", "building-extrusions", (e) => { if (e.features?.[0]?.properties?.buildingId) { propsRef.current.onBuildingClick(e.features[0].properties.buildingId); e.originalEvent.stopPropagation(); } });
      map.on("click", "zone-fills", (e) => { if (e.features?.[0]?.properties?.id) propsRef.current.onZoneClick(e.features[0].properties.id); });
      map.on("click", "dev-fills", (e) => { if (e.features?.[0]?.properties?.id) { propsRef.current.onDevelopmentClick(e.features[0].properties.id); e.originalEvent.stopPropagation(); } });
      map.on("click", "uae-fill", () => { if (propsRef.current.stage === "globe") propsRef.current.onStageChange("city"); });

      // Building hover
      map.on("mouseenter", "building-extrusions", (e) => {
        map.getCanvas().style.cursor = "pointer";
        if (e.features?.[0]?.properties) {
          const buildingId = e.features[0].properties.buildingId;
          const floorIndex = e.features[0].properties.floor;
          const building = buildings.find(b => b.id === buildingId);
          if (building) {
            const avail = getAvailableCount(building.units);
            const zone = zones.find(z => z.id === building.zoneId);
            popupRef.current?.remove();
            popupRef.current = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 15, className: "building-popup" })
              .setLngLat(building.center)
              .setHTML(`<div style="font-family:'Inter',sans-serif;padding:4px 0;">
                <div style="font-size:13px;font-weight:600;color:#0A0A14;font-family:'Playfair Display',serif;">${building.name} <span style="font-size:10px;font-weight:normal;color:#666;">(Floor ${floorIndex})</span></div>
                <div style="font-size:11px;color:rgba(10,10,20,0.5);margin-top:2px;">${building.floors} floors · ${avail} available</div>
                <div style="font-size:10px;color:${zone?.color || "#888"};margin-top:3px;text-transform:uppercase;letter-spacing:0.05em;">${zone?.name || ""}</div>
              </div>`)
              .addTo(map);
          }
        }
      });
      map.on("mouseleave", "building-extrusions", () => { map.getCanvas().style.cursor = ""; popupRef.current?.remove(); popupRef.current = null; });

      map.on("mouseenter", "dev-fills", () => { map.getCanvas().style.cursor = "pointer"; });
      map.on("mouseleave", "dev-fills", () => { map.getCanvas().style.cursor = ""; });
      map.on("mouseenter", "uae-fill", () => { map.getCanvas().style.cursor = "pointer"; });
      map.on("mouseleave", "uae-fill", () => { map.getCanvas().style.cursor = ""; });

      setMapReady(true);
    });



    mapRef.current = map;
    return () => { markersRef.current.forEach(m => m.remove()); popupRef.current?.remove(); map.remove(); };
  }, []);

  // ── Stage Transitions ──
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const vis = (layers: string[], v: boolean) => layers.forEach(id => { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", v ? "visible" : "none"); });
    markersRef.current.forEach(m => m.remove()); markersRef.current = [];
    popupRef.current?.remove(); popupRef.current = null;

    if (stage === "globe") {
      vis(GLOBE_LAYERS, true); vis(CITY_LAYERS, false); vis(MASTERPLAN_LAYERS, false);
      try { (map as any).setProjection({ type: "globe" }); (map as any).setFog?.({ range: [-1, 2], color: "#bdd0e8", "high-color": "#9ab5d6", "space-color": "#d0dce8", "horizon-blend": 0.04, "star-intensity": 0 }); } catch {}
      map.flyTo({ center: [45, 25], zoom: 2.5, pitch: 0, bearing: 0, duration: 2000, essential: true });

      const el = document.createElement("div");
      el.innerHTML = `<div style="display:flex;align-items:center;gap:8px;padding:10px 18px;background:rgba(255,255,255,0.95);backdrop-filter:blur(12px);border:1px solid rgba(10,104,71,0.25);border-radius:14px;cursor:pointer;transition:all 0.3s;box-shadow:0 4px 20px rgba(0,0,0,0.1);"><span style="font-size:22px;">🇦🇪</span><div><div style="font-size:14px;color:#0A6847;font-family:'Playfair Display',serif;">United Arab Emirates</div><div style="font-size:10px;color:rgba(10,10,20,0.4);font-family:'Inter',sans-serif;">Abu Dhabi · Click to explore</div></div></div>`;
      el.addEventListener("click", () => propsRef.current.onStageChange("city"));
      el.addEventListener("mouseenter", () => { (el.firstElementChild as HTMLElement).style.transform = "scale(1.05)"; });
      el.addEventListener("mouseleave", () => { (el.firstElementChild as HTMLElement).style.transform = "scale(1)"; });
      markersRef.current.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(UAE_CENTER).addTo(map));

    } else if (stage === "city") {
      vis(GLOBE_LAYERS, true); vis(CITY_LAYERS, true); vis(MASTERPLAN_LAYERS, false);
      try { (map as any).setProjection({ type: "mercator" }); (map as any).setFog?.({ range: [0.5, 10], color: "#e8ecf0", "high-color": "#e8ecf0", "space-color": "#e8ecf0", "horizon-blend": 0, "star-intensity": 0 }); } catch {}
      map.flyTo({ center: ABU_DHABI_CENTER, zoom: ABU_DHABI_ZOOM, pitch: 40, bearing: -15, duration: 2500, essential: true });

      DEVELOPMENTS.forEach(dev => {
        const el = document.createElement("div"); const ok = dev.available;
        el.innerHTML = `<div style="display:flex;align-items:center;gap:8px;padding:10px 18px;background:${ok ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.75)"};backdrop-filter:blur(12px);border:1px solid ${ok ? dev.color + "44" : "rgba(0,0,0,0.08)"};border-radius:14px;cursor:${ok ? "pointer" : "default"};transition:all 0.3s;box-shadow:0 4px 20px rgba(0,0,0,0.08);">${dev.id === "hudayriyat" ? `<div style="width:7px;height:7px;border-radius:50%;background:${dev.color};box-shadow:0 0 8px ${dev.color};"></div>` : ""}<div><div style="font-size:13px;color:${ok ? "#0A0A14" : "rgba(10,10,20,0.45)"};font-family:'Playfair Display',serif;">${dev.name}</div>${dev.nameAr ? `<div style="font-size:11px;color:rgba(10,10,20,0.35);font-family:'Inter',sans-serif;margin-top:1px;">${dev.nameAr}</div>` : ""}${!ok ? '<div style="font-size:9px;color:rgba(10,10,20,0.3);margin-top:2px;text-transform:uppercase;letter-spacing:0.08em;">Coming Soon</div>' : ""}</div></div>`;
        if (ok) { el.addEventListener("click", () => propsRef.current.onDevelopmentClick(dev.id)); el.addEventListener("mouseenter", () => { (el.firstElementChild as HTMLElement).style.transform = "scale(1.05)"; }); el.addEventListener("mouseleave", () => { (el.firstElementChild as HTMLElement).style.transform = "scale(1)"; }); }
        markersRef.current.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(dev.center).addTo(map));
      });

    } else if (stage === "masterplan") {
      vis(GLOBE_LAYERS, false); vis(CITY_LAYERS, false); vis(MASTERPLAN_LAYERS, true);
      try { (map as any).setProjection({ type: "mercator" }); (map as any).setFog?.({ range: [0.5, 10], color: "#e8ecf0", "high-color": "#e8ecf0", "space-color": "#e8ecf0", "horizon-blend": 0, "star-intensity": 0 }); } catch {}
      map.flyTo({ center: MASTERPLAN_CENTER, zoom: 14.5, pitch: 55, bearing: -30, duration: 2500, essential: true });

      zones.forEach(zone => {
        const zb = buildings.filter(b => b.zoneId === zone.id);
        const avail = zb.reduce((s, b) => s + getAvailableCount(b.units), 0);
        const h = selectedZoneId === zone.id || filterZoneId === zone.id;
        const el = document.createElement("div");
        el.innerHTML = `<div style="padding:8px 16px;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.08);backdrop-filter:blur(12px);background:${h ? zone.color : "rgba(255,255,255,0.92)"};border:1px solid ${h ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.06)"};cursor:pointer;transition:all 0.2s;transform:scale(${h ? 1.08 : 1});text-align:center;min-width:120px;"><div style="font-size:13px;letter-spacing:-0.02em;color:${h ? "#fff" : "#0A0A14"};font-family:'Playfair Display',serif;">${zone.name}</div><div style="font-size:10px;color:${h ? "rgba(255,255,255,0.7)" : "rgba(10,10,20,0.4)"};font-family:'Inter',sans-serif;margin-top:2px;">${avail} units available</div></div>`;
        el.addEventListener("click", (e) => { e.stopPropagation(); propsRef.current.onZoneClick(zone.id); });
        el.addEventListener("mouseenter", () => { (el.firstElementChild as HTMLElement).style.transform = "scale(1.08)"; });
        el.addEventListener("mouseleave", () => { (el.firstElementChild as HTMLElement).style.transform = h ? "scale(1.08)" : "scale(1)"; });
        markersRef.current.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(zone.center).addTo(map));
      });
    }
  }, [stage, mapReady, selectedZoneId, filterZoneId]);

  // ── Theme Transitions ──
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    
    // Switch basemap source based on theme
    const styleSource = theme === "night" 
      ? ["https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png"]
      : ["https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png"];
      
    // Re-create the carto source
    if (map.getSource("carto-light")) {
      const src = map.getSource("carto-light") as any;
      src.tiles = styleSource;
      map.style.sourceCaches["carto-light"].clearTiles();
      map.style.sourceCaches["carto-light"].update(map.transform);
      map.triggerRepaint();
    }
    
    // Update fog
    if (theme === "night") {
      try { (map as any).setFog?.({ range: [-1, 2], color: "#1a1d24", "high-color": "#0d1017", "space-color": "#05070a", "horizon-blend": 0.04, "star-intensity": 0.5 }); } catch {}
      map.setPaintProperty("background", "background-color", "#12141a");
      map.setPaintProperty("roads-main", "line-color", "#2e3a4e");
      map.setPaintProperty("parks-fill", "fill-color", "#153320");
      map.setPaintProperty("zone-fills", "fill-opacity", ["*", ["get", "opacity"], 0.5]);
    } else {
      try { (map as any).setFog?.({ range: [-1, 2], color: "#bdd0e8", "high-color": "#9ab5d6", "space-color": "#d0dce8", "horizon-blend": 0.04, "star-intensity": 0 }); } catch {}
      map.setPaintProperty("background", "background-color", "#e8ecf0");
      map.setPaintProperty("roads-main", "line-color", "#b0bac8");
      map.setPaintProperty("parks-fill", "fill-color", "#c8e6c0");
      map.setPaintProperty("zone-fills", "fill-opacity", ["get", "opacity"]);
    }
  }, [theme, mapReady]);

  // Update data sources
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || stage !== "masterplan") return;
    (map.getSource("buildings") as maplibregl.GeoJSONSource)?.setData(buildStackedFloorsGeoJSON(filterZoneId, selectedBuildingId) as any);
    (map.getSource("zones") as maplibregl.GeoJSONSource)?.setData(buildZonesGeoJSON(selectedZoneId, filterZoneId) as any);

  }, [mapReady, selectedBuildingId, selectedZoneId, filterZoneId, stage]);

  // Fly to target
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || stage !== "masterplan" || !focusTarget) return;
    map.flyTo({ center: focusTarget.center, zoom: focusTarget.zoom, pitch: focusTarget.pitch ?? 60, bearing: focusTarget.bearing ?? map.getBearing(), duration: 1800, essential: true });
  }, [focusTarget, mapReady, stage]);

  return (
    <div ref={wrapperRef} className="absolute inset-0 bg-[#e8ecf0]">
      <div ref={mapContainerRef} style={{ width: "100%", height: "100%" }} />
      <style>{`
        .building-popup .maplibregl-popup-content, .unit-popup .maplibregl-popup-content {
          background: rgba(255,255,255,0.97); backdrop-filter: blur(16px); border-radius: 14px;
          padding: 12px 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.12); border: 1px solid rgba(0,0,0,0.06);
        }
        .building-popup .maplibregl-popup-tip, .unit-popup .maplibregl-popup-tip { border-top-color: rgba(255,255,255,0.97); }
        .unit-popup .maplibregl-popup-close-button { font-size: 18px; padding: 4px 8px; color: #999; }
        .maplibregl-ctrl-group { background: rgba(255,255,255,0.92)!important; backdrop-filter: blur(12px); border-radius: 12px!important; border: 1px solid rgba(0,0,0,0.08)!important; box-shadow: 0 2px 12px rgba(0,0,0,0.06)!important; overflow: hidden; }
        .maplibregl-ctrl-group button { width: 36px!important; height: 36px!important; }
        .maplibregl-ctrl-group button + button { border-top: 1px solid rgba(0,0,0,0.06)!important; }
        .maplibregl-ctrl-attrib { display: none!important; }
      `}</style>
    </div>
  );
}
