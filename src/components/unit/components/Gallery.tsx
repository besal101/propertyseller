import { useState } from "react";
import { IMAGES } from "../../../data/masterplan";

export function Gallery() {
  const [filter, setFilter] = useState<"all" | "interior" | "exterior">("all");

  const galleryImages = [
    { id: 1, url: IMAGES.interior, type: "interior", title: "Living Area" },
    { id: 2, url: IMAGES.penthouse, type: "interior", title: "Master Bedroom" },
    { id: 3, url: IMAGES.tower, type: "exterior", title: "Building Façade" },
    { id: 4, url: IMAGES.pool, type: "exterior", title: "Amenities" },
    { id: 5, url: IMAGES.marina, type: "exterior", title: "View" },
    { id: 6, url: IMAGES.aerial, type: "exterior", title: "Neighborhood" },
  ];

  const filteredGallery =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.type === filter);

  return (
    <div className="w-full h-full flex flex-col pt-4">
      <div className="flex justify-center mb-6">
        <div className="bg-white/80 backdrop-blur-md p-1 rounded-xl border border-[#0A0A14]/10 shadow-sm items-center gap-1 inline-flex">
          {(["all", "interior", "exterior"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-lg text-[13px] font-medium capitalize transition-all ${
                filter === f
                  ? "bg-[#0A0A14] text-white shadow-sm"
                  : "text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto pr-2"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(10,10,20,0.1) transparent",
        }}
      >
        <div className="columns-1 sm:columns-2 gap-4 space-y-4 pb-12">
          {filteredGallery.map((img) => (
            <div
              key={img.id}
              className="relative group rounded-2xl overflow-hidden shadow-sm border border-[#0A0A14]/5 break-inside-avoid"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 aspect-square sm:aspect-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A14]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 text-left">
                <p className="text-white text-[15px] font-semibold tracking-tight">
                  {img.title}
                </p>
                <p className="text-emerald-400 text-[10px] uppercase tracking-widest font-bold mt-0.5">
                  {img.type}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
