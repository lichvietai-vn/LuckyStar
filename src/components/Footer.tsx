import { ShieldCheck, PhoneCall, Globe, ArrowUpRight, Scale } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-amber-500/10 text-stone-400 py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand description Section */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200 text-lg uppercase tracking-wider">
              LUCKYSTAR LOTTERY
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono">
              <ShieldCheck className="w-3 h-3" /> VERIFIED SITE
            </span>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed text-justify">
            LuckyStar là cổng thông tin tra cứu kết quả xổ số kiến thiết 3 miền hàng đầu Việt Nam. Website cung cấp số liệu phân tích thống kê tự động dựa trên thuật toán xác suất độc quyền, tường thuật trực tiếp kết quả chính xác từ trường quay, đồng thời tích hợp nền tảng gợi ý số phong thủy cao cấp sử dụng Trí Tuệ Nhân Tạo Gemini AI thế hệ mới.
          </p>
          <div className="flex items-center gap-6 pt-2 text-[#bcaaa4]">
            <a href="#results" className="text-xs hover:text-amber-400 transition-colors flex items-center gap-1">
              Tra cứu <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href="#checker" className="text-xs hover:text-amber-400 transition-colors flex items-center gap-1">
              Dò vé số nhanh <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href="#live" className="text-xs hover:text-amber-400 transition-colors flex items-center gap-1">
              Tường thuật trực tiếp <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Dynamic Southern Lottery Scheduling Centers */}
        <div>
          <h3 className="text-amber-400 text-sm font-semibold mb-4 tracking-wider uppercase">Lịch Mở Thưởng Lớn</h3>
          <ul className="space-y-2 text-xs text-stone-500 font-sans">
            <li><strong className="text-stone-400">Thứ 6:</strong> Vĩnh Long, Bình Dương, Trà Vinh</li>
            <li><strong className="text-stone-400">Thứ 7 (Hôm Nay):</strong> TP.HCM, Long An, Bình Phước, Hậu Giang</li>
            <li><strong className="text-stone-400">Chủ Nhật:</strong> Tiền Giang, Kiên Giang, Đà Lạt</li>
            <li><strong className="text-stone-400">Thứ 2:</strong> TP.HCM, Đồng Tháp, Cà Mau</li>
          </ul>
        </div>

        {/* Contact/Support System */}
        <div className="space-y-4">
          <h3 className="text-amber-400 text-sm font-semibold tracking-wider uppercase">Đại Lý Tổng / Hỗ Trợ VIP</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-stone-900 border border-stone-800 p-3 rounded-lg">
              <PhoneCall className="text-amber-500 w-5 h-5 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider">Hotline Tổng Đài</p>
                <p className="text-xs text-amber-300 font-bold font-mono">1800 - 8888 (Miễn phí)</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-stone-900 border border-stone-800 p-3 rounded-lg">
              <Globe className="text-amber-500 w-5 h-5 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider">Website Chính Thức</p>
                <p className="text-xs text-amber-300 font-bold font-mono">www.luckystar-lottery.vn</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-stone-900 flex flex-col md:flex-row items-center justify-between text-xs text-stone-600 gap-4">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-amber-500/40" />
          <span>Bản quyền thuộc về LuckyStar. Xổ số vui vẻ, có trách nhiệm. Trị giá thiết kế $10,000 USD Premium.</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:text-stone-400 transition-colors cursor-pointer">Điều khoản dịch vụ</span>
          <span>•</span>
          <span className="hover:text-stone-400 transition-colors cursor-pointer">Chính sách bảo mật GDPR</span>
          <span>•</span>
          <span className="hover:text-stone-400 transition-colors cursor-pointer">Xổ số quốc gia</span>
        </div>
      </div>
    </footer>
  );
}
