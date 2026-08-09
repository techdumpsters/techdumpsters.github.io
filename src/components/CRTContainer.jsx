export default function CRTContainer({ children }) {
  return (
    <div className="h-full crt-overlay relative bg-purple font-mono min-h-screen p-6 border-4 border-slate-900 shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]">
      <div className="crt-noise"></div>
      <div className="crt-rolling-bar"></div>
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}