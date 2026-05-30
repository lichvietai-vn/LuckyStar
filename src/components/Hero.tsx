import { useState, useEffect } from 'react';
import { Clock, ShieldCheck, Ticket, Sparkles, TrendingUp } from 'lucide-react';

export default function Hero() {
  const [countdown, setCountdown] = useState({ hours: 0, minutes: 0, seconds: 0, expired: false });

  useEffect(() => {
    // Southern drawing countdown starts daily at 16:15
    const calculateTimeLeft = () => {
      const now = new Date();
      const drawTime = new Date();
      drawTime.setHours(16, 15, 0, 0);

      // If draw time has already passed today, set to tomorrow
      if (now.getTime() > drawTime.getTime()) {
        drawTime.setDate(drawTime.getDate() + 1);
      }

      const difference = drawTime.getTime() - now.getTime();
      
      if (difference <= 0) {
        return { hours: 0, minutes: 0, seconds: 0, expired: true };
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      return { hours, minutes, seconds, expired: false };
    };

    const timer = setInterval(() => {
      setCountdown(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden bg-neutral-950 py-12 md:py-16">
      
      {/* Decorative vector overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.06),transparent_40%)]"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Statement */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CÔNG NGHỆ TRA CỨU SỐ HOÀNG GIA - CAO CẤP NHẤT VIỆT NAM</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-stone-100 uppercase leading-tight font-sans">
              Trải Nghiệm Hệ Thống <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-300">
                Xổ Số Bản Sắc Hoàng Gia
              </span>
            </h2>
            
            <p className="text-sm md:text-base text-stone-400 max-w-2xl leading-relaxed">
              Chào mừng quý khách đến với LuckyStar - Nền tảng xổ số trị giá <span className="text-amber-400 font-bold">$10,000 USD</span> tiên phong với thiết kế mỹ học Hoàng Gia Đen Kim Quý Phái. Hệ thống cho phép dò vé thông minh chuẩn xác 100%, phân tích thống kê đồ họa động tần suất loto và tích hợp trí tuệ nhân tạo dự đoán số lộc kỳ diệu.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <div className="flex items-center gap-2 text-stone-400 text-xs bg-stone-900/60 px-3.5 py-2 rounded-lg border border-stone-800">
                <ShieldCheck className="text-amber-500 w-4 h-4" />
                <span>Trực tiếp chuẩn ISO đại diện đài</span>
              </div>
              <div className="flex items-center gap-2 text-stone-400 text-xs bg-stone-900/60 px-3.5 py-2 rounded-lg border border-stone-800">
                <Ticket className="text-amber-500 w-4 h-4" />
                <span>Tạo & In Vé Số Bản Quyền</span>
              </div>
            </div>
          </div>

          {/* Premium Countdown Bento box representing luxury design values */}
          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
              <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
              
              <div className="bg-stone-900 border border-amber-500/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                {/* Visual noise background */}
                <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="relative flex items-center justify-between border-b border-stone-800 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <Clock className="text-amber-500 w-5 h-5 animate-pulse" />
                    <div>
                      <h3 className="text-xs font-bold text-stone-100 uppercase tracking-wider">Phiên Mở Thưởng Kế Tiếp</h3>
                      <p className="text-[10px] text-amber-500 font-semibold font-mono tracking-wide">Xổ Số Miền Nam 16:15 Hôm Nay</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/10 font-mono">
                    LIVE COUNTDOWN
                  </span>
                </div>

                {/* Big Elegant Numbers Countdown */}
                <div className="grid grid-cols-3 gap-3 relative z-10">
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-center shadow-inner relative group-hover:border-amber-500/20 transition-colors">
                    <span className="block text-3xl font-extrabold text-amber-400 font-mono tracking-tight">
                      {countdown.hours.toString().padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-stone-500 font-bold block uppercase tracking-wider mt-1">Giờ</span>
                  </div>
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-center shadow-inner relative group-hover:border-amber-500/20 transition-colors">
                    <span className="block text-3xl font-extrabold text-amber-400 font-mono tracking-tight">
                      {countdown.minutes.toString().padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-stone-500 font-bold block uppercase tracking-wider mt-1">Phút</span>
                  </div>
                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-center shadow-inner relative group-hover:border-amber-500/20 transition-colors">
                    <span className="block text-3xl font-extrabold text-amber-400 font-mono tracking-tight">
                      {countdown.seconds.toString().padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-stone-500 font-bold block uppercase tracking-wider mt-1">Giây</span>
                  </div>
                </div>

                {/* Subtext warning detail list */}
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-stone-400 pr-1">
                    <span className="text-stone-500 flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      Hội đồng giám sát:
                    </span>
                    <span className="font-semibold text-stone-300">Minh Bạch Hoàn Toàn</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-stone-400 pr-1">
                    <span className="text-stone-500 flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      Tổng giải Đặc Biệt hôm nay:
                    </span>
                    <span className="font-semibold text-amber-400 font-mono">12.000.000.000 VNĐ</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-stone-400 pr-1">
                    <span className="text-stone-500 flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      Tình trạng kết nối đài:
                    </span>
                    <span className="text-emerald-500 font-bold flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" /> Ổn Định 100%
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
