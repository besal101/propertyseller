export function Tour() {
  return (
    <div className="w-full h-full bg-[#0A0A14] rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative">
      <iframe
        src="https://my.matterport.com/show/?m=JWMhqQwKugF&play=1"
        className="w-full h-full border-0"
        allowFullScreen
        allow="xr-spatial-tracking"
        title="3D Tour"
      />
    </div>
  );
}
