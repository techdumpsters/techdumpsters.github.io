import { useState, useRef, useEffect } from 'react';

export default function About() {
  const [activeTab, setActiveTab] = useState('what-is-it');
  
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const [position, setPosition] = useState({ x: 10, y: 10 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  const [modalPosition, setModalPosition] = useState({ x: 20, y: 20 });
  const [isDraggingModal, setIsDraggingModal] = useState(false);
  const dragModalRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState(null);

  const defaultImage = "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80";
  const [previewImage, setPreviewImage] = useState(defaultImage);

  const projectDumps = [
    {
      id: "rc-robot",
      title: "RC ROBOT CAR",
      status: "VERIFIED",
      tech: "C++, ESP32, L298N, FreeRTOS",
      desc: "Proyek mobil robot kendali jarak jauh (RC) menggunakan ESP32 sebagai otak utama dan driver motor L298N. Mengimplementasikan FreeRTOS untuk manajemen tugas yang efisien antara komunikasi Wi-Fi/Bluetooth, pembacaan sensor, dan kontrol motor secara real-time.",
      image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "yolo-waste",
      title: "Waste Classification Edge AI",
      status: "IN_DEV",
      tech: "YOLO, OpenCV, Edge Impulse",
      desc: "Klasifikasi sampah otomatis di tingkat edge berbasis kamera dengan model YOLO yang dioptimasi untuk arsitektur mikrokontroler.",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "hw-shortcut",
      title: "Hardware Shortcut Device",
      status: "STABLE",
      tech: "Embedded C, Custom PCB",
      desc: "Makro pad kustom berbasis kontroler USB HID terdedikasi untuk efisiensi alur kerja pembuatan karya digital dan desain.",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeTab !== 'project-dumps' || activeModalProject) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const nextIndex = (prev + 1) % projectDumps.length;
          setPreviewImage(projectDumps[nextIndex].image);
          return nextIndex;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const prevIndex = (prev - 1 + projectDumps.length) % projectDumps.length;
          setPreviewImage(projectDumps[prevIndex].image);
          return prevIndex;
        });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        openProjectModal(projectDumps[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, selectedIndex, activeModalProject, projectDumps]);

    function openProjectModal(project) {
        setModalPosition({ x: 20, y: 20 });
        setActiveModalProject(project);

        if (project.image) {
            setPreviewImage(project.image);
        }
    }

  const handleStart = (clientX, clientY) => {
    setIsDragging(true);
    dragRef.current = {
      startX: clientX,
      startY: clientY,
      initialX: position.x,
      initialY: position.y
    };
  };

  const handleStartModal = (e, clientX, clientY) => {
    e.stopPropagation(); 
    setIsDraggingModal(true);
    dragModalRef.current = {
      startX: clientX,
      startY: clientY,
      initialX: modalPosition.x,
      initialY: modalPosition.y
    };
  };

  const handleMove = (clientX, clientY) => {
    if (isDragging) {
      const dx = clientX - dragRef.current.startX;
      const dy = clientY - dragRef.current.startY;
      setPosition({
        x: dragRef.current.initialX + dx,
        y: dragRef.current.initialY + dy
      });
    } else if (isDraggingModal) {
      const dx = clientX - dragModalRef.current.startX;
      const dy = clientY - dragModalRef.current.startY;
      setModalPosition({
        x: dragModalRef.current.initialX + dx,
        y: dragModalRef.current.initialY + dy
      });
    }
  };

  const handleEnd = () => {
    setIsDragging(false);
    setIsDraggingModal(false);
  };

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className={`py-16 px-4 max-w-6xl mx-auto relative select-none transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-90 translate-y-12'
      }`}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseUp={handleEnd}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleEnd}
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <div className="lg:col-span-8 bg-slate-950 rounded-xl overflow-hidden shadow-2xl shadow-purple/20">
          
          <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-pink inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-turquoise inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-blue inline-block"></span>
            </div>
            <div className="text-xs text-slate-500 font-mono">bash terminal</div>
          </div>

          <div className="flex bg-slate-900/60 border-b border-slate-800 font-mono text-sm overflow-x-auto">
            <button
              onClick={() => {
                setActiveTab('what-is-it');
                setPreviewImage(defaultImage);
              }}
              className={`px-5 py-2.5 flex items-center space-x-2 border-r border-slate-800 transition-colors ${
                activeTab === 'what-is-it'
                  ? 'bg-slate-950 text-turquoise border-t-2 border-t-turquoise'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <span>1. what_is_it.md</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('project-dumps');
                setPreviewImage(projectDumps[selectedIndex].image);
              }}
              className={`px-5 py-2.5 flex items-center space-x-2 border-r border-slate-800 transition-colors ${
                activeTab === 'project-dumps'
                  ? 'bg-slate-950 text-pink border-t-2 border-t-pink'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <span>2. project_dumps.sh</span>
            </button>
          </div>

          <div className="p-6 font-mono min-h-80 text-slate-300 text-sm sm:text-base leading-relaxed">
            {activeTab === 'what-is-it' && (
              <div className="space-y-4">
                <div className="text-xs text-slate-500">$ cat /etc/identity.conf</div>
                <p>
                  <span className="text-turquoise font-bold">Tech Dumpsters</span> adalah tempat dokumentasi dan eksperimen teknis. Berfokus pada sistem tertanam (embedded systems), pemrosesan sinyal digital, dan integrasi hardware dengan kecerdasan buatan di tingkat lokal (Edge AI).
                </p>
                <p>
                  Prinsip kerja yang digunakan berpusat pada optimasi hardware, akses kontrol langsung via Linux kernel, dan efisiensi sistem sebelum melakukan penggantian perangkat.
                </p>
              </div>
            )}

            {activeTab === 'project-dumps' && (
              <div className="space-y-4">
                <div className="text-xs text-slate-500 flex justify-between items-center">
                  <span>$ ./select_project.sh</span>
                  <span className="text-[10px] bg-slate-900 px-2 py-1 rounded text-slate-400">
                    Use KEYBOARD UP/DOWN & ENTER
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  {projectDumps.map((proj, idx) => {
                    const isSelected = selectedIndex === idx;
                    return (
                      <div 
                        key={proj.id}
                        onClick={() => {
                          setSelectedIndex(idx);
                          openProjectModal(proj);
                        }}
                        onMouseEnter={() => setPreviewImage(proj.image)}
                        className={`p-3 rounded transition-all cursor-pointer flex items-center justify-between ${
                          isSelected 
                            ? 'bg-purple/30 text-white shadow-lg shadow-turquoise/10 translate-x-1' 
                            : 'bg-slate-900/50 text-slate-400 hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className={`font-bold text-lg ${isSelected ? 'text-turquoise animate-pulse' : 'text-slate-600'}`}>
                            {isSelected ? '>' : ' '}
                          </span>
                          <div className={`font-semibold ${isSelected ? 'text-turquoise' : 'text-slate-200'}`}>
                            {proj.title}
                          </div>
                        </div>

                        <span className={`text-xs px-2.5 py-1 rounded font-bold ${
                          proj.status === 'VERIFIED' ? 'bg-turquoise/20 text-turquoise' :
                          proj.status === 'STABLE' ? 'bg-blue/20 text-blue' :
                          'bg-pink/20 text-pink'
                        }`}>
                          [{proj.status}]
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                  <div className="text-xs text-slate-500">
                    Navigasi: <span className="text-pink">↑ / ↓</span> Ubah | <span className="text-pink">Enter</span> Buka Details
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {
                        const newIdx = (selectedIndex - 1 + projectDumps.length) % projectDumps.length;
                        setSelectedIndex(newIdx);
                        setPreviewImage(projectDumps[newIdx].image);
                      }}
                      className="px-3 py-1 bg-slate-900 rounded text-xs text-turquoise hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      ▲ UP
                    </button>
                    <button 
                      onClick={() => {
                        const newIdx = (selectedIndex + 1) % projectDumps.length;
                        setSelectedIndex(newIdx);
                        setPreviewImage(projectDumps[newIdx].image);
                      }}
                      className="px-3 py-1 bg-slate-900 rounded text-xs text-turquoise hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      ▼ DOWN
                    </button>
                    <button 
                      onClick={() => openProjectModal(projectDumps[selectedIndex])}
                      className="px-3 py-1 bg-pink text-white rounded text-xs font-bold hover:bg-violet transition-colors"
                    >
                      EXECUTE
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        <div 
          style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
          className="lg:col-span-4 w-full max-w-sm bg-slate-900 rounded-lg overflow-hidden shadow-2xl cursor-move z-20 touch-none"
        >
          <div 
            onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
            onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
            className="bg-slate-800 px-3 py-2 flex items-center justify-between border-b border-slate-700 active:bg-slate-700 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-300 font-mono font-semibold">feh - image_preview.png</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono bg-slate-900 px-1.5 py-0.5 rounded">
              DRAG ME
            </div>
          </div>

          <div className="p-2 bg-slate-950">
            <div className="relative aspect-video w-full bg-slate-900 rounded overflow-hidden flex items-center justify-center">
              <img 
                src={previewImage} 
                alt="System Architecture" 
                className="w-full h-full object-cover pointer-events-none transition-all duration-300"
              />
            </div>
            <div className="mt-2 px-1 text-center font-mono text-xs text-slate-400">
              {activeTab === 'project-dumps' ? `[IMG] ${projectDumps[selectedIndex].title}` : '[IMG_001] Circuit & DSP Signal Test'}
            </div>
          </div>
        </div>

      </div>

      {activeModalProject && (
        <div className="absolute inset-0 z-50 pointer-events-none">
          <div 
            style={{ transform: `translate3d(${modalPosition.x}px, ${modalPosition.y}px, 0)` }}
            className="w-full max-w-lg bg-slate-900 rounded-lg overflow-hidden shadow-2xl cursor-move z-50 font-mono pointer-events-auto touch-none"
          >
            <div 
              onMouseDown={(e) => handleStartModal(e, e.clientX, e.clientY)}
              onTouchStart={(e) => handleStartModal(e, e.touches[0].clientX, e.touches[0].clientY)}
              className="bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-700 active:bg-slate-700 transition-colors"
            >
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-pink inline-block cursor-pointer" onClick={() => setActiveModalProject(null)}></span>
                <span className="w-3 h-3 rounded-full bg-turquoise inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-blue inline-block"></span>
              </div>
              <div className="text-xs text-turquoise font-bold">
                man ./{activeModalProject.id}.sh
              </div>
              <div className="text-[10px] text-slate-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded">
                DRAG ME
              </div>
            </div>

            <div className="p-6 space-y-4 bg-slate-950">
              <div className="border-b border-slate-800 pb-3">
                <div className="text-xl font-bold text-white">
                  {activeModalProject.title}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500 mb-1">TECH_STACK:</div>
                <div className="text-xs font-semibold text-turquoise bg-slate-900 px-3 py-2 rounded">
                  {activeModalProject.tech}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500 mb-1">DESCRIPTION:</div>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-900 p-3 rounded">
                  {activeModalProject.desc}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2 bg-pink hover:bg-violet text-white font-bold rounded text-xs transition-colors"
                >
                  CLOSE_WINDOW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}