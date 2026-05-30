import { useState, useMemo } from 'react';
import { Calendar, Filter, Award, Search, HelpCircle, Check } from 'lucide-react';
import { LotteryDraw } from '../types';
import LotteryResultCard from './LotteryResultCard';

interface LotteryTabsProps {
  draws: LotteryDraw[];
  showToast: (msg: string) => void;
}

function removeVietnameseTones(str: string): string {
  return str
    .normalize('NFD') // Decompose combined graphemes into key letters + diacritics
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritical marks
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

export default function LotteryTabs({ draws, showToast }: LotteryTabsProps) {
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>('2026-05-30');
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'south' | 'central' | 'north'>('south');
  const [searchProvince, setSearchProvince] = useState<string>('');

  // Extract all distinct dates in database for date selector dropdown
  const uniqueDates = useMemo(() => {
    const dates = draws.map(d => d.date);
    return Array.from(new Set(dates)).sort((a, b) => b.localeCompare(a));
  }, [draws]);

  // Dynamic filter matrix
  const filteredDraws = useMemo(() => {
    return draws.filter(draw => {
      const matchDate = draw.date === selectedDateFilter;
      const matchRegion = selectedRegion === 'all' || draw.region === selectedRegion;
      
      const query = removeVietnameseTones(searchProvince).trim();
      const provinceClean = removeVietnameseTones(draw.province);
      
      // Smart abbreviation match
      let matchSearch = provinceClean.includes(query);
      if (!matchSearch && query) {
        if (query === 'tphcm' || query === 'tp hcm' || query === 'hcm') {
          matchSearch = provinceClean.includes('ho chi minh');
        } else if (query === 'bp') {
          matchSearch = provinceClean.includes('binh phuoc');
        } else if (query === 'la') {
          matchSearch = provinceClean.includes('long an');
        } else if (query === 'hg') {
          matchSearch = provinceClean.includes('hau giang');
        }
      }
      
      return matchDate && matchRegion && matchSearch;
    });
  }, [draws, selectedDateFilter, selectedRegion, searchProvince]);

  return (
    <div className="space-y-6">
      
      {/* Filtering layout block */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Calendar day selection triggers */}
          <div className="flex flex-wrap items-center gap-1.5">
            {uniqueDates.slice(0, 4).map((date) => {
              const isSelected = selectedDateFilter === date;
              // Format display labels e.g. "Hôn nay (30/05)"
              let suffix = date.split('-').reverse().slice(0, 2).join('/');
              let label = suffix;
              if (date === '2026-05-30') label = `Hôm Nay (${suffix})`;
              if (date === '2026-05-29') label = `Hôm Qua (${suffix})`;

              return (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDateFilter(date);
                    showToast(`Đã chuyển xem kết quả ngày ${suffix}`);
                  }}
                  className={`px-3 py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                    isSelected 
                      ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/10' 
                      : 'bg-stone-950 text-stone-400 border border-stone-800 hover:text-stone-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}

            {/* Custom date dropdown search */}
            <div className="relative">
              <select
                value={selectedDateFilter}
                onChange={(e) => {
                  setSelectedDateFilter(e.target.value);
                  showToast(`Chuyển sang ngày lộc: ${e.target.value}`);
                }}
                className="bg-stone-950 border border-stone-800 text-stone-300 text-xs rounded-lg px-2.5 py-2 font-mono font-semibold focus:outline-none focus:border-amber-500"
              >
                {uniqueDates.map(date => (
                  <option key={date} value={date}>{date.split('-').reverse().join('/')}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Region Tabs switcher */}
          <div className="flex bg-stone-950 p-1 border border-stone-800 rounded-xl">
            {(['south', 'central', 'north', 'all'] as const).map((reg) => {
              const isSelected = selectedRegion === reg;
              const label = { south: 'Miền Nam', central: 'Miền Trung', north: 'Miền Bắc', all: '3 Miền' }[reg];
              return (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-stone-900 text-amber-500 border border-amber-500/10' 
                      : 'text-stone-500 hover:text-stone-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

        </div>

        {/* Input lookup indicators representation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-4 pt-4 border-t border-stone-800/60">
          <div className="md:col-span-8 relative">
            <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-stone-600" />
            <input
              type="text"
              placeholder="Nhập tên tỉnh/đài để lọc nhanh... (e.g. TP. Hồ Chí Minh, Long An)"
              value={searchProvince}
              onChange={(e) => setSearchProvince(e.target.value)}
              className="bg-stone-950 border border-stone-800 rounded-lg pl-10 pr-4 py-2 text-xs text-stone-200 placeholder-stone-600 w-full focus:outline-none focus:border-amber-500"
            />
          </div>
          <div className="md:col-span-4 flex items-center justify-end text-[10px] text-stone-500 font-mono gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-amber-500/40" />
            <span>Ngày Âm: 14 tháng Tư (Bính Ngọ Hoàng Đạo)</span>
          </div>
        </div>

      </div>

      {/* Grid Results Content output */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDraws.length > 0 ? (
          filteredDraws.map((draw) => (
            <LotteryResultCard key={draw.id} draw={draw} />
          ))
        ) : (
          <div className="md:col-span-3 bg-stone-900/40 border border-stone-800/50 rounded-2xl p-12 text-center text-stone-500 max-w-lg mx-auto">
            <Award className="w-10 h-10 text-amber-500/20 mx-auto mb-3" />
            <p className="text-sm font-semibold">Chưa tìm thấy dữ liệu kết quả khớp với bộ lọc của bạn.</p>
            <p className="text-xs text-stone-650 mt-1">Xin vui lòng chọn một ngày khác hoặc đổi phân vùng thị trường!</p>
          </div>
        )}
      </div>

    </div>
  );
}
