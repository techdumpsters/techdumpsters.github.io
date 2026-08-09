import { useState, useEffect } from 'react';

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const commands = [
    'system.init()',
    'load_module("edge-ai")',
    'connect --target "techdumpsters"'
  ];

  useEffect(() => {
    const currentCommand = commands[textIndex];
    let timer;

    if (!isDeleting && displayText !== currentCommand) {
      timer = setTimeout(() => {
        setDisplayText(currentCommand.slice(0, displayText.length + 1));
      }, 80);
    } else if (isDeleting && displayText !== '') {
      timer = setTimeout(() => {
        setDisplayText(currentCommand.slice(0, displayText.length - 1));
      }, 40);
    } else if (!isDeleting && displayText === currentCommand) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % commands.length);
      }, 500);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex]);

  // Source - https://stackoverflow.com/a/10211214
// Posted by Mark Walters, modified by community. See post 'Timeline' for change history
// Retrieved 2026-08-09, License - CC BY-SA 4.0

    var currentdate = new Date(); 
    var datetime = "Last Sync: " + currentdate.getDate() + "/"
                + (currentdate.getMonth()+1)  + "/" 
                + currentdate.getFullYear() + " @ "  
                + currentdate.getHours() + ":"  
                + currentdate.getMinutes() + ":" 
                + currentdate.getSeconds();


  return (
    <section className="min-h-[calc(100vh-80px)] flex items-center justify-center px-2 py-12">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-white">
            Looking for Tech Dumps? <br/><span className="text-pink">HERE IT IS</span>
          </h1>
          <p className="text-slate-300 text-lg">
            Hardware Engineering, Embedded Intelligence, & Systems Development.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 bg-pink hover:bg-purple text-white font-semibold rounded-lg shadow-lg hover:shadow-pink/30 transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-turquoise border border-turquoise/30 font-semibold rounded-lg transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="w-full bg-slate-950 border border-purple/50 rounded-xl overflow-hidden shadow-2xl shadow-purple/20">
            
            <div className="bg-slate-900/90 px-4 py-3 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-pink inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-turquoise inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-blue inline-block"></span>
              </div>
              <div className="text-xs text-slate-400 font-mono tracking-wider">
                bash - techdumpsters@sys: ~
              </div>
              <div className="w-12"></div>
            </div>

            <div className="p-6 font-mono text-sm sm:text-base space-y-4 min-h-[280px] flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-slate-500">
                  {datetime}
                </p>
                <p className="text-turquoise">
                  [sys] Core modules loaded successfully.
                </p>
                
                <div className="flex items-center space-x-2 pt-2">
                  <span className="text-pink font-bold">techdumpsters@kernel:~$</span>
                  <span className="text-white font-semibold">{displayText}</span>
                  <span className="w-2.5 h-5 bg-turquoise animate-pulse inline-block"></span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}