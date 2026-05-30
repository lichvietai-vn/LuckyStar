import { useState } from 'react';
import { Calendar, MapPin, Sparkles, Clock, Globe } from 'lucide-react';
import { calendarSchedules } from '../data/mockLottery';

export default function LotteryCalendar() {
  const days = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
  const [activeDay, setActiveDay] = useState<'Thứ Bảy' | string>('Thứ Bảy');

  const currentSchedule = calendarSchedules.find(s => s.dayOfWeek === activeDay) || calendarSchedules[0];

  return (
    <div className="max-w-4xl mx-auto bg-stone-900 border border-amber-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden font-sans">
      
      {/* Dynamic vector lights */}
      <div className="absolute top-0 right-0 bg-yellow-500/5 w-40 h-40 rounded-full blur-2xl"></div>

      <div className="flex items-center gap-3 border-b border-stone-800 pb-4 mb-6">
        <Calendar className="text-amber-500 w-6 h-6" />
        <div>
          <h3 className="text-stone-100 font-extrabold uppercase tracking-wide text-sm flex items-center gap-1.5">
            LỊCH MỞ THƯỞNG XỔ SỐ VẠN NIÊN
          </h3>
          <p className="text-xs text-stone-500">Tra cứu nhanh biểu quay số mở thưởng cố định hàng tuần của các tỉnh thành Việt Nam</p>
        </div>
      </div>

      {/* Weekday selective indicators */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 bg-stone-950 p-2 rounded-xl border border-stone-850 shadow-inner mb-6">
        {days.map((day) => {
          const isSelected = activeDay === day;
          return (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-1 min-w-[70px] py-2 text-center text-xs font-bold rounded-lg cursor-pointer transition-all ${
                isSelected 
                  ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/10' 
                  : 'text-stone-500 hover:text-stone-300'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Southern Region opens List */}
        <div className="bg-stone-950 border border-stone-800 rounded-xl p-4.5 space-y-3 relative group hover:border-amber-500/20 transition-all duration-300 shadow-lg">
          <div className="flex items-center justify-between border-b border-stone-850 pb-2 mb-2">
            <span className="text-amber-400 font-extrabold uppercase text-[10px] tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> MIỀN NAM (XSQSMN)
            </span>
            <span className="text-[10px] text-stone-500 font-mono flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-500" /> 16:15
            </span>
          </div>
          <div className="space-y-2 text-xs">
            {currentSchedule.provinces.south.map(province => (
              <div key={province} className="flex items-center gap-2 bg-stone-900 border border-stone-850 p-2.5 rounded-lg text-stone-300">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span className="font-semibold">{province}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Central Region opens List */}
        <div className="bg-stone-950 border border-stone-800 rounded-xl p-4.5 space-y-3 relative group hover:border-amber-500/20 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-stone-850 pb-2 mb-2">
            <span className="text-amber-400/90 font-extrabold uppercase text-[10px] tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500/60"></span> MIỀN TRUNG (XSQSMT)
            </span>
            <span className="text-[10px] text-stone-500 font-mono flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-500/70" /> 17:15
            </span>
          </div>
          <div className="space-y-2 text-xs">
            {currentSchedule.provinces.central.map(province => (
              <div key={province} className="flex items-center gap-2 bg-stone-900 border border-stone-850 p-2.5 rounded-lg text-stone-350">
                <MapPin className="w-3.5 h-3.5 text-amber-500/60" />
                <span className="font-semibold">{province}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Northern Region opens List */}
        <div className="bg-stone-950 border border-stone-800 rounded-xl p-4.5 space-y-3 relative group hover:border-amber-500/20 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-stone-850 pb-2 mb-2">
            <span className="text-amber-400/80 font-extrabold uppercase text-[10px] tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500/40"></span> MIỀN BẮC (XSQSMB)
            </span>
            <span className="text-[10px] text-stone-500 font-mono flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-500/50" /> 18:15
            </span>
          </div>
          <div className="space-y-2 text-xs">
            {currentSchedule.provinces.north.map(province => (
              <div key={province} className="flex items-center gap-2 bg-stone-900 border border-stone-850 p-2.5 rounded-lg text-stone-350">
                <MapPin className="w-3.5 h-3.5 text-amber-500/40" />
                <span className="font-semibold">{province}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="bg-stone-950/60 border border-stone-850 rounded-lg p-3.5 text-[10px] text-stone-500 text-center leading-relaxed mt-6 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
        <span>Hội đồng xổ số kiến thiết quốc gia họp cố định phân kỳ lịch quay thưởng này theo năm hành chính hợp lệ.</span>
      </div>

    </div>
  );
}
