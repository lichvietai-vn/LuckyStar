import { useState, useEffect, useMemo } from 'react';
import { Clock, Radio, Bell, Tv, Volume2, VolumeX, Sparkles, AlertCircle } from 'lucide-react';

type RegionType = 'south' | 'north' | 'central';

interface RegionInfo {
  id: RegionType;
  name: string;
  hour: number;
  minute: number;
  timeStr: string;
  prizesCount: number;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export default function LotteryCountdownBar() {
  const [activeRegion, setActiveRegion] = useState<RegionType>('south');
  const [audioAlert, setAudioAlert] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    isDrawTime: false,
    dateStr: '',
  });

  const regions: RegionInfo[] = useMemo(() => [
    {
      id: 'south',
      name: 'Miền Nam',
      hour: 16,
      minute: 15,
      timeStr: '16h15\'',
      prizesCount: 9,
      bgColor: 'from-amber-500/10 to-transparent',
      borderColor: 'border-amber-500/20',
      textColor: 'text-amber-400',
    },
    {
      id: 'central',
      name: 'Miền Trung',
      hour: 17,
      minute: 15,
      timeStr: '17h15\'',
      prizesCount: 9,
      bgColor: 'from-blue-500/10 to-transparent',
      borderColor: 'border-blue-500/20',
      textColor: 'text-blue-400',
    },
    {
      id: 'north',
      name: 'Miền Bắc',
      hour: 18,
      minute: 15,
      timeStr: '18h15\'',
      prizesCount: 8,
      bgColor: 'from-red-500/10 to-transparent',
      borderColor: 'border-red-500/20',
      textColor: 'text-red-400',
    },
  ], []);

  const selectedRegion = useMemo(() => {
    return regions.find((r) => r.id === activeRegion) || regions[0];
  }, [regions, activeRegion]);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      
      // Calculate Vietnamese Date String for display (DD/MM/YYYY)
      const day = now.getDate().toString().padStart(2, '0');
      const month = (now.getMonth() + 1).toString().padStart(2, '0');
      const year = now.getFullYear();
      const formattedDate = `${day}/${month}/${year}`;

      // Target draws time setup
      const target = new Date();
      target.setHours(selectedRegion.hour, selectedRegion.minute, 0, 0);

      let diffMs = target.getTime() - now.getTime();

      // If draw has already passed today, target the same draw time tomorrow
      if (diffMs < 0) {
        // However, if we are in the draw window (e.g. 15 minutes after start), flag it as Live
        const elapsedMinutes = Math.abs(diffMs) / (1000 * 60);
        if (elapsedMinutes <= 30) {
          setTimeRemaining({
            hours: 0,
            minutes: 0,
            seconds: 0,
            isDrawTime: true,
            dateStr: formattedDate,
          });
          return;
        }
        
        target.setDate(target.getDate() + 1);
        diffMs = target.getTime() - now.getTime();
      }

      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
      const seconds = Math.floor((diffMs / 1000) % 60);

      setTimeRemaining({
        hours,
        minutes,
        seconds,
        isDrawTime: false,
        dateStr: formattedDate,
      });
    };

    updateCountdown();
    const intervalId = setInterval(updateCountdown, 1000);
    return () => clearInterval(intervalId);
  }, [selectedRegion]);

  // Triggers alert beep sound
  const playNotifySound = () => {
    if (!audioAlert) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.value = 880; // A5 note
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.15);
    } catch {
      // Ignored if browser blocks audioContext before interaction
    }
  };

  // Format HH:MM:SS format
  const countdownStr = useMemo(() => {
    const hh = timeRemaining.hours.toString().padStart(2, '0');
    const mm = timeRemaining.minutes.toString().padStart(2, '0');
    const ss = timeRemaining.seconds.toString().padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }, [timeRemaining]);

  // Progress Bar percentage calculation (remaining percentage of 24h count down)
  const progressPercent = useMemo(() => {
    if (timeRemaining.isDrawTime) return 100;
    const totalSecondsInDay = 24 * 60 * 60;
    const diffSeconds = timeRemaining.hours * 3600 + timeRemaining.minutes * 60 + timeRemaining.seconds;
    return Math.max(0, Math.min(100, ((totalSecondsInDay - diffSeconds) / totalSecondsInDay) * 100));
  }, [timeRemaining]);

  return (
    <div id="live-lottery-countdown-section" className="bg-stone-900/60 backdrop-blur-md border border-stone-800 rounded-3xl p-5 md:p-6 shadow-xl relative overflow-hidden group">
      
      {/* Decorative premium corner light beam overlay */}
      <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-amber-500/[0.02] rounded-full blur-2xl"></div>

      {/* Control row with title, audio toggler and Radio Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
        
        {/* Descriptive Indicator Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-amber-500">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-stone-250 uppercase tracking-wider flex items-center gap-1.5 font-sans">
              Thời Gian Đếm Ngược Quay Số
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[8px] font-black tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded">
                REAL TIME
              </span>
            </h4>
            <p className="text-[10.5px] text-stone-500">Bám sát lịch phát sóng trực tiếp kết quả của Hội đồng Xổ số Kiến thiết</p>
          </div>
        </div>

        {/* Dynamic region select switcher inspired directly by native design layout */}
        <div className="flex flex-wrap items-center gap-3 bg-stone-950 px-3.5 py-2.5 rounded-2xl border border-stone-850">
          <span className="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest pr-1">
            Chọn miền ưu tiên:
          </span>
          <div className="flex items-center gap-2">
            {(['south', 'north', 'central'] as RegionType[]).map((rId) => {
              const rInfo = regions.find((r) => r.id === rId)!;
              const isSelected = activeRegion === rId;
              return (
                <label
                  key={rId}
                  onClick={() => {
                    setActiveRegion(rId);
                    playNotifySound();
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer border ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-400 font-extrabold shadow-sm'
                      : 'border-transparent text-stone-400 hover:text-stone-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="preferred-region"
                    checked={isSelected}
                    onChange={() => {}}
                    className="sr-only"
                  />
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                      isSelected ? 'border-amber-500 bg-amber-500/20' : 'border-stone-700 bg-stone-900'
                    }`}
                  >
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                  </div>
                  <span>{rInfo.name}</span>
                </label>
              );
            })}
          </div>
        </div>

      </div>

      {/* Main interactive Ticker Output matching user layout requirement */}
      <div className="mt-5 relative">
        <div className="bg-stone-950/90 rounded-2xl border border-stone-850 p-4 font-mono relative overflow-hidden transition-all duration-300">
          
          {/* Subtle timeline track background bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-stone-900">
            <div 
              className="h-full bg-gradient-to-r from-amber-500/30 to-amber-500 transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Blinking Live Ticker message */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-800">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
                <span className="w-2 h-2 rounded-full bg-stone-600 animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-stone-600" />
              </div>
              
              <div className="text-stone-200 text-xs sm:text-sm font-semibold tracking-wide">
                <span>Đang chờ xổ số </span>
                <span className="text-amber-400 font-extrabold">{selectedRegion.name}</span>
                <span> lúc </span>
                <span className="text-stone-150 font-bold">{selectedRegion.timeStr}</span>
                <span>: </span>
                <span className="text-amber-500 font-bold">{timeRemaining.dateStr}</span>
              </div>
            </div>

            {/* Powerful digital-style remaining time */}
            <div className="flex items-center gap-3.5">
              <div className="bg-stone-900/60 px-4 py-2 rounded-xl border border-stone-800 flex items-center gap-2">
                <span className="text-[10px] text-stone-500 uppercase font-black tracking-widest pl-0.5">CÒN</span>
                <span className="text-lg sm:text-xl font-black text-rose-500 text-glow-red tracking-widest">
                  {timeRemaining.isDrawTime ? 'ĐANG QUAY SỐ!' : countdownStr}
                </span>
                {!timeRemaining.isDrawTime && <span className="text-[10px] text-stone-500 uppercase font-bold tracking-wider">NỮA</span>}
              </div>

              {/* Sound toggle support */}
              <button
                onClick={() => setAudioAlert(!audioAlert)}
                className={`py-2 px-2.5 rounded-xl border transition-all duration-300 text-xs ${
                  audioAlert 
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-500 hover:bg-amber-500/20' 
                    : 'bg-stone-900 border-stone-800 text-stone-500 hover:text-stone-400'
                }`}
                title={audioAlert ? "Tắt âm báo click" : "Bật âm báo click"}
              >
                {audioAlert ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>

          </div>

          {/* Prompt banner shown custom live state */}
          {timeRemaining.isDrawTime && (
            <div className="mt-3.5 bg-rose-500/5 border border-rose-500/20 rounded-lg p-2.5 flex items-center gap-2 text-rose-500 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 animate-bounce" />
              <span>Hội đồng đang tiến hành quay số đài {selectedRegion.name}! Hãy mở mục TRỰC TIẾP LIVE để theo dõi tivi tường thuật.</span>
            </div>
          )}
        </div>
      </div>

      {/* Decorative prompt detail label info cards */}
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 items-center justify-start text-[10.5px]">
        <span className="text-stone-500 font-medium">Hành trình hôm nay:</span>
        <div className="flex items-center gap-1.5 text-stone-400">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          <span>Hà Nội (XSMB) quay lúc 18h15</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-400">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          <span>Địa phương Miền Trung quay lúc 17h15</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>TPHCM / Long An / Tiền Giang (XSMN) quay từ 16h15</span>
        </div>
      </div>

    </div>
  );
}
