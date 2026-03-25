import { useState } from "react";
import { type Unit } from "../../../data/masterplan";

interface FloorplanProps {
  unit: Unit;
  floors: string[];
}

function getFloorPlanRooms(unit: Unit) {
  const base = [
    { name: "Foyer", x: 42, y: 72, w: 16, h: 12 },
    { name: "Kitchen", x: 20, y: 40, w: 22, h: 20 },
  ];
  if (unit.bedrooms === 0) {
    return [
      ...base,
      { name: "Living Area", x: 45, y: 35, w: 30, h: 25 },
      { name: "Bathroom", x: 75, y: 60, w: 12, h: 14 },
    ];
  }
  const rooms = [
    ...base,
    { name: "Living Room", x: 42, y: 25, w: 28, h: 22 },
    { name: "Master Bedroom", x: 15, y: 10, w: 24, h: 22 },
    { name: "Master Bath", x: 15, y: 34, w: 14, h: 10 },
  ];
  if (unit.bedrooms >= 2)
    rooms.push({ name: "Bedroom 2", x: 68, y: 10, w: 20, h: 18 });
  if (unit.bedrooms >= 3)
    rooms.push(
      { name: "Bedroom 3", x: 68, y: 32, w: 20, h: 16 },
      { name: "Family Room", x: 42, y: 50, w: 26, h: 18 },
    );
  if (unit.bedrooms >= 4)
    rooms.push(
      { name: "Bedroom 4", x: 15, y: 58, w: 20, h: 16 },
      { name: "Majlis", x: 70, y: 52, w: 18, h: 18 },
      { name: "Powder Room", x: 60, y: 72, w: 14, h: 10 },
    );
  rooms.push({ name: "Balcony", x: 42, y: 88, w: 30, h: 8 });
  return rooms;
}

export function Floorplan({ unit, floors }: FloorplanProps) {
  const [activeFloor, setActiveFloor] = useState<string>("GF");
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);
  const rooms = getFloorPlanRooms(unit);

  return (
    <>
      <div className="relative w-full aspect-square sm:aspect-[4/3] bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-[#0A0A14]/5 overflow-hidden ring-1 ring-white">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full p-4"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="wall-shadow" x="-5%" y="-5%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0.5" stdDeviation="1" floodColor="#0A0A14" floodOpacity="0.08" />
            </filter>
            <filter id="room-shadow" x="-5%" y="-5%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0.2" stdDeviation="0.5" floodColor="#000" floodOpacity="0.05" />
            </filter>
          </defs>

          {/* Floor Background */}
          <rect x="5" y="5" width="90" height="90" fill="#fafBfc" rx="2" />

          {/* Outer walls with shadow */}
          <rect x="8" y="6" width="84" height="82" fill="none" stroke="#e0e2e5" strokeWidth="1" rx="1" filter="url(#wall-shadow)" />

          {/* Rooms */}
          {rooms.map((room, i) => {
            const isHovered = hoveredRoom === room.name;
            const baseFill =
              room.name.includes("Bedroom") || room.name === "Master Bedroom"
                ? "#edf2fa"
                : room.name.includes("Bath") || room.name === "Powder Room"
                  ? "#ebf6f5"
                  : room.name === "Kitchen" || room.name === "Service Kitchen"
                    ? "#fbf3e6"
                    : room.name === "Balcony"
                      ? "#eef6ef"
                      : room.name === "Majlis"
                        ? "#f6f0fd"
                        : "#f4f5f7";

            return (
              <g
                key={i}
                onMouseEnter={() => setHoveredRoom(room.name)}
                onMouseLeave={() => setHoveredRoom(null)}
                style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              >
                <rect
                  x={room.x} y={room.y} width={room.w} height={room.h}
                  fill={isHovered ? "#ffffff" : baseFill}
                  stroke={isHovered ? "#0A0A14" : "#d1d5db"}
                  strokeWidth={isHovered ? "0.4" : "0.2"}
                  rx="0.5"
                  filter={isHovered ? "url(#room-shadow)" : "none"}
                  style={{ transition: "all 0.3s ease" }}
                />
                <text
                  x={room.x + room.w / 2} y={room.y + room.h / 2}
                  textAnchor="middle" dominantBaseline="central"
                  fill={isHovered ? "#0A0A14" : "#6b7280"}
                  fontSize="2" fontWeight={isHovered ? "600" : "500"}
                  fontFamily="Inter, sans-serif"
                  style={{ transition: "all 0.3s ease", opacity: isHovered ? 1 : 0.8 }}
                >
                  {room.name}
                </text>
              </g>
            );
          })}

          {/* Pool for penthouses */}
          {unit.bedrooms >= 4 && (
            <g>
              <rect x="55" y="6" width="28" height="10" rx="1.5" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="0.3" />
              <text x="69" y="11" textAnchor="middle" dominantBaseline="central" fill="#0369a1" fontSize="1.8" fontWeight="500">Private Pool</text>
            </g>
          )}

          {/* Parking spots */}
          <g>
            <rect x="10" y="78" width="8" height="12" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="0.2" rx="0.3" />
            <rect x="20" y="78" width="8" height="12" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="0.2" rx="0.3" />
            <text x="19" y="86" textAnchor="middle" dominantBaseline="central" fill="#9ca3af" fontSize="1.6" fontWeight="500">Parking</text>
          </g>
        </svg>

        {/* Compass / Orientation */}
        <div className="absolute top-6 right-6 w-10 h-10 bg-white shadow-sm border border-black/5 rounded-full flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[9px] font-bold text-red-500 mb-0.5">N</span>
          <div className="w-0.5 h-3 bg-gradient-to-b from-red-500 to-gray-300"></div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        <div className="flex items-center bg-white/90 backdrop-blur-xl p-1 rounded-2xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          {floors.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFloor(f)}
              className={`px-5 py-2 text-[13px] font-medium rounded-xl transition-all duration-300 ${
                activeFloor === f
                  ? "bg-[#0A0A14] text-white shadow-md"
                  : "text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5"
              }`}
            >
              {f === "GF" ? "Ground Floor" : f === "1F" ? "First Floor" : "Basement"}
            </button>
          ))}
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-2">
        <div className="flex flex-col bg-white/90 backdrop-blur-xl rounded-2xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-1 overflow-hidden">
          <button className="w-10 h-10 flex items-center justify-center text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5 rounded-xl transition text-lg font-medium">+</button>
          <div className="h-[1px] bg-[#0A0A14]/5 w-6 mx-auto my-0.5"></div>
          <button className="w-10 h-10 flex items-center justify-center text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5 rounded-xl transition text-lg font-medium">-</button>
        </div>
      </div>
    </>
  );
}
