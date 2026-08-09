import { useState } from 'react';

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: "sam-ecg",
      title: "Sam - Cardiac ECG Monitor",
      category: "Bio-Instrumentation & DSP",
      tech: ["C++", "ESP32", "Python DSP", "FFT"],
      desc: "Sistem monitoring ECG medis real-time dengan filter digital pemilah noise dan akuisisi data ADC presisi tinggi.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com"
    },
    {
      id: "zeus-ai",
      title: "ZEUS - Waste Classification",
      category: "Edge AI & Computer Vision",
      tech: ["YOLO", "OpenCV", "Raspberry Pi", "Python"],
      desc: "Smart trash bin otomatis yang menggunakan model YOLO untuk klasifikasi sampah organik/anorganik secara lokal.",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com"
    },
    {
      id: "tmote-shortcut",
      title: "Krita Hardware Shortcut",
      category: "Embedded Systems & HID",
      tech: ["Embedded C", "Custom PCB", "USB HID"],
      desc: "Perangkat macro pad fisik kustom untuk optimasi shortcut dan alur kerja pembuatan karya digital di software Krita.",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com"
    },
    {
      id: "smart-chair",
      title: "IoT Posture Smart Chair",
      category: "IoT & Automation",
      tech: ["ESP32", "Ultrasonic", "Blynk", "Servo"],
      desc: "Sistem penyesuaian posisi duduk otomatis menggunakan sensor berat dan jarak untuk koreksi postur tubuh pengguna.",
      image: "https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com"
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto font-mono select-none">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-bold text-turquoise tracking-tight">
          / PROJECT_DUMPS
        </h2>
        <div className="flex space-x-2">
          <button 
            onClick={handlePrev}
            className="w-10 h-10 bg-blue hover:bg-purple text-turquoise hover:text-white rounded-lg flex items-center justify-center transition-colors font-bold"
          >
            ◄
          </button>
          <button 
            onClick={handleNext}
            className="w-10 h-10 bg-blue hover:bg-purple text-turquoise hover:text-white rounded-lg flex items-center justify-center transition-colors font-bold"
          >
            ►
          </button>
        </div>
      </div>

      <div className="relative h-90 sm:h-200 flex items-center justify-center overflow-hidden">
        {projects.map((proj, idx) => {
          let position = "hidden";
          
          if (idx === currentIndex) {
            position = "active";
          } else if (idx === (currentIndex - 1 + projects.length) % projects.length) {
            position = "left";
          } else if (idx === (currentIndex + 1) % projects.length) {
            position = "right";
          }

          if (position === "hidden") return null;

          return (
            <div
              key={proj.id}
              onClick={() => {
                if (position === "active") {
                  window.open(proj.link, "_blank");
                } else if (position === "left") {
                  handlePrev();
                } else if (position === "right") {
                  handleNext();
                }
              }}
              className={`absolute transition-all duration-500 ease-out cursor-pointer rounded-2xl overflow-hidden bg-slate-950 shadow-2xl ${
                position === "active"
                  ? "w-[85%] sm:w-125 h-100 sm:h-95 z-30 opacity-100 scale-100 shadow-turquoise/20"
                  : position === "left"
                  ? "w-[65%] sm:w-125 h-80 sm:h-95 z-10 opacity-40 scale-95 -translate-x-[60%] sm:-translate-x-[75%]"
                  : "w-[65%] sm:w-125 h-80 sm:h-95 z-10 opacity-40 scale-95 translate-x-[60%] sm:translate-x-[75%]"
              }`}
            >
              <img 
                src={proj.image} 
                alt={proj.title} 
                className="w-full h-full object-cover pointer-events-none"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 flex flex-col justify-end">
                <span className="text-xs font-bold text-turquoise tracking-wider uppercase mb-1">
                  {proj.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {proj.title}
                </h3>
                {position === "active" && (
                  <div className="flex items-center space-x-2 text-xs text-pink font-bold">
                    <span>EXECUTE_LINK</span>
                    <span>↗</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}