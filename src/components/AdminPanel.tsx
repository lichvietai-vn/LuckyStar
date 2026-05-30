import { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Check, 
  FileCode, 
  RefreshCcw, 
  Globe, 
  Key, 
  Database, 
  Sparkles, 
  Cpu, 
  Activity, 
  AlertTriangle,
  Info
} from 'lucide-react';
import { LotteryDraw } from '../types';

interface AdminPanelProps {
  showToast: (msg: string) => void;
}

export default function AdminPanel({ showToast }: AdminPanelProps) {
  const [draws, setDraws] = useState<LotteryDraw[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields State
  const [region, setRegion] = useState<'south' | 'central' | 'north'>('south');
  const [province, setProvince] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [specialPrefix, setSpecialPrefix] = useState('');

  // Prize fields
  const [special, setSpecial] = useState('');
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [third, setThird] = useState(''); // Comma separated
  const [fourth, setFourth] = useState(''); // Comma separated
  const [fifth, setFifth] = useState('');
  const [sixth, setSixth] = useState(''); // Comma separated
  const [seventh, setSeventh] = useState('');
  const [eighth, setEighth] = useState('');

  // Sync token state for preview testing
  const [syncSecretInput, setSyncSecretInput] = useState('');

  // Fetch current aggregated draws
  const loadDraws = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/results');
      const data = await res.json();
      if (data.success && Array.isArray(data.draws)) {
        setDraws(data.draws);
      }
    } catch (err) {
      console.error(err);
      showToast('Không thể kết nối danh sách kết quả xổ số.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDraws();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setProvince('');
    setSpecialPrefix('');
    setSpecial('');
    setFirst('');
    setSecond('');
    setThird('');
    setFourth('');
    setFifth('');
    setSixth('');
    setSeventh('');
    setEighth('');
  };

  const handleEditSelect = (draw: LotteryDraw) => {
    setEditingId(draw.id);
    setRegion(draw.region);
    setProvince(draw.province);
    setDate(draw.date);
    setSpecialPrefix(draw.specialPrefix || '');
    setSpecial(draw.prizes.special.join(', '));
    setFirst(draw.prizes.first.join(', '));
    setSecond(draw.prizes.second.join(', '));
    setThird(draw.prizes.third.join(', '));
    setFourth(draw.prizes.fourth.join(', '));
    setFifth(draw.prizes.fifth.join(', '));
    setSixth(draw.prizes.sixth.join(', '));
    setSeventh(draw.prizes.seventh.join(', '));
    setEighth((draw.prizes.eighth || []).join(', '));
    
    showToast(`Đã nạp thông tin đài ${draw.province} để chỉnh sửa.`);
    const element = document.getElementById('admin-form-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const parseInputList = (val: string): string[] => {
    return val
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!province.trim()) {
      showToast('Vui lòng nhập tên tỉnh / thành đài quay.');
      return;
    }
    if (!special.trim()) {
      showToast('Giải Đặc Biệt không được để trống.');
      return;
    }

    try {
      setSubmitting(true);
      
      const payloadId = editingId || `sync-${region}-${province.toLowerCase().replace(/[^a-z0-9]/g, '')}-${date.replace(/-/g, '')}`;

      const newDrawObject: LotteryDraw = {
        id: payloadId,
        region,
        province: province.trim(),
        date,
        specialPrefix: specialPrefix.trim() || undefined,
        prizes: {
          special: parseInputList(special),
          first: parseInputList(first),
          second: parseInputList(second),
          third: parseInputList(third),
          fourth: parseInputList(fourth),
          fifth: parseInputList(fifth),
          sixth: parseInputList(sixth),
          seventh: parseInputList(seventh),
          eighth: parseInputList(eighth)
        }
      };

      const res = await fetch('/api/results/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          syncSecret: syncSecretInput || undefined,
          draws: [newDrawObject]
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast(editingId ? 'Đã cập nhật kết quả đài quay thành công!' : 'Đã thêm mới kết quả xổ số thành công!');
        resetForm();
        loadDraws();
      } else {
        showToast(`Lỗi: ${data.error || 'Đồng bộ thất bại.'}`);
      }
    } catch (err) {
      console.error(err);
      showToast('Xảy ra lỗi kết nối khi đồng bộ kết quả.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetToDefault = async () => {
    const confirmClear = window.confirm('Bạn có chắc chắn muốn xóa tất cả kết quả tùy chỉnh và quay lại dữ liệu mặc định ban đầu không?');
    if (!confirmClear) return;

    try {
      setLoading(true);
      const res = await fetch('/api/results/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          reset: true,
          syncSecret: syncSecretInput || undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast('Đã xóa tất cả dữ liệu tùy chỉnh. Đã đặt lại dữ liệu gốc.');
        resetForm();
        loadDraws();
      } else {
        showToast(`Lỗi: ${data.error || 'Đặt lại thất bại'}`);
      }
    } catch (err) {
      console.error(err);
      showToast('Mất kết nối tới server.');
    } finally {
      setLoading(false);
    }
  };

  // Sample Minh Ngoc webhook body generator to help user synchronize
  const sampleJsonCode = `{
  "draws": [
    {
      "id": "mn-longan-20261125",
      "region": "south",
      "province": "Long An",
      "date": "2026-11-25",
      "prizes": {
        "special": ["159824"],
        "first": ["83921"],
        "second": ["27495"],
        "third": ["01948", "56823"],
        "fourth": ["92014", "11824", "73981", "03417", "65823", "24190", "58213"],
        "fifth": ["9412"],
        "sixth": ["1128", "8294", "4059"],
        "seventh": ["582"],
        "eighth": ["19"]
      },
      "specialPrefix": "LA-5K"
    }
  ],
  "syncSecret": "my_secure_sync_token_here"
}`;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Title block */}
      <div className="border-b border-stone-800 pb-4">
        <h3 className="text-xl font-extrabold uppercase tracking-wide text-stone-200 flex items-center gap-2">
          <Database className="w-5 h-5 text-amber-500 animate-pulse" />
          HỆ THỐNG QUẢN TRỊ TRUNG TÂM & ĐỒNG BỘ VIP
        </h3>
        <p className="text-xs text-stone-500">Cổng thiết lập, cập nhật tay kết quả xổ số đồng bộ trực tiếp với các nguồn phát hành.</p>
      </div>

      {/* Integration metrics widget for Minh Ngoc Status check */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dynamic Sync Status card */}
        <div className="bg-stone-900/60 border border-emerald-500/20 rounded-xl p-5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Globe className="w-20 h-20 text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono font-extrabold tracking-widest text-emerald-400 uppercase">CỔNG TIẾP NHẬN ĐỒNG BỘ</span>
          </div>
          <h4 className="text-lg font-bold text-stone-100 font-sans">Minh Ngọc API Status</h4>
          <p className="text-xs text-stone-400 mt-2 leading-relaxed font-serif">
            Cổng nhận dữ liệu tự động <code className="text-amber-500 bg-stone-950 px-1 py-0.5 rounded text-[10px]">/api/results/sync</code> đã được kích hoạt trực tiếp từ gốc server. Các công cụ thu thập tự động từ Minh Ngọc có thể gửi dữ liệu thời gian thực lên đây bằng giao thức JSON POST.
          </p>
          <div className="mt-4 pt-3 border-t border-stone-800 flex justify-between text-[11px] text-stone-500 font-mono">
            <span>Trạng thái kết nối:</span>
            <span className="text-emerald-400 font-bold">KẾT NỐI KHỎE</span>
          </div>
        </div>

        {/* Dynamic Security status */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-xl p-5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Key className="w-20 h-20 text-amber-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold tracking-widest text-amber-400 uppercase">THÔNG TIN MÃ hóa</span>
          </div>
          <h4 className="text-lg font-bold text-stone-100 font-sans">Bảo mật Token đồng bộ</h4>
          <p className="text-xs text-stone-400 mt-2 leading-relaxed">
            Sử dụng trường <code className="text-amber-500 bg-stone-950 px-1.5 py-0.5 rounded text-[10px]">syncSecret</code> trong payload nếu bạn đã cấu hình biến môi trường bảo vệ trên server để chặn các truy cập ngoài ý muốn.
          </p>
          
          <div className="mt-3">
            <input 
              type="text" 
              placeholder="Nhập mã bảo vệ nếu có..." 
              value={syncSecretInput}
              onChange={(e) => setSyncSecretInput(e.target.value)}
              className="w-full text-[11px] font-mono bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded p-2 text-amber-400 placeholder:text-stone-600"
            />
          </div>
        </div>

        {/* Database scale overview */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-xl p-5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Cpu className="w-20 h-20 text-amber-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono font-semibold tracking-widest text-[#bcaaa4] uppercase">QUY MÔ DỮ LIỆU</span>
          </div>
          <h4 className="text-lg font-bold text-stone-100 font-sans">Kho lưu trữ nội bộ</h4>
          
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="bg-stone-950 p-2.5 rounded-lg border border-stone-800/60 text-center">
              <span className="block text-2xl font-mono font-black text-amber-400">{draws.length}</span>
              <span className="text-[10px] text-stone-500 uppercase tracking-widest">Tổng bản ghi</span>
            </div>
            <div className="bg-stone-950 p-2.5 rounded-lg border border-stone-800/60 text-center flex flex-col justify-center items-center">
              <button 
                onClick={handleResetToDefault}
                className="text-[10px] font-mono font-extrabold text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                title="Khôi phục trạng thái ban đầu"
              >
                <RefreshCcw className="w-3.5 h-3.5" />
                Đặt lại gốc
              </button>
              <span className="text-[9px] text-stone-600 mt-1 italic">Reset database</span>
            </div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Left Form: Add/Edit draw results manually */}
        <div id="admin-form-anchor" className="xl:col-span-7 bg-stone-900/80 border border-stone-800 rounded-2xl p-6 shadow-2xl relative">
          <div className="flex items-center justify-between mb-6 border-b border-stone-800 pb-4">
            <h4 className="text-base font-extrabold tracking-wide uppercase text-stone-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {editingId ? `Cập Nhật Dữ Liệu: ${province}` : 'Nhập Kết Quả Thủ Công'}
            </h4>
            {editingId && (
              <button 
                onClick={resetForm}
                className="text-xs font-mono px-2.5 py-1 bg-stone-850 hover:bg-stone-800 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-stone-200 rounded-md transition-all cursor-pointer"
              >
                Hủy chế độ sửa
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Region Select */}
              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Miền mở thưởng</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                >
                  <option value="south">Miền Nam (Ký hiệu 6 chữ số Đặc Biệt)</option>
                  <option value="central">Miền Trung (Ký hiệu 6 chữ số Đặc Biệt)</option>
                  <option value="north">Miền Bắc (Đặc biệt 5 chữ số)</option>
                </select>
              </div>

              {/* Province input */}
              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Tên Tỉnh / Đài quay</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: TP. Hồ Chí Minh"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200 placeholder:text-stone-600"
                />
              </div>

              {/* Date selection */}
              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Ngày quay số (Y-M-D)</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                />
              </div>

              {/* Special prize character symbol */}
              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Ký hiệu vé (Vd: 5K1, LA-5K)</label>
                <input
                  type="text"
                  placeholder="Có thể bỏ trống"
                  value={specialPrefix}
                  onChange={(e) => setSpecialPrefix(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200 placeholder:text-stone-600"
                />
              </div>

            </div>

            <div className="border-t border-stone-800/50 pt-3">
              <p className="text-[10px] text-stone-500 font-mono mb-2 flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-amber-500" />
                Dãy số của các giải. Nếu giải có nhiều lô số rời nhau (giải ba, tư, sáu), ngăn cách bằng dấu phẩy (,).
              </p>
            </div>

            {/* Grid of Prizes entries */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              
              <div>
                <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-1">Giải ĐẶC BIỆT</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: 829415"
                  value={special}
                  onChange={(e) => setSpecial(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-amber-400 font-mono tracking-widest font-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Nhất</label>
                <input
                  type="text"
                  placeholder="Ví dụ: 62843"
                  value={first}
                  onChange={(e) => setFirst(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Nhì</label>
                <input
                  type="text"
                  placeholder="Ví dụ: 19754"
                  value={second}
                  onChange={(e) => setSecond(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Ba (Nhóm 2 số)</label>
                <input
                  type="text"
                  placeholder="58321, 89104"
                  value={third}
                  onChange={(e) => setThird(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Tư (Nhóm 7 số)</label>
                <input
                  type="text"
                  placeholder="..."
                  value={fourth}
                  onChange={(e) => setFourth(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Năm</label>
                <input
                  type="text"
                  placeholder="Ví dụ: 1842"
                  value={fifth}
                  onChange={(e) => setFifth(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Sáu (Nhóm 3 số)</label>
                <input
                  type="text"
                  placeholder="Vd: 8219, 0234, 7731"
                  value={sixth}
                  onChange={(e) => setSixth(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Bảy</label>
                <input
                  type="text"
                  placeholder="Ví dụ: 291"
                  value={seventh}
                  onChange={(e) => setSeventh(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Giải Tám</label>
                <input
                  type="text"
                  placeholder="Ví dụ: 84"
                  value={eighth}
                  onChange={(e) => setEighth(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2 text-xs text-stone-200 font-mono tracking-wider"
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-6 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-400 text-stone-950 shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-[1.01] transition-all cursor-pointer"
            >
              {submitting ? (
                <span>ĐANG GHI DỮ LIỆU...</span>
              ) : (
                <>
                  <Check className="w-4 h-4 text-stone-950 border border-stone-950/20 rounded-full p-0.5" />
                  <span>XÁC NHẬN LƯU VÀ ĐỒNG BỘ</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Info pane: Copy payload layout + developer guides */}
        <div className="xl:col-span-5 flex flex-col gap-6">
          
          <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-6 shadow-2xl relative">
            <h4 className="text-sm font-extrabold tracking-wide uppercase text-stone-300 flex items-center gap-2 mb-3">
              <FileCode className="w-4 h-4 text-amber-500" />
              Cách Thức Đồng Bộ Với Minh Ngọc
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed font-serif">
              Để tích hợp webhook cào dữ liệu từ trang Minh Ngọc hoặc ddos xổ số khác của bạn, bạn chỉ cần điều hướng mã gửi tin (crawler) bắn một request định dạng JSON POST tới đường dẫn sau:
            </p>
            
            <div className="bg-stone-950 rounded-lg p-3 my-3 text-xs border border-stone-850 select-text overflow-x-auto">
              <div className="text-amber-500 font-mono font-bold uppercase mb-1 flex items-center gap-1 text-[10px]">
                <span className="bg-amber-500/15 text-amber-400 text-[9px] px-1.5 py-0.2 rounded border border-amber-500/10">POST</span>
                Tới Endpoint
              </div>
              <code className="text-stone-300 font-mono text-[10.5px]">
                https://{window.location.host}/api/results/sync
              </code>
            </div>

            <p className="text-xs text-stone-400 mb-2 leading-relaxed">
              Dưới đây là một cấu trúc JSON mẫu mà code cào của bạn nên gửi lên máy chủ:
            </p>

            <pre className="bg-stone-950 p-3 rounded-lg text-stone-300 font-mono text-[9.5px] overflow-auto max-h-56 select-text border border-stone-800 leading-normal">
              {sampleJsonCode}
            </pre>
          </div>

          <div className="bg-stone-900/40 border border-stone-800/60 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-extrabold text-stone-300 uppercase tracking-widest font-mono">
              ⚡ Hỗ trợ phát triển nhanh
            </h4>
            <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
              Khi thêm mới hoặc cập nhật một kết quả đài quay bất kỳ, các biểu đồ, dải số VIP, trang Thống Kê Vàng dốc lực phân tích và bảng Dò Vé Số VIP sẽ tự động thích ứng với cấu trúc dữ liệu mới mà không cần biên dịch lại mã nguồn!
            </p>
          </div>

        </div>

      </div>

      {/* Grid List of Current draws to view & modify directly in UI */}
      <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 shadow-xl relative">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-stone-300">Danh Sách Kỳ Quay Hiện Có ({draws.length})</h4>
          <span className="text-[10px] font-mono text-stone-500 uppercase">Bấm sửa để hiệu chỉnh hoặc nạp dữ liệu</span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-stone-500 text-xs font-mono">Đang tải trữ lượng kết quả từ máy chủ...</div>
        ) : draws.length === 0 ? (
          <div className="py-8 text-center text-stone-500 text-xs">Chưa có bản ghi nào lưu hữu hiệu.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-800 text-[10px] uppercase font-mono tracking-wider text-stone-400">
                  <th className="py-3 px-2">Đài quay</th>
                  <th className="py-3 px-2">Miền</th>
                  <th className="py-3 px-2">Ngày</th>
                  <th className="py-3 px-2">Ký hiệu</th>
                  <th className="py-3 px-2">Giải Đặc Biệt</th>
                  <th className="py-3 px-2 text-right">Tác vụ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/50">
                {draws.map((d) => (
                  <tr key={d.id} className="hover:bg-stone-900/40 transition-colors">
                    <td className="py-2.5 px-2 font-bold text-stone-200">{d.province}</td>
                    <td className="py-2.5 px-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        d.region === 'south' 
                          ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' 
                          : d.region === 'central'
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10'
                            : 'bg-red-500/10 text-red-400 border border-red-500/10'
                      }`}>
                        {d.region === 'south' ? 'M. Nam' : d.region === 'central' ? 'M. Trung' : 'M. Bắc'}
                      </span>
                    </td>
                    <td className="py-2.5 px-2 font-mono text-stone-400">{d.date}</td>
                    <td className="py-2.5 px-2 font-mono text-stone-500">{d.specialPrefix || '-'}</td>
                    <td className="py-2.5 px-2 font-mono text-amber-500 font-extrabold tracking-widest">{d.prizes.special.join(', ')}</td>
                    <td className="py-2.5 px-2 text-right flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEditSelect(d)}
                        className="px-2.5 py-1 text-[10px] bg-stone-800 hover:bg-amber-500 hover:text-stone-950 font-bold border border-stone-750 hover:border-transparent text-stone-300 rounded transition-all cursor-pointer"
                      >
                        Sửa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
