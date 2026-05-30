import { useState, useMemo } from 'react';
import { Flame, Snowflake, Search, TrendingUp, Filter, AlertTriangle } from 'lucide-react';
import { LotteryDraw } from '../types';
import { generateHotNumberStats } from '../data/mockLottery';

interface StatsSectionProps {
  draws: LotteryDraw[];
}

export default function StatsSection({ draws }: StatsSectionProps) {
  const [activeSubTab, setActiveSubTab] = useState<'hot' | 'cold'>('hot');
  const [statsSearch, setStatsSearch] = useState('');

  // Automatically compute loto statistics frequencies dynamically from database draws
  const statsList = useMemo(() => {
    return generateHotNumberStats(draws);
  }, [draws]);

  // Filters top numbers
  const hotNumbers = useMemo(() => {
    return statsList.slice(0, 10);
  }, [statsList]);

  const coldNumbers = useMemo(() => {
    // Return last 10 elements representing lowest frequency (Lô Gan)
    return [...statsList].reverse().slice(0, 10).map((stat, i) => ({
      ...stat,
      // Simulate gan period between 10 to 24 draws absent
      ganPeriod: 12 + i * 2 + (parseInt(stat.number, 10) % 5)
    }));
  }, [statsList]);

  // Custom couples check
  const searchedStat = useMemo(() => {
    if (!statsSearch || statsSearch.length !== 2) return null;
    return statsList.find(s => s.number === statsSearch);
  }, [statsSearch, statsList]);

  return (
    <div id="stats" className="max-w-5xl mx-auto bg-stone-900 border border-amber-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      
      {/* Dynamic vector glow */}
      <div className="absolute top-0 left-0 bg-yellow-500/5 w-60 h-60 rounded-full blur-2xl"></div>

      <div className="flex flex-col md:flex-row items-center justify-between border-b border-stone-800 pb-5 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="flex justify-center items-center w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 animate-pulse">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-stone-100 font-extrabold uppercase tracking-wide text-sm flex items-center gap-1.5">
              THỐNG KÊ VÀNG & TẦN SUẤT LOTO
            </h3>
            <p className="text-xs text-stone-500">Bảng khảo cứu tự động biên độ xuất hiện cầu lô tô miền Nam chuẩn hóa đại số</p>
          </div>
        </div>

        {/* Hot Cold triggers */}
        <div className="flex bg-stone-950 p-1 border border-stone-800 rounded-xl">
          <button
            onClick={() => setActiveSubTab('hot')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeSubTab === 'hot' 
                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/10' 
                : 'text-stone-500 hover:text-stone-300'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Cặp Số Hot VIP</span>
          </button>
          <button
            onClick={() => setActiveSubTab('cold')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeSubTab === 'cold' 
                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/10' 
                : 'text-stone-500 hover:text-stone-300'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5 text-blue-400" />
            <span>Lô Gan Cực Đại</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Real stats display charts using pristine modern SVG design values */}
        <div className="lg:col-span-8 bg-stone-950 border border-stone-800 rounded-xl p-5 shadow-inner">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-stone-200 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <Filter className="w-4 h-4 text-amber-500" />
              <span>Biểu Đồ Tần Suất Xuất Hiện Nhịp Cầu 00-99</span>
            </h4>
            <span className="text-[10px] text-stone-500 font-mono">Dữ liệu kết quả quay kỳ trước</span>
          </div>

          {activeSubTab === 'hot' ? (
            
            /* High-fidelity Custom SVG-based animated bar progress panel represent gold premium values */
            <div className="space-y-4">
              {hotNumbers.map((stat, idx) => {
                const percentage = Math.min(100, (stat.frequency / 12) * 100);
                return (
                  <div key={stat.number} className="group">
                    <div className="flex items-center justify-between text-xs mb-1 font-mono text-stone-400">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-stone-600 font-bold">#{idx + 1}</span>
                        <span className="w-8 h-5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded flex items-center justify-center font-bold">
                          {stat.number}
                        </span>
                        <span className="text-stone-500 text-[11px]">Cầu chạy trơn tru</span>
                      </div>
                      <span className="font-bold text-stone-300">Tần suất: <strong className="text-amber-400">{stat.frequency} lần</strong></span>
                    </div>
                    
                    {/* Golden SVG Progress layout */}
                    <div className="h-2.5 bg-stone-900 rounded-full border border-stone-800/80 overflow-hidden relative shadow-inner">
                      <div
                        style={{ width: `${percentage}%` }}
                        className="h-full bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-300 rounded-full shadow-lg relative group-hover:opacity-90 transition-all duration-500"
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            
            /* Lô Gan Absent tracker grid representing luxury visual values */
            <div className="space-y-4">
              <div className="bg-blue-500/5 border border-blue-500/10 text-blue-300 text-xs py-3 px-4 rounded-lg flex items-center gap-2 mb-4 leading-relaxed">
                <AlertTriangle className="text-blue-400 w-5 h-5 flex-shrink-0 animate-pulse" />
                <span><strong className="text-stone-200">Tìm kiếm Lô Gan:</strong> Các cặp số lâu ngày chưa về đại diện cho cơ hội lội ngược dòng cực lớn. Nhịp biên độ tích lũy cao dồi dào.</span>
              </div>

              {coldNumbers.map((stat, idx) => {
                const maxPercent = Math.min(100, (stat.ganPeriod / 30) * 100);
                return (
                  <div key={stat.number} className="group">
                    <div className="flex items-center justify-between text-xs mb-1 font-mono text-stone-400">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-stone-650 font-bold">#{idx + 1}</span>
                        <span className="w-8 h-5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded flex items-center justify-center font-bold">
                          {stat.number}
                        </span>
                        <span className="text-stone-500 text-[11px]">Nhịp tích lũy tăng vọt</span>
                      </div>
                      <span className="font-bold text-stone-300">Gan lỳ: <strong className="text-blue-400">{stat.ganPeriod} kỳ chưa về</strong></span>
                    </div>

                    {/* Cold Blue SVG progress layout */}
                    <div className="h-2.5 bg-stone-900 rounded-full border border-stone-800/80 overflow-hidden relative shadow-inner">
                      <div
                        style={{ width: `${maxPercent}%` }}
                        className="h-full bg-gradient-to-r from-blue-700 via-blue-500 to-indigo-400 rounded-full shadow-lg relative group-hover:opacity-90 transition-all duration-500"
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Side: Quick Check Console of any 2 digits loto couples */}
        <div className="lg:col-span-4 bg-stone-950 border border-stone-800 rounded-xl p-5 relative">
          <h4 className="text-stone-200 text-xs font-bold uppercase tracking-wider mb-3">Tra Cứu Cặp Lô Độc Quyền</h4>
          <p className="text-[11px] text-stone-500 leading-relaxed mb-4">Gõ bất kỳ cặp 2 số từ 00-99 để rà tần suất và nhịp gan loto chuẩn xác từ máy chủ LuckyStar.</p>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-stone-600" />
              <input
                type="text"
                maxLength={2}
                placeholder="Ví dụ: 39"
                value={statsSearch}
                onChange={(e) => setStatsSearch(e.target.value.replace(/\D/g, '').slice(0, 2))}
                className="bg-stone-900 border border-stone-800 rounded-lg pl-10 pr-4 py-2 text-xs font-mono font-bold text-amber-400 placeholder-stone-600 focus:outline-none focus:border-amber-500 w-full"
              />
            </div>

            {searchedStat ? (
              <div className="bg-stone-900 border border-stone-800 rounded-lg p-4 space-y-2.5 animate-fade-in">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400 font-medium">Bản đồ số:</span>
                  <span className="w-8 h-5 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono font-bold rounded flex items-center justify-center text-xs">
                    {searchedStat.number}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400 font-medium">Số kỳ xuất hiện:</span>
                  <span className="font-mono text-stone-200 font-bold">{searchedStat.frequency} lần / 30 kỳ quay</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-400 font-medium font-semibold select-none">Trạng thái nhịp:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                    searchedStat.isHot 
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15' 
                      : searchedStat.isCold 
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/15' 
                        : 'bg-stone-800 text-stone-400'
                  }`}>
                    {searchedStat.isHot ? 'ĐANG HOT VIP' : searchedStat.isCold ? 'LO GAN ĐẠI CÁT' : 'CHẠY ĐỀU ĐẶN'}
                  </span>
                </div>
                <div className="text-[10px] text-stone-550 border-t border-stone-850 pt-2 text-center leading-relaxed">
                  Đánh giá phong thủy: Cặp số này hội tụ sinh khí cát tường rất tốt để tham khảo cho cầu mở thưởng đài ngày kế tiếp.
                </div>
              </div>
            ) : (
              statsSearch.length === 2 && (
                <div className="bg-stone-900/60 p-3.5 border border-stone-800 text-stone-500 text-[10px] text-center rounded-lg leading-snug">
                  Đang phân tích dữ liệu lọc cặp loto số {statsSearch}... Hãy nhập lại nếu lỗi!
                </div>
              )
            )}

            {!searchedStat && (
              <div className="bg-stone-900/40 p-4 border border-stone-850 rounded-lg text-center text-stone-600 text-[10px] leading-relaxed">
                Nhập cầu loto 2 số (e.g. 19, 79, 86...) để khởi tạo thuật toán đo biên độ chạy và phân tích phong thủy tức thời.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
