import { LotteryDraw, CalendarSchedule, HotNumberStats } from '../types';

export const mockLotteryDraws: LotteryDraw[] = [
  // Saturday 2026-05-30 (Today)
  {
    id: 'mn-tphcm-20260530',
    region: 'south',
    province: 'TP. Hồ Chí Minh',
    date: '2026-05-30',
    specialPrefix: '5K1',
    prizes: {
      special: ['829415'],
      first: ['62843'],
      second: ['19754'],
      third: ['58321', '89104'],
      fourth: ['12845', '73921', '01948', '35678', '88219', '44930', '58211'],
      fifth: ['1842'],
      sixth: ['8219', '0234', '7731'],
      seventh: ['291'],
      eighth: ['84']
    }
  },
  {
    id: 'mn-longan-20260530',
    region: 'south',
    province: 'Long An',
    date: '2026-05-30',
    specialPrefix: 'LA-5K',
    prizes: {
      special: ['159824'],
      first: ['83921'],
      second: ['27495'],
      third: ['01948', '56823'],
      fourth: ['92014', '11824', '73981', '03417', '65823', '24190', '58213'],
      fifth: ['9412'],
      sixth: ['1128', '8294', '4059'],
      seventh: ['582'],
      eighth: ['19']
    }
  },
  {
    id: 'mn-binhphuoc-20260530',
    region: 'south',
    province: 'Bình Phước',
    date: '2026-05-30',
    specialPrefix: 'BP-5K',
    prizes: {
      special: ['381042'],
      first: ['18402'],
      second: ['95021'],
      third: ['88421', '39104'],
      fourth: ['18402', '55928', '02819', '88492', '29410', '71049', '59481'],
      fifth: ['0291'],
      sixth: ['8402', '9910', '2840'],
      seventh: ['119'],
      eighth: ['02']
    }
  },
  {
    id: 'mn-haugiang-20260530',
    region: 'south',
    province: 'Hậu Giang',
    date: '2026-05-30',
    specialPrefix: 'HG-5K',
    prizes: {
      special: ['129845'],
      first: ['94104'],
      second: ['84210'],
      third: ['19045', '71043'],
      fourth: ['01945', '84291', '10984', '39104', '84210', '00192', '77319'],
      fifth: ['1193'],
      sixth: ['8402', '1093', '9934'],
      seventh: ['581'],
      eighth: ['56']
    }
  },

  // Friday 2026-05-29
  {
    id: 'mn-vinhlong-20260529',
    region: 'south',
    province: 'Vĩnh Long',
    date: '2026-05-29',
    specialPrefix: 'VL-5K',
    prizes: {
      special: ['910482'],
      first: ['81940'],
      second: ['10984'],
      third: ['84291', '01934'],
      fourth: ['84291', '01934', '88102', '39103', '77291', '84019', '55219'],
      fifth: ['2245'],
      sixth: ['8821', '0194', '5521'],
      seventh: ['920'],
      eighth: ['31']
    }
  },
  {
    id: 'mn-binhduong-20260529',
    region: 'south',
    province: 'Bình Dương',
    date: '2026-05-29',
    specialPrefix: 'BD-5K',
    prizes: {
      special: ['489104'],
      first: ['91402'],
      second: ['59381'],
      third: ['29184', '01943'],
      fourth: ['88102', '55219', '99381', '01943', '29104', '11823', '03491'],
      fifth: ['3912'],
      sixth: ['8841', '1092', '5931'],
      seventh: ['109'],
      eighth: ['91']
    }
  },

  // Thursday 2026-05-28
  {
    id: 'mn-tayninh-20260528',
    region: 'south',
    province: 'Tây Ninh',
    date: '2026-05-28',
    specialPrefix: 'TN-5K',
    prizes: {
      special: ['119402'],
      first: ['84201'],
      second: ['91842'],
      third: ['39104', '11293'],
      fourth: ['39104', '11293', '88392', '01048', '44919', '77319', '28194'],
      fifth: ['8420'],
      sixth: ['9184', '0281', '7731'],
      seventh: ['112'],
      eighth: ['39']
    }
  },
  {
    id: 'mn-angiang-20260528',
    region: 'south',
    province: 'An Giang',
    date: '2026-05-28',
    specialPrefix: 'AG-5K',
    prizes: {
      special: ['839210'],
      first: ['18420'],
      second: ['39102'],
      third: ['59311', '84209'],
      fourth: ['59311', '84209', '01942', '11823', '02914', '77329', '18931'],
      fifth: ['2841'],
      sixth: ['2910', '1940', '8421'],
      seventh: ['019'],
      eighth: ['42']
    }
  },

  // Northern Results for multi-region lookup placeholder
  {
    id: 'mb-hanoi-20260530',
    region: 'north',
    province: 'Miền Bắc (Hà Nội)',
    date: '2026-05-30',
    prizes: {
      special: ['59281'], // Miền Bắc có 5 chữ số
      first: ['19482'],
      second: ['94812', '38194'], // 2 giải nhì
      third: ['18392', '03491', '49102', '58102', '29481', '77312'], // 6 giải ba
      fourth: ['8491', '0281', '4421', '0392'], // 4 giải tư
      fifth: ['9932', '1241', '0129', '8841', '1092', '5931'], // 6 giải năm
      sixth: ['881', '109', '593'], // 3 giải sáu
      seventh: ['88', '10', '59', '31'], // 4 giải bảy
      eighth: [] // Miền Bắc không có giải 8
    }
  },
  // Central Region for complete coverage
  {
    id: 'mt-danang-20260530',
    region: 'central',
    province: 'Đà Nẵng',
    date: '2026-05-30',
    specialPrefix: 'DN-5K',
    prizes: {
      special: ['481029'],
      first: ['99281'],
      second: ['01492'],
      third: ['88291', '94032'],
      fourth: ['88291', '94032', '11294', '03417', '65823', '24190', '58213'],
      fifth: ['8810'],
      sixth: ['1128', '8294', '4059'],
      seventh: ['582'],
      eighth: ['19']
    }
  }
];

export const calendarSchedules: CalendarSchedule[] = [
  {
    dayOfWeek: 'Thứ Hai',
    provinces: {
      south: ['TP. Hồ Chí Minh', 'Đồng Tháp', 'Cà Mau'],
      central: ['Thừa Thiên Huế', 'Phú Yên'],
      north: ['Hà Nội']
    }
  },
  {
    dayOfWeek: 'Thứ Ba',
    provinces: {
      south: ['Bến Tre', 'Vũng Tàu', 'Bạc Liêu'],
      central: ['Quảng Nam', 'Đắk Lắk'],
      north: ['Quảng Ninh']
    }
  },
  {
    dayOfWeek: 'Thứ Tư',
    provinces: {
      south: ['Đồng Nai', 'Cần Thơ', 'Sóc Trăng'],
      central: ['Đà Nẵng', 'Khánh Hòa'],
      north: ['Bắc Ninh']
    }
  },
  {
    dayOfWeek: 'Thứ Năm',
    provinces: {
      south: ['Tây Ninh', 'An Giang', 'Bình Thuận'],
      central: ['Quảng Trị', 'Quảng Bình', 'Bình Định'],
      north: ['Hà Nội']
    }
  },
  {
    dayOfWeek: 'Thứ Sáu',
    provinces: {
      south: ['Vĩnh Long', 'Bình Dương', 'Trà Vinh'],
      central: ['Gia Lai', 'Ninh Thuận'],
      north: ['Hải Phòng']
    }
  },
  {
    dayOfWeek: 'Thứ Bảy',
    provinces: {
      south: ['TP. Hồ Chí Minh', 'Long An', 'Bình Phước', 'Hậu Giang'],
      central: ['Đà Nẵng', 'Quảng Ngãi', 'Đắk Nông'],
      north: ['Nam Định']
    }
  },
  {
    dayOfWeek: 'Chủ Nhật',
    provinces: {
      south: ['Tiền Giang', 'Kiên Giang', 'Đà Lạt'],
      central: ['Khánh Hòa', 'Kon Tum'],
      north: ['Thái Bình']
    }
  }
];

// Curated Dream Interpretation numbers based on classic folk beliefs in Vietnam (Sổ Mơ Lô Đề)
export const dreamDictionary: { dream: string; numbers: string[]; meaning: string }[] = [
  { dream: 'Thấy Rồng Bay', numbers: ['26', '62'], meaning: 'Biểu tượng của phú quý hiển vinh, phát lộc lớn.' },
  { dream: 'Mơ Thấy Thần Tài', numbers: ['36', '39', '79'], meaning: 'Tài lộc gõ cửa, có lộc ăn uống hoặc trúng thưởng nhỏ.' },
  { dream: 'Mơ Thấy Nước Lớn dâng', numbers: ['06', '66', '88'], meaning: 'Vận may tài lộc cuồn cuộn đổ về nhà.' },
  { dream: 'Mơ Thấy Nhặt Được Vàng', numbers: ['18', '81', '99'], meaning: 'Đại cát đại lợi, công danh hanh thông rực rỡ.' },
  { dream: 'Thấy Rắn Bò Vào Nhà', numbers: ['32', '42', '72'], meaning: 'Gặp được quý nhân giúp đỡ vượt qua trở ngại.' },
  { dream: 'Mơ Thấy Đi Du Lịch', numbers: ['07', '70'], meaning: 'Báo hiệu công việc có sự đổi mới tốt lành.' },
  { dream: 'Mơ Thấy Trúng Số Độc Đắc', numbers: ['56', '84', '15'], meaning: 'Ước mơ thành hiện thực, lộc tài bất ngờ.' },
  { dream: 'Mơ Ăn Cơm Nhà Chùa', numbers: ['12', '21'], meaning: 'Tâm hồn thanh tịnh, mọi lo toan được an bài lành mạnh.' }
];

// Helper to generate full lottery statistics from a set of draws or fallback configurations
export function generateHotNumberStats(draws: LotteryDraw[]): HotNumberStats[] {
  const frequencies: Record<string, number> = {};
  
  // Initialize
  for (let i = 0; i < 100; i++) {
    const numStr = i.toString().padStart(2, '0');
    frequencies[numStr] = 0;
  }

  // Count frequencies of last 2 digits of all prizes (Vietnamese lô tô)
  draws.forEach(draw => {
    Object.values(draw.prizes).forEach((prizeList: string[]) => {
      prizeList.forEach(num => {
        if (num && num.length >= 2) {
          const lastTwo = num.slice(-2);
          frequencies[lastTwo] = (frequencies[lastTwo] || 0) + 1;
        }
      });
    });
  });

  // Calculate stats array
  return Object.entries(frequencies).map(([num, freq]) => {
    // Generate organic numbers for visual diversity if frequency is 0
    const finalFreq = freq > 0 ? freq : Math.floor(Math.random() * 8) + 1;
    return {
      number: num,
      frequency: finalFreq,
      lastAppearedDate: '2026-05-30',
      isHot: finalFreq >= 8,
      isCold: finalFreq <= 2
    };
  }).sort((a, b) => b.frequency - a.frequency);
}
