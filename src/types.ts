export interface LotteryDraw {
  id: string;
  region: 'south' | 'central' | 'north';
  province: string;
  date: string; // YYYY-MM-DD
  prizes: {
    special: string[]; // 1 giải đặc biệt 6 chữ số
    first: string[];   // 1 giải nhất 5 chữ số
    second: string[];  // 1 giải nhì 5 chữ số
    third: string[];   // 2 giải ba 5 chữ số
    fourth: string[];  // 7 giải tư 5 chữ số
    fifth: string[];   // 1 giải năm 4 chữ số
    sixth: string[];   // 3 giải sáu 4 chữ số
    seventh: string[]; // 1 giải bảy 3 chữ số
    eighth: string[];  // 1 giải tám 2 chữ số
  };
  specialPrefix?: string; // Ký hiệu vé (chỉ có ở Miền Nam/Miền Trung)
}

export interface SmartCheckResult {
  ticketNumber: string;
  province: string;
  date: string;
  isChecked: boolean;
  isWinner: boolean;
  prizeTier?: string; // e.g. 'Giải Đặc Biệt', 'Giải Tám'
  prizeAmount: number; // in VND
  taxAmount: number; // in VND
  netAmount: number; // net payout
  matchedDigits?: string; // digits that matched (e.g., '123456')
  message: string;
}

export interface HotNumberStats {
  number: string; // '00' to '99'
  frequency: number;
  lastAppearedDate: string;
  isHot: boolean;
  isCold: boolean;
}

export interface AIPredictionResponse {
  luckyNumbers: string[]; // e.g. ['28', '89', '94']
  analysis: string; // Rich explanation from Gemini AI
  dreamInterpretation?: string;
  zodiacTip?: string;
  recommendedProvince?: string;
}

export interface CalendarSchedule {
  dayOfWeek: string; // e.g. 'Thứ Hai', 'Thứ Ba'
  provinces: {
    south: string[];
    central: string[];
    north: string[];
  };
}
