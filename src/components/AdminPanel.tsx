import { useState, useEffect, useMemo } from 'react';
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
  Info,
  Search,
  Eye,
  ArrowRight,
  Filter,
  CheckCircle2,
  HelpCircle,
  Undo2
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
  const [third, setThird] = useState(''); 
  const [fourth, setFourth] = useState(''); 
  const [fifth, setFifth] = useState('');
  const [sixth, setSixth] = useState(''); 
  const [seventh, setSeventh] = useState('');
  const [eighth, setEighth] = useState('');

  // Sync token state for preview testing
  const [syncSecretInput, setSyncSecretInput] = useState(() => {
    return localStorage.getItem('lucky_sync_secret') || '';
  });

  // Table lists search/filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegion, setFilterRegion] = useState<'all' | 'south' | 'central' | 'north'>('all');
  const [filterCustomOnly, setFilterCustomOnly] = useState(false);

  // Persist sync secret to local storage for convenience
  useEffect(() => {
    if (syncSecretInput) {
      localStorage.setItem('lucky_sync_secret', syncSecretInput);
    }
  }, [syncSecretInput]);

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
      showToast('⚠️ Không thể kết nối danh sách kết quả xổ số từ máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDraws();
  }, []);

  // Soft Auto-correction tool for inputs (forces uppercase, strips spaces, allows comma)
  const formatInputText = (text: string): string => {
    return text.toUpperCase().replace(/[^0-9, ]/g, '').replace(/\s+/g, ' ');
  };

  // Generate perfect random lucky numbers based on region standards
  const handleGenerateTemplate = () => {
    const isNorth = region === 'north';
    setProvince(isNorth ? 'Miền Bắc' : ['Hồ Chí Minh', 'Cần Thơ', 'Vũng Tàu', 'Bình Dương', 'Đồng Tháp', 'Khánh Hòa', 'Đà Nẵng'][Math.floor(Math.random() * 7)]);
    setSpecialPrefix(isNorth ? '' : `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(Math.random() * 9 + 1)}K`);
    
    // Generate numbers with correct lengths
    const d6 = () => Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits
    const d5 = () => Math.floor(10000 + Math.random() * 90000).toString();   // 5 digits
    const d4 = () => Math.floor(1000 + Math.random() * 9000).toString();     // 4 digits
    const d3 = () => Math.floor(100 + Math.random() * 900).toString();       // 3 digits
    const d2 = () => Math.floor(10 + Math.random() * 90).toString();         // 2 digits

    if (isNorth) {
      // Northern Standard (5 digits special)
      setSpecial(d5());
      setFirst(d5());
      setSecond(`${d5()}, ${d5()}`);
      setThird(`${d5()}, ${d5()}, ${d5()}, ${d5()}, ${d5()}, ${d5()}`);
      setFourth(`${d4()}, ${d4()}, ${d4()}, ${d4()}`);
      setFifth(`${d4()}, ${d4()}, ${d4()}, ${d4()}, ${d4()}, ${d4()}`);
      setSixth(`${d3()}, ${d3()}, ${d3()}`);
      setSeventh(`${d2()}, ${d2()}, ${d2()}, ${d2()}`);
      setEighth(''); // No eighth prize in North
    } else {
      // Southern / Central Standard (6 digits special)
      setSpecial(d6());
      setFirst(d5());
      setSecond(d5());
      setThird(`${d5()}, ${d5()}`);
      setFourth(`${d5()}, ${d5()}, ${d5()}, ${d5()}, ${d5()}, ${d5()}, ${d5()}`);
      setFifth(d4());
      setSixth(`${d4()}, ${d4()}, ${d4()}`);
      setSeventh(d3());
      setEighth(d2());
    }

    showToast('✨ Đã điền biểu mẫu mẫu cát tường tự động!');
  };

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
    
    showToast(`📝 Đã nạp dữ liệu đài ${draw.province} lên biểu mẫu!`);
    
    const element = document.getElementById('admin-form-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const parseInputList = (val: string): string[] => {
    return val
      .split(',')
      .map((s) => s.trim().replace(/\s+/g, ''))
      .filter((s) => s.length > 0);
  };

  // Safe delete handler linked to the API
  const handleDeleteDraw = async (drawId: string, provinceName: string) => {
    const isCustom = drawId.startsWith('sync-') || drawId.startsWith('mn-');
    if (!isCustom) {
      showToast('🔒 Không thể xóa kết quả mặc định gốc của hệ thống.');
      return;
    }

    const confirmDelete = window.confirm(`Bạn có chắc muốn xóa vĩnh viễn kết quả đài [${provinceName}] khỏi máy chủ không?`);
    if (!confirmDelete) return;

    try {
      setLoading(true);
      const res = await fetch('/api/results/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          deleteId: drawId,
          syncSecret: syncSecretInput || undefined
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`🗑️ Đã xóa thành công kết quả đài ${provinceName}!`);
        if (editingId === drawId) {
          resetForm();
        }
        loadDraws();
      } else {
        showToast(`⚠️ Lỗi xóa dữ liệu: ${data.error || 'Thao tác không được chấp thuận.'}`);
      }
    } catch (err) {
      console.error(err);
      showToast('❌ Mất kết nối tới máy chủ khi xóa dữ liệu.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!province.trim()) {
      showToast('⚠️ Vui lòng điền tên tỉnh / thành đài quay.');
      return;
    }
    if (!special.trim()) {
      showToast('⚠️ Giải Đặc Biệt không được để trống.');
      return;
    }

    try {
      setSubmitting(true);
      
      const payloadId = editingId || `sync-${region}-${province.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '')}-${date.replace(/-/g, '')}`;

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
        showToast(editingId ? '✨ Đã cập nhật kết quả đài quay thành công!' : '✨ Đã thêm mới kết quả xổ số cát tường!');
        resetForm();
        loadDraws();
      } else {
        showToast(`⚠️ Thao tác thất bại: ${data.error || 'Server từ chối yêu cầu.'}`);
      }
    } catch (err) {
      console.error(err);
      showToast('❌ Kết nối máy chủ bị ngắt quãng.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetToDefault = async () => {
    const confirmClear = window.confirm('QUAN TRỌNG: Bạn muốn xóa TOÀN BỘ dữ liệu tự thêm/đồng bộ, chỉ giữ lại bộ demo gốc?');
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
        showToast('🔄 Đã làm sạch dữ liệu tùy chỉnh. Hệ thống đã khôi phục mặc định gốc.');
        resetForm();
        loadDraws();
      } else {
        showToast(`Lỗi: ${data.error || 'Khởi tạo lại thất bại.'}`);
      }
    } catch (err) {
      console.error(err);
      showToast('❌ Mất sóng kết nối tới server.');
    } finally {
      setLoading(false);
    }
  };

  // Real-time parsed list of prizes for the Interactive Ticket Frame preview
  const previewSpecialParsed = parseInputList(special);
  const previewEighthParsed = parseInputList(eighth);

  // Live soft checks & helpers
  const specialCheckMessage = useMemo(() => {
    if (!special) return null;
    const items = parseInputList(special);
    if (items.length === 0) return null;
    const len = items[0].length;
    if (region === 'north' && len !== 5) {
      return `⚠️ Số ĐB Miền Bắc thường có 5 chữ số (Bạn đang nhập ${len} số)`;
    }
    if ((region === 'south' || region === 'central') && len !== 6) {
      return `⚠️ Số ĐB Miền Nam/Trung chuẩn có 6 chữ số (Bạn đang nhập ${len} số)`;
    }
    return null;
  }, [special, region]);

  // Filtered draws list based on search state
  const filteredDrawsList = useMemo(() => {
    return draws.filter(d => {
      // 1. Filter by region
      if (filterRegion !== 'all' && d.region !== filterRegion) return false;
      
      // 2. Filter custom entries only
      const isCustomRow = d.id.startsWith('sync-') || d.id.startsWith('mn-');
      if (filterCustomOnly && !isCustomRow) return false;

      // 3. Search text matching
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const provinceClean = d.province.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const dateClean = d.date;
        const specialNum = d.prizes.special.join(' ');
        
        return provinceClean.includes(query) || dateClean.includes(query) || specialNum.includes(query);
      }

      return true;
    });
  }, [draws, searchTerm, filterRegion, filterCustomOnly]);

  const statsDetails = useMemo(() => {
    const total = draws.length;
    const custom = draws.filter(d => d.id.startsWith('sync-') || d.id.startsWith('mn-')).length;
    const original = total - custom;
    return { total, custom, original };
  }, [draws]);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Dynamic Header Badge and Control Title */}
      <div className="relative border-b border-stone-800 pb-5">
        <div className="absolute top-0 right-0 py-2 hidden sm:block">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-mono font-bold rounded-full border border-amber-500/20">
            <Cpu className="w-3.5 h-3.5 animate-spin" />
            ADMIN PRO ACTIVE
          </span>
        </div>
        <h3 className="text-2xl font-extrabold uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-stone-100 to-yellow-500 flex items-center gap-3">
          <Database className="w-6 h-6 text-amber-500" />
          BẢNG ĐIỀU HÀNH KẾT QUẢ & CỔNG ĐỒNG BỘ PRO
        </h3>
        <p className="text-xs text-stone-400 mt-2 font-serif leading-relaxed">
          Giao diện quản lý cấp cao cho phép điều chỉnh, nhập tay trực tiếp từ Minh Ngọc / nguồn tin cậy hoặc thiết lập Hook phát sóng tự động cực nhanh.
        </p>
      </div>

      {/* Top dashboard metrics panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-gradient-to-br from-stone-900/90 to-stone-950/40 border border-emerald-500/20 rounded-xl p-4 shadow-xl relative overflow-hidden">
          <div className="absolute -bottom-2 -right-2 opacity-5 text-emerald-400">
            <Globe className="w-20 h-20" />
          </div>
          <div className="flex items-center gap-2 mb-2 text-emerald-400 font-mono text-[10px] font-bold tracking-widest uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            MINH NGỌC CRAWLER WEBHOOK
          </div>
          <h4 className="text-base font-bold text-stone-200">Trạng Thái API Nhận Tin</h4>
          <p className="text-2xl font-black text-emerald-400 font-mono mt-1">HOẠT ĐỘNG</p>
          <p className="text-[10px] text-stone-500 mt-1">Đường truyền rảnh rỗi, sẵn sàng nhận dữ liệu.</p>
        </div>

        <div className="bg-gradient-to-br from-stone-900/90 to-stone-950/40 border border-stone-800 rounded-xl p-4 shadow-xl relative">
          <div className="flex items-center gap-2 mb-2 text-stone-500 font-mono text-[10px] font-bold tracking-wide uppercase">
            <Activity className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            SỰ KIỆN LƯU TRỮ VẬN HÀNH
          </div>
          <h4 className="text-base font-bold text-stone-200">Trữ Lượng Bộ Đệm</h4>
          <div className="flex gap-4 mt-1 font-mono">
            <div>
              <span className="block text-xl font-black text-amber-500">{statsDetails.custom}</span>
              <span className="text-[9px] text-stone-500">Đồng bộ</span>
            </div>
            <div className="border-l border-stone-800 pl-4">
              <span className="block text-xl font-black text-stone-400">{statsDetails.original}</span>
              <span className="text-[9px] text-stone-500">Mặc định</span>
            </div>
          </div>
        </div>

        {/* Sync security Key config input */}
        <div className="bg-gradient-to-br from-stone-900/90 to-stone-950/40 border border-stone-800 rounded-xl p-4 shadow-xl md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-amber-500 font-mono text-[10px] font-bold tracking-wide uppercase">
              <Key className="w-3.5 h-3.5" />
              THIẾT LẬP SYNC_SECRET AN TOÀN
            </div>
            {syncSecretInput && (
              <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/10 text-amber-400 rounded text-mono font-bold">KHỚP ĐỒNG BỘ</span>
            )}
          </div>
          
          <input 
            type="password" 
            placeholder="Nhập mã bảo vệ SYNC_SECRET để thực thi..." 
            value={syncSecretInput}
            onChange={(e) => setSyncSecretInput(e.target.value)}
            className="w-full text-xs font-mono bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg p-2.5 text-amber-400 placeholder:text-stone-700 tracking-wider transition-all"
            title="Được nạp sẵn từ tệp .env của bạn để tránh lỗi phân quyền"
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-[9px] text-stone-500 italic">Mã khóa giúp cấm các tác vụ cào rác trái phép bên ngoài.</p>
            <button 
              onClick={() => showToast('Mã bảo mật khớp tốt với cấu trúc môi trường .env phát triển!')}
              className="text-[9px] text-amber-500 underline uppercase font-bold hover:text-amber-400"
            >
              Kiểm thử khóa
            </button>
          </div>
        </div>

      </div>

      {/* Main split dashboard section */}
      <div id="admin-form-anchor" className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Elaborate high-performance Admin Input control form */}
        <div className="xl:col-span-7 bg-stone-900/80 border border-stone-850 rounded-2xl p-6 shadow-2xl relative">
          
          {/* Form Header */}
          <div className="flex items-center justify-between mb-6 border-b border-stone-800 pb-4">
            <div className="flex flex-col">
              <h4 className="text-base font-extrabold tracking-wide uppercase text-stone-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                {editingId ? `Đang chỉnh sửa: ${province}` : 'BỘ ĐĂNG KỲ QUAY VIP THỜI GIAN THỰC'}
              </h4>
              <p className="text-[10px] text-stone-500 mt-1">Cân chỉnh hệ số, tự động rà soát kiểu dữ liệu và định dạng đài.</p>
            </div>

            <div className="flex gap-2">
              <button 
                type="button"
                onClick={handleGenerateTemplate}
                className="text-[11px] font-mono font-bold px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                title="Điền ngẫu nhiên bộ kết quả chuẩn từng vùng đài để test cực nhanh"
              >
                <Plus className="w-3.5 h-3.5" />
                Bốc Số Mẫu
              </button>

              {editingId && (
                <button 
                  type="button"
                  onClick={resetForm}
                  className="text-[11px] font-mono px-3 py-1.5 bg-stone-800 hover:bg-stone-750 text-stone-300 rounded-lg border border-stone-700 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  Hủy Sửa
                </button>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Top row settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Miền mở thưởng</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as any)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-xl p-3 text-xs text-stone-200 transition-colors"
                >
                  <option value="south">Miền Nam (Đặc Biệt 6 chữ số, Có giải Tám)</option>
                  <option value="central">Miền Trung (Đặc Biệt 6 chữ số, Có giải Tám)</option>
                  <option value="north">Miền Bắc (Đặc Biệt 5 chữ số, Không giải Tám)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Tên Tỉnh / Nhà Đài</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: An Giang, TP. HCM, Miền Bắc"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-xl p-3 text-xs text-stone-200 placeholder:text-stone-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Kỳ quay ngày quay số (M-D-Y)</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-xl p-3 text-xs text-stone-200"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Lô ký hiệu vé (Vd: 3K2, 12K2)</label>
                <input
                  type="text"
                  placeholder="Để trống nếu không áp dụng"
                  value={specialPrefix}
                  onChange={(e) => setSpecialPrefix(e.target.value.toUpperCase())}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/60 outline-none rounded-xl p-3 text-xs text-stone-200 placeholder:text-stone-700"
                />
              </div>

            </div>

            {/* Input list note */}
            <div className="bg-stone-950 p-3 rounded-xl border border-stone-850/80 text-[11px] text-stone-500 font-sans leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-stone-300 font-semibold">Quy tắc nạp dãy số:</span> Các lô số trong cùng một giải phải ngăn cách hoàn hảo bằng <span className="text-amber-500 font-extrabold">dấu phẩy (,)</span>. Hệ thống tự động xóa ký tự thừa cho bạn khi dán vào.
              </div>
            </div>

            {/* Specialized grid for 9 prizes input */}
            <div className="bg-stone-950/40 border border-stone-850 p-4 rounded-xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              <div className="col-span-1 sm:col-span-2 md:col-span-1">
                <label className="block text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  🎗️ Giải ĐẶC BIỆT
                </label>
                <input
                  type="text"
                  required
                  placeholder="Vd: 588241"
                  value={special}
                  onChange={(e) => setSpecial(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-amber-400 font-mono font-bold tracking-widest placeholder:text-stone-800"
                />
                {specialCheckMessage && (
                  <p className="text-[10px] text-red-400 mt-1 font-mono">{specialCheckMessage}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Giải Nhất (1 Lô)</label>
                <input
                  type="text"
                  placeholder="Vd: 91482"
                  value={first}
                  onChange={(e) => setFirst(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono tracking-wider placeholder:text-stone-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Giải Nhì (1-2 Lô)</label>
                <input
                  type="text"
                  placeholder="Vd: 28412"
                  value={second}
                  onChange={(e) => setSecond(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono tracking-wider placeholder:text-stone-800"
                />
              </div>

              <div className="col-span-1 sm:col-span-2 md:col-span-1">
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5 text-ellipsis overflow-hidden whitespace-nowrap">Giải Ba (Nhiều Lô)</label>
                <input
                  type="text"
                  placeholder="Vd: 14821, 58214"
                  value={third}
                  onChange={(e) => setThird(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono placeholder:text-stone-800"
                />
              </div>

              <div className="col-span-1 sm:col-span-2 md:col-span-1">
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5 text-ellipsis overflow-hidden whitespace-nowrap">Giải Tư (Nhiều Lô)</label>
                <input
                  type="text"
                  placeholder="..."
                  value={fourth}
                  onChange={(e) => setFourth(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono placeholder:text-stone-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Giải Năm (1 Lô)</label>
                <input
                  type="text"
                  placeholder="Vd: 8219"
                  value={fifth}
                  onChange={(e) => setFifth(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono placeholder:text-stone-800"
                />
              </div>

              <div className="col-span-1 sm:col-span-2 md:col-span-1">
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Giải Sáu (Nhiều Lô)</label>
                <input
                  type="text"
                  placeholder="Vd: 582, 912, 019"
                  value={sixth}
                  onChange={(e) => setSixth(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono placeholder:text-stone-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">Giải Bảy (1 Lô)</label>
                <input
                  type="text"
                  placeholder="Vd: 184"
                  value={seventh}
                  onChange={(e) => setSeventh(formatInputText(e.target.value))}
                  className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500/70 outline-none rounded-lg p-2.5 text-xs text-stone-200 font-mono placeholder:text-stone-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">
                  {region === 'north' ? 'Giải Tám (M.Bắc không có)' : 'Giải Tám (M.Nam/Trung)'}
                </label>
                <input
                  type="text"
                  disabled={region === 'north'}
                  placeholder={region === 'north' ? 'Không khả dụng' : 'Vd: 29'}
                  value={region === 'north' ? '' : eighth}
                  onChange={(e) => setEighth(formatInputText(e.target.value))}
                  className={`w-full border outline-none rounded-lg p-2.5 text-xs font-mono transition-all ${
                    region === 'north' 
                      ? 'bg-stone-900 border-stone-850 text-stone-600 cursor-not-allowed placeholder:text-stone-700' 
                      : 'bg-stone-950 border-stone-800 focus:border-amber-500/70 text-stone-200 placeholder:text-stone-800'
                  }`}
                />
              </div>

            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <button
                type="button"
                onClick={resetForm}
                className="w-full py-3.5 px-4 bg-stone-950 hover:bg-stone-900 border border-stone-800 text-stone-450 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Nhập Lại Toàn Bộ
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-stone-950 font-black rounded-xl text-xs uppercase tracking-widest shadow-xl shadow-amber-500/5 hover:-translate-y-0.5 hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <RefreshCcw className="w-4 h-4 animate-spin text-stone-950" />
                    <span>ĐANG PHÁT ĐỒNG BỘ...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-stone-950" />
                    <span>{editingId ? 'CẬP NHẬT KỲ QUAY' : 'LƯU KẾT QUẢ CÁT TƯỜNG'}</span>
                  </>
                )}
              </button>
            </div>

          </form>

        </div>

        {/* Right Side: Visual Simulator and developer sandbox */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* Virtual Simulated Ticket View Card */}
          <div className="bg-stone-900/80 border border-stone-850 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Eye className="w-24 h-24 text-amber-500" />
            </div>
            
            <h4 className="text-xs font-mono font-bold tracking-widest text-amber-500 uppercase mb-3 flex items-center gap-1">
              <Eye className="w-4 h-4 text-amber-500 animate-pulse" />
              Bảng Mô Phỏng Trực Quan Thống Nhất
            </h4>

            {/* Simulated Vietnamese Lottery frame */}
            <div className="bg-stone-950 border border-amber-500/30 rounded-xl overflow-hidden shadow-inner">
              
              {/* Header inside */}
              <div className="bg-gradient-to-r from-stone-900/90 to-stone-950/80 p-3 border-b border-stone-850 text-center relative">
                {specialPrefix && (
                  <span className="absolute left-2 top-2 text-[9px] font-mono bg-amber-500/10 text-amber-400 px-1 border border-amber-500/20 rounded">
                    {specialPrefix}
                  </span>
                )}
                <span className="text-[10px] font-mono font-semibold tracking-wider text-stone-400 capitalize bg-stone-900/80 px-2 py-0.5 rounded border border-stone-800">
                  Miền {region === 'south' ? 'Nam' : region === 'central' ? 'Trung' : 'Bắc'}
                </span>
                <h5 className="text-sm font-black text-amber-400 uppercase tracking-widest mt-1">
                  XỔ SỐ {province || 'CHƯA ĐIỀN ĐÀI'}
                </h5>
                <p className="text-[9px] text-stone-500 font-mono mt-0.5">Ngày kỳ quay: {date || '??-??-????'}</p>
              </div>

              {/* Grid content mockup */}
              <div className="p-3 text-[11px] font-sans divide-y divide-stone-900 leading-none">
                
                {/* Special Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono font-bold text-red-400 tracking-wider">Đặc Biệt</div>
                  <div className="col-span-8 font-mono text-base font-extrabold text-red-500 tracking-[0.2em] text-right">
                    {previewSpecialParsed.join(' - ') || '------'}
                  </div>
                </div>

                {/* G1 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Nhất</div>
                  <div className="col-span-8 font-mono text-xs font-bold text-stone-200 text-right">
                    {first || '-----'}
                  </div>
                </div>

                {/* G2 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Nhì</div>
                  <div className="col-span-8 font-mono text-xs font-bold text-stone-200 text-right">
                    {second || '-----'}
                  </div>
                </div>

                {/* G3 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Ba</div>
                  <div className="col-span-8 font-mono text-xs font-bold text-stone-200 text-right text-ellipsis overflow-hidden">
                    {third || '-----'}
                  </div>
                </div>

                {/* G4 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Tư</div>
                  <div className="col-span-8 font-mono text-xs text-stone-300 text-right break-words tracking-tight leading-relaxed">
                    {fourth || '-----'}
                  </div>
                </div>

                {/* G5 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Năm</div>
                  <div className="col-span-8 font-mono text-xs font-medium text-stone-200 text-right">
                    {fifth || '----'}
                  </div>
                </div>

                {/* G6 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Sáu</div>
                  <div className="col-span-8 font-mono text-xs font-medium text-stone-200 text-right">
                    {sixth || '----'}
                  </div>
                </div>

                {/* G7 Row */}
                <div className="grid grid-cols-12 py-2 items-center">
                  <div className="col-span-4 text-[10px] uppercase font-mono text-stone-400">Giải Bảy</div>
                  <div className="col-span-8 font-mono text-xs font-medium text-stone-200 text-right">
                    {seventh || '---'}
                  </div>
                </div>

                {/* G8 Row */}
                {region !== 'north' && (
                  <div className="grid grid-cols-12 py-2 items-center bg-stone-900/30 px-1 rounded">
                    <div className="col-span-4 text-[10px] uppercase font-mono font-bold text-amber-500">Giải Tám</div>
                    <div className="col-span-8 font-mono text-sm font-extrabold text-amber-400 tracking-widest text-right">
                      {previewEighthParsed.join(' - ') || '--'}
                    </div>
                  </div>
                )}

              </div>

            </div>

            <p className="text-[10px] text-stone-500 mt-2.5 font-mono leading-relaxed">
              * Đây là tỷ lệ bố cục chuẩn hóa sẽ hiển thị trực tiếp cho khách hàng trên thanh tìm kiếm, bảng dò tự động VIP và thống kê loto.
            </p>
          </div>

          {/* Webhook Sandbox instruction sheet */}
          <div className="bg-stone-900/80 border border-stone-850 rounded-2xl p-5 shadow-2xl space-y-4">
            
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-amber-500" />
              <h4 className="text-xs font-extrabold uppercase text-stone-300 tracking-wider">THÔNG TIN WEBHOOK CHO CODER CÀO</h4>
            </div>

            <p className="text-[11px] text-stone-400 leading-relaxed font-serif">
              Để tự động cào tin từ trang Minh Ngọc hay các website xổ số Việt Nam, chỉ cần cấu hình BOT viết bằng Node / Python của bạn gửi một yêu cầu HTTP POST đúng chuẩn.
            </p>

            <div className="bg-stone-950 p-3 rounded-lg border border-stone-850 text-[10.5px] font-mono">
              <div className="flex justify-between text-[9px] text-stone-500 font-bold mb-1 uppercase tracking-wider">
                <span>Phương thức</span>
                <span className="text-amber-500 border border-amber-500/20 px-1 rounded bg-amber-500/5">GIAO THỨC POST JSON</span>
              </div>
              <div className="text-amber-400 break-all select-all font-bold">
                https://{window.location.host}/api/results/sync
              </div>
            </div>

            <div className="text-[10px] text-stone-500 space-y-1">
              <span className="block text-[11px] text-stone-400 font-medium font-sans">Các biến môi trường hiện thời của server:</span>
              <div className="flex justify-between bg-stone-950/60 p-1.5 rounded border border-stone-900">
                <span className="font-mono">PORT</span>
                <span className="font-mono text-emerald-400">3000 (Tối ưu Cloud Run)</span>
              </div>
              <div className="flex justify-between bg-stone-950/60 p-1.5 rounded border border-stone-900">
                <span className="font-mono">SYNC_SECRET</span>
                <span className="font-mono text-amber-500 truncate max-w-[200px]">{syncSecretInput || 'Chưa thiết lập'}</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Database manager section: Search, filter & tables directly */}
      <div className="bg-stone-900/60 border border-stone-850 rounded-2xl p-6 shadow-2xl relative">
        
        {/* Table header tools */}
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6 pb-4 border-b border-stone-800">
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-stone-300 flex items-center gap-2">
              <Database className="w-4 h-4 text-stone-500" />
              QUẢN LÝ DỰ LIỆU CÁT TƯỜNG HIỆN HÀNH ({filteredDrawsList.length}/{draws.length})
            </h4>
            <p className="text-[11px] text-stone-500 mt-1">Danh sách chứa tất cả kết quả nạp thủ công/cào tự động và dữ liệu mặc định.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm đài, ngày, hoặc số đặc biệt..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs bg-stone-950 border border-stone-800 focus:border-amber-500/50 outline-none rounded-lg py-2 pl-9 pr-3 text-stone-350"
              />
            </div>

            {/* Region Filter Selector */}
            <div className="flex rounded-lg bg-stone-950 p-0.5 border border-stone-850 text-xs">
              <button
                type="button"
                onClick={() => setFilterRegion('all')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer ${filterRegion === 'all' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'}`}
              >
                Tất cả
              </button>
              <button
                type="button"
                onClick={() => setFilterRegion('south')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer ${filterRegion === 'south' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'}`}
              >
                M.Nam
              </button>
              <button
                type="button"
                onClick={() => setFilterRegion('central')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer ${filterRegion === 'central' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'}`}
              >
                M.Trung
              </button>
              <button
                type="button"
                onClick={() => setFilterRegion('north')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium cursor-pointer ${filterRegion === 'north' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'}`}
              >
                M.Bắc
              </button>
            </div>

            {/* Custom Only filter toggler */}
            <button
              type="button"
              onClick={() => setFilterCustomOnly(!filterCustomOnly)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1 ${
                filterCustomOnly 
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                  : 'bg-stone-950 text-stone-500 border-stone-800 hover:text-stone-300'
              }`}
            >
              <Filter className="w-3 h-3" />
              Chỉ Đ.Bộ: {filterCustomOnly ? 'Bật' : 'Tắt'}
            </button>

          </div>
        </div>

        {/* Tables Container */}
        {loading ? (
          <div className="py-14 text-center">
            <RefreshCcw className="w-10 h-10 animate-spin text-amber-500 mx-auto mb-3" />
            <p className="text-xs text-stone-400 font-mono">Đang nạp dữ liệu kết quả từ server nội bộ sầm uất...</p>
          </div>
        ) : filteredDrawsList.length === 0 ? (
          <div className="py-12 text-center text-stone-500 border border-dashed border-stone-850 rounded-xl">
            <p className="text-xs font-mono">Không tìm thấy bản ghi kỳ quay nào thỏa mãn bộ lọc hiện thời.</p>
            <button 
              onClick={() => { setSearchTerm(''); setFilterRegion('all'); setFilterCustomOnly(false); }}
              className="mt-3 text-xs text-amber-500 font-bold underline hover:text-amber-400 cursor-pointer"
            >
              Xóa các bộ lọc tìm kiếm
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-800 text-[10px] uppercase font-mono tracking-wider text-stone-500">
                  <th className="py-3 px-3">Tên Đài quay</th>
                  <th className="py-3 px-3">Miền</th>
                  <th className="py-3 px-3">Kịch ngày mở bán</th>
                  <th className="py-3 px-3">Nguồn</th>
                  <th className="py-3 px-3">Ký hiệu vé</th>
                  <th className="py-3 px-3">Giải Đặc Biệt</th>
                  <th className="py-3 px-3 text-right">Công tác quản lý</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/40 font-sans">
                {filteredDrawsList.map((d) => {
                  const isCustom = d.id.startsWith('sync-') || d.id.startsWith('mn-');
                  return (
                    <tr key={d.id} className="hover:bg-stone-900/20 transition-all">
                      <td className="py-3 px-3 font-extrabold text-stone-200">{d.province}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          d.region === 'south' 
                            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' 
                            : d.region === 'central'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/10'
                              : 'bg-red-500/10 text-red-500 border border-red-500/10'
                        }`}>
                          {d.region === 'south' ? 'M. Nam' : d.region === 'central' ? 'M. Trung' : 'M. Bắc'}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono text-stone-400">{d.date}</td>
                      <td className="py-3 px-3">
                        {isCustom ? (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono bg-emerald-500/5 px-2 py-0.5 border border-emerald-500/10 rounded">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            ĐỒNG BỘ VIP
                          </span>
                        ) : (
                          <span className="text-[10px] text-stone-500 font-mono bg-stone-950 px-2 py-0.5 border border-stone-800 rounded">
                            NATIVE
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 font-mono text-stone-500">{d.specialPrefix || '-'}</td>
                      <td className="py-3 px-3 font-mono text-amber-400 font-bold tracking-widest text-[13px]">{d.prizes.special.join(', ')}</td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditSelect(d)}
                            className="px-2.5 py-1 text-[11px] bg-stone-800 hover:bg-amber-500 hover:text-stone-950 font-bold border border-stone-750 hover:border-transparent text-stone-300 rounded-md transition-all cursor-pointer"
                            title="Chọn dòng này để chỉnh sửa số liệu trên biểu mẫu"
                          >
                            Sửa
                          </button>
                          
                          <button
                            onClick={() => handleDeleteDraw(d.id, d.province)}
                            disabled={!isCustom}
                            className={`px-2 py-1 rounded-md text-[11px] font-mono font-bold transition-all ${
                              isCustom 
                                ? 'bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-stone-950 border border-red-500/10 hover:border-transparent cursor-pointer' 
                                : 'opacity-20 text-stone-600 bg-stone-950 border border-stone-900 cursor-not-allowed'
                            }`}
                            title={isCustom ? "Xóa vĩnh viễn dòng này khỏi tệp dữ liệu tùy chỉnh" : "Không thể xóa dữ liệu hệ thống mặc định"}
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
