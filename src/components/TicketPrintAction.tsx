import { useState, useMemo } from 'react';
import { Coins, Ticket, Printer, Download, X, HelpCircle, Check, MapPin, Calendar, Smartphone } from 'lucide-react';
import { mockLotteryDraws } from '../data/mockLottery';

export default function TicketPrintAction() {
  const provinces = useMemo(() => {
    const list = mockLotteryDraws.map(d => d.province);
    return Array.from(new Set(list));
  }, []);

  const [selectedProvince, setSelectedProvince] = useState(provinces[0] || 'TP. Hồ Chí Minh');
  const [drawDate, setDrawDate] = useState('2026-05-30');
  const [ticketNo, setTicketNo] = useState('829415');
  const [agencyName, setAgencyName] = useState('ĐẠI LÝ VÉ SỐ LUCKYSTAR VIP');
  const [agencyPhone, setAgencyPhone] = useState('1800-8888');
  const [ticketPrice, setTicketPrice] = useState('10000');

  // Determine regional digit length: 5 for Miền Bắc, 6 for Miền Nam/Miền Trung
  const isNorth = useMemo(() => {
    const draw = mockLotteryDraws.find(d => d.province === selectedProvince);
    if (draw) return draw.region === 'north';
    return selectedProvince.toLowerCase().includes('miền bắc') || selectedProvince.toLowerCase().includes('hà nội');
  }, [selectedProvince]);

  const targetLength = isNorth ? 5 : 6;
  const activeTicketNo = useMemo(() => {
    return ticketNo.replace(/\D/g, '').slice(0, targetLength);
  }, [ticketNo, targetLength]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto bg-stone-900 border border-amber-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden font-sans">
      
      {/* Dynamic vector glow */}
      <div className="absolute top-0 left-0 bg-amber-500/5 w-60 h-60 rounded-full blur-2xl"></div>

      <div className="flex items-center gap-3 border-b border-stone-800 pb-4 mb-6">
        <Ticket className="text-amber-500 w-6 h-6 animate-pulse" />
        <div>
          <h3 className="text-stone-100 font-extrabold uppercase tracking-wide text-sm flex items-center gap-1.5">
            MÁY THIẾT KẾ & IN VÉ SỐ HOÀNG GIA <span className="text-[10px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded font-mono font-bold">A6 LAYOUT READY</span>
          </h3>
          <p className="text-xs text-stone-500">Thiết lập thông tin đại lý bản quyền, bộ số may mắn và in ấn mẫu vé kiến thiết chuẩn truyền thống</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Configurations controller */}
        <div className="lg:col-span-5 bg-stone-950 border border-stone-850 p-5 rounded-xl space-y-4">
          
          <div className="space-y-1">
            <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Tên đại lý in vé</label>
            <input
              type="text"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value.toUpperCase())}
              className="bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-xs text-amber-400 w-full focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">{targetLength} Chữ số may mắn</label>
            <input
              type="text"
              maxLength={targetLength}
              value={activeTicketNo}
              onChange={(e) => setTicketNo(e.target.value.replace(/\D/g, '').slice(0, targetLength))}
              className="bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-xs tracking-widest font-mono font-bold text-stone-200 w-full focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Đài Vé Số</label>
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="bg-stone-900 border border-stone-800 rounded-lg px-2.5 py-1.5 text-xs text-stone-300 w-full focus:outline-none focus:border-amber-500"
              >
                {provinces.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Ngày Mở Thưởng</label>
              <input
                type="date"
                value={drawDate}
                onChange={(e) => setDrawDate(e.target.value)}
                className="bg-stone-900 border border-stone-800 text-stone-300 text-xs rounded-lg px-2 py-1.5 w-full focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Giá Vé Niêm Yết (VND)</label>
              <input
                type="number"
                value={ticketPrice}
                onChange={(e) => setTicketPrice(e.target.value)}
                className="bg-stone-900 border border-stone-800 text-stone-300 text-xs rounded-lg px-3 py-1.5 w-full focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Hotline Đại Lý</label>
              <input
                type="text"
                value={agencyPhone}
                onChange={(e) => setAgencyPhone(e.target.value)}
                className="bg-stone-900 border border-stone-800 text-stone-300 text-xs rounded-lg px-3 py-1.5 w-full focus:outline-none"
              />
            </div>
          </div>

          <p className="text-[9px] text-stone-600 leading-normal">
            (*) Hệ thống tự tạo mã vạch barcode đại lý và dấu mộc xác minh chuẩn vương quyền. Thích hợp in ấn khổ giấy A6 để lưu niệm.
          </p>

          <button
            onClick={handlePrint}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-stone-950 py-2.5 px-4 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:scale-[1.01] transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-stone-950" />
            <span>Kích Hoạt In Mẫu Vé Số</span>
          </button>
        </div>

        {/* Right Printable high fidelity A6 Ticket Template represents premium styling */}
        <div className="lg:col-span-7 flex justify-center">
          
          <div className="print:block w-full max-w-[420px] bg-gradient-to-r from-[#ffe082] via-[#fff8e1] to-[#ffe082] border-4 border-amber-600 p-5 rounded-xl shadow-2xl relative text-stone-900 overflow-hidden select-none font-sans" id="printable-area">
            
            {/* Visual decorative security stamp vector */}
            <div className="absolute -top-10 -left-10 w-36 h-36 bg-red-600/5 rounded-full border-4 border-dashed border-red-600/20 flex items-center justify-center rotate-45">
              <span className="text-[10px] text-red-600/10 font-bold font-mono">LUCKYSTAR VERIFIED</span>
            </div>

            {/* Ticket header information */}
            <div className="flex justify-between items-start border-b-2 border-dashed border-stone-400/40 pb-3.5 mb-3.5">
              <div>
                <h4 className="text-[11px] font-black tracking-wider text-amber-900 uppercase">XỔ SỐ KIẾN THIẾT HOÀNG GIA</h4>
                <p className="text-[10px] text-stone-700 font-bold uppercase tracking-wide flex items-center gap-1 text-red-700">
                  <MapPin className="w-3 h-3 text-red-600" /> ĐÀI {selectedProvince.toUpperCase()}
                </p>
                <p className="text-[9px] text-stone-600 mt-1 flex items-center gap-1 font-mono font-bold">
                  <Calendar className="w-2.5 h-2.5" /> Ngày Mở: {drawDate.split('-').reverse().join('/')}
                </p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-200 text-amber-900 border border-amber-350">
                  HỢP PHÁP VIP
                </span>
                <p className="text-[9px] text-stone-700 mt-1.5 font-bold font-mono">Sê-ri: <strong className="text-red-700 text-medium font-black">5K-28</strong></p>
              </div>
            </div>

            {/* Agent Signature stamp */}
            <div className="text-center my-4 space-y-1 border border-stone-400/20 bg-stone-50/50 p-2.5 rounded-lg">
              <p className="text-[9px] text-stone-500 uppercase tracking-wider font-bold">Nhà phân phối ủy quyền</p>
              <h5 className="text-xs font-black text-amber-950 font-serif">{agencyName}</h5>
              <p className="text-[8px] text-stone-550 font-mono">Đại lý Hotline: {agencyPhone} • 10.000đ / vé</p>
            </div>

            {/* Ticket Numbers output BIG AND POWERFUL */}
            <div className="bg-white border-2 border-amber-600/30 rounded-xl py-6 text-center select-all shadow-md relative my-4">
              <p className="text-[8px] text-[#8d6e63] uppercase tracking-widest font-mono font-bold absolute top-1 left-0 right-0">BỘ CHỮ SỐ MAY MẮN TRÚNG GIẢI</p>
              <span className="text-3xl sm:text-4xl font-extrabold font-mono tracking-[0.4em] text-red-600 text-glow-red pl-3 select-all">
                {activeTicketNo.padEnd(targetLength, '0')}
              </span>
            </div>

            {/* Fake printable Barcode and QR code representation */}
            <div className="flex justify-between items-center border-t border-stone-300 pt-3.5 mt-3.5 text-stone-600">
              <div className="space-y-1">
                {/* Barcode representation using custom lines font format */}
                <div className="flex items-end gap-[2px] h-7 bg-transparent pr-4">
                  {[...Array(24)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-stone-800"
                      style={{
                        width: `${i % 3 === 0 ? '3px' : '1.5px'}`,
                        height: `${20 + (i % 4) * 2}px`
                      }}
                    ></div>
                  ))}
                </div>
                <p className="text-[8px] text-stone-500 font-mono tracking-wider">MÃ VẠCH QUỐC GIA: *{ticketNo}*</p>
              </div>
              <div className="text-right">
                <p className="text-[8px] text-[#ff6f00] font-bold uppercase tracking-wider flex items-center justify-end gap-1 font-mono">
                  Mệnh giá: <strong className="text-sm font-black text-red-600 font-mono">{parseInt(ticketPrice, 10).toLocaleString('vi-VN')} VNĐ</strong>
                </p>
                <p className="text-[7px] text-stone-450 italic mt-1 font-medium text-right">In thử nghiệm tại LuckyStar Portal</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
