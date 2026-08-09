import { useState, useRef } from 'react';

export default function TerminalWindow({ title, command, onClose, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  const handleStart = (clientX, clientY) => {
    setIsDragging(true);
    dragRef.current = {
      startX: clientX,
      startY: clientY,
      initialX: position.x,
      initialY: position.y
    };
  };

  const handleMove = (clientX, clientY) => {
    if (!isDragging) return;
    const dx = clientX - dragRef.current.startX;
    const dy = clientY - dragRef.current.startY;
    setPosition({
      x: dragRef.current.initialX + dx,
      y: dragRef.current.initialY + dy
    });
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseUp={handleEnd}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleEnd}
      className="w-full max-w-3xl mx-auto font-mono select-none"
    >
      <div
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
        className="bg-slate-950/90 border border-purple/50 rounded-xl overflow-hidden shadow-2xl shadow-purple/20 transition-shadow duration-300 touch-none"
      >
        {/* Window Top Titlebar (Draggable Handle) */}
        <div
          onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
          onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
          className="bg-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-purple/30 cursor-move active:bg-slate-800 transition-colors"
        >
          {/* Controls: Close, Minimize, No Fullscreen */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="w-3.5 h-3.5 rounded-full bg-pink hover:opacity-80 transition-opacity flex items-center justify-center group cursor-pointer"
              title="Close & Return to Home"
            >
              <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-black leading-none">×</span>
            </button>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="w-3.5 h-3.5 rounded-full bg-turquoise hover:opacity-80 transition-opacity flex items-center justify-center group cursor-pointer"
              title="Minimize"
            >
              <span className="opacity-0 group-hover:opacity-100 text-[9px] font-bold text-black leading-none">-</span>
            </button>
            <span
              className="w-3.5 h-3.5 rounded-full bg-slate-700 cursor-not-allowed opacity-50"
              title="Fullscreen disabled"
            ></span>
          </div>

          <div className="text-xs text-slate-400 font-bold tracking-wider truncate px-2">
            {title}
          </div>

          <div className="text-[10px] text-turquoise/70 bg-purple/20 px-2 py-0.5 rounded border border-purple/40">
            DRAG_WIN
          </div>
        </div>

        {/* Window Body Content */}
        {!isMinimized && (
          <div className="p-6 space-y-4">
            {command && (
              <div className="text-xs text-pink flex items-center space-x-2 border-b border-purple/20 pb-2">
                <span>$</span>
                <span>{command}</span>
              </div>
            )}
            <div>{children}</div>
          </div>
        )}
      </div>
    </div>
  );
}