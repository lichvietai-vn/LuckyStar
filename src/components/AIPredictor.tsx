import { useState, useTransition } from 'react';
import { Sparkles, Compass, AlertCircle, RefreshCw, Send, HelpCircle, Moon, Star } from 'lucide-react';
import { AIPredictionResponse } from '../types';
import { dreamDictionary } from '../data/mockLottery';

interface AIPredictorProps {
  showToast: (msg: string) => void;
}

export default function AIPredictor({ showToast }: AIPredictorProps) {
  const zodiacs = [
    'Bạch Dương (Aries)', 'Kim Ngưu (Taurus)', 'Song Tử (Gemini)',
    'Cự Giải (Cancer)', 'Sư Tử (Leo)', 'Xử Nữ (Virgo)',
    'Thiên Bình (Libra)', 'Bọ Cạp (Scorpio)', 'Nhân Mã (Sagittarius)',
    'Ma Kết (Capricorn)', 'Bảo Bình (Aquarius)', 'Song Ngư (Pisces)'
  ];

  const provinces = ['TP. Hồ Chí Minh', 'Long An', 'Bình Phước', 'Hậu Giang'];

  const [selectedZodiac, setSelectedZodiac] = useState('Bạch Dương (Aries)');
  const [dreamInput, setDreamInput] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('TP. Hồ Chí Minh');
  const [prediction, setPrediction] = useState<AIPredictionResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [isPending, startTransition] = useTransition();

  // Call server-side API proxy to keep API keys safe and enclosed
  const requestPrediction = async () => {
    setErrorMessage('');
    
    startTransition(async () => {
      try {
        const res = await fetch('/api/gemini/predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            dream: dreamInput,
            zodiac: selectedZodiac,
            province: selectedProvince
          })
        });

        if (!res.ok) {
          throw new Error('Dịch vụ phân tích số học AI tạm thời quá tải hoặc bận.');
        }

        const data: AIPredictionResponse = await res.json();
        setPrediction(data);
        showToast('🔮 Đã tiếp nhận quẻ bói số học cát tường từ Gemini AI!');
      } catch (err: any) {
        console.error(err);
        setErrorMessage(err.message || 'Gặp lỗi trong quá trình phân tích số cát tường.');
      }
    });
  };

  const selectDreamFromDic = (dreamText: string) => {
    setDreamInput(dreamText);
    showToast(`Đã áp dụng tâm ảnh điềm báo sâm cầm: ${dreamText}`);
  };

  return (
    <div id="ai-predictor" className="max-w-4xl mx-auto bg-stone-900 border border-amber-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      
      {/* Decorative celestial background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(217,119,6,0.04),transparent_50%)]"></div>
      <div className="absolute top-0 left-0 bg-amber-500/5 w-80 h-80 rounded-full blur-3xl"></div>

      <div className="flex items-center gap-3 border-b border-stone-800 pb-4 mb-6">
        <Compass className="text-amber-500 w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
        <div>
          <h3 className="text-stone-100 font-extrabold uppercase tracking-wide text-sm flex items-center gap-2">
            TỬ VI SỐ HỌC & DỰ ĐOÁN AI CÁT TƯỜNG <span className="text-[10px] bg-amber-500/10 text-amber-500 font-mono border border-amber-500/20 px-2 py-0.5 rounded">GEMINI 3.5 POWERED</span>
          </h3>
          <p className="text-xs text-stone-500">Khai thác sức mạnh lý giải ngôn ngữ tự nhiên từ AI và chiêm tinh học phương Đông hỗ trợ chọn cặp số cát vượng</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left config form */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Cung hoàng đạo của bạn</label>
            <select
              value={selectedZodiac}
              onChange={(e) => setSelectedZodiac(e.target.value)}
              className="bg-stone-950 border border-stone-800 text-stone-300 text-xs rounded-lg px-2.5 py-2 w-full focus:outline-none focus:border-amber-500 font-semibold"
            >
              {zodiacs.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5 font-sans">
            <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Đài kỳ vọng kích vượng</label>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="bg-stone-950 border border-stone-800 text-stone-300 text-xs rounded-lg px-2.5 py-2 w-full focus:outline-none focus:border-amber-500 font-semibold"
            >
              {provinces.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">Giải mã sổ mơ dân gian</label>
            <textarea
              rows={2}
              value={dreamInput}
              onChange={(e) => setDreamInput(e.target.value)}
              placeholder="Ví dụ: Đêm qua mơ thấy Thần Tài mỉm cười trao cây trượng rồng bọc vàng..."
              className="bg-stone-950 border border-stone-800 text-stone-200 text-xs rounded-lg p-3 w-full focus:outline-none focus:border-amber-500 placeholder-stone-600 focus:ring-1 focus:ring-amber-500/20 resize-none font-sans"
            />
            <p className="text-[9px] text-stone-600 leading-tight">Yêu cầu nhập điềm chiêm bao chi tiết để thuật toán ngữ nghĩa AI lý giải cát hung chuẩn vượng.</p>
          </div>

          {/* Quick recommendations dreamer shortcut lists represent excellent UX design */}
          <div className="bg-stone-950 border border-stone-800/80 rounded-lg p-3.5 space-y-1.5 font-sans">
            <p className="text-[9px] text-stone-500 uppercase tracking-widest font-mono font-bold flex items-center gap-1">
              <Moon className="w-3 h-3 text-amber-500" /> Sổ Mơ Đại Cát Gợi Ý
            </p>
            <div className="flex flex-wrap gap-1.5">
              {dreamDictionary.slice(0, 5).map((item) => (
                <button
                  key={item.dream}
                  onClick={() => selectDreamFromDic(item.dream)}
                  className="px-2 py-1 bg-stone-900 hover:bg-stone-800 border border-stone-800/50 hover:border-amber-500/20 rounded text-[10px] text-stone-400 cursor-pointer transition-all"
                  title={item.meaning}
                >
                  {item.dream}
                </button>
              ))}
            </div>
          </div>

          {/* Predict Action */}
          <button
            onClick={requestPrediction}
            disabled={isPending}
            className={`w-full py-3 px-4 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isPending
                ? 'bg-stone-900 text-stone-500 border border-stone-800 cursor-wait'
                : 'bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-400 text-stone-950 shadow-md shadow-amber-500/15 hover:shadow-amber-500/25 hover:scale-[1.01]'
            }`}
          >
            {isPending ? (
              <>
                <RefreshCw className="w-4 h-4 text-stone-500 animate-spin" />
                <span>AI Đang Phác Đạo Nhân Duyên...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5 text-stone-950" />
                <span>Luận Giải Số Cát Tường VIP</span>
              </>
            )}
          </button>

          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs py-2.5 px-3 rounded-lg flex items-center gap-2 leading-tight">
              <AlertCircle className="w-4.5 h-4.5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Right Output predictions layout represent high luxury bento grids */}
        <div className="lg:col-span-7">
          {prediction ? (
            <div className="space-y-4 animate-fade-in font-sans">
              
              {/* Lucky Numbers Floating Golden Circles and Badges */}
              <div className="bg-gradient-to-br from-stone-950 to-neutral-900 border border-amber-500/20 rounded-xl p-5 text-center relative overflow-hidden">
                <p className="text-[10px] text-amber-500/70 uppercase tracking-widest font-mono font-bold mb-4 flex items-center justify-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> NHỊ DANH ĐẠI CÁT - BỘ SỐ VỰNG MIỀN NAM
                </p>

                <div className="flex items-center justify-center gap-4 py-4">
                  {prediction.luckyNumbers.map((num, i) => (
                    <div key={i} className="relative group animate-bounce" style={{ animationDelay: `${i * 120}ms` }}>
                      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-full blur opacity-60 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative w-14 h-14 bg-stone-950 border border-amber-500 rounded-full flex items-center justify-center font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-yellow-100 shadow-xl select-all font-mono">
                        {num}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center text-xs mt-3 border-t border-stone-800/80 pt-3 text-stone-500 font-mono">
                  <span>Tỉnh đề xuất: <strong className="text-stone-300 font-sans">{prediction.recommendedProvince}</strong></span>
                  <span>Cung Hoàng Đạo: <strong className="text-amber-500 font-sans">{selectedZodiac.split(' ')[0]}</strong></span>
                </div>
              </div>

              {/* Dynamic explanations cards represent extreme high design values */}
              <div className="space-y-3 bg-stone-950 border border-stone-880 p-5 rounded-xl text-xs text-stone-400 divide-y divide-stone-900 leading-relaxed">
                
                {/* 1. Sổ mơ lý giải */}
                {prediction.dreamInterpretation && (
                  <div className="pb-3.5">
                    <h5 className="font-extrabold text-amber-400 text-xs mb-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> GIAI THOẠI CHIÊM BAO CÁT TƯỜNG
                    </h5>
                    <p className="text-stone-300 text-justify italic font-serif">
                      "{prediction.dreamInterpretation}"
                    </p>
                  </div>
                )}

                {/* 2. Khoa học số học */}
                <div className="py-3.5">
                  <h5 className="font-extrabold text-amber-400 text-xs mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> LUẬN QUẺ SỐ HỌC KHAI THÔNG
                  </h5>
                  <p className="text-stone-300 text-justify">
                    {prediction.analysis}
                  </p>
                </div>

                {/* 3. Mẹo cát tường */}
                {prediction.zodiacTip && (
                  <div className="pt-3.5">
                    <h5 className="font-extrabold text-amber-500 text-xs mb-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> HƯỚNG DẪN KÍCH TÀI VẬN HOÀNG ĐẠO
                    </h5>
                    <p className="text-[#a1887f] font-mono select-all text-justify">
                      {prediction.zodiacTip}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-stone-950 border border-stone-850 p-3.5 rounded-lg text-stone-500 text-[10px] text-center leading-relaxed">
                (*) Lưu ý: Phân tích tử vi số học của Gemini mang động cơ vui vẻ, giải trí tâm lý cầu cát hung. Tuyệt đối không được xem là lời khuyên mua sắm tài chính, cờ bạc lôi kéo. Hãy tham gia vui có trách nhiệm.
              </div>

            </div>
          ) : (
            <div className="bg-stone-950 border border-stone-800 rounded-xl p-6 text-center min-h-[360px] flex flex-col items-center justify-center space-y-3">
              <Sparkles className="w-10 h-10 text-stone-800/80 mx-auto animate-pulse" />
              <h4 className="text-stone-400 font-bold uppercase text-xs tracking-wider">Bảng Thụ Quẻ Số Học Đại Cát</h4>
              <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
                Quý khách chưa yêu cầu quẻ bói mới hôm nay. Hãy lựa chọn cung hoàng đạo và nhập giấc mộng vàng lành ở bảng cấu hình bên trái để kích hoạt Gemini AI dệt nhân duyên hoàng đạo.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
