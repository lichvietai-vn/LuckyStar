import { useState, useTransition, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LotteryCountdownBar from './components/LotteryCountdownBar';
import LotteryTabs from './components/LotteryTabs';
import LiveBroadcast from './components/LiveBroadcast';
import TicketChecker from './components/TicketChecker';
import AIPredictor from './components/AIPredictor';
import StatsSection from './components/StatsSection';
import AdminPanel from './components/AdminPanel';
import LotteryCalendar from './components/LotteryCalendar';
import TicketPrintAction from './components/TicketPrintAction';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import { mockLotteryDraws } from './data/mockLottery';
import { LotteryDraw } from './types';
import { Sparkles, HelpCircle, ChevronRight, Volume2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('results');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastTimeoutId, setToastTimeoutId] = useState<number | null>(null);
  const [draws, setDraws] = useState<LotteryDraw[]>(mockLotteryDraws);

  useEffect(() => {
    fetch('/api/results')
      .then((res) => {
        if (!res.ok) throw new Error('API unstable or unavailable');
        return res.json();
      })
      .then((data) => {
        if (data && data.success && Array.isArray(data.draws)) {
          setDraws(data.draws);
        }
      })
      .catch((err) => {
        console.warn('Cổng đồng bộ kết quả trực tiếp chưa phản hồi, sử dụng bộ đệm cố định:', err);
      });
  }, []);

  const showToast = (message: string) => {
    if (toastTimeoutId) {
      clearTimeout(toastTimeoutId);
    }
    setToastMessage(message);
    const id = window.setTimeout(() => {
      setToastMessage(null);
    }, 4000);
    setToastTimeoutId(id);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 select-none">
      
      {/* Prime Header navigation bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        audioEnabled={audioEnabled} 
        setAudioEnabled={setAudioEnabled} 
      />

      {/* Prominent Hero greeting section */}
      <Hero />

      {/* Tabbed dynamic container panel */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Real-time Regional Countdown Bar */}
        <LotteryCountdownBar />
        
        {/* Dynamic section injection matrix */}
        <div className="space-y-10">
          {activeTab === 'results' && (
            <div className="space-y-12 animate-fade-in">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold uppercase tracking-wide text-stone-200">
                    BÀNG TRA KẾT QUẢ XỔ SỐ MIỀN NAM
                  </h3>
                  <p className="text-xs text-stone-500">Xem cứu kết quả xổ số kiến thiết 3 miền cập nhật liên hoàn đài mở thưởng</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#bcaaa4] font-medium uppercase font-mono bg-stone-900 border border-stone-850 px-3 py-1.5 rounded-lg">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
                  <span>Dữ liệu rà soát vàng</span>
                </div>
              </div>
              
              <LotteryTabs draws={draws} showToast={showToast} />
              
              {/* Accessory Calendar & print modules inside main landing view for high design density */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
                <LotteryCalendar />
                <TicketPrintAction />
              </div>
            </div>
          )}

          {activeTab === 'live' && (
            <div className="animate-fade-in py-2">
              <LiveBroadcast audioEnabled={audioEnabled} showToast={showToast} />
            </div>
          )}

          {activeTab === 'checker' && (
            <div className="animate-fade-in py-2">
              <TicketChecker draws={draws} showToast={showToast} />
            </div>
          )}

          {activeTab === 'ai-predictor' && (
            <div className="animate-fade-in py-2">
              <AIPredictor showToast={showToast} />
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="animate-fade-in py-2">
              <StatsSection draws={draws} />
            </div>
          )}

          {activeTab === 'admin' && (
            <div className="animate-fade-in py-2">
              <AdminPanel showToast={showToast} setActiveTab={setActiveTab} />
            </div>
          )}
        </div>

        {/* Informative Handbook articles - constant on all pages to ensure proper luxury layout */}
        <div className="pt-10 border-t border-stone-900">
          <NewsSection />
        </div>

      </main>

      {/* Styled Footer */}
      <Footer />

      {/* Floating elegant custom toast notifications container */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-stone-900 border-2 border-amber-500/40 text-stone-100 font-sans font-bold text-xs px-5 py-3.5 rounded-xl shadow-xl shadow-amber-500/10 animate-slide-in max-w-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping"></div>
          <span className="text-stone-200">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
