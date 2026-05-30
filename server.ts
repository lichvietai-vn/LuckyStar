import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { mockLotteryDraws } from './src/data/mockLottery';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const SYNC_FILE_PATH = path.join(process.cwd(), 'synced_draws.json');

// Helper to get synced draws from dynamic local store
function getSyncedDraws(): any[] {
  try {
    if (fs.existsSync(SYNC_FILE_PATH)) {
      const content = fs.readFileSync(SYNC_FILE_PATH, 'utf-8');
      return JSON.parse(content);
    }
  } catch (error) {
    console.error('Error reading synced draws file:', error);
  }
  return [];
}

// Helper to save synced draws to dynamic local store
function saveSyncedDraws(draws: any[]): boolean {
  try {
    fs.writeFileSync(SYNC_FILE_PATH, JSON.stringify(draws, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error writing synced draws file:', error);
    return false;
  }
}

// Lazy-initialized Gemini AI Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('⚠️ GEMINI_API_KEY is missing in environment variables. Running with fallback client.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'DUMMY_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Full-stack API endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// GET Endpoint to fetch active results (Static Mock + Synced live updates merged)
app.get('/api/results', (req, res) => {
  const synced = getSyncedDraws();
  
  // Create mapping starting with initial pool definition
  const drawMap = new Map<string, any>();
  mockLotteryDraws.forEach(d => {
    drawMap.set(d.id, d);
  });
  
  // Overwrite or expand with live synced draws dynamically
  synced.forEach(d => {
    if (d && d.id) {
      drawMap.set(d.id, d);
    }
  });
  
  const mergedDraws = Array.from(drawMap.values());
  // Sort descending by date
  mergedDraws.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  res.json({
    success: true,
    count: mergedDraws.length,
    syncedCount: synced.length,
    draws: mergedDraws
  });
});

// POST Endpoint to sync live results from external API / systems
app.post('/api/results/sync', (req, res) => {
  try {
    const { draws, syncSecret, reset } = req.body;
    
    // Optional access token validation
    const expectedSecret = process.env.SYNC_SECRET;
    if (expectedSecret && syncSecret !== expectedSecret) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized: Trình kiểm tra yêu cầu mã SYNC_SECRET không lệ hợp.'
      });
    }

    if (reset === true) {
      saveSyncedDraws([]);
      return res.json({
        success: true,
        message: 'Đã xóa toàn bộ dữ liệu đồng bộ thành công! Hệ thống quay về trạng thái mặc định.',
        count: mockLotteryDraws.length,
        syncedCount: 0
      });
    }

    if (req.body.deleteId) {
      const currentSynced = getSyncedDraws();
      const updatedSyncedList = currentSynced.filter(d => d.id !== req.body.deleteId);
      const isSaved = saveSyncedDraws(updatedSyncedList);
      if (!isSaved) {
        throw new Error('Ghi file synced_draws.json thất bại tại server.');
      }
      const totalActive = mockLotteryDraws.length + updatedSyncedList.filter(d => !mockLotteryDraws.some(m => m.id === d.id)).length;
      return res.json({
        success: true,
        message: `Đã xóa thành công kết quả đài quay!`,
        totalSyncedCount: updatedSyncedList.length,
        totalActiveCount: totalActive
      });
    }

    if (!draws) {
      return res.status(400).json({
        success: false,
        error: 'Dữ liệu không hợp lệ. Vui lòng gửi cấu trúc kết quả "draws".'
      });
    }

    const newDraws = Array.isArray(draws) ? draws : [draws];
    
    // Quick validation of keys
    for (const d of newDraws) {
      if (!d.id || !d.province || !d.date || !d.prizes) {
        return res.status(400).json({
          success: false,
          error: `Dãy số kết quả ${d.id || 'không rõ ID'} thiếu thông tin bắt buộc (id, province, date, prizes).`
        });
      }
    }

    const currentSynced = getSyncedDraws();
    const syncedMap = new Map<string, any>();
    currentSynced.forEach(d => {
      if (d && d.id) syncedMap.set(d.id, d);
    });

    // Add and overwrite
    newDraws.forEach(d => {
      syncedMap.set(d.id, {
        ...d,
        updatedAt: new Date().toISOString()
      });
    });

    const updatedSyncedList = Array.from(syncedMap.values());
    const isSaved = saveSyncedDraws(updatedSyncedList);
    
    if (!isSaved) {
      throw new Error('Ghi file synced_draws.json thất bại tại server.');
    }

    const totalActive = mockLotteryDraws.length + updatedSyncedList.filter(d => !mockLotteryDraws.some(m => m.id === d.id)).length;

    res.json({
      success: true,
      message: 'Đã hoàn thành đồng bộ cổng dữ liệu xổ số trực tiếp rực rỡ!',
      timestamp: new Date().toISOString(),
      receivedCount: newDraws.length,
      totalSyncedCount: updatedSyncedList.length,
      totalActiveCount: totalActive,
      preview: newDraws.slice(0, 3)
    });
  } catch (err: any) {
    console.error('Sync process error:', err);
    res.status(500).json({
      success: false,
      error: 'Có lỗi phát sinh trong quá trình đồng bộ kết quả xổ số tại máy chủ.',
      details: err.message
    });
  }
});

// AI Prediction Endpoint utilizing Gemini 3.5-flash
app.post('/api/gemini/predict', async (req, res) => {
  try {
    const { dream, zodiac, province, customNumbers } = req.body;
    const ai = getGeminiClient();

    // Check if key is available
    if (!process.env.GEMINI_API_KEY) {
      // Mocked AI predictions for safety when the key is not set
      const mockNumbers = ['39', '79', '68', '86'].sort(() => 0.5 - Math.random()).slice(0, 3);
      return res.json({
        luckyNumbers: mockNumbers,
        analysis: `[Fallback Mode - Mocked AI] Do chưa thiết lập GEMINI_API_KEY, hệ thống kích hoạt thuật toán dự báo số đẹp dự phòng dựa trên xác suất lặp lại. Dự phòng phân tích số đẹp cho đài ${province || 'TP. Hồ Chí Minh'} vào ngày lành cát lợi. Cặp loto gợi ý sở hữu nhịp gan ổn định, bộc lộ biên độ rải rác đều trong 30 kỳ quay gần đây.`,
        dreamInterpretation: dream ? `Lý giải điềm chiêm bao '${dream}': Biểu thị cho luồng năng lượng tích may mắn cát tường sắp hiển hiện trong đời sống.` : 'Khai thông điềm lành chiêm bao thành công.',
        zodiacTip: zodiac ? `Cung hoàng đạo ${zodiac}: Chòm sao chủ quản đang dịch chuyển hướng về cung tài lộc. Thích hợp chọn giờ Thìn hoặc Tý để tăng cường vượng khí.` : 'Sao may mắn chiếu mệnh hôm nay khởi sắc.',
        recommendedProvince: province || 'TP. Hồ Chí Minh'
      });
    }

    // Build standard prompt with specific parameters to guarantee lottery accuracy representation
    const prompt = `Bạn là một chuyên gia số học, phong thủy và chiêm tinh học danh tiếng tại Việt Nam, chuyên về Xổ Số Kiến Thiết Miền Nam (XSQSMN) với thâm niên 20 năm. 
Hãy đưa ra nhận định, tư vấn con số VIP cát tường có tỷ lệ xuất hiện cao cho kỳ quay kế tiếp đại diện cho đài "${province || 'TP. Hồ Chí Minh'}".

Thông tin người dùng cung cấp:
- Giấc mơ hoặc điềm báo gần đây: ${dream ? `"${dream}"` : 'Không có'}
- Cung hoàng đạo / Tuổi của thành viên: ${zodiac ? `"${zodiac}"` : 'Không có'}
- Các bộ số do người dùng quan tâm đặc biệt: ${customNumbers && customNumbers.length > 0 ? `[${customNumbers.join(', ')}]` : 'Không có'}

Yêu cầu cụ thể:
1. Đọc và phân tích giấc mơ (nếu có) dưới dạng giải mã sổ mơ dân gian truyền thống một cách trang trọng, ly kỳ nhưng đầy tích cực.
2. Tư vấn dự đoán 3 con số may mắn nhất (mỗi số có 2 chữ số từ 00 đến 99) đại diện cho tài lộc của họ.
3. Giải thích vị khoa học số học của các con số này: ví dụ: quy luật nhịp lô gan, tần suất chạy của chạm loto, hoặc phong thủy tử vi bát tự.
4. Gợi ý cung hoàng đạo hợp vượng hay giờ hoàng đạo phù hợp hôm nay để kích tài vượng.
5. Ngôn từ sử dụng: Tiếng Việt 100%, trang trọng, lịch thiệp, tạo cảm giác sang trọng, đẳng cấp và tuyệt đối không lôi kéo cờ bạc phá sản, truyền tải thông điệp vui vẻ, giải trí tích cực cát hung.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Bạn là chuyên gia phân tích dữ liệu số học xổ số miền Nam đẳng cấp cao và cố vấn phong thủy cát khí. Bạn chỉ trả về định dạng JSON khớp chính xác với schema được yêu cầu.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            luckyNumbers: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Danh sách chính xác 3 con số may mắn loto dạng 2 chữ số (e.g. ["39", "79", "68"])'
            },
            analysis: {
              type: Type.STRING,
              description: 'Bài luận giải phân tích số học khoa học sâu sắc, giải thích lý do chọn các cặp số vương quyền.'
            },
            dreamInterpretation: {
              type: Type.STRING,
              description: 'Lời giải mã ý nghĩa giấc mơ hoặc tâm ảnh điềm báo một cách huyền học, sâu sắc.'
            },
            zodiacTip: {
              type: Type.STRING,
              description: 'Mách nước giờ hoàng đạo, hướng xuất hành cát tường kích tài lộc phù hợp.'
            },
            recommendedProvince: {
              type: Type.STRING,
              description: 'Tỉnh/Đài mở thưởng đề xuất tốt nhất dựa trên cấu trúc cầu số hôm nay.'
            }
          },
          required: ['luckyNumbers', 'analysis', 'dreamInterpretation', 'zodiacTip', 'recommendedProvince']
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error('Empry response from Gemini model');
    }

    const data = JSON.parse(textOutput.trim());
    res.json(data);
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      error: 'Không thể kết nối dịch vụ Gemini AI lúc này.',
      details: error.message || error
    });
  }
});

// Configure Vite middleware in development vs static server in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 LuckyStar Lottery Fullstack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
