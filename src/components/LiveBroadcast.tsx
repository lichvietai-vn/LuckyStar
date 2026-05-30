import { useState, useEffect, useRef, useMemo } from 'react';
import { Play, RotateCcw, Volume2, Trophy, Disc, Radio, CheckCircle, Lock, Unlock, HelpCircle, Activity } from 'lucide-react';
import { mockLotteryDraws } from '../data/mockLottery';

interface LiveBroadcastProps {
  audioEnabled: boolean;
  showToast: (msg: string) => void;
}

export default function LiveBroadcast({ audioEnabled, showToast }: LiveBroadcastProps) {
  const provinces = useMemo(() => {
    const list = mockLotteryDraws.map((d) => d.province);
    return Array.from(new Set(list));
  }, []);

  const [selectedProvince, setSelectedProvince] = useState(provinces[0] || 'TP. Hồ Chí Minh');
  const [isDrawing, setIsDrawing] = useState(false);
  const [activePrizeKey, setActivePrizeKey] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(audioEnabled);
  const [simulationMode, setSimulationMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  const vnTime = useMemo(() => {
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const parts = formatter.formatToParts(currentTime);
      const hourVal = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
      const minVal = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);
      const secVal = parseInt(parts.find(p => p.type === 'second')?.value || '0', 10);
      return { 
        hour: hourVal, 
        minute: minVal, 
        second: secVal, 
        formatted: `${hourVal.toString().padStart(2, '0')}:${minVal.toString().padStart(2, '0')}:${secVal.toString().padStart(2, '0')}` 
      };
    } catch {
      return { 
        hour: currentTime.getHours(), 
        minute: currentTime.getMinutes(), 
        second: currentTime.getSeconds(), 
        formatted: currentTime.toLocaleTimeString() 
      };
    }
  }, [currentTime]);

  const getProvinceRegion = (provinceName: string): 'south' | 'central' | 'north' => {
    const matched = mockLotteryDraws.find(d => d.province === provinceName);
    if (matched?.region) return matched.region;
    const lower = provinceName.toLowerCase();
    if (lower.includes('miền bắc') || lower.includes('hà nội') || lower.includes('nam định')) return 'north';
    if (lower.includes('đà nẵng') || lower.includes('khánh hòa')) return 'central';
    return 'south';
  };

  const provinceRegion = useMemo(() => getProvinceRegion(selectedProvince), [selectedProvince]);

  const targetHour = useMemo(() => {
    if (provinceRegion === 'south') return 16;
    if (provinceRegion === 'central') return 17;
    return 18;
  }, [provinceRegion]);

  const targetMinute = 15;

  const isOfficialDrawTime = useMemo(() => {
    if (vnTime.hour === targetHour) {
      return vnTime.minute >= targetMinute; // Draws run until final prize (approx 45mins)
    }
    return false;
  }, [vnTime.hour, vnTime.minute, targetHour]);

  const isButtonUnlocked = isOfficialDrawTime || simulationMode;

  // States representing current drawn prizes step-by-step
  const [drawnPrizes, setDrawnPrizes] = useState<Record<string, string[]>>({
    eighth: [],
    seventh: [],
    sixth: [],
    fifth: [],
    fourth: [],
    third: [],
    second: [],
    first: [],
    special: []
  });

  // Current ball numbers being rolled
  const [rollingValue, setRollingValue] = useState('0');
  const [isRolling, setIsRolling] = useState(false);
  const rollIntervalRef = useRef<number | null>(null);
  const cancelDrawRef = useRef(false);

  useEffect(() => {
    setSoundEnabled(audioEnabled);
  }, [audioEnabled]);

  // Audio Synth triggers using standard Web Audio API
  const playBeep = (freq: number, type: 'sine' | 'square' | 'triangle' = 'triangle', duration = 0.12) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Web Audio was not allowed or initialized: ', e);
    }
  };

  const playPrizeSuccessFx = () => {
    playBeep(440, 'triangle', 0.15);
    setTimeout(() => playBeep(554.37, 'triangle', 0.15), 100);
    setTimeout(() => playBeep(659.25, 'triangle', 0.3), 200);
  };

  const playSpecialPrizeFx = () => {
    let delay = 0;
    const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25, 523.25];
    notes.forEach((note) => {
      setTimeout(() => playBeep(note, 'sine', 0.25), delay);
      delay += 120;
    });
  };

  // Automated step-by-step drawing sequence
  const startDrawSequence = async () => {
    if (isDrawing) return;
    setIsDrawing(true);
    cancelDrawRef.current = false;
    setDrawnPrizes({
      eighth: [],
      seventh: [],
      sixth: [],
      fifth: [],
      fourth: [],
      third: [],
      second: [],
      first: [],
      special: []
    });

    const targetDraw = mockLotteryDraws.find(
      (d) => d.province === selectedProvince && d.date === '2026-05-30'
    ) || mockLotteryDraws[0];

    const drawingSteps = [
      { key: 'eighth', label: 'Giải Tám (2 chữ số)', prizeList: targetDraw.prizes.eighth, delayBefore: 1600 },
      { key: 'seventh', label: 'Giải Bảy (3 chữ số)', prizeList: targetDraw.prizes.seventh, delayBefore: 1800 },
      { key: 'sixth', label: 'Giải Sáu (4 chữ số - Lượt 1)', prizeList: [targetDraw.prizes.sixth[0]], delayBefore: 2000, append: 'sixth' },
      { key: 'sixth', label: 'Giải Sáu (4 chữ số - Lượt 2)', prizeList: [targetDraw.prizes.sixth[1]], delayBefore: 1800, append: 'sixth' },
      { key: 'sixth', label: 'Giải Sáu (4 chữ số - Lượt 3)', prizeList: [targetDraw.prizes.sixth[2]], delayBefore: 1800, append: 'sixth' },
      { key: 'fifth', label: 'Giải Năm (4 chữ số)', prizeList: targetDraw.prizes.fifth, delayBefore: 1800 },
      // Giải tư có 7 giải
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 1)', prizeList: [targetDraw.prizes.fourth[0]], delayBefore: 2000, append: 'fourth' },
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 2)', prizeList: [targetDraw.prizes.fourth[1]], delayBefore: 1800, append: 'fourth' },
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 3)', prizeList: [targetDraw.prizes.fourth[2]], delayBefore: 1600, append: 'fourth' },
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 4)', prizeList: [targetDraw.prizes.fourth[3]], delayBefore: 1600, append: 'fourth' },
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 5)', prizeList: [targetDraw.prizes.fourth[4]], delayBefore: 1600, append: 'fourth' },
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 6)', prizeList: [targetDraw.prizes.fourth[5]], delayBefore: 1600, append: 'fourth' },
      { key: 'fourth', label: 'Giải Tư (5 chữ số - Lượt 7)', prizeList: [targetDraw.prizes.fourth[6]], delayBefore: 1600, append: 'fourth' },
      { key: 'third', label: 'Giải Ba (5 chữ số - Lượt 1)', prizeList: [targetDraw.prizes.third[0]], delayBefore: 2200, append: 'third' },
      { key: 'third', label: 'Giải Ba (5 chữ số - Lượt 2)', prizeList: [targetDraw.prizes.third[1]], delayBefore: 1800, append: 'third' },
      { key: 'second', label: 'Giải Nhì (5 chữ số)', prizeList: targetDraw.prizes.second, delayBefore: 2200 },
      { key: 'first', label: 'Giải Nhất (5 chữ số)', prizeList: targetDraw.prizes.first, delayBefore: 2500 },
      { key: 'special', label: 'GIẢI ĐẶC BIỆT CỰC ĐẠI (6 chữ số)', prizeList: targetDraw.prizes.special, delayBefore: 3500 }
    ];

    showToast(`Bắt đầu tường thuật xổ số trực tiếp đài ${selectedProvince}!`);

    for (let i = 0; i < drawingSteps.length; i++) {
      if (cancelDrawRef.current) break;
      const step = drawingSteps[i];
      setActivePrizeKey(step.append || step.key);

      // Start rolling animations
      setIsRolling(true);
      const targetNumber = step.prizeList[0] || '0000';
      const digitCount = targetNumber.length;
      
      const startTime = Date.now();
      const totalDuration = step.delayBefore;
      
      await new Promise<void>((resolve) => {
        let rolledCount = 0;
        const intervalId = window.setInterval(() => {
          if (cancelDrawRef.current) {
            clearInterval(intervalId);
            resolve();
            return;
          }
          rolledCount++;
          const elapsed = Date.now() - startTime;
          
          const currentArr: string[] = [];
          for (let d = 0; d < digitCount; d++) {
            // Stagger reveal: each digit stops progressively
            const stopTime = (d + 1) * (totalDuration / (digitCount + 0.5));
            if (elapsed >= stopTime) {
              currentArr.push(targetNumber[d]);
            } else {
              currentArr.push(Math.floor(Math.random() * 10).toString());
            }
          }
          
          setRollingValue(currentArr.join(''));
          playBeep(240 + (rolledCount % 8) * 12, 'triangle', 0.04);
          
          if (elapsed >= totalDuration) {
            clearInterval(intervalId);
            setRollingValue(targetNumber);
            resolve();
          }
        }, 65);
        
        rollIntervalRef.current = intervalId;
      });

      setIsRolling(false);
      if (cancelDrawRef.current) break;

      // Save drawn numbers
      setDrawnPrizes((prev) => {
        const keyToUpdate = step.append || step.key;
        const currentList = prev[keyToUpdate] || [];
        return {
          ...prev,
          [keyToUpdate]: step.append ? [...currentList, ...step.prizeList] : step.prizeList
        };
      });

      // Sound notification per prize tier
      if (step.key === 'special') {
        playSpecialPrizeFx();
      } else {
        playPrizeSuccessFx();
      }
    }

    setIsDrawing(false);
    setActivePrizeKey(null);
    if (!cancelDrawRef.current) {
      showToast(`Kết thúc phiên truyền hình trực tiếp đài ${selectedProvince}!`);
    }
  };

  const resetDrawn = () => {
    cancelDrawRef.current = true;
    if (rollIntervalRef.current) {
      clearInterval(rollIntervalRef.current);
    }
    setDrawnPrizes({
      eighth: [],
      seventh: [],
      sixth: [],
      fifth: [],
      fourth: [],
      third: [],
      second: [],
      first: [],
      special: []
    });
    setRollingValue('0');
    setIsDrawing(false);
    setIsRolling(false);
    setActivePrizeKey(null);
  };

  return (
    <div id="live" className="max-w-5xl mx-auto bg-stone-900 border border-amber-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      
      {/* Decorative premium glows */}
      <div className="absolute top-0 left-0 bg-amber-500/5 w-60 h-60 rounded-full blur-2xl"></div>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-stone-800 pb-5 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 animate-pulse">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-stone-100 font-extrabold uppercase tracking-wide text-sm flex items-center gap-2">
              TRUYỀN HÌNH TRỰC TIẾP TRƯỜNG QUAY SỐ HOÀNG GIA
            </h3>
            <p className="text-xs text-stone-500">Kênh phát sóng độc quyền kết quả Xổ Số Miền Nam chuẩn cơm mẹ nấu</p>
          </div>
        </div>

        {/* Selection interface */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-stone-400 font-bold uppercase tracking-wider font-mono">Đài phát:</label>
          <select
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
            disabled={isDrawing}
            className="bg-stone-950 border border-stone-800 text-amber-400 text-xs rounded-lg px-3 py-1.5 focus:border-amber-500 focus:outline-none transition-all font-semibold"
          >
            {provinces.map((prov) => (
              <option key={prov} value={prov}>{prov}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left drum simulator block */}
        <div className="lg:col-span-5 bg-stone-950 border border-stone-800 rounded-xl p-6 flex flex-col justify-between min-h-[360px] relative">
          
          <div className="space-y-4">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-500/5 text-amber-500 border border-amber-500/10 text-[10px] font-mono tracking-widest uppercase font-bold">
                Hệ Thống Lồng Quay Số Tự Động
              </span>
            </div>

            {/* Bouncing dynamic visual balls list simulation */}
            <div className="h-28 flex items-center justify-center gap-3 bg-stone-900 border border-stone-800 rounded-xl relative overflow-hidden my-2 shadow-inner">
              {isRolling ? (
                <div className="absolute inset-0 bg-amber-500/5 animate-pulse"></div>
              ) : null}
              
              <div className="flex items-center gap-2">
                {isRolling ? (
                  <div className="flex items-center gap-2">
                    {/* Glowing golden bouncing rolling spheres */}
                    <div className="w-12 h-12 bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 text-stone-950 rounded-full flex items-center justify-center font-extrabold text-lg shadow-lg border border-yellow-100 animate-bounce tracking-widest">
                      <Disc className="w-6 h-6 animate-spin text-stone-950 opacity-60" />
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-tr from-stone-800 to-stone-600 text-stone-200 rounded-full flex items-center justify-center font-extrabold text-lg shadow-lg border border-stone-700 animate-spin">
                      ?
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-1">
                    <Trophy className="w-8 h-8 text-amber-500 mx-auto opacity-70" />
                    <p className="text-[10px] text-stone-500 font-mono">Hệ thống mở thưởng tự động</p>
                  </div>
                )}
              </div>
            </div>

            {/* Glowing Big Terminal Number screen for Active Drawn Digit with staggered digital cards */}
            <div className="bg-stone-900 border border-stone-800/80 rounded-xl p-4 text-center">
              <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest font-mono mb-2 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                Trạng thái cầu xoay trực tiếp
              </p>
              <div className="h-16 flex items-center justify-center">
                {isDrawing ? (
                  <div className="flex gap-1.5 justify-center">
                    {rollingValue.split('').map((char, idx) => (
                      <span 
                        key={idx} 
                        className="w-9 h-12 bg-stone-950 text-amber-400 font-mono text-2xl font-black border border-stone-820 rounded-lg flex items-center justify-center text-glow-amber shadow-inner shadow-amber-500/5 animate-pulse"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-3xl font-mono tracking-widest font-black text-stone-600 select-none">
                    ------
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action trigger controls */}
          <div className="space-y-4 mt-6">
            {/* Vietnam Time and Scheduling Info status ribbon */}
            <div className="bg-stone-900 border border-stone-800/80 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-stone-400 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  Giờ Việt Nam (ICT):
                </span>
                <span className="text-amber-500 font-bold tracking-wider">{vnTime.formatted}</span>
              </div>
              <div className="text-[10px] text-stone-400 leading-relaxed">
                Lịch quay <span className="font-bold text-stone-300">{selectedProvince}</span>: <span className="text-amber-400 font-semibold">{targetHour}:15 hàng ngày</span>.
              </div>

              {/* Status indicator */}
              <div className={`p-2 rounded flex items-start gap-1.5 text-[10px] ${
                isOfficialDrawTime 
                  ? 'bg-emerald-500/10 border border-emerald-550/20 text-emerald-400' 
                  : simulationMode 
                    ? 'bg-amber-500/10 border border-amber-550/20 text-amber-400'
                    : 'bg-red-500/10 border border-red-550/20 text-stone-400'
              }`}>
                {isOfficialDrawTime ? (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <p>Đã đến giờ mở thưởng! Bạn có thể bấm bắt đầu quay trực tiếp.</p>
                  </>
                ) : simulationMode ? (
                  <>
                    <HelpCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <p>Chế độ Thử nghiệm: Đã bỏ qua khoá giờ để bạn trải nghiệm tính năng quay số.</p>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <p>Nút quay số trực tiếp bị khóa tự động cho tới khi đến giờ mở thưởng ({targetHour}:15).</p>
                  </>
                )}
              </div>

              {/* Simulation switch to test anytime */}
              <div className="flex items-center justify-between pt-1.5 border-t border-stone-800/60">
                <span className="text-[10px] text-stone-400 font-serif italic">* Thử nghiệm nhanh (Demo Mode):</span>
                <button
                  type="button"
                  onClick={() => setSimulationMode(!simulationMode)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    simulationMode ? 'bg-amber-500' : 'bg-stone-800'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-stone-950 shadow ring-0 transition duration-200 ease-in-out ${
                      simulationMode ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={startDrawSequence}
                disabled={isDrawing || !isButtonUnlocked}
                className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                  isDrawing || !isButtonUnlocked
                    ? 'bg-stone-900 text-stone-600 border border-stone-800/80 cursor-not-allowed opacity-60'
                    : 'bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-400 text-stone-950 shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-[1.02] cursor-pointer'
                }`}
              >
                {isButtonUnlocked ? (
                  <>
                    <Play className="w-4 h-4 fill-stone-950" />
                    <span>Bắt đầu quay số trực tiếp (live)</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-stone-600" />
                    <span>Khóa giờ mở thưởng ({targetHour}:15)</span>
                  </>
                )}
              </button>
              <button
                onClick={resetDrawn}
                className="px-3.5 py-3 rounded-lg border border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-900 transition-colors"
                title="Bắt đầu lại trực tiếp"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[9.5px] text-amber-500/55 leading-relaxed text-center font-serif">
              * Tự động quay số bám sát dữ liệu thực tế của Hội đồng Phát hành Xổ số. Tuyệt đối không can thiệp hoặc lấy số thủ công.
            </p>
          </div>
        </div>

        {/* Right TV style results table showing live entries */}
        <div className="lg:col-span-7 bg-stone-950 border border-stone-800 rounded-xl p-5 shadow-2xl relative">
          <div className="absolute top-3 right-3 flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-[#8d6e63]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>TV STREAM OK</span>
          </div>

          <h4 className="text-center font-black text-amber-500 text-sm uppercase tracking-wider mb-4 border-b border-stone-800 pb-2">
            HOÀNG GIA TV - KẾT QUẢ ĐÀI {selectedProvince.toUpperCase()}
          </h4>

          {/* Standard Southern 9 Tiers Lottery Grid in high-fidelity TV style */}
          <div className="text-xs space-y-2 font-sans">
            
            {/* G8 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'eighth' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-amber-500/90 font-bold tracking-tight uppercase pl-1 text-[11px]">Giải Tám</span>
              <div className="col-span-9 flex justify-center gap-4 text-center pr-1">
                {drawnPrizes.eighth.length > 0 ? (
                  <span className="text-red-500 font-extrabold text-lg px-3 py-0.5 rounded bg-red-500/5 font-mono">{drawnPrizes.eighth[0]}</span>
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G7 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'seventh' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Bảy</span>
              <div className="col-span-9 flex justify-center gap-4 text-center pr-1">
                {drawnPrizes.seventh.length > 0 ? (
                  <span className="text-stone-100 font-bold text-base px-2 py-0.5 rounded bg-stone-900 border border-stone-800 font-mono">{drawnPrizes.seventh[0]}</span>
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G6 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'sixth' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Sáu</span>
              <div className="col-span-9 flex justify-center gap-3 text-center pr-1 font-mono">
                {drawnPrizes.sixth.length > 0 ? (
                  drawnPrizes.sixth.map((num, i) => (
                    <span key={i} className="text-stone-100 font-bold text-sm bg-stone-900 border border-stone-880 rounded-lg px-2 py-1">{num}</span>
                  ))
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G5 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'fifth' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Năm</span>
              <div className="col-span-9 flex justify-center gap-4 text-center pr-1">
                {drawnPrizes.fifth.length > 0 ? (
                  <span className="text-stone-100 font-bold text-base px-2.5 py-0.5 rounded bg-stone-900 border border-stone-800 font-mono">{drawnPrizes.fifth[0]}</span>
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G4 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'fourth' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Tư</span>
              <div className="col-span-9 grid grid-cols-3 sm:grid-cols-4 gap-1.5 text-center pr-1 font-mono">
                {drawnPrizes.fourth.length > 0 ? (
                  drawnPrizes.fourth.map((num, i) => (
                    <span key={i} className="text-stone-100 font-semibold text-xs bg-stone-900/60 border border-stone-800 rounded px-1.5 py-0.5">{num}</span>
                  ))
                ) : (
                  <span className="col-span-4 text-stone-750 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G3 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'third' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Ba</span>
              <div className="col-span-9 flex justify-center gap-3 text-center pr-1 font-mono">
                {drawnPrizes.third.length > 0 ? (
                  drawnPrizes.third.map((num, i) => (
                    <span key={i} className="text-stone-100 font-bold text-sm bg-stone-900 border border-stone-800 rounded-md px-2 py-0.5">{num}</span>
                  ))
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G2 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'second' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Nhì</span>
              <div className="col-span-9 flex justify-center gap-4 text-center pr-1">
                {drawnPrizes.second.length > 0 ? (
                  <span className="text-stone-100 font-bold text-base px-3 py-0.5 rounded bg-stone-900 border border-stone-800 font-mono">{drawnPrizes.second[0]}</span>
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* G1 */}
            <div className={`grid grid-cols-12 border-b border-stone-920 py-2 items-center transition-all ${activePrizeKey === 'first' ? 'bg-amber-500/10' : ''}`}>
              <span className="col-span-3 text-stone-400 font-bold uppercase pl-1 text-[10px]">Giải Nhất</span>
              <div className="col-span-9 flex justify-center gap-4 text-center pr-1">
                {drawnPrizes.first.length > 0 ? (
                  <span className="text-stone-100 font-bold text-base px-3 py-0.5 rounded bg-stone-900 border border-stone-800 font-mono">{drawnPrizes.first[0]}</span>
                ) : (
                  <span className="text-stone-700 font-mono font-medium">Chờ kết quả</span>
                )}
              </div>
            </div>

            {/* Special Prize */}
            <div className={`grid grid-cols-12 py-3 items-center rounded-lg transition-all ${activePrizeKey === 'special' ? 'bg-amber-500/15' : 'bg-amber-550/5'}`}>
              <span className="col-span-3 text-amber-500 font-extrabold uppercase pl-2 text-[11px] select-none tracking-wider">Độc Đắc Độc Tôn</span>
              <div className="col-span-9 flex justify-center gap-4 text-center pr-2">
                {drawnPrizes.special.length > 0 ? (
                  <span className="font-mono text-xl md:text-2xl font-black text-rose-500 text-glow-red animate-pulse tracking-widest bg-rose-500/5 px-4 py-1 border border-rose-500/20 rounded-lg">
                    {drawnPrizes.special[0]}
                  </span>
                ) : (
                  <span className="text-stone-600 font-mono font-extrabold tracking-widest text-sm py-1">••••••</span>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
