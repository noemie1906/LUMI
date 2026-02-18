import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile, AppState, EmotionStatus } from './types';
import { COLORS, ICONS, Logo } from './constants';
import Onboarding from './screens/Onboarding';
import Dashboard from './screens/Dashboard';
import History from './screens/History';
import SmartProfile from './screens/SmartProfile';
import Regulation from './screens/Regulation';
import Settings from './screens/Settings';
import ParentMode from './screens/ParentMode';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'profile' | 'regulation' | 'settings' | 'parent'>('home');
  const [appState, setAppState] = useState<AppState>({
    currentStress: 30,
    currentHR: 72,
    status: 'calme',
    isSimulatingNoise: false,
    isRegulating: false,
    learningProgress: 0,
    highContrast: false,
    textSize: 'normal'
  });

  // Simulation engine
  useEffect(() => {
    const timer = setInterval(() => {
      setAppState(prev => {
        let newStress = prev.currentStress;
        let newHR = prev.currentHR;

        if (prev.isSimulatingNoise) {
          newStress = Math.min(100, newStress + 0.8);
          newHR = Math.min(120, newHR + 0.5);
        } else if (prev.isRegulating) {
          newStress = Math.max(10, newStress - 1.2);
          newHR = Math.max(60, newHR - 0.7);
        } else {
          // Normal fluctuation
          newStress += (Math.random() - 0.5) * 0.5;
          newHR += (Math.random() - 0.5) * 0.3;
          // Slowly drift back to base if no external factor
          const target = user?.baseStress || 30;
          newStress += (target - newStress) * 0.05;
        }

        let newStatus: EmotionStatus = 'calme';
        if (newStress > 85) newStatus = 'surcharge';
        else if (newStress > 60) newStatus = 'stress';
        else if (newStress > 40) newStatus = 'concentration';

        return {
          ...prev,
          currentStress: Math.max(0, Math.min(100, newStress)),
          currentHR: Math.max(40, Math.min(180, newHR)),
          status: newStatus
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [user]);

  if (!user) {
    return <Onboarding onComplete={setUser} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard appState={appState} setAppState={setAppState} />;
      case 'history': return <History />;
      case 'profile': return <SmartProfile appState={appState} user={user} />;
      case 'regulation': return <Regulation appState={appState} setAppState={setAppState} />;
      case 'settings': return <Settings appState={appState} setAppState={setAppState} user={user} />;
      case 'parent': return <ParentMode appState={appState} user={user} />;
      default: return <Dashboard appState={appState} setAppState={setAppState} />;
    }
  };

  return (
    <div className={`h-screen flex flex-col bg-[#F8FAFA] overflow-hidden ${appState.highContrast ? 'grayscale contrast-125' : ''}`}>
      {/* Header */}
      <header className="px-6 pt-12 pb-4 flex justify-between items-center bg-white border-b border-gray-100">
        <Logo className="h-6" />
        <div className="flex items-center gap-3">
          {appState.currentStress > 70 && (
            <div className="animate-pulse bg-red-100 p-2 rounded-full">
              <ICONS.Alert className="w-5 h-5 text-red-500" />
            </div>
          )}
          <div className="w-8 h-8 rounded-full bg-[#55B0A522] flex items-center justify-center font-bold text-xs" style={{ color: COLORS.dark }}>
            {user.name.charAt(0)}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto scroll-hide pb-24">
        {renderContent()}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center px-4 py-3 pb-8 safe-area-bottom">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-[#55B0A5]' : 'text-gray-400'}`}>
          <ICONS.Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Accueil</span>
        </button>
        <button onClick={() => setActiveTab('history')} className={`flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-[#55B0A5]' : 'text-gray-400'}`}>
          <ICONS.History className="w-6 h-6" />
          <span className="text-[10px] font-medium">Histoire</span>
        </button>
        <button onClick={() => setActiveTab('regulation')} className={`flex flex-col items-center gap-1 ${activeTab === 'regulation' ? 'text-[#55B0A5]' : 'text-gray-400'}`}>
          <ICONS.Wind className="w-6 h-6" />
          <span className="text-[10px] font-medium">Respirer</span>
        </button>
        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-[#55B0A5]' : 'text-gray-400'}`}>
          <ICONS.Brain className="w-6 h-6" />
          <span className="text-[10px] font-medium">L'IA</span>
        </button>
        <button onClick={() => setActiveTab('settings')} className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-[#55B0A5]' : 'text-gray-400'}`}>
          <ICONS.Settings className="w-6 h-6" />
          <span className="text-[10px] font-medium">Menu</span>
        </button>
      </nav>
    </div>
  );
};

export default App;