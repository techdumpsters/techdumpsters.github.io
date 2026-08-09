import { useState, useEffect } from 'react';
import CRTContainer from './components/CRTContainer';
import Navbar from './components/Navbar';
import ModuleRenderer from './components/ModuleRenderer';
import { menuItems, moduleData } from './data/Modules';
import { getLatestCommitDate } from './utils/getLatestUpdate';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('Syncing...');

  const words = ['TECHRETRO', 'TECHDUMPING', 'TECHDUMPSTERS'];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      const currentIndex = menuItems.findIndex((item) => item.id === activeTab);

      if (['0', '1', '2', '3', '4'].includes(e.key)) {
        const keyIndexMap = { '0': 0, '1': 1, '2': 2, '3': 3, '4': 4 };
        const targetIndex = keyIndexMap[e.key];
        if (menuItems[targetIndex]) {
          handleTabChange(menuItems[targetIndex].id);
        }
      } else if (e.key === 'ArrowRight') {
        const nextIndex = (currentIndex + 1) % menuItems.length;
        handleTabChange(menuItems[nextIndex].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIndex = (currentIndex - 1 + menuItems.length) % menuItems.length;
        handleTabChange(menuItems[prevIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab]);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timer;

    if (!isDeleting && displayText !== currentWord) {
      timer = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }, 100);
    } else if (isDeleting && displayText !== '') {
      timer = setTimeout(() => {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      }, 50);
    } else if (!isDeleting && displayText === currentWord) {
      if (wordIndex < words.length - 1) {
        timer = setTimeout(() => setIsDeleting(true), 1200);
      }
    } else if (isDeleting && displayText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => prev + 1);
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  useEffect(() => {
    getLatestCommitDate('techdumpsters', 'techdumpsters.github.io').then((date) => {
      if (date) {
        setLastUpdated(date);
      } else {
        setLastUpdated('OFFLINE');
      }
    });
  }, []);

  return (
    <CRTContainer>
      <div className="min-h-[calc(100vh-3rem)] flex flex-col justify-between p-2 sm:p-6 font-mono">
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={handleTabChange} 
          menuItems={menuItems} 
        />

        <main className="my-6 flex-1 flex flex-col justify-center overflow-y-auto lg:overflow-hidden">
          <div key={activeTab} className="animate-tab-change">
            <ModuleRenderer 
              data={moduleData[activeTab]} 
              onCloseWindow={() => setActiveTab('home')} 
            />
          </div>
        </main>

        <footer className="pt-4 border-t border-purple/40">
          <div className="space-y-1 text-left font-mono">
            <div className="flex items-center space-x-4">
              <p className="text-sm sm:text-base text-violet font-semibold tracking-wider">
                WELCOME TO
              </p>
              <span className="text-[10px] text-slate-500 hidden sm:inline">
                [NAV: 0-4 or ←/→ ARROWS]
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-turquoise">
                {displayText}
              </h1>
              <span className="w-2.5 h-6 sm:w-4 sm:h-12 bg-pink animate-pulse inline-block"></span>
            </div>
          </div>
        </footer>

        <footer className="pt-4 border-t border-purple/40">
          <div className="flex justify-between items-center text-xs text-slate-500 font-mono mb-2">
            <span>SYS_LAST_SYNC: <span className="text-turquoise">{lastUpdated}</span></span>
            <span>BRANCH: main</span>
          </div>
        </footer>
      </div>
    </CRTContainer>
  );
}