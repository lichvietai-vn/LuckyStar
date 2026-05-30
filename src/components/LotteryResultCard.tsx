import { LotteryDraw } from '../types';
import { Calendar, MapPin, Ticket, Shield } from 'lucide-react';

interface LotteryResultCardProps {
  draw: LotteryDraw;
}

export default function LotteryResultCard({ draw }: LotteryResultCardProps) {
  const isSouthernOrCentral = draw.region !== 'north';

  // Adaptive renderer for prize lists
  const renderPrizeNumbers = (numbers: string[], isSpecial = false) => {
    if (!numbers || numbers.length === 0) return <span className="font-mono text-stone-600">--</span>;
    
    if (isSpecial) {
      return (
        <div className="flex flex-wrap justify-end gap-2">
          {numbers.map((num, i) => (
            <span key={i} className="font-mono text-lg font-black text-rose-500 tracking-wider">
              {num}
            </span>
          ))}
        </div>
      );
    }
    
    if (numbers.length === 1) {
      return (
        <span className="font-mono text-stone-200 font-bold text-sm">
          {numbers[0]}
        </span>
      );
    }

    return (
      <div className="flex flex-wrap justify-end gap-1.5">
        {numbers.map((num, i) => (
          <span
            key={i}
            className="font-mono text-stone-300 text-[11px] bg-stone-950 px-1.5 py-0.5 rounded border border-stone-800/60"
          >
            {num}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg relative group hover:border-amber-500/10 transition-all duration-300">
      
      {/* Dynamic top bar header */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <MapPin className="text-amber-500 w-4 h-4" />
          <span className="font-bold text-stone-200 text-sm">{draw.province}</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-500 font-mono text-xs">
          <Calendar className="w-3.5 h-3.5" />
          <span>{draw.date}</span>
        </div>
      </div>

      <div className="text-xs space-y-2.5">
        
        {/* Special prize with symbols */}
        <div className="grid grid-cols-12 py-2 px-1.5 rounded-lg bg-amber-500/[0.03] border border-amber-500/10 items-center">
          <div className="col-span-4 flex items-center gap-1">
            <Shield className="text-amber-500 w-3.5 h-3.5" />
            <span className="text-amber-400 font-extrabold uppercase tracking-wide text-[10px]">ĐẶC BIỆT</span>
          </div>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.special, true)}
          </div>
        </div>

        {/* 1st Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-4 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Nhất</span>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.first)}
          </div>
        </div>

        {/* 2nd Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-4 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Nhì</span>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.second)}
          </div>
        </div>

        {/* 3rd Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-4 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Ba</span>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.third)}
          </div>
        </div>

        {/* 4th Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-3 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Tư</span>
          <div className="col-span-9 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.fourth)}
          </div>
        </div>

        {/* 5th Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-4 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Năm</span>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.fifth)}
          </div>
        </div>

        {/* 6th Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-4 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Sáu</span>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.sixth)}
          </div>
        </div>

        {/* 7th Prize */}
        <div className="grid grid-cols-12 border-b border-stone-800/40 py-1.5 items-center">
          <span className="col-span-4 text-stone-400 font-bold tracking-tight uppercase pl-1 text-[9px]">Giải Bảy</span>
          <div className="col-span-8 text-right pr-2">
            {renderPrizeNumbers(draw.prizes.seventh)}
          </div>
        </div>

        {/* 8th Prize - unique to Southern / Central */}
        {isSouthernOrCentral && (
          <div className="grid grid-cols-12 py-1.5 items-center rounded-lg bg-red-500/[0.02]">
            <span className="col-span-4 text-red-500 font-extrabold tracking-tight uppercase pl-1 text-[9px]">Giải Tám</span>
            <div className="col-span-8 text-right pr-2">
              <span className="font-mono text-red-500 font-extrabold text-sm px-1.5 py-0.5 rounded bg-red-500/5 border border-red-500/10">
                {draw.prizes.eighth[0] || '••'}
              </span>
            </div>
          </div>
        )}

      </div>

      {/* Bonus specific tags */}
      {draw.specialPrefix && (
        <div className="mt-4 border-t border-stone-800 pt-2.5 flex items-center justify-between text-[10px] text-stone-500">
          <span className="flex items-center gap-1">
            <Ticket className="w-3 h-3 text-amber-500/40" /> Kí hiệu vé:
          </span>
          <span className="font-mono font-bold text-amber-500">{draw.specialPrefix}</span>
        </div>
      )}
    </div>
  );
}
