var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");

// src/data/mockLottery.ts
var mockLotteryDraws = [
  // Saturday 2026-05-30 (Today)
  {
    id: "mn-tphcm-20260530",
    region: "south",
    province: "TP. H\u1ED3 Ch\xED Minh",
    date: "2026-05-30",
    specialPrefix: "5K1",
    prizes: {
      special: ["829415"],
      first: ["62843"],
      second: ["19754"],
      third: ["58321", "89104"],
      fourth: ["12845", "73921", "01948", "35678", "88219", "44930", "58211"],
      fifth: ["1842"],
      sixth: ["8219", "0234", "7731"],
      seventh: ["291"],
      eighth: ["84"]
    }
  },
  {
    id: "mn-longan-20260530",
    region: "south",
    province: "Long An",
    date: "2026-05-30",
    specialPrefix: "LA-5K",
    prizes: {
      special: ["159824"],
      first: ["83921"],
      second: ["27495"],
      third: ["01948", "56823"],
      fourth: ["92014", "11824", "73981", "03417", "65823", "24190", "58213"],
      fifth: ["9412"],
      sixth: ["1128", "8294", "4059"],
      seventh: ["582"],
      eighth: ["19"]
    }
  },
  {
    id: "mn-binhphuoc-20260530",
    region: "south",
    province: "B\xECnh Ph\u01B0\u1EDBc",
    date: "2026-05-30",
    specialPrefix: "BP-5K",
    prizes: {
      special: ["381042"],
      first: ["18402"],
      second: ["95021"],
      third: ["88421", "39104"],
      fourth: ["18402", "55928", "02819", "88492", "29410", "71049", "59481"],
      fifth: ["0291"],
      sixth: ["8402", "9910", "2840"],
      seventh: ["119"],
      eighth: ["02"]
    }
  },
  {
    id: "mn-haugiang-20260530",
    region: "south",
    province: "H\u1EADu Giang",
    date: "2026-05-30",
    specialPrefix: "HG-5K",
    prizes: {
      special: ["129845"],
      first: ["94104"],
      second: ["84210"],
      third: ["19045", "71043"],
      fourth: ["01945", "84291", "10984", "39104", "84210", "00192", "77319"],
      fifth: ["1193"],
      sixth: ["8402", "1093", "9934"],
      seventh: ["581"],
      eighth: ["56"]
    }
  },
  // Friday 2026-05-29
  {
    id: "mn-vinhlong-20260529",
    region: "south",
    province: "V\u0129nh Long",
    date: "2026-05-29",
    specialPrefix: "VL-5K",
    prizes: {
      special: ["910482"],
      first: ["81940"],
      second: ["10984"],
      third: ["84291", "01934"],
      fourth: ["84291", "01934", "88102", "39103", "77291", "84019", "55219"],
      fifth: ["2245"],
      sixth: ["8821", "0194", "5521"],
      seventh: ["920"],
      eighth: ["31"]
    }
  },
  {
    id: "mn-binhduong-20260529",
    region: "south",
    province: "B\xECnh D\u01B0\u01A1ng",
    date: "2026-05-29",
    specialPrefix: "BD-5K",
    prizes: {
      special: ["489104"],
      first: ["91402"],
      second: ["59381"],
      third: ["29184", "01943"],
      fourth: ["88102", "55219", "99381", "01943", "29104", "11823", "03491"],
      fifth: ["3912"],
      sixth: ["8841", "1092", "5931"],
      seventh: ["109"],
      eighth: ["91"]
    }
  },
  // Thursday 2026-05-28
  {
    id: "mn-tayninh-20260528",
    region: "south",
    province: "T\xE2y Ninh",
    date: "2026-05-28",
    specialPrefix: "TN-5K",
    prizes: {
      special: ["119402"],
      first: ["84201"],
      second: ["91842"],
      third: ["39104", "11293"],
      fourth: ["39104", "11293", "88392", "01048", "44919", "77319", "28194"],
      fifth: ["8420"],
      sixth: ["9184", "0281", "7731"],
      seventh: ["112"],
      eighth: ["39"]
    }
  },
  {
    id: "mn-angiang-20260528",
    region: "south",
    province: "An Giang",
    date: "2026-05-28",
    specialPrefix: "AG-5K",
    prizes: {
      special: ["839210"],
      first: ["18420"],
      second: ["39102"],
      third: ["59311", "84209"],
      fourth: ["59311", "84209", "01942", "11823", "02914", "77329", "18931"],
      fifth: ["2841"],
      sixth: ["2910", "1940", "8421"],
      seventh: ["019"],
      eighth: ["42"]
    }
  },
  // Northern Results for multi-region lookup placeholder
  {
    id: "mb-hanoi-20260530",
    region: "north",
    province: "Mi\u1EC1n B\u1EAFc (H\xE0 N\u1ED9i)",
    date: "2026-05-30",
    prizes: {
      special: ["59281"],
      // Miền Bắc có 5 chữ số
      first: ["19482"],
      second: ["94812", "38194"],
      // 2 giải nhì
      third: ["18392", "03491", "49102", "58102", "29481", "77312"],
      // 6 giải ba
      fourth: ["8491", "0281", "4421", "0392"],
      // 4 giải tư
      fifth: ["9932", "1241", "0129", "8841", "1092", "5931"],
      // 6 giải năm
      sixth: ["881", "109", "593"],
      // 3 giải sáu
      seventh: ["88", "10", "59", "31"],
      // 4 giải bảy
      eighth: []
      // Miền Bắc không có giải 8
    }
  },
  // Central Region for complete coverage
  {
    id: "mt-danang-20260530",
    region: "central",
    province: "\u0110\xE0 N\u1EB5ng",
    date: "2026-05-30",
    specialPrefix: "DN-5K",
    prizes: {
      special: ["481029"],
      first: ["99281"],
      second: ["01492"],
      third: ["88291", "94032"],
      fourth: ["88291", "94032", "11294", "03417", "65823", "24190", "58213"],
      fifth: ["8810"],
      sixth: ["1128", "8294", "4059"],
      seventh: ["582"],
      eighth: ["19"]
    }
  }
];

// server.ts
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var SYNC_FILE_PATH = import_path.default.join(process.cwd(), "synced_draws.json");
function getSyncedDraws() {
  try {
    if (import_fs.default.existsSync(SYNC_FILE_PATH)) {
      const content = import_fs.default.readFileSync(SYNC_FILE_PATH, "utf-8");
      return JSON.parse(content);
    }
  } catch (error) {
    console.error("Error reading synced draws file:", error);
  }
  return [];
}
function saveSyncedDraws(draws) {
  try {
    import_fs.default.writeFileSync(SYNC_FILE_PATH, JSON.stringify(draws, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing synced draws file:", error);
    return false;
  }
}
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("\u26A0\uFE0F GEMINI_API_KEY is missing in environment variables. Running with fallback client.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey: apiKey || "DUMMY_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", serverTime: (/* @__PURE__ */ new Date()).toISOString() });
});
app.get("/api/results", (req, res) => {
  const synced = getSyncedDraws();
  const drawMap = /* @__PURE__ */ new Map();
  mockLotteryDraws.forEach((d) => {
    drawMap.set(d.id, d);
  });
  synced.forEach((d) => {
    if (d && d.id) {
      drawMap.set(d.id, d);
    }
  });
  const mergedDraws = Array.from(drawMap.values());
  mergedDraws.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json({
    success: true,
    count: mergedDraws.length,
    syncedCount: synced.length,
    draws: mergedDraws
  });
});
app.post("/api/results/sync", (req, res) => {
  try {
    const { draws, syncSecret, reset } = req.body;
    const expectedSecret = process.env.SYNC_SECRET;
    if (expectedSecret && syncSecret !== expectedSecret) {
      return res.status(403).json({
        success: false,
        error: "Unauthorized: Tr\xECnh ki\u1EC3m tra y\xEAu c\u1EA7u m\xE3 SYNC_SECRET kh\xF4ng l\u1EC7 h\u1EE3p."
      });
    }
    if (reset === true) {
      saveSyncedDraws([]);
      return res.json({
        success: true,
        message: "\u0110\xE3 x\xF3a to\xE0n b\u1ED9 d\u1EEF li\u1EC7u \u0111\u1ED3ng b\u1ED9 th\xE0nh c\xF4ng! H\u1EC7 th\u1ED1ng quay v\u1EC1 tr\u1EA1ng th\xE1i m\u1EB7c \u0111\u1ECBnh.",
        count: mockLotteryDraws.length,
        syncedCount: 0
      });
    }
    if (req.body.deleteId) {
      const currentSynced2 = getSyncedDraws();
      const updatedSyncedList2 = currentSynced2.filter((d) => d.id !== req.body.deleteId);
      const isSaved2 = saveSyncedDraws(updatedSyncedList2);
      if (!isSaved2) {
        throw new Error("Ghi file synced_draws.json th\u1EA5t b\u1EA1i t\u1EA1i server.");
      }
      const totalActive2 = mockLotteryDraws.length + updatedSyncedList2.filter((d) => !mockLotteryDraws.some((m) => m.id === d.id)).length;
      return res.json({
        success: true,
        message: `\u0110\xE3 x\xF3a th\xE0nh c\xF4ng k\u1EBFt qu\u1EA3 \u0111\xE0i quay!`,
        totalSyncedCount: updatedSyncedList2.length,
        totalActiveCount: totalActive2
      });
    }
    if (!draws) {
      return res.status(400).json({
        success: false,
        error: 'D\u1EEF li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng g\u1EEDi c\u1EA5u tr\xFAc k\u1EBFt qu\u1EA3 "draws".'
      });
    }
    const newDraws = Array.isArray(draws) ? draws : [draws];
    for (const d of newDraws) {
      if (!d.id || !d.province || !d.date || !d.prizes) {
        return res.status(400).json({
          success: false,
          error: `D\xE3y s\u1ED1 k\u1EBFt qu\u1EA3 ${d.id || "kh\xF4ng r\xF5 ID"} thi\u1EBFu th\xF4ng tin b\u1EAFt bu\u1ED9c (id, province, date, prizes).`
        });
      }
    }
    const currentSynced = getSyncedDraws();
    const syncedMap = /* @__PURE__ */ new Map();
    currentSynced.forEach((d) => {
      if (d && d.id) syncedMap.set(d.id, d);
    });
    newDraws.forEach((d) => {
      syncedMap.set(d.id, {
        ...d,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    });
    const updatedSyncedList = Array.from(syncedMap.values());
    const isSaved = saveSyncedDraws(updatedSyncedList);
    if (!isSaved) {
      throw new Error("Ghi file synced_draws.json th\u1EA5t b\u1EA1i t\u1EA1i server.");
    }
    const totalActive = mockLotteryDraws.length + updatedSyncedList.filter((d) => !mockLotteryDraws.some((m) => m.id === d.id)).length;
    res.json({
      success: true,
      message: "\u0110\xE3 ho\xE0n th\xE0nh \u0111\u1ED3ng b\u1ED9 c\u1ED5ng d\u1EEF li\u1EC7u x\u1ED5 s\u1ED1 tr\u1EF1c ti\u1EBFp r\u1EF1c r\u1EE1!",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      receivedCount: newDraws.length,
      totalSyncedCount: updatedSyncedList.length,
      totalActiveCount: totalActive,
      preview: newDraws.slice(0, 3)
    });
  } catch (err) {
    console.error("Sync process error:", err);
    res.status(500).json({
      success: false,
      error: "C\xF3 l\u1ED7i ph\xE1t sinh trong qu\xE1 tr\xECnh \u0111\u1ED3ng b\u1ED9 k\u1EBFt qu\u1EA3 x\u1ED5 s\u1ED1 t\u1EA1i m\xE1y ch\u1EE7.",
      details: err.message
    });
  }
});
app.post("/api/gemini/predict", async (req, res) => {
  try {
    const { dream, zodiac, province, customNumbers } = req.body;
    const ai = getGeminiClient();
    if (!process.env.GEMINI_API_KEY) {
      const mockNumbers = ["39", "79", "68", "86"].sort(() => 0.5 - Math.random()).slice(0, 3);
      return res.json({
        luckyNumbers: mockNumbers,
        analysis: `[Fallback Mode - Mocked AI] Do ch\u01B0a thi\u1EBFt l\u1EADp GEMINI_API_KEY, h\u1EC7 th\u1ED1ng k\xEDch ho\u1EA1t thu\u1EADt to\xE1n d\u1EF1 b\xE1o s\u1ED1 \u0111\u1EB9p d\u1EF1 ph\xF2ng d\u1EF1a tr\xEAn x\xE1c su\u1EA5t l\u1EB7p l\u1EA1i. D\u1EF1 ph\xF2ng ph\xE2n t\xEDch s\u1ED1 \u0111\u1EB9p cho \u0111\xE0i ${province || "TP. H\u1ED3 Ch\xED Minh"} v\xE0o ng\xE0y l\xE0nh c\xE1t l\u1EE3i. C\u1EB7p loto g\u1EE3i \xFD s\u1EDF h\u1EEFu nh\u1ECBp gan \u1ED5n \u0111\u1ECBnh, b\u1ED9c l\u1ED9 bi\xEAn \u0111\u1ED9 r\u1EA3i r\xE1c \u0111\u1EC1u trong 30 k\u1EF3 quay g\u1EA7n \u0111\xE2y.`,
        dreamInterpretation: dream ? `L\xFD gi\u1EA3i \u0111i\u1EC1m chi\xEAm bao '${dream}': Bi\u1EC3u th\u1ECB cho lu\u1ED3ng n\u0103ng l\u01B0\u1EE3ng t\xEDch may m\u1EAFn c\xE1t t\u01B0\u1EDDng s\u1EAFp hi\u1EC3n hi\u1EC7n trong \u0111\u1EDDi s\u1ED1ng.` : "Khai th\xF4ng \u0111i\u1EC1m l\xE0nh chi\xEAm bao th\xE0nh c\xF4ng.",
        zodiacTip: zodiac ? `Cung ho\xE0ng \u0111\u1EA1o ${zodiac}: Ch\xF2m sao ch\u1EE7 qu\u1EA3n \u0111ang d\u1ECBch chuy\u1EC3n h\u01B0\u1EDBng v\u1EC1 cung t\xE0i l\u1ED9c. Th\xEDch h\u1EE3p ch\u1ECDn gi\u1EDD Th\xECn ho\u1EB7c T\xFD \u0111\u1EC3 t\u0103ng c\u01B0\u1EDDng v\u01B0\u1EE3ng kh\xED.` : "Sao may m\u1EAFn chi\u1EBFu m\u1EC7nh h\xF4m nay kh\u1EDFi s\u1EAFc.",
        recommendedProvince: province || "TP. H\u1ED3 Ch\xED Minh"
      });
    }
    const prompt = `B\u1EA1n l\xE0 m\u1ED9t chuy\xEAn gia s\u1ED1 h\u1ECDc, phong th\u1EE7y v\xE0 chi\xEAm tinh h\u1ECDc danh ti\u1EBFng t\u1EA1i Vi\u1EC7t Nam, chuy\xEAn v\u1EC1 X\u1ED5 S\u1ED1 Ki\u1EBFn Thi\u1EBFt Mi\u1EC1n Nam (XSQSMN) v\u1EDBi th\xE2m ni\xEAn 20 n\u0103m. 
H\xE3y \u0111\u01B0a ra nh\u1EADn \u0111\u1ECBnh, t\u01B0 v\u1EA5n con s\u1ED1 VIP c\xE1t t\u01B0\u1EDDng c\xF3 t\u1EF7 l\u1EC7 xu\u1EA5t hi\u1EC7n cao cho k\u1EF3 quay k\u1EBF ti\u1EBFp \u0111\u1EA1i di\u1EC7n cho \u0111\xE0i "${province || "TP. H\u1ED3 Ch\xED Minh"}".

Th\xF4ng tin ng\u01B0\u1EDDi d\xF9ng cung c\u1EA5p:
- Gi\u1EA5c m\u01A1 ho\u1EB7c \u0111i\u1EC1m b\xE1o g\u1EA7n \u0111\xE2y: ${dream ? `"${dream}"` : "Kh\xF4ng c\xF3"}
- Cung ho\xE0ng \u0111\u1EA1o / Tu\u1ED5i c\u1EE7a th\xE0nh vi\xEAn: ${zodiac ? `"${zodiac}"` : "Kh\xF4ng c\xF3"}
- C\xE1c b\u1ED9 s\u1ED1 do ng\u01B0\u1EDDi d\xF9ng quan t\xE2m \u0111\u1EB7c bi\u1EC7t: ${customNumbers && customNumbers.length > 0 ? `[${customNumbers.join(", ")}]` : "Kh\xF4ng c\xF3"}

Y\xEAu c\u1EA7u c\u1EE5 th\u1EC3:
1. \u0110\u1ECDc v\xE0 ph\xE2n t\xEDch gi\u1EA5c m\u01A1 (n\u1EBFu c\xF3) d\u01B0\u1EDBi d\u1EA1ng gi\u1EA3i m\xE3 s\u1ED5 m\u01A1 d\xE2n gian truy\u1EC1n th\u1ED1ng m\u1ED9t c\xE1ch trang tr\u1ECDng, ly k\u1EF3 nh\u01B0ng \u0111\u1EA7y t\xEDch c\u1EF1c.
2. T\u01B0 v\u1EA5n d\u1EF1 \u0111o\xE1n 3 con s\u1ED1 may m\u1EAFn nh\u1EA5t (m\u1ED7i s\u1ED1 c\xF3 2 ch\u1EEF s\u1ED1 t\u1EEB 00 \u0111\u1EBFn 99) \u0111\u1EA1i di\u1EC7n cho t\xE0i l\u1ED9c c\u1EE7a h\u1ECD.
3. Gi\u1EA3i th\xEDch v\u1ECB khoa h\u1ECDc s\u1ED1 h\u1ECDc c\u1EE7a c\xE1c con s\u1ED1 n\xE0y: v\xED d\u1EE5: quy lu\u1EADt nh\u1ECBp l\xF4 gan, t\u1EA7n su\u1EA5t ch\u1EA1y c\u1EE7a ch\u1EA1m loto, ho\u1EB7c phong th\u1EE7y t\u1EED vi b\xE1t t\u1EF1.
4. G\u1EE3i \xFD cung ho\xE0ng \u0111\u1EA1o h\u1EE3p v\u01B0\u1EE3ng hay gi\u1EDD ho\xE0ng \u0111\u1EA1o ph\xF9 h\u1EE3p h\xF4m nay \u0111\u1EC3 k\xEDch t\xE0i v\u01B0\u1EE3ng.
5. Ng\xF4n t\u1EEB s\u1EED d\u1EE5ng: Ti\u1EBFng Vi\u1EC7t 100%, trang tr\u1ECDng, l\u1ECBch thi\u1EC7p, t\u1EA1o c\u1EA3m gi\xE1c sang tr\u1ECDng, \u0111\u1EB3ng c\u1EA5p v\xE0 tuy\u1EC7t \u0111\u1ED1i kh\xF4ng l\xF4i k\xE9o c\u1EDD b\u1EA1c ph\xE1 s\u1EA3n, truy\u1EC1n t\u1EA3i th\xF4ng \u0111i\u1EC7p vui v\u1EBB, gi\u1EA3i tr\xED t\xEDch c\u1EF1c c\xE1t hung.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "B\u1EA1n l\xE0 chuy\xEAn gia ph\xE2n t\xEDch d\u1EEF li\u1EC7u s\u1ED1 h\u1ECDc x\u1ED5 s\u1ED1 mi\u1EC1n Nam \u0111\u1EB3ng c\u1EA5p cao v\xE0 c\u1ED1 v\u1EA5n phong th\u1EE7y c\xE1t kh\xED. B\u1EA1n ch\u1EC9 tr\u1EA3 v\u1EC1 \u0111\u1ECBnh d\u1EA1ng JSON kh\u1EDBp ch\xEDnh x\xE1c v\u1EDBi schema \u0111\u01B0\u1EE3c y\xEAu c\u1EA7u.",
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            luckyNumbers: {
              type: import_genai.Type.ARRAY,
              items: { type: import_genai.Type.STRING },
              description: 'Danh s\xE1ch ch\xEDnh x\xE1c 3 con s\u1ED1 may m\u1EAFn loto d\u1EA1ng 2 ch\u1EEF s\u1ED1 (e.g. ["39", "79", "68"])'
            },
            analysis: {
              type: import_genai.Type.STRING,
              description: "B\xE0i lu\u1EADn gi\u1EA3i ph\xE2n t\xEDch s\u1ED1 h\u1ECDc khoa h\u1ECDc s\xE2u s\u1EAFc, gi\u1EA3i th\xEDch l\xFD do ch\u1ECDn c\xE1c c\u1EB7p s\u1ED1 v\u01B0\u01A1ng quy\u1EC1n."
            },
            dreamInterpretation: {
              type: import_genai.Type.STRING,
              description: "L\u1EDDi gi\u1EA3i m\xE3 \xFD ngh\u0129a gi\u1EA5c m\u01A1 ho\u1EB7c t\xE2m \u1EA3nh \u0111i\u1EC1m b\xE1o m\u1ED9t c\xE1ch huy\u1EC1n h\u1ECDc, s\xE2u s\u1EAFc."
            },
            zodiacTip: {
              type: import_genai.Type.STRING,
              description: "M\xE1ch n\u01B0\u1EDBc gi\u1EDD ho\xE0ng \u0111\u1EA1o, h\u01B0\u1EDBng xu\u1EA5t h\xE0nh c\xE1t t\u01B0\u1EDDng k\xEDch t\xE0i l\u1ED9c ph\xF9 h\u1EE3p."
            },
            recommendedProvince: {
              type: import_genai.Type.STRING,
              description: "T\u1EC9nh/\u0110\xE0i m\u1EDF th\u01B0\u1EDFng \u0111\u1EC1 xu\u1EA5t t\u1ED1t nh\u1EA5t d\u1EF1a tr\xEAn c\u1EA5u tr\xFAc c\u1EA7u s\u1ED1 h\xF4m nay."
            }
          },
          required: ["luckyNumbers", "analysis", "dreamInterpretation", "zodiacTip", "recommendedProvince"]
        }
      }
    });
    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Empry response from Gemini model");
    }
    const data = JSON.parse(textOutput.trim());
    res.json(data);
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i d\u1ECBch v\u1EE5 Gemini AI l\xFAc n\xE0y.",
      details: error.message || error
    });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\u{1F680} LuckyStar Lottery Fullstack server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
