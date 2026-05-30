import { BookOpen, Sparkles, Star, Moon, Heart } from 'lucide-react';
import { dreamDictionary } from '../data/mockLottery';

export default function NewsSection() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 font-sans">
      
      {/* Dynamic Divider Heading */}
      <div className="flex items-center gap-4 text-center justify-center">
        <div className="h-[1px] bg-stone-800 flex-1"></div>
        <span className="text-[10px] text-amber-500 font-mono font-bold tracking-widest uppercase flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" /> TIN TỨC SỔ MƠ HOÀNG GIA
        </span>
        <div className="h-[1px] bg-stone-800 flex-1"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Sổ mơ dân gian quick look block */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-stone-850 pb-3">
            <h4 className="text-stone-200 font-extrabold uppercase text-xs tracking-wider flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-amber-500" />
              <span>Sổ Mơ Gian Dân Khai Cát Vận</span>
            </h4>
            <span className="text-[9px] text-[#8d6e63] font-mono">Cầu được ước thấy</span>
          </div>

          <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
            {dreamDictionary.map((item) => (
              <div key={item.dream} className="bg-stone-950 border border-stone-850 p-2.5 rounded-lg flex items-start justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <p className="font-bold text-stone-200">{item.dream}</p>
                  <p className="text-[10px] text-stone-500 leading-snug">{item.meaning}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="font-mono font-black text-amber-500 text-glow-amber bg-amber-500/5 border border-amber-500/10 px-2 py-0.5 rounded text-[11px]">
                    {item.numbers.join(', ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial advisory tips with luxury items represent deep experience */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-850 pb-3">
              <h4 className="text-stone-200 font-extrabold uppercase text-xs tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
                <span>Bí Kíp Phân Tích Cầu Đại Cát</span>
              </h4>
              <span className="text-[9px] text-[#8d6e63] font-mono">Lời can gián khuyên bảo</span>
            </div>

            <div className="space-y-3.5 text-xs text-stone-400">
              <div className="flex gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs flex-shrink-0">1</div>
                <div>
                  <p className="font-bold text-stone-200 mb-0.5">Soi Lô Tần Suất Đều Đặn</p>
                  <p className="text-[11px] text-stone-500 leading-relaxed text-justify">
                    Nên chọn các cặp loto sở hữu nhịp rải đều trong 30 kỳ quay gần nhất. Tránh lôi kéo các cặp quá nóng dễ rơi vào cầu cụt biên độ.
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs flex-shrink-0">2</div>
                <div>
                  <p className="font-bold text-stone-200 mb-0.5">Sử Dụng Trực Lạp Âm Dương</p>
                  <p className="text-[11px] text-stone-500 leading-relaxed text-justify">
                    Dựa vào can chi ngày mở thưởng (như ngày hôm nay cát tì Bính Ngọ hoàng đạo) để chọn túc số hợp vượng khí Ngũ Hành bản mệnh.
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs flex-shrink-0">3</div>
                <div>
                  <p className="font-bold text-stone-200 mb-0.5">Học Cách Dừng Lại Có Trách Nhiệm</p>
                  <p className="text-[11px] text-stone-500 leading-relaxed text-justify">
                    Xổ số là thú chơi văn hóa ích nước lợi nhà giải trí lành mạnh. Hãy trích tối đa 3-5% thu nhập nhàn rỗi, tuyệt đối không lôi kéo cầm cố.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-stone-950 border border-stone-850 p-2.5 rounded-lg flex items-center justify-between text-[11px] text-[#8d6e63] mt-4">
            <span className="flex items-center gap-1 font-medium font-sans">
              <Heart className="w-3.5 h-3.5 text-rose-500" /> Được khuyên dùng bởi các chuyên gia
            </span>
            <span className="font-bold text-amber-500">LuckyStar VIP</span>
          </div>
        </div>

      </div>
    </div>
  );
}
