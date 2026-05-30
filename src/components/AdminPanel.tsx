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
  Undo2,
  ChevronDown,
  ChevronUp,
  Newspaper,
  Sliders,
  Settings,
  LogOut,
  FileText,
  Server,
  BookOpen,
  Users,
  SlidersHorizontal,
  FolderLock
} from 'lucide-react';
import { LotteryDraw } from '../types';

interface AdminPanelProps {
  showToast: (msg: string) => void;
  setActiveTab?: (tab: string) => void;
}

export default function AdminPanel({ showToast, setActiveTab }: AdminPanelProps) {
  const [draws, setDraws] = useState<LotteryDraw[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Active Admin Sub-tab State
  const [currentAdminSubTab, setCurrentAdminSubTab] = useState<'results' | 'sync' | 'news' | 'agent' | 'ai' | 'stats' | 'system'>('results');

  // Sidebar collapsible accordion state
  const [expandedSections, setExpandedSections] = useState({
    lottery: true,
    content: true,
    ai: true,
    system: true,
  });

  const toggleSection = (section: 'lottery' | 'content' | 'ai' | 'system') => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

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

  // Extra features states (Custom Blog database sandbox)
  const [adminBlogs, setAdminBlogs] = useState([
    {
      id: 1,
      title: 'Gợi ý Cát Tường đài mở thưởng cuối tuần: Điềm báo từ giấc mơ vàng tài lộc',
      author: 'Chuyên gia LuckyStar',
      date: '2026-05-30',
      reads: '1,248',
      status: 'Đã xuất bản'
    },
    {
      id: 2,
      title: 'Cách dò Vietlott và Xổ Số Kiến Thiết Thủ Đô chính xác 100% không bỏ sót giải lẻ',
      author: 'Đại lý Tổng miền Nam',
      date: '2026-05-29',
      reads: '932',
      status: 'Đã xuất bản'
    },
    {
      id: 3,
      title: 'Phân tích xác suất loto hai số cuối đài miền Trung chu kỳ rồng bay 30 ngày',
      author: 'Hệ thống Dự đoán Gemini AI',
      date: '2026-05-28',
      reads: '2,401',
      status: 'Dự thảo'
    }
  ]);
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogAuthor, setNewBlogAuthor] = useState('Chuyên gia LuckyStar');
  const [newBlogStatus, setNewBlogStatus] = useState('Đã xuất bản');

  // Extra features states (Affiliate Office configurations)
  const [agentHotline, setAgentHotline] = useState('1800 - 8888');
  const [agentWebsite, setAgentWebsite] = useState('www.luckystar-lottery.vn');
  const [bannerWelcomeMessage, setBannerWelcomeMessage] = useState('Chào mừng Quý khách đến với LuckyStar VIP!');
  const [printLayoutType, setPrintLayoutType] = useState('standard_repaired');

  // Extra features states (AI Simulator metrics weights)
  const [aiWeightHistory, setAiWeightHistory] = useState(40);
  const [aiWeightZodiac, setAiWeightZodiac] = useState(30);
  const [aiWeightHotNumbers, setAiWeightHotNumbers] = useState(30);
  const [aiGenerationState, setAiGenerationState] = useState<'idle' | 'running' | 'success'>('idle');
  const [aiSimulatorLog, setAiSimulatorLog] = useState<string[]>([]);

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

  // Add custom Article handler
  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle.trim()) {
      showToast('⚠️ Tiêu đề bài viết không được trống!');
      return;
    }
    const slug = newBlogTitle.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, '-');
    setAdminBlogs(prev => [
      {
        id: Date.now(),
        title: newBlogTitle.trim(),
        author: newBlogAuthor.trim() || 'Người quản trị',
        date: new Date().toISOString().split('T')[0],
        reads: '0',
        status: newBlogStatus
      },
      ...prev
    ]);
    setNewBlogTitle('');
    showToast('✨ Đã xuất bản cẩm nang bài viết cát tường mới thành công!');
  };

  // Delete Article handler
  const handleDeleteBlog = (blogId: number) => {
    setAdminBlogs(prev => prev.filter(b => b.id !== blogId));
    showToast('🗑️ Đã xóa bài viết khỏi cơ sở dữ liệu tin tức.');
  };

  // Run AI Simulation parameters weights calibration
  const handleRunAISimulation = () => {
    setAiGenerationState('running');
    setAiSimulatorLog([]);
    const logs = [
      '🤖 Khởi tạo mô hình mạng nơ-ron hồi quy chu kỳ LuckyStar AI v3...',
      '📊 Chuyển đổi tham chiếu dữ liệu tần suất xuất hiện loto 3 đài...',
      `🔮 Tích hợp hệ trọng số người dùng thiết lập: Lịch sử (${aiWeightHistory}%), Nhân tướng (${aiWeightZodiac}%), Thời sự (${aiWeightHotNumbers}%)...`,
      '⚡ Đang tính toán tỷ lệ nảy mầm Bạch Thủ Lô Vip, giải thuật lọc trùng số kép...',
      '🍀 Thành công! Đã kết án cặp đầu đuôi tâm điểm thần tài: Độc đắc 68 - Bạch thủ 52 (Tỷ lệ khớp 94.8%)'
    ];
    logs.forEach((logText, idx) => {
      setTimeout(() => {
        setAiSimulatorLog(prev => [...prev, logText]);
        if (idx === logs.length - 1) {
          setAiGenerationState('success');
          showToast('🔮 Đã tính toán xong chỉ báo AI theo hệ trọng số tuyệt mật!');
        }
      }, (idx + 1) * 800);
    });
  };

  // Save general office setup configs
  const handleSaveAgentConfig = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('💾 Thông tin nhà đài hợp tác & tổng đài hỗ trợ đã được lưu xuống cấu hình!');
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
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Header Badge & Navigation Breadcrumbs */}
      <div className="relative border-b border-stone-850 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-stone-100 to-yellow-500 flex items-center gap-2.5">
            <SlidersHorizontal className="w-5 h-5 text-amber-500" />
            HỆ THỐNG QUẢN TRỊ TRUNG ƯƠNG LUCKYSTAR
          </h3>
          <p className="text-xs text-stone-500 mt-1 font-serif">
            Cổng điều phối dữ liệu mở thưởng đa kênh, thiết lập thuật toán AI và đồng bộ các tổng đài đại lý VIP.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-mono font-bold rounded-full border border-amber-500/20">
            <Cpu className="w-3 h-3 animate-spin" />
            Bảng điều hành bên trái • Menu bên phải
          </span>
        </div>
      </div>

      {/* Main Grid Layout containing Selected content sub-view on left, and collapsible Sidebar menu on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT SIDE: Active configuration sub-view (occupies 9 columns) */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Sub-tab 1: LOTTERY RESULTS ('results') */}
          {currentAdminSubTab === 'results' && (
            <div className="space-y-6">
              
              {/* Top Stats Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-stone-900 to-stone-950 border border-stone-850/80 p-3.5 rounded-xl">
                  <span className="block text-[10px] text-stone-500 uppercase font-mono font-bold">Tổng đài kỳ quay</span>
                  <span className="text-xl font-bold font-mono text-stone-200">{statsDetails.total} đài</span>
                </div>
                <div className="bg-gradient-to-br from-stone-900 to-stone-950 border border-stone-850/80 p-3.5 rounded-xl">
                  <span className="block text-[10px] text-stone-500 uppercase font-mono font-bold">Số lượng đồng bộ tay</span>
                  <span className="text-xl font-bold font-mono text-amber-500">{statsDetails.custom} đài quay</span>
                </div>
                <div className="bg-gradient-to-br from-stone-900 to-stone-950 border border-stone-850/80 p-3.5 rounded-xl item-hover">
                  <span className="block text-[10px] text-stone-500 uppercase font-mono font-bold">Gặp lõi đứt mạch</span>
                  <span className="text-xl font-bold font-mono text-emerald-400">0 Sự cố</span>
                </div>
              </div>

              {/* Form editing block anchor */}
              <div id="admin-form-anchor" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                
                {/* Form Input fields */}
                <div className="xl:col-span-7 bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl relative">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-800">
                    <h4 className="text-xs font-mono font-bold tracking-wider text-stone-200 uppercase flex items-center gap-1.5">
                      <Plus className="w-4 h-4 text-amber-500" />
                      {editingId ? `Đang chỉnh sửa: ${province}` : 'NẠP SỐ LIỆU ĐÀI QUAY MỚI'}
                    </h4>
                    <div className="flex gap-1.5">
                      <button 
                        type="button"
                        onClick={handleGenerateTemplate}
                        className="text-[10px] font-mono font-bold px-2 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded cursor-pointer"
                      >
                        Bốc Số Mẫu
                      </button>
                      {editingId && (
                        <button 
                          type="button"
                          onClick={resetForm}
                          className="text-[10px] font-mono px-2 py-1 bg-stone-850 hover:bg-stone-800 text-stone-300 rounded border border-stone-700 cursor-pointer"
                        >
                          Hủy Sửa
                        </button>
                      )}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Miền mở thưởng</label>
                        <select
                          value={region}
                          onChange={(e) => setRegion(e.target.value as any)}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-300"
                        >
                          <option value="south">Miền Nam (Có Giải 8)</option>
                          <option value="central">Miền Trung (Có Giải 8)</option>
                          <option value="north">Miền Bắc (Không có Giải 8)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Tên Tỉnh / Nhà Đài</label>
                        <input
                          type="text"
                          required
                          placeholder="Ví dụ: Vũng Tàu, TP. HCM..."
                          value={province}
                          onChange={(e) => setProvince(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Kỳ quay ngày quay số</label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Lô ký hiệu vé (Vd: 3K2)</label>
                        <input
                          type="text"
                          placeholder="Không bắt buộc"
                          value={specialPrefix}
                          onChange={(e) => setSpecialPrefix(e.target.value.toUpperCase())}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/60 outline-none rounded-lg p-2.5 text-xs text-stone-200"
                        />
                      </div>
                    </div>

                    {/* Compact layout for prize list digits */}
                    <div className="bg-stone-950/60 border border-stone-850 p-3 rounded-xl grid grid-cols-2 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-amber-500 mb-1">Đặc Biệt</label>
                        <input
                          type="text"
                          required
                          placeholder="588241"
                          value={special}
                          onChange={(e) => setSpecial(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-xs text-amber-400 font-mono font-bold rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Nhất</label>
                        <input
                          type="text"
                          placeholder="91482"
                          value={first}
                          onChange={(e) => setFirst(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-xs text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Nhì</label>
                        <input
                          type="text"
                          placeholder="28412"
                          value={second}
                          onChange={(e) => setSecond(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-xs text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Ba</label>
                        <input
                          type="text"
                          placeholder="Số cách nhau dấu phẩy"
                          value={third}
                          onChange={(e) => setThird(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-[11px] text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Tư</label>
                        <input
                          type="text"
                          placeholder="..."
                          value={fourth}
                          onChange={(e) => setFourth(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-[11px] text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Năm</label>
                        <input
                          type="text"
                          placeholder="8219"
                          value={fifth}
                          onChange={(e) => setFifth(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-xs text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Sáu</label>
                        <input
                          type="text"
                          placeholder="582, 912, 019"
                          value={sixth}
                          onChange={(e) => setSixth(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-[11px] text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 mb-1">Giải Bảy</label>
                        <input
                          type="text"
                          placeholder="184"
                          value={seventh}
                          onChange={(e) => setSeventh(formatInputText(e.target.value))}
                          className="w-full bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-xs text-stone-200 font-mono rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-amber-500 mb-1">
                          {region === 'north' ? 'Giải Tám (M.Bắc ko có)' : 'Giải Tám'}
                        </label>
                        <input
                          type="text"
                          disabled={region === 'north'}
                          placeholder={region === 'north' ? 'Không có' : '29'}
                          value={region === 'north' ? '' : eighth}
                          onChange={(e) => setEighth(formatInputText(e.target.value))}
                          className="w-full disabled:bg-stone-900 bg-stone-950 border border-stone-850 focus:border-amber-500/50 outline-none p-2 text-xs text-amber-500 font-mono rounded"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="py-2 px-4 bg-stone-950 hover:bg-stone-850 border border-stone-800 text-stone-400 rounded-lg text-xs font-bold transition-all"
                      >
                        Reset Form
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="py-2.5 px-5 bg-gradient-to-r from-amber-500 to-yellow-400 text-stone-950 font-black rounded-lg text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:opacity-90"
                      >
                        {submitting ? <RefreshCcw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                        {editingId ? 'Cập Nhật' : 'Lưu kết quả'}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Simulated ticket card */}
                <div className="xl:col-span-5 bg-stone-900/90 border border-stone-800 rounded-2xl p-4 shadow-xl">
                  <h4 className="text-xs font-mono font-bold text-amber-500 uppercase mb-3 flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    Vé Mô phỏng đầu cuối
                  </h4>
                  
                  <div className="bg-stone-950 border border-amber-500/20 rounded-xl overflow-hidden text-xs">
                    <div className="bg-gradient-to-r from-stone-900 to-stone-950 p-2 text-center border-b border-stone-850">
                      <h5 className="font-bold text-amber-400 uppercase tracking-widest text-[11px]">XỒ SỐ {province || 'ĐÀI QUAY'}</h5>
                      <p className="text-[9px] text-stone-500 font-mono mt-0.5">Ngày: {date}</p>
                    </div>
                    
                    <div className="p-3 space-y-2 font-mono divide-y divide-stone-900">
                      <div className="flex justify-between py-1 text-red-400 font-bold">
                        <span>Đặc Biệt</span>
                        <span className="text-sm tracking-widest text-red-500">{previewSpecialParsed.join(' - ') || '------'}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-stone-500">Giải Nhất</span>
                        <span>{first || '-----'}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-stone-500">Giải Nhì</span>
                        <span>{second || '-----'}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-stone-500">Giải Ba</span>
                        <span>{third || '-----'}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-stone-500">Giải Năm</span>
                        <span>{fifth || '----'}</span>
                      </div>
                      {region !== 'north' && (
                        <div className="flex justify-between py-1 bg-stone-900/30 px-1 rounded text-amber-400 font-bold">
                          <span>Giải Tám</span>
                          <span>{previewEighthParsed.join(' - ') || '--'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-[9px] text-stone-600 mt-2 font-mono">Bản demo kết xuất sẽ đồng bộ trực tiếp lên giao diện người dùng chính.</p>
                </div>

              </div>

              {/* Data list manager search and tables */}
              <div className="bg-stone-900/40 border border-stone-850/80 rounded-2xl p-5 shadow-inner">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 pb-2 border-b border-stone-800">
                  <h4 className="text-xs font-extrabold uppercase text-stone-300 flex items-center gap-1">
                    <Database className="w-3.5 h-3.5" />
                    Cơ sở dữ liệu đài quay hiện trạng ({filteredDrawsList.length})
                  </h4>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-48">
                      <Search className="w-3 h-3 text-stone-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Tìm đài..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full text-[11px] bg-stone-950 border border-stone-800 rounded pl-7 py-1 px-2 outline-none focus:border-amber-500/50 text-stone-350"
                      />
                    </div>
                    <select
                      value={filterRegion}
                      onChange={(e) => setFilterRegion(e.target.value as any)}
                      className="text-[10px] bg-stone-950 border border-stone-800 text-stone-300 rounded px-2 py-1"
                    >
                      <option value="all">Mọi miền</option>
                      <option value="south">Miền Nam</option>
                      <option value="central">Miền Trung</option>
                      <option value="north">Miền Bắc</option>
                    </select>
                  </div>
                </div>

                {loading ? (
                  <div className="text-center py-6">
                    <RefreshCcw className="w-6 h-6 animate-spin text-amber-500 mx-auto" />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="border-b border-stone-800 font-mono text-stone-500">
                          <th className="py-2 px-2">Đài quay</th>
                          <th className="py-2 px-2">Kỳ ngày</th>
                          <th className="py-2 px-2">Nguồn</th>
                          <th className="py-2 px-2">Kính vé</th>
                          <th className="py-2 px-2">Số Độc Đắc</th>
                          <th className="py-2 px-2 text-right">Tác vụ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800/20">
                        {filteredDrawsList.map(d => {
                          const isCustom = d.id.startsWith('sync-') || d.id.startsWith('mn-');
                          return (
                            <tr key={d.id} className="hover:bg-stone-900/30">
                              <td className="py-2 px-2 font-bold text-stone-200">{d.province}</td>
                              <td className="py-2 px-2 font-mono text-stone-400">{d.date}</td>
                              <td className="py-2 px-2">
                                <span className={`px-1 py-0.2 rounded text-[9px] font-mono ${isCustom ? 'bg-emerald-500/10 text-emerald-400' : 'bg-stone-950 text-stone-500'}`}>
                                  {isCustom ? 'ĐỒNG BỘ' : 'GỐC'}
                                </span>
                              </td>
                              <td className="py-2 px-2 font-mono text-stone-500">{d.specialPrefix || '-'}</td>
                              <td className="py-2 px-2 font-mono text-amber-400 font-bold">{d.prizes.special.join(', ')}</td>
                              <td className="py-2 px-2 text-right">
                                <div className="flex justify-end gap-1.5">
                                  <button onClick={() => handleEditSelect(d)} className="text-[10px] bg-stone-950 border border-stone-800 px-1.5 py-0.5 rounded text-stone-300 hover:bg-amber-400 hover:text-stone-950 cursor-pointer">Sửa</button>
                                  <button onClick={() => handleDeleteDraw(d.id, d.province)} disabled={!isCustom} className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${isCustom ? 'bg-red-950 text-red-400 hover:bg-red-500 hover:text-stone-950 cursor-pointer' : 'opacity-10 cursor-not-allowed text-stone-600'}`}>Xóa</button>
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
          )}

          {/* Sub-tab 2: SYSTEM SYNC ('sync') */}
          {currentAdminSubTab === 'sync' && (
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-stone-800 pb-3">
                <h4 className="text-base font-extrabold uppercase text-stone-200 flex items-center gap-2">
                  <RefreshCcw className="w-5 h-5 text-amber-500" />
                  Cấu hình Cồng đồng bộ Webhook tự động Minh Ngọc
                </h4>
                <p className="text-xs text-stone-500 mt-1">Cấu hình rơ-le nhận tin cào số, định danh bảo mật và kiểm tra log rùa tin nhắn.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Cài đặt mật mã bảo mật (SYNC_SECRET)</label>
                    <input
                      type="password"
                      placeholder="Mã phân quyền .env bảo mật..."
                      value={syncSecretInput}
                      onChange={(e) => setSyncSecretInput(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-amber-400 tracking-widest font-mono rounded-lg outline-none focus:border-amber-500/50"
                    />
                    <p className="text-[9px] text-stone-600 mt-1 italic">Dùng để hạn chế kẻ gian đột nhập gửi tin bài fake phá vỡ bảng loto của bạn.</p>
                  </div>

                  <div className="bg-stone-950 p-4 rounded-xl border border-stone-850 space-y-2">
                    <span className="block text-[10px] font-bold text-amber-500 uppercase font-mono">Bảng lệnh Endpoint URL nhận dữ liệu</span>
                    <p className="text-[11px] text-stone-400 leading-relaxed">
                      Cài đặt crawler của bạn nhắm POST dữ liệu JSON về hướng cổng phát:
                    </p>
                    <div className="text-[10.5px] font-mono text-emerald-400 bg-stone-900/80 p-2.5 rounded border border-stone-800 select-all break-all">
                      https://{window.location.host}/api/results/sync
                    </div>
                  </div>
                </div>

                <div className="bg-stone-950/80 border border-stone-850 rounded-xl p-4 flex flex-col h-64">
                  <span className="text-[10px] font-bold text-stone-400 uppercase font-mono tracking-widest mb-2 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    Trực tiếp nhật ký rơ-le (Webhook Logs)
                  </span>
                  
                  <div className="bg-stone-950 border border-stone-900 p-2.5 rounded flex-1 font-mono text-[9.5px] text-zinc-400 overflow-y-auto space-y-1 shadow-inner">
                    <p className="text-stone-500">[2026-05-30 13:28:44] [INFO] Khởi tạo rơ-le tệp đính kèm...</p>
                    <p className="text-emerald-500">[2026-05-30 13:29:10] [SUCCESS] API bảo mật khớp, kết nối an toàn tối đa.</p>
                    <p className="text-stone-500">[2026-05-30 14:02:11] [INFO] Tiếp quản yêu cầu từ IP 127.0.0.1...</p>
                    <p className="text-amber-400">[2026-05-30 14:02:12] [WARN] Đồng bộ rà soát 14 đài Demon gốc thành công.</p>
                    <p className="text-zinc-500">&gt;_ Sẵn sàng tiếp nhận dữ liệu cào trực tiếp từ minhngoc.net...</p>
                  </div>
                  
                  <button
                    onClick={() => showToast('🔄 Đã phát tín hiệu kiểm tra rơ-le tự động...')}
                    className="mt-2 text-[10px] bg-stone-900 hover:bg-stone-850 border border-stone-800 py-1 px-2 text-stone-300 font-bold rounded-lg cursor-pointer"
                  >
                    Bắn thử tín hiệu PING
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Sub-tab 3: NEWS & HANDBOOKS ('news') */}
          {currentAdminSubTab === 'news' && (
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-stone-800 pb-3 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-extrabold uppercase text-stone-200 flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-amber-500" />
                    Quản Bài Viết, Cẩm Nang Giải Mộng LuckyStar
                  </h4>
                  <p className="text-xs text-stone-500 mt-1">Viết lời khuyên loto, cẩm nang chiêm tinh phong thủy và mẹo trúng số truyền cảm hứng.</p>
                </div>
              </div>

              {/* Add Blog Post Form */}
              <form onSubmit={handleAddBlog} className="bg-stone-950/60 p-4 border border-stone-850 rounded-xl space-y-3.5">
                <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-widest font-mono">Tạo Bài Viết Cát Tường Mới</span>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <label className="block text-[10px] font-bold text-stone-400 mb-1">Tiêu đề bài viết</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Giấc mơ thấy rồng bay nên đánh con gì cát tường đài Đồng Tháp?..."
                      value={newBlogTitle}
                      onChange={(e) => setNewBlogTitle(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs text-stone-200 outline-none rounded focus:border-amber-500/50"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-400 mb-1">Bút danh tác giả</label>
                    <input
                      type="text"
                      value={newBlogAuthor}
                      onChange={(e) => setNewBlogAuthor(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs text-stone-200 outline-none rounded focus:border-amber-500/50"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-400 mb-1">Trạng thái</label>
                    <select
                      value={newBlogStatus}
                      onChange={(e) => setNewBlogStatus(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2 text-xs text-stone-300 outline-none rounded focus:border-amber-500/50"
                    >
                      <option value="Đã xuất bản">Xuất Bản</option>
                      <option value="Dự thảo">Dự thảo nháp</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <button type="submit" className="py-1.5 px-4 bg-amber-500 hover:bg-amber-600 text-stone-950 font-black text-xs uppercase tracking-wider rounded flex items-center gap-1 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" />
                    Đăng tin bài
                  </button>
                </div>
              </form>

              {/* Current Blogs Database entries */}
              <div className="space-y-2.5">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">Bài viết hiện hành ({adminBlogs.length})</span>
                
                <div className="space-y-2">
                  {adminBlogs.map(b => (
                    <div key={b.id} className="bg-stone-950 border border-stone-850 p-3.5 rounded-xl flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.2 bg-stone-900 border border-stone-800 text-[9px] font-mono text-amber-500 rounded font-bold mb-1">
                          {b.status}
                        </span>
                        <h5 className="text-[11.5px] font-extrabold text-stone-200 truncate">{b.title}</h5>
                        <p className="text-[10px] text-stone-500 font-mono mt-0.5">Ngày: {b.date} • Tác giả: {b.author} • Xem nhiều: {b.reads}</p>
                      </div>
                      <button onClick={() => handleDeleteBlog(b.id)} className="p-1.5 text-stone-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Sub-tab 4: AGENT AFFILIATE MANAGER ('agent') */}
          {currentAdminSubTab === 'agent' && (
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-stone-800 pb-3">
                <h4 className="text-base font-extrabold uppercase text-stone-200 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-amber-500" />
                  Cấu hình Đối tác liên hợp & Đại lý Tổng VIP
                </h4>
                <p className="text-xs text-stone-500 mt-1">Điều chỉnh số đường thoại Hotline, địa chỉ liên lạc và các biểu mẫu đặt hàng vé số.</p>
              </div>

              <form onSubmit={handleSaveAgentConfig} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Số Hotline giải cứu (Đại lý Tổng)</label>
                    <input
                      type="text"
                      value={agentHotline}
                      onChange={(e) => setAgentHotline(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-amber-400 font-mono font-bold rounded-lg outline-none focus:border-amber-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Trang chủ URL dịch vụ khách hàng</label>
                    <input
                      type="text"
                      value={agentWebsite}
                      onChange={(e) => setAgentWebsite(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-stone-300 font-mono rounded-lg outline-none focus:border-amber-500/50"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Biểu ngữ đón rước (Welcome Banner)</label>
                    <input
                      type="text"
                      value={bannerWelcomeMessage}
                      onChange={(e) => setBannerWelcomeMessage(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-stone-300 rounded-lg outline-none focus:border-amber-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1.5">Công nghệ biểu mẫu in vé</label>
                    <select
                      value={printLayoutType}
                      onChange={(e) => setPrintLayoutType(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-850 p-2.5 text-xs text-stone-300 rounded-lg outline-none focus:border-amber-500/50"
                    >
                      <option value="standard_repaired">Biểu mẫu mộc đỏ LuckyStar VIP</option>
                      <option value="compact_classic">Hộp in hóa đơn siêu mini</option>
                      <option value="thermal_printer">Nhà đợt in trực tiếp nhiệt học</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2 border-t border-stone-800 pt-4 flex justify-end">
                  <button type="submit" className="py-2 px-5 bg-amber-500 hover:bg-amber-600 text-stone-950 font-black text-xs uppercase tracking-wider rounded-lg cursor-pointer">
                    Ghi nhận cấu hình đối tác
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Sub-tab 5: AI CONFIG METRICS ('ai') */}
          {currentAdminSubTab === 'ai' && (
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-stone-800 pb-3 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-extrabold uppercase text-stone-200 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    Cân định giá trị trọng số Thuật Toán Gemini AI
                  </h4>
                  <p className="text-xs text-stone-500 mt-1">Điều khiển các tỷ lệ tham chiếu mà mô hình Gemini 1.5 Pro sử dụng để tính toán Bạch Thủ Lô.</p>
                </div>
                <button
                  type="button"
                  onClick={handleRunAISimulation}
                  disabled={aiGenerationState === 'running'}
                  className="py-1.5 px-3.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/20 hover:border-amber-500/50 font-bold text-xs uppercase rounded transition-all cursor-pointer"
                >
                  {aiGenerationState === 'running' ? 'Đang giải nén...' : 'Chạy thử định vị AI'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4 bg-stone-950/60 p-5 rounded-2xl border border-stone-850">
                  <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-widest font-mono">Bảng tịnh chỉnh Trọng Số Trực Tiếp</span>
                  
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs text-stone-400 mb-1">
                        <span>Lịch sử tần suất nổ (30 ngày)</span>
                        <span className="font-mono text-amber-500 font-bold">{aiWeightHistory}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        value={aiWeightHistory}
                        onChange={(e) => setAiWeightHistory(Number(e.target.value))}
                        className="w-full accent-amber-500 bg-stone-850 rounded"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-stone-400 mb-1">
                        <span>Tử vi chu vi linh điện phong thủy</span>
                        <span className="font-mono text-amber-500 font-bold">{aiWeightZodiac}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        value={aiWeightZodiac}
                        onChange={(e) => setAiWeightZodiac(Number(e.target.value))}
                        className="w-full accent-amber-500 bg-stone-850 rounded"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-stone-400 mb-1">
                        <span>Tần suất rơi của nhịp số kép đầu đuôi</span>
                        <span className="font-mono text-amber-500 font-bold">{aiWeightHotNumbers}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        value={aiWeightHotNumbers}
                        onChange={(e) => setAiWeightHotNumbers(Number(e.target.value))}
                        className="w-full accent-amber-500 bg-stone-850 rounded"
                      />
                    </div>
                  </div>
                </div>

                {/* AI Log Output simulation */}
                <div className="bg-stone-950 rounded-2xl border border-stone-850 p-4 flex flex-col justify-between h-64">
                  <span className="block text-[10px] font-bold text-stone-400 uppercase font-mono tracking-wider mb-2">
                    Kiểm thử dòng lập luận Gemini AI:
                  </span>
                  
                  <div className="bg-stone-900 border border-stone-850 rounded p-2.5 flex-1 font-mono text-[9.5px] text-zinc-400 space-y-1 overflow-y-auto shadow-inner">
                    {aiSimulatorLog.length === 0 ? (
                      <p className="text-stone-600 italic">Chưa phát lệnh kiểm thử chỉ báo...</p>
                    ) : (
                      aiSimulatorLog.map((log, idx) => (
                        <p key={idx} className={idx === aiSimulatorLog.length - 1 ? 'text-amber-400 font-bold' : ''}>{log}</p>
                      ))
                    )}
                  </div>
                  <p className="text-[9px] text-stone-500 font-sans mt-2">Trọng số tinh chỉnh sẽ can thiệp trực tiếp vào kết xuất dự đoán AI ở tab ngoài.</p>
                </div>
              </div>
            </div>
          )}

          {/* Sub-tab 6: STATS PREDICTOR ('stats') */}
          {currentAdminSubTab === 'stats' && (
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6 animate-fade-in text-xs">
              <div className="border-b border-stone-800 pb-3">
                <h4 className="text-base font-extrabold uppercase text-stone-200 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-500" />
                  Hạ tầng phân tích Thống kê vàng
                </h4>
                <p className="text-xs text-stone-500 mt-1">Sơ lược phân phối tỉ lệ trúng giải của các con số ngẫu nhiên loto cuối đài kiến thiết.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-stone-950 p-4 border border-stone-850 rounded-xl text-center">
                  <span className="block text-stone-500 font-mono text-[9px] uppercase font-bold">Lô Gan đầu đuôi lâu chưa nhảy</span>
                  <span className="block text-lg font-black text-amber-400 font-mono mt-1">Con số 41 (28 ngày)</span>
                </div>
                <div className="bg-stone-950 p-4 border border-stone-850 rounded-xl text-center">
                  <span className="block text-stone-500 font-mono text-[9px] uppercase font-bold">Nhịp số có nhịp nhảy đều nhất</span>
                  <span className="block text-lg font-black text-blue-400 font-mono mt-1">Cặp lô 89 - 98</span>
                </div>
                <div className="bg-stone-950 p-4 border border-stone-850 rounded-xl text-center">
                  <span className="block text-stone-500 font-mono text-[9px] uppercase font-bold">Success rate chỉ số vàng</span>
                  <span className="block text-lg font-black text-emerald-400 font-mono mt-1">84.2% hitrate</span>
                </div>
              </div>

              <div className="bg-stone-950 border border-stone-850 p-5 rounded-xl space-y-3">
                <span className="block font-mono text-[10px] text-amber-500 font-bold uppercase tracking-widest">Biểu diễn dải quang phổ tần suất bộ số cát tường</span>
                
                <div className="flex items-end justify-between gap-1.5 h-32 pt-4 border-b border-stone-800 font-mono text-[9px] text-stone-600">
                  <div className="bg-amber-500/20 w-full h-[20%] text-center" title="Số 0: 2 lần">0</div>
                  <div className="bg-amber-500/40 w-full h-[40%] text-center" title="Số 1: 4 lần">1</div>
                  <div className="bg-amber-500/70 w-full h-[70%] text-center text-stone-950 font-bold" title="Số 2: 7 lần">2</div>
                  <div className="bg-amber-500/30 w-full h-[30%] text-center" title="Số 3: 3 lần">3</div>
                  <div className="bg-amber-500/60 w-full h-[60%] text-center" title="Số 4: 6 lần">4</div>
                  <div className="bg-amber-500/90 w-full h-[90%] text-center text-stone-950 font-black" title="Số 5: 9 lần">5</div>
                  <div className="bg-amber-500/50 w-full h-[50%] text-center" title="Số 6: 5 lần">6</div>
                  <div className="bg-amber-500/35 w-full h-[35%] text-center" title="Số 7: 3.5 lần">7</div>
                  <div className="bg-gradient-to-t from-amber-600 to-yellow-400 w-full h-[98%] text-center text-stone-950 font-extrabold" title="Số 8: 10 lần">8</div>
                  <div className="bg-amber-500/25 w-full h-[25%] text-center" title="Số 9: 2.5 lần">9</div>
                </div>
                
                <p className="text-[10px] text-stone-500 text-center">Bảng phân loại nhịp loto xuất hiện đầu cuối trong các kỳ quay 4 miền (mô hình dự đoán cấp tốc)</p>
              </div>
            </div>
          )}

          {/* Sub-tab 7: SYSTEM DIAGNOSTICS & HARD RESET ('system') */}
          {currentAdminSubTab === 'system' && (
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-stone-800 pb-3">
                <h4 className="text-base font-extrabold uppercase text-stone-200 flex items-center gap-2">
                  <Server className="w-5 h-5 text-amber-500" />
                  Thông số Kỹ thuật & Trực quan Máy chủ Cloud Run
                </h4>
                <p className="text-xs text-stone-500 mt-1">Thông số hoạt động chi tiết của máy chủ Node.js và các nút dọn dẹp bộ đệm dữ liệu.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="space-y-3">
                  <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest font-mono">Biến Môi Trường Thực Thi</span>
                  <div className="bg-stone-950 border border-stone-850 p-4 rounded-xl space-y-2.5 font-mono text-[11px]">
                    <div className="flex justify-between border-b border-stone-900 pb-1.5">
                      <span className="text-stone-500">Node JS Engine</span>
                      <span className="text-stone-200">v20.x Stack Active</span>
                    </div>
                    <div className="flex justify-between border-b border-stone-900 pb-1.5">
                      <span className="text-stone-500">Routing Port</span>
                      <span className="text-emerald-400 font-bold">3000 (Internal proxy)</span>
                    </div>
                    <div className="flex justify-between border-b border-stone-900 pb-1.5">
                      <span className="text-stone-500">Framework build</span>
                      <span className="text-stone-300">Vite React TS PRO</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Hosting Layer</span>
                      <span className="text-blue-400 font-bold">Google Cloud Run Sandbox</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="block text-[10px] font-bold text-red-400 uppercase tracking-widest font-mono flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    Khu vực dọn dẹp nguy hiểm (Danger Zone)
                  </span>

                  <div className="bg-red-500/5 border border-red-500/20 p-4 rounded-xl space-y-3">
                    <p className="text-[11px] text-red-200/80 leading-relaxed font-serif">
                      Thao tác khôi phục mẫu demo gốc sẽ loại bỏ ngay lập tức toàn bộ đài quay xổ số tự thêm ra khỏi hệ thống bộ nhớ đệm máy chủ. Thao tác không thể thu hồi lại.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetToDefault}
                      className="py-2 px-4 bg-red-950/20 hover:bg-red-500 hover:text-stone-950 border-2 border-red-500/30 font-sans font-extrabold uppercase text-[10px] tracking-widest rounded-xl transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Khôi phục mặc định gốc
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT SIDE: Collapsible sidebar administrative menu (occupies 3 columns) */}
        <div className="lg:col-span-3 bg-stone-900 border border-stone-800 rounded-2xl p-4 shadow-xl space-y-6 self-start relative">
          
          {/* Logo & Info header */}
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800/80">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-lg blur-sm opacity-60 animate-pulse"></div>
              <div className="relative w-10 h-10 rounded-lg bg-stone-950 border border-amber-500/40 flex items-center justify-center font-bold text-amber-500">
                LS
              </div>
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#ece7e1]">URSPORT CODES</h4>
              <p className="text-[10px] text-stone-500 font-bold uppercase font-mono tracking-wider">ADMIN PLATFORM</p>
            </div>
          </div>

          {/* Interactive Navigation links collapsible accordion lists */}
          <div className="space-y-4 font-sans text-xs">
            
            {/* Folder 1: Quản lý xổ số */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('lottery')}
                className="w-full flex items-center justify-between text-stone-500 hover:text-stone-300 font-bold uppercase tracking-wider text-[9px] py-1 text-left select-none"
              >
                <span>Quản lý xổ số</span>
                {expandedSections.lottery ? <ChevronUp className="w-3 h-3 text-stone-600" /> : <ChevronDown className="w-3 h-3 text-stone-600" />}
              </button>

              {expandedSections.lottery && (
                <div className="pl-1.5 space-y-1 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('results')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center justify-between font-medium transition-all ${
                      currentAdminSubTab === 'results'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold shadow-inner'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Cập nhật kết quả</span>
                    </span>
                    <span className="font-mono text-[9px] font-bold bg-amber-500/20 text-amber-400 px-1 rounded">VIP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('sync')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center justify-between font-medium transition-all ${
                      currentAdminSubTab === 'sync'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold shadow-inner'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <RefreshCcw className="w-3.5 h-3.5" />
                      <span>Hệ thống đồng bộ</span>
                    </span>
                    <span className="font-mono text-[9px] text-emerald-400">Live</span>
                  </button>
                </div>
              )}
            </div>

            {/* Folder 2: Nội dung & Sản phẩm */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('content')}
                className="w-full flex items-center justify-between text-stone-500 hover:text-stone-300 font-bold uppercase tracking-wider text-[9px] py-1 text-left select-none"
              >
                <span>Nội dung & Bản tin</span>
                {expandedSections.content ? <ChevronUp className="w-3 h-3 text-stone-600" /> : <ChevronDown className="w-3 h-3 text-stone-600" />}
              </button>

              {expandedSections.content && (
                <div className="pl-1.5 space-y-1 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('news')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center gap-2 font-medium transition-all ${
                      currentAdminSubTab === 'news'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold shadow-inner'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <Newspaper className="w-3.5 h-3.5" />
                    <span>Bài viết xổ số</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('agent')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center gap-2 font-medium transition-all ${
                      currentAdminSubTab === 'agent'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold shadow-inner'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Cấu hình đại lý</span>
                  </button>
                </div>
              )}
            </div>

            {/* Folder 3: SEO & Công cụ AI */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('ai')}
                className="w-full flex items-center justify-between text-stone-500 hover:text-stone-300 font-bold uppercase tracking-wider text-[9px] py-1 text-left select-none"
              >
                <span>SEO & Công cụ AI</span>
                {expandedSections.ai ? <ChevronUp className="w-3 h-3 text-stone-600" /> : <ChevronDown className="w-3 h-3 text-stone-600" />}
              </button>

              {expandedSections.ai && (
                <div className="pl-1.5 space-y-1 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('ai')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center justify-between font-medium transition-all ${
                      currentAdminSubTab === 'ai'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>AI Dự báo vàng</span>
                    </span>
                    <span className="font-mono text-[9px] font-bold bg-amber-500/20 text-yellow-400 px-1 rounded animate-pulse">PRO</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('stats')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center gap-2 font-medium transition-all ${
                      currentAdminSubTab === 'stats'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <Activity className="w-3.5 h-3.5" />
                    <span>Phân tích thống kê</span>
                  </button>
                </div>
              )}
            </div>

            {/* Folder 4: Hệ thống */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('system')}
                className="w-full flex items-center justify-between text-stone-500 hover:text-stone-300 font-bold uppercase tracking-wider text-[9px] py-1 text-left select-none"
              >
                <span>Hệ thống</span>
                {expandedSections.system ? <ChevronUp className="w-3 h-3 text-stone-600" /> : <ChevronDown className="w-3 h-3 text-stone-600" />}
              </button>

              {expandedSections.system && (
                <div className="pl-1.5 space-y-1 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => setCurrentAdminSubTab('system')}
                    className={`w-full text-left py-2 px-3 rounded-lg flex items-center gap-2 font-medium transition-all ${
                      currentAdminSubTab === 'system'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold'
                        : 'text-stone-400 hover:text-amber-100 hover:bg-stone-950/60 border border-transparent'
                    }`}
                  >
                    <Server className="w-3.5 h-3.5" />
                    <span>Trạng thái máy chủ</span>
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Bottom user registration profile card, matching user email config */}
          <div className="pt-4 border-t border-stone-800 space-y-3">
            <div className="bg-stone-950 p-3 rounded-xl border border-stone-850 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-500 border border-amber-600 flex items-center justify-center font-bold text-stone-950 select-none shadow shadow-amber-500/20 text-xs font-serif">
                UR
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold text-[11px] text-stone-200 truncate">UR SPORT Trần</p>
                <p className="text-[9.5px] text-stone-500 font-mono truncate">ursportvietnam@gmail.com</p>
              </div>
            </div>

            {/* Logout button returning active tab back to 'results' */}
            <button
              type="button"
              onClick={() => {
                if (setActiveTab) {
                  setActiveTab('results');
                  showToast('👋 Đăng xuất tài khoản quản trị thành công! Hẹn gặp lại quý khách.');
                } else {
                  showToast('🛠️ Đã thực thi giả định Đăng xuất tài khoản.');
                }
              }}
              className="w-full py-2.5 px-3 bg-red-950/10 hover:bg-red-950/30 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 font-bold uppercase tracking-wider text-[10px] rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng xuất</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
