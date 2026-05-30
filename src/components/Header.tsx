import { useState, useEffect } from 'react';
import { Star, Flame, Calendar, Award, Compass, Volume2, VolumeX, Database } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  audioEnabled: boolean;
  setAudioEnabled: (enabled: boolean) => void;
}

export default function Header({ activeTab, setActiveTab, audioEnabled, setAudioEnabled }: HeaderProps) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    // Current local time representation
    const updateTime = () => {
      const date = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Ho_Chi_Minh'
      };
      setTimeStr(new Intl.DateTimeFormat('vi-VN', options).format(date));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { id: 'results', label: 'Kết Quả', icon: Award },
    { id: 'live', label: 'Trực Tiếp', icon: Flame },
    { id: 'checker', label: 'Dò Vé Số VIP', icon: Star },
    { id: 'ai-predictor', label: 'Dự Đoán AI', icon: Compass },
    { id: 'stats', label: 'Thống Kê Vàng', icon: Calendar },
    { id: 'admin', label: 'Quản Trị', icon: Database },
  ];

  return (
    <header className="sticky top-0 z-50 bg-stone-950 border-b border-amber-500/20 shadow-lg shadow-amber-500/5 backdrop-blur-md">
      {/* Dynamic Top Marquee/Banner */}
      <div className="bg-gradient-to-r from-amber-600/30 via-neutral-900 to-amber-600/30 text-amber-100 text-xs py-1.5 px-4 text-center font-mono border-b border-amber-500/10 flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2 animate-pulse mx-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
          <span>TẤT CẢ ĐÀI MIỀN NAM HÔM NAY ĐÃ SẴN SÀNG QUAY THƯỞNG - TRỰC TIẾP LÚC 16:15</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('results')}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-full blur-sm opacity-60 animate-pulse"></div>
              <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-stone-900 border border-amber-500">
                <span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">LS</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-extrabold font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-100 uppercase">
                LuckyStar
              </h1>
              <p className="text-[10px] font-mono tracking-widest text-amber-500 uppercase">Premium Lottery Portal</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 relative group overflow-hidden ${
                    isActive 
                      ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30' 
                      : 'text-stone-400 hover:text-amber-100 hover:bg-stone-900/60'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-stone-500 group-hover:text-amber-400'} transition-colors`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Soundtrack controls and local timestamp */}
          <div className="flex items-center gap-3">
            {/* Dynamic Clock Indicator */}
            <div className="hidden lg:block text-right font-mono pr-2 border-r border-stone-800">
              <div className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider">Thời gian hệ thống</div>
              <div className="text-xs text-amber-400">{timeStr || 'Đang cập nhật...'}</div>
            </div>

            {/* Toggle Ambient Sound FX */}
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className={`p-2.5 rounded-full border transition-all duration-300 ${
                audioEnabled 
                  ? 'bg-amber-500/15 border-amber-500/30 text-amber-400 shadow-md shadow-amber-500/10' 
                  : 'bg-stone-900/80 border-stone-800 text-stone-500 hover:text-stone-300'
              }`}
              title={audioEnabled ? "Tắt âm thanh thông báo" : "Bật âm thanh trực tiếp"}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
