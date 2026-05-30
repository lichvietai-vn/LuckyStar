import { useState, useMemo } from 'react';
import { Search, Trophy, ShieldAlert, BadgeInfo, Coins, Sparkles, CheckCircle2, Ticket } from 'lucide-react';
import { LotteryDraw, SmartCheckResult } from '../types';

interface TicketCheckerProps {
  draws: LotteryDraw[];
  showToast: (msg: string) => void;
}

export default function TicketChecker({ draws, showToast }: TicketCheckerProps) {
  // Dynamically extract unique provinces and dates from the database
  const provinces = useMemo(() => {
    const list = draws.map(d => d.province);
    return Array.from(new Set(list));
  }, [draws]);

  const dates = useMemo(() => {
    const list = draws.map(d => d.date);
    return Array.from(new Set(list)).sort((a, b) => b.localeCompare(a));
  }, [draws]);

  const [selectedProvince, setSelectedProvince] = useState(provinces[0] || 'TP. Hồ Chí Minh');
  const [selectedDate, setSelectedDate] = useState(dates[0] || '2026-05-30');
  const [ticketNumber, setTicketNumber] = useState('');
  const [result, setResult] = useState<SmartCheckResult | null>(null);

  // Cached helper to indicate if the currently selected province belongs to Northern region (XSMB)
  const isNorthSelected = useMemo(() => {
    return draws.find(d => d.province === selectedProvince)?.region === 'north';
  }, [draws, selectedProvince]);

  // Core Evaluation Algorithm based on real Vietnamese Southern Lottery guidelines
  const checkTicket = () => {
    // Lookup corresponding draw results in our database
    const draw = draws.find(
      d => d.province === selectedProvince && d.date === selectedDate
    );

    if (!draw) {
      showToast('Đài này vào ngày lựa chọn chưa cập nhật kết quả!');
      const cleanNo = ticketNumber.replace(/\D/g, '');
      setResult({
        ticketNumber: cleanNo,
        province: selectedProvince,
        date: selectedDate,
        isChecked: true,
        isWinner: false,
        prizeAmount: 0,
        taxAmount: 0,
        netAmount: 0,
        message: 'Không tìm thấy dữ liệu kết quả đài quay này cho ngày đã chọn.'
      });
      return;
    }

    const cleanNumber = ticketNumber.replace(/\D/g, '');
    const isNorth = draw.region === 'north';
    const targetLength = isNorth ? 5 : 6;
    
    if (cleanNumber.length !== targetLength) {
      showToast(`Vé số đài ${selectedProvince} (${isNorth ? 'Miền Bắc' : 'Miền Nam/Miền Trung'}) bắt buộc phải có đủ ${targetLength} chữ số!`);
      return;
    }

    const { prizes } = draw;
    const gdbArray = prizes.special; // e.g. ['829415'] or ['59281']
    const prizeMatches: { tier: string, prizeVal: number, matchedDigits: string }[] = [];

    // Helpers
    const ticketL5 = cleanNumber.slice(-5);
    const ticketL4 = cleanNumber.slice(-4);
    const ticketL3 = cleanNumber.slice(-3);
    const ticketL2 = cleanNumber.slice(-2);

    if (isNorth) {
      // NORTHERN REGION (XSMB) - 5 DIGITS TICKET
      // G7 (4 prizes of 2 digits)
      if (prizes.seventh && prizes.seventh.length > 0) {
        prizes.seventh.forEach(g7 => {
          if (ticketL2 === g7) {
            prizeMatches.push({ tier: 'Giải Bảy', prizeVal: 40000, matchedDigits: g7 });
          }
        });
      }

      // G6 (3 prizes of 3 digits)
      if (prizes.sixth && prizes.sixth.length > 0) {
        prizes.sixth.forEach(g6 => {
          if (ticketL3 === g6) {
            prizeMatches.push({ tier: 'Giải Sáu', prizeVal: 100000, matchedDigits: g6 });
          }
        });
      }

      // G5 (6 prizes of 4 digits)
      if (prizes.fifth && prizes.fifth.length > 0) {
        prizes.fifth.forEach(g5 => {
          if (ticketL4 === g5) {
            prizeMatches.push({ tier: 'Giải Năm', prizeVal: 200000, matchedDigits: g5 });
          }
        });
      }

      // G4 (4 prizes of 4 digits)
      if (prizes.fourth && prizes.fourth.length > 0) {
        prizes.fourth.forEach(g4 => {
          if (ticketL4 === g4) {
            prizeMatches.push({ tier: 'Giải Tư', prizeVal: 400000, matchedDigits: g4 });
          }
        });
      }

      // G3 (6 prizes of 5 digits)
      if (prizes.third && prizes.third.length > 0) {
        prizes.third.forEach(g3 => {
          if (ticketL5 === g3) {
            prizeMatches.push({ tier: 'Giải Ba', prizeVal: 2000000, matchedDigits: g3 });
          }
        });
      }

      // G2 (2 prizes of 5 digits)
      if (prizes.second && prizes.second.length > 0) {
        prizes.second.forEach(g2 => {
          if (ticketL5 === g2) {
            prizeMatches.push({ tier: 'Giải Nhì', prizeVal: 5000000, matchedDigits: g2 });
          }
        });
      }

      // G1 (1 prize of 5 digits)
      if (prizes.first && prizes.first.length > 0) {
        prizes.first.forEach(g1 => {
          if (ticketL5 === g1) {
            prizeMatches.push({ tier: 'Giải Nhất', prizeVal: 10000000, matchedDigits: g1 });
          }
        });
      }

      // Special Prize GĐB (1 prize of 5 digits)
      if (gdbArray && gdbArray.length > 0) {
        const gdb = gdbArray[0];
        if (cleanNumber === gdb) {
          prizeMatches.push({ tier: 'Giải Đặc Biệt', prizeVal: 1000000000, matchedDigits: gdb });
        } else {
          // Khuyến khích Miền Bắc (Trùng 2 số cuối giải Đặc Biệt được 40.000 VNĐ)
          const gdbL2 = gdb.slice(-2);
          if (ticketL2 === gdbL2) {
            prizeMatches.push({ tier: 'Giải Khuyến Khích ĐB', prizeVal: 40000, matchedDigits: gdbL2 });
          }
        }
      }

    } else {
      // SOUTHERN & CENTRAL REGION (XSMN/XSMT) - 6 DIGITS TICKET
      // G8 (1 prize of 2 digits)
      if (prizes.eighth && prizes.eighth.length > 0) {
        prizes.eighth.forEach(g8 => {
          if (ticketL2 === g8) {
            prizeMatches.push({ tier: 'Giải Tám', prizeVal: 100000, matchedDigits: g8 });
          }
        });
      }

      // G7 (1 prize of 3 digits)
      if (prizes.seventh && prizes.seventh.length > 0) {
        prizes.seventh.forEach(g7 => {
          if (ticketL3 === g7) {
            prizeMatches.push({ tier: 'Giải Bảy', prizeVal: 200000, matchedDigits: g7 });
          }
        });
      }

      // G6 (3 prizes of 4 digits)
      if (prizes.sixth && prizes.sixth.length > 0) {
        prizes.sixth.forEach(g6 => {
          if (ticketL4 === g6) {
            prizeMatches.push({ tier: 'Giải Sáu', prizeVal: 400000, matchedDigits: g6 });
          }
        });
      }

      // G5 (1 prize of 4 digits)
      if (prizes.fifth && prizes.fifth.length > 0) {
        prizes.fifth.forEach(g5 => {
          if (ticketL4 === g5) {
            prizeMatches.push({ tier: 'Giải Năm', prizeVal: 1000000, matchedDigits: g5 });
          }
        });
      }

      // G4 (7 prizes of 5 digits)
      if (prizes.fourth && prizes.fourth.length > 0) {
        prizes.fourth.forEach(g4 => {
          if (ticketL5 === g4) {
            prizeMatches.push({ tier: 'Giải Tư', prizeVal: 3000000, matchedDigits: g4 });
          }
        });
      }

      // G3 (2 prizes of 5 digits)
      if (prizes.third && prizes.third.length > 0) {
        prizes.third.forEach(g3 => {
          if (ticketL5 === g3) {
            prizeMatches.push({ tier: 'Giải Ba', prizeVal: 10000000, matchedDigits: g3 });
          }
        });
      }

      // G2 (1 prize of 5 digits)
      if (prizes.second && prizes.second.length > 0) {
        prizes.second.forEach(g2 => {
          if (ticketL5 === g2) {
            prizeMatches.push({ tier: 'Giải Nhì', prizeVal: 15000000, matchedDigits: g2 });
          }
        });
      }

      // G1 (1 prize of 5 digits)
      if (prizes.first && prizes.first.length > 0) {
        prizes.first.forEach(g1 => {
          if (ticketL5 === g1) {
            prizeMatches.push({ tier: 'Giải Nhất', prizeVal: 30000000, matchedDigits: g1 });
          }
        });
      }

      // Special Prize (Match all 6 digits)
      if (gdbArray && gdbArray.length > 0) {
        const gdb = gdbArray[0]; // e.g. 829415

        if (cleanNumber === gdb) {
          prizeMatches.push({ tier: 'Giải Đặc Biệt Độc Đắc', prizeVal: 2000000000, matchedDigits: gdb });
        } else {
          // Special Consolation 1 (Giải Phụ Đặc Biệt - Match last 5 digits of GĐB)
          const gdbL5 = gdb.slice(-5);
          if (ticketL5 === gdbL5) {
            prizeMatches.push({ tier: 'Giải Phụ Đặc Biệt', prizeVal: 50000000, matchedDigits: gdbL5 });
          }

          // Special Consolation 2 (Giải Khuyến Khích - Match first index & differs only at 1 position)
          if (cleanNumber[0] === gdb[0]) {
            let differences = 0;
            for (let index = 1; index < 6; index++) {
              if (cleanNumber[index] !== gdb[index]) {
                differences++;
              }
            }
            if (differences === 1) {
              prizeMatches.push({ tier: 'Giải Khuyến Khích', prizeVal: 6000000, matchedDigits: cleanNumber });
            }
          }
        }
      }
    }

    // Determine final evaluation output
    if (prizeMatches.length > 0) {
      // Sort to give users their highest winning prize tier
      prizeMatches.sort((a, b) => b.prizeVal - a.prizeVal);
      const topPrize = prizeMatches[0];

      // Automatic Personal Income Tax Calculation (Vietnam PIT is 10% on winnings in excess of 10,000,000 VND)
      const taxableExcess = Math.max(0, topPrize.prizeVal - 10000000);
      const tax = Math.floor(taxableExcess * 0.1);
      const net = topPrize.prizeVal - tax;

      setResult({
        ticketNumber: cleanNumber,
        province: selectedProvince,
        date: selectedDate,
        isChecked: true,
        isWinner: true,
        prizeTier: topPrize.tier,
        prizeAmount: topPrize.prizeVal,
        taxAmount: tax,
        netAmount: net,
        matchedDigits: topPrize.matchedDigits,
        message: `Chúc mừng bạn đã trúng ${topPrize.tier}! Tổng giải thưởng trị giá ${topPrize.prizeVal.toLocaleString('vi-VN')} VNĐ.`
      });
      showToast(`🎉 CHÚC MỪNG! Bạn đã trúng ${topPrize.tier}!`);
    } else {
      setResult({
        ticketNumber: cleanNumber,
        province: selectedProvince,
        date: selectedDate,
        isChecked: true,
        isWinner: false,
        prizeAmount: 0,
        taxAmount: 0,
        netAmount: 0,
        message: 'Rất tiếc bộ số vé lần này chưa đem lại may mắn trúng giải. Hãy thử lại vận khí tiếp theo!'
      });
      showToast('Chúc bạn may mắn lần sau!');
    }
  };

  const handleTicketInput = (val: string) => {
    // Determine target max-length dynamically
    const isNorth = draws.find(d => d.province === selectedProvince)?.region === 'north';
    const maxLen = isNorth ? 5 : 6;
    const cleaned = val.replace(/\D/g, '').slice(0, maxLen);
    setTicketNumber(cleaned);
  };

  return (
    <div id="checker" className="max-w-4xl mx-auto bg-stone-900 border border-amber-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      
      {/* Decorative vector stars */}
      <div className="absolute top-0 right-0 bg-amber-500/5 w-60 h-60 rounded-full blur-2xl"></div>

      <div className="flex items-center gap-3 border-b border-stone-800 pb-4 mb-6">
        <Trophy className="text-amber-500 w-6 h-6 animate-pulse" />
        <div>
          <h3 className="text-stone-100 font-extrabold uppercase tracking-wide text-sm flex items-center gap-1.5">
            DÒ VÉ SỐ THÔNG MINH - HỆ THỐNG VIP <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded font-mono border border-amber-500/15">ALGORITHM OK</span>
          </h3>
          <p className="text-xs text-stone-500">Nhập bộ số vé của bạn để hệ thống tự động đối chiếu ma trận giải thưởng hoàng gia</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Input panel setup */}
        <div className="md:col-span-5 bg-stone-950 border border-stone-800 rounded-xl p-5 space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-xs text-stone-400 font-bold uppercase tracking-wider">Tỉnh / Đài Quay Thưởng</label>
            <select
              value={selectedProvince}
              onChange={(e) => {
                const newProv = e.target.value;
                setSelectedProvince(newProv);
                // Clear state when switching provinces to preserve correctness
                setTicketNumber('');
                setResult(null);
              }}
              className="bg-stone-900 border border-stone-800 text-stone-300 text-xs rounded-lg px-3 py-2 w-full focus:outline-none focus:border-amber-500 font-semibold cursor-pointer"
            >
              {provinces.map((prov) => (
                <option key={prov} value={prov}>{prov}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-stone-400 font-bold uppercase tracking-wider">Ngày mở thưởng</label>
            <select
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setResult(null);
              }}
              className="bg-stone-900 border border-stone-800 text-stone-300 text-xs rounded-lg px-2.5 py-2 w-full font-mono font-semibold focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {dates.map((dateStr) => {
                const parts = dateStr.split('-');
                const formatted = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dateStr;
                const isToday = dateStr === '2026-05-30';
                return (
                  <option key={dateStr} value={dateStr}>
                    {formatted}{isToday ? ' (Hôm Nay)' : ''}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="space-y-1.5 relative">
            <label className="text-xs text-stone-400 font-bold uppercase tracking-wider block">
              Gõ {isNorthSelected ? '5' : '6'} chữ số vé
            </label>
            <div className="relative">
              <Ticket className="absolute left-3 top-2.5 w-4.5 h-4.5 text-amber-500/40" />
              <input
                type="text"
                value={ticketNumber}
                onChange={(e) => handleTicketInput(e.target.value)}
                placeholder={isNorthSelected ? 'Ví dụ: 59281' : 'Ví dụ: 829415'}
                className="bg-stone-900 border border-stone-800 rounded-lg pl-10 pr-4 py-2 text-sm text-amber-400 font-mono font-bold tracking-widest placeholder-stone-600 focus:outline-none focus:border-amber-500 w-full"
              />
            </div>
            <p className="text-[9px] text-stone-650 leading-tight">
              Yêu cầu nhập chuẩn xác đủ {isNorthSelected ? '5' : '6'} số loto in trên tờ vé kiến thiết.
            </p>
          </div>

          <button
            onClick={checkTicket}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-stone-950 py-2.5 px-4 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:scale-[1.02]"
          >
            <Search className="w-4 h-4 text-stone-950" />
            <span>Dò Kết Quả Vé Số</span>
          </button>
        </div>

        {/* Results layout block */}
        <div className="md:col-span-7">
          {result ? (
            result.isWinner ? (
              
              /* Animated payout certificate of winner representing USD 10000 style values */
              <div className="bg-gradient-to-br from-stone-900 to-amber-950/25 border border-amber-500/30 rounded-xl p-5 relative overflow-hidden shadow-2xl animate-fade-in">
                <div className="absolute top-0 right-0 bg-amber-500/5 w-40 h-40 rounded-full blur-2xl"></div>
                
                {/* Micro award badge */}
                <div className="flex items-center justify-between border-b border-amber-500/10 pb-3 mb-4">
                  <span className="inline-flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono uppercase font-bold">
                    <Sparkles className="w-3 h-3 animate-spin" /> WINNER CERTIFICATE
                  </span>
                  <span className="text-xs text-stone-500 font-mono">Vé số phát hành hợp lệ</span>
                </div>

                <div className="text-center py-4 space-y-1 border bg-stone-950/60 border-stone-800 rounded-lg mb-4">
                  <CheckCircle2 className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
                  <p className="text-[10px] text-stone-500 uppercase tracking-widest font-mono">Chúc mừng quý khách đã trúng giải</p>
                  <h4 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200 uppercase tracking-wide">
                    {result.prizeTier}
                  </h4>
                  <p className="text-xs text-stone-400">Đài: <strong className="text-stone-200">{result.province}</strong> • Ngày: <strong className="text-stone-200">{result.date}</strong></p>
                </div>

                {/* Financial breakdown */}
                <div className="space-y-2 bg-stone-950/80 border border-stone-880/40 p-3.5 rounded-lg text-xs">
                  <div className="flex justify-between items-center text-stone-400">
                    <span>Mã vé của bạn:</span>
                    <span className="font-mono font-bold text-stone-300 tracking-wider bg-stone-900 border border-stone-800 px-2 py-0.5 rounded">{result.ticketNumber}</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-400">
                    <span>Trùng bộ số:</span>
                    <span className="font-mono font-extrabold text-amber-500 tracking-widest bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10">{result.matchedDigits}</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-400 border-t border-stone-900 pt-2">
                    <span className="flex items-center gap-1.5"><Coins className="w-3.5 h-3.5 text-yellow-500/60" /> Số tiền thắng giải:</span>
                    <span className="font-bold font-mono text-stone-200">{result.prizeAmount.toLocaleString('vi-VN')} VNĐ</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-400">
                    <span className="flex items-center gap-1.5 text-stone-500"><BadgeInfo className="w-3.5 h-3.5" /> Thuế TNCN (10% {'>'} 10M):</span>
                    <span className="font-semibold font-mono text-stone-500">-{result.taxAmount.toLocaleString('vi-VN')} VNĐ</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-200 border-t border-stone-900 pt-2 text-sm font-bold">
                    <span>Số tiền thực nhận (Net):</span>
                    <span className="font-mono font-black text-amber-400 text-glow-amber">{result.netAmount.toLocaleString('vi-VN')} VNĐ</span>
                  </div>
                </div>

                <p className="text-[9px] text-stone-500 italic mt-3 text-center leading-tight">
                  (*) Nhận thưởng tại Đại Lý Tổng LuckyStar VIP trong vòng 30 ngày kể từ ngày mở thưởng. Mang theo CCCD hợp lệ.
                </p>

              </div>
            ) : (
              
              /* Non winners console block */
              <div className="bg-stone-950 border border-stone-800 rounded-xl p-5 text-center min-h-[300px] flex flex-col items-center justify-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500/60">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h4 className="text-stone-300 font-bold uppercase text-xs tracking-wider">Hệ thống phân tích hoàn tất</h4>
                <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
                  {result.message}
                </p>
                <div className="text-xs bg-stone-900 border border-stone-880/40 p-2 rounded-lg font-mono text-stone-450 inline-block">
                  Đại lý đề xuất: Thử lại với chức năng <strong className="text-amber-500">Dự đoán số cát tường AI</strong> từ Gemini!
                </div>
              </div>
            )
          ) : (
            
            /* Initial state guide representation */
            <div className="bg-stone-950 border border-stone-800 rounded-xl p-5 text-center min-h-[300px] flex flex-col items-center justify-center space-y-3">
              <Ticket className="w-10 h-10 text-stone-800/80 mx-auto" />
              <h4 className="text-stone-400 font-bold uppercase text-xs tracking-wider">Cơ chế tự động rà vé vàng</h4>
              <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
                Vui lòng điền thông tin vé số kiến thiết của bạn ở bảng điều khiển bên trái, sau đó nhấn nút <strong className="text-amber-500">Dò Kết Quả Vé Số</strong> để rà quét.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
