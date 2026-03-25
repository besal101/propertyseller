import { Grid, Camera, Image as ImageIcon } from "lucide-react";

interface MediaTabsProps {
  activeTab: "floorplan" | "3dtour" | "gallery";
  onChange: (tab: "floorplan" | "3dtour" | "gallery") => void;
}

export function MediaTabs({ activeTab, onChange }: MediaTabsProps) {
  return (
    <div className="inline-flex bg-white/90 backdrop-blur-xl p-1.5 rounded-2xl border border-[#0A0A14]/10 shadow-sm items-center gap-1">
      <button
        onClick={() => onChange("floorplan")}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
          activeTab === "floorplan"
            ? "bg-[#0A0A14] text-white shadow-md"
            : "text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5"
        }`}
      >
        <Grid className="w-4 h-4" /> Floorplan
      </button>
      <button
        onClick={() => onChange("3dtour")}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
          activeTab === "3dtour"
            ? "bg-[#0A0A14] text-white shadow-md"
            : "text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5"
        }`}
      >
        <Camera className="w-4 h-4" /> 3D Tour
      </button>
      <button
        onClick={() => onChange("gallery")}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
          activeTab === "gallery"
            ? "bg-[#0A0A14] text-white shadow-md"
            : "text-[#0A0A14]/60 hover:text-[#0A0A14] hover:bg-[#0A0A14]/5"
        }`}
      >
        <ImageIcon className="w-4 h-4" /> Gallery
      </button>
    </div>
  );
}
