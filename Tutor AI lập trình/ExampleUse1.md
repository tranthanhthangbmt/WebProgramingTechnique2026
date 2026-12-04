# Mở Canvas C#

**Created:** 12/4/2026 9:06:56  
**Updated:** 12/4/2026 9:11:52  
**Exported:** 12/4/2026 9:15:36  
**Link:** [https://gemini.google.com/u/2/app/453302eed5906d8c?pageId=none](https://gemini.google.com/u/2/app/453302eed5906d8c?pageId=none)  

## User:

> 12/4/2026 9:06:56

@tutor-ai-cshape tôi muốn làm bài buổi 6, mở canvas để tôi gõ code

## Gemini:

> 12/4/2026 9:06:56 · 4 Neon

> **Thinking steps**
>
> **Evaluated notebook supplementary files**
>
> Examined the available resource filenames for the tutor notebook to determine whether deeper instructional content needs to be loaded for the user's specific learning topic.
>
> **Opened lesson six workspace**
>
> Loaded the twelve specific practice exercises for session six from the curriculum database and initialized the interactive coding interface to let the student write solutions directly.
>
> **Configured interactive coding workspace**
>
> Prepared a dark-themed interactive coding environment featuring all twelve session six exercises and integrated test cases for direct student implementation.
>
> **Planned interface layout**
>
> Established a full viewport layout using a dark theme with a dedicated top navigation bar to create an immersive coding workspace for the student.

Tôi sẽ mở ngay không gian gõ code **C# (.NET 8) — Buổi 06: Hàm (Methods) & Cấu Trúc Chương Trình (Phần 1)** với giao diện VS Code Dark chuẩn chỉnh để bạn bắt đầu làm bài từ **B6-01** đến **B6-12**.

## C# (.NET 8) Workspace — Buổi 06

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>C# (.NET 8) — Buổi 06: Hàm (Methods) & Cấu Trúc Chương Trình</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    /* Khóa toàn bộ viewport, không cuộn trang ngoài */
    html, body {
      margin: 0;
      padding: 0;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
      background-color: #1e1e1e;
      color: #d4d4d4;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      user-select: none;
    }

    /* Thanh cuộn tinh gọn theo phong cách VS Code Dark */
    ::-webkit-scrollbar {
      width: 10px;
      height: 10px;
    }
    ::-webkit-scrollbar-track {
      background: #1e1e1e;
    }
    ::-webkit-scrollbar-thumb {
      background: #424242;
      border-radius: 5px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #555555;
    }

    /* Đồng bộ tuyệt đối font chữ, kích thước và chiều cao dòng giữa số dòng và textarea */
    .code-font {
      font-family: 'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, 'Courier New', monospace;
      font-size: var(--editor-font-size, 15px);
      line-height: 1.6;
      tab-size: 4;
      -moz-tab-size: 4;
    }

    #lineNumbers {
      width: 52px;
      min-width: 52px;
      background-color: #1e1e1e;
      color: #858585;
      text-align: right;
      padding: 14px 12px 14px 4px;
      border-right: 1px solid #2b2b2b;
      overflow: hidden;
      white-space: pre;
      cursor: text;
      user-select: none;
    }

    #codeEditor {
      flex: 1;
      width: 100%;
      height: 100%;
      background-color: #1e1e1e;
      color: #d4d4d4;
      caret-color: #aeafad;
      border: none;
      outline: none;
      resize: none;
      padding: 14px 16px;
      overflow: auto;
      white-space: pre;
      user-select: text;
    }

    /* Hiệu ứng ẩn/hiện panel đề bài */
    #problemPanel {
      width: 320px;
      min-width: 320px;
      background-color: #252526;
      border-right: 1px solid #333333;
      user-select: text;
    }

    /* Toast animation */
    @keyframes toastIn {
      from { opacity: 0; transform: translate(-50%, 16px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .toast-show {
      animation: toastIn 0.2s ease-out forwards;
    }
  </style>
</head>
<body class="flex flex-col w-screen h-screen overflow-hidden bg-[#1e1e1e] text-[#d4d4d4]">

  <!-- TOP BAR (48px) -->
  <header class="h-[48px] min-h-[48px] bg-[#252526] border-b border-[#333333] px-3 flex items-center justify-between gap-2 z-20">
    <!-- Left controls -->
    <div class="flex items-center gap-2.5 min-w-0">
      <!-- Toggle Đề bài -->
      <button
        id="toggleProblemBtn"
        type="button"
        title="Ẩn/Hiện bảng đề bài"
        class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#333333] hover:bg-[#3e3e42] text-[#e0e0e0] border border-[#454545] transition-colors shrink-0 cursor-pointer"
      >
        <svg class="w-3.5 h-3.5 text-[#3794ff]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h10M4 18h14" />
        </svg>
        <span>Đề bài</span>
      </button>

      <!-- Dropdown chọn bài tập Buổi 06 -->
      <select
        id="exerciseSelect"
        aria-label="Chọn bài tập Buổi 06"
        class="bg-[#3c3c3c] hover:bg-[#464646] text-[#f0f0f0] text-xs font-medium px-2.5 py-1.5 rounded-md border border-[#555555] focus:outline-none focus:border-[#007acc] max-w-[230px] sm:max-w-[280px] truncate cursor-pointer"
      ></select>

      <!-- Title & Status pill -->
      <div class="hidden md:flex items-center gap-2 ml-1 min-w-0">
        <span class="text-xs font-semibold text-[#cccccc] truncate">C# (.NET 8) — Program.cs</span>
        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#1e3a29] text-[#4ec9b0] border border-[#2d5a3f] shrink-0">
          <span class="w-1.5 h-1.5 rounded-full bg-[#4ec9b0]"></span>
          Sẵn sàng gõ code
        </span>
      </div>
    </div>

    <!-- Right controls -->
    <div class="flex items-center gap-2 shrink-0">
      <!-- Font size controls -->
      <div class="hidden sm:flex items-center bg-[#333333] rounded-md border border-[#454545] overflow-hidden">
        <button id="fontDecBtn" type="button" title="Giảm cỡ chữ" class="px-2 py-1 text-xs font-medium text-[#d4d4d4] hover:bg-[#454545] transition-colors cursor-pointer">A-</button>
        <span id="fontSizeLabel" class="px-2 py-1 text-[11px] font-mono text-[#cccccc] border-x border-[#454545] min-w-[42px] text-center">15px</span>
        <button id="fontIncBtn" type="button" title="Tăng cỡ chữ" class="px-2 py-1 text-xs font-medium text-[#d4d4d4] hover:bg-[#454545] transition-colors cursor-pointer">A+</button>
      </div>

      <!-- Đặt lại mẫu -->
      <button
        id="resetBtn"
        type="button"
        class="px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#333333] hover:bg-[#444444] text-[#d4d4d4] border border-[#454545] transition-colors cursor-pointer"
      >
        Đặt lại mẫu
      </button>

      <!-- Sao chép code gửi Tutor -->
      <button
        id="copyBtn"
        type="button"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#007acc] hover:bg-[#118ae0] active:bg-[#006bb3] text-white shadow-sm transition-colors cursor-pointer"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        <span>Sao chép code gửi Tutor</span>
      </button>
    </div>
  </header>

  <!-- MAIN WORKSPACE AREA -->
  <div class="flex flex-1 min-h-0 overflow-hidden">

    <!-- COLLAPSIBLE LEFT PROBLEM PANEL (hidden by default) -->
    <aside id="problemPanel" class="hidden flex-col h-full overflow-y-auto p-4 shrink-0">
      <div class="flex items-center justify-between mb-3">
        <span class="text-[11px] uppercase tracking-wider font-semibold text-[#9cdcfe]">Buổi 06 • Hàm & Cấu trúc</span>
        <button id="closeProblemBtn" type="button" title="Đóng bảng đề bài" class="text-[#999999] hover:text-white p-1 rounded hover:bg-[#333333] cursor-pointer">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Badge Mã số + Mức độ -->
      <div class="flex items-center gap-2 mb-2.5 flex-wrap">
        <span id="probCodeBadge" class="px-2 py-0.5 rounded text-xs font-bold bg-[#007acc]/20 text-[#4fc1ff] border border-[#007acc]/40">B6-01</span>
        <span id="probDiffBadge" class="px-2 py-0.5 rounded text-xs font-semibold"></span>
      </div>

      <!-- Tên bài -->
      <h2 id="probTitle" class="text-sm font-bold text-white leading-snug mb-3"></h2>

      <!-- Yêu cầu -->
      <div class="mb-4">
        <h3 class="text-[11px] uppercase tracking-wider font-semibold text-[#cccccc] mb-1.5">Yêu cầu bài tập</h3>
        <p id="probReq" class="text-xs text-[#d4d4d4] leading-relaxed bg-[#1e1e1e] p-3 rounded-lg border border-[#333333]"></p>
      </div>

      <!-- Test Case chuẩn -->
      <div class="mb-4">
        <h3 class="text-[11px] uppercase tracking-wider font-semibold text-[#4ec9b0] mb-1.5">Test Case chuẩn</h3>
        <div id="probTestCase" class="text-xs font-mono text-[#ce9178] leading-relaxed bg-[#1e1e1e] p-3 rounded-lg border border-[#333333]"></div>
      </div>

      <!-- Gợi ý thao tác -->
      <div class="mt-auto pt-3 border-t border-[#333333] text-[11px] text-[#999999] leading-relaxed">
        Mẹo: Nhấn <kbd class="px-1.5 py-0.5 bg-[#333333] rounded text-[#e0e0e0] font-mono">Tab</kbd> để thụt lề 4 dấu cách. Sau khi viết xong, bấm <strong>Sao chép code gửi Tutor</strong> để được chấm bài chi tiết.
      </div>
    </aside>

    <!-- RIGHT EDITOR CONTAINER -->
    <main class="flex-1 flex flex-col min-w-0 h-full bg-[#1e1e1e]">
      <!-- TAB BAR (35px) -->
      <div class="h-[35px] min-h-[35px] bg-[#2d2d2d] border-b border-[#252526] flex items-center">
        <div class="h-full px-4 bg-[#1e1e1e] border-t-2 border-t-[#007acc] border-r border-r-[#252526] flex items-center gap-2 text-xs text-white font-medium">
          <span class="px-1 py-0.2 rounded text-[10px] font-bold bg-[#68217a] text-white">C#</span>
          <span>Program.cs</span>
          <span id="dirtyDot" class="hidden w-2 h-2 rounded-full bg-[#d4d4d4]" title="Đã chỉnh sửa"></span>
        </div>
      </div>

      <!-- CODE AREA (Line numbers + Plain Textarea) -->
      <div class="flex flex-1 min-h-0 overflow-hidden bg-[#1e1e1e]">
        <div id="lineNumbers" class="code-font" aria-hidden="true">1</div>
        <textarea
          id="codeEditor"
          class="code-font"
          spellcheck="false"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          wrap="off"
          aria-label="Trình soạn thảo mã nguồn C#"
        ></textarea>
      </div>
    </main>
  </div>

  <!-- BOTTOM STATUS BAR (26px) -->
  <footer class="h-[26px] min-h-[26px] bg-[#007acc] text-white px-3 flex items-center justify-between text-[11px] font-medium z-20">
    <div class="flex items-center gap-3">
      <span id="statusExercise" class="font-semibold">B6-01</span>
      <span class="hidden sm:inline opacity-90">Buổi 06: Hàm (Methods) & Cấu Trúc Chương Trình</span>
    </div>
    <div class="flex items-center gap-4">
      <span id="cursorPos">Ln 1, Col 1</span>
      <span>Spaces: 4</span>
      <span>UTF-8</span>
      <span class="font-semibold">C# (.NET 8)</span>
    </div>
  </footer>

  <!-- CUSTOM DARK CONFIRMATION MODAL (NEVER native confirm) -->
  <div id="confirmModal" class="hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-4">
    <div class="bg-[#252526] border border-[#454545] rounded-xl shadow-2xl max-w-md w-full p-5">
      <h3 id="modalTitle" class="text-sm font-bold text-white mb-2">Xác nhận</h3>
      <p id="modalMessage" class="text-xs text-[#cccccc] leading-relaxed mb-5"></p>
      <div class="flex items-center justify-end gap-2">
        <button id="modalCancelBtn" type="button" class="px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#333333] hover:bg-[#444444] text-[#e0e0e0] border border-[#454545] cursor-pointer">
          Hủy bỏ
        </button>
        <button id="modalConfirmBtn" type="button" class="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#007acc] hover:bg-[#118ae0] text-white cursor-pointer">
          Đồng ý
        </button>
      </div>
    </div>
  </div>

  <!-- GREEN TOAST NOTIFICATION -->
  <div id="toast" class="hidden fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-[#1e4620] text-[#d4f8d4] border border-[#2e7d32] px-4 py-2.5 rounded-lg shadow-xl text-xs font-medium flex items-center gap-2">
    <svg class="w-4 h-4 text-[#4ec9b0] shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
    </svg>
    <span id="toastText">Đã sao chép code! Hãy dán vào khung chat để gửi Tutor.</span>
  </div>

  <script>
    // =========================================================================
    // DỮ LIỆU BÀI TẬP BUỔI 06 (B6-01 -> B6-12) — TUYỆT ĐỐI KHÔNG CHỨA LỜI GIẢI
    // =========================================================================
    const EXERCISES = [
      {
        id: "B6-01",
        difficulty: "Dễ 1/3",
        diffLevel: "easy",
        title: "Hàm Static Đầu Tiên: Lời Chào & Tính Chu Vi / Diện Tích Hình Chữ Nhật",
        requirements: "Viết 3 hàm static bên ngoài Main(): (1) PrintHeader(string title) (void) in tiêu đề trang trí; (2) CalcPerimeter(double w, double h) trả về chu vi; (3) CalcArea(double w, double h) trả về diện tích. Trong Main(), nhập chiều dài và chiều rộng rồi gọi 3 hàm này.",
        testCase: "w = 4.5, h = 2.0 => Chu vi = 13.00, Diện tích = 9.00."
      },
      {
        id: "B6-02",
        difficulty: "Dễ 1/3",
        diffLevel: "easy",
        title: "Hàm Đọc Số Nguyên Dương ReadPositiveInt & Phá Bẫy Lỗi CS0120",
        requirements: "Viết hàm static int ReadPositiveInt(string prompt) hiển thị lời nhắc prompt, đọc và kiểm tra lặp cho đến khi nhập được số nguyên > 0 hợp lệ rồi trả về. Giải thích tại sao bỏ static sẽ gây lỗi CS0120 khi gọi từ Main().",
        testCase: "Nhập -5, \"abc\", 0 -> bắt nhập lại; nhập 10 -> trả về 10."
      },
      {
        id: "B6-03",
        difficulty: "Dễ 1/3",
        diffLevel: "easy",
        title: "Thư Viện Math (Math.Floor Âm vs Truncate) & Hàm Max3Clean",
        requirements: "(1) In kết quả Math.Floor(-4.2), Math.Ceiling(-4.2), Math.Truncate(-4.2); (2) Viết static int Max2(int a, int b) rồi xây dựng static int Max3Clean(int a, int b, int c) chỉ bằng cách gọi lại Max2 (không dùng thêm if trong Max3Clean).",
        testCase: "Floor(-4.2)=-5, Ceiling(-4.2)=-4, Truncate(-4.2)=-4; Max3Clean(3, 9, 5) = 9."
      },
      {
        id: "B6-04",
        difficulty: "Dễ 1/3",
        diffLevel: "easy",
        title: "Phạm Vi Biến (Scope) & Khắc Phục Lỗi CS0161 (Thiếu Return)",
        requirements: "Viết static string ClassifyScore(double score) xếp loại: >=8.5 \"Gioi\", >=6.5 \"Kha\", >=5.0 \"Trung binh\", còn lại \"Yeu\", đảm bảo không bị lỗi CS0161. Minh họa biến static int counter đếm số lần gọi hàm từ Main().",
        testCase: "9.0 -> Gioi, 7.2 -> Kha, 4.0 -> Yeu, counter = 3."
      },
      {
        id: "B6-05",
        difficulty: "Dễ 1/3",
        diffLevel: "easy",
        title: "Mô Phỏng Tung Đồng Xu Kết Hợp Random & Kiểu Enum",
        requirements: "Khai báo enum CoinFace { Heads, Tails }. Viết static CoinFace TossCoin() dùng Random.Shared.Next(0, 2). Trong Main(), tung đồng xu 10 lần và đếm số lần ra mặt Heads.",
        testCase: "In đủ 10 lần tung và tổng số lần Heads/10."
      },
      {
        id: "B6-06",
        difficulty: "Trung bình 2/3",
        diffLevel: "medium",
        title: "Kiến Trúc Boss–Worker: Tính Lương Nhân Viên",
        requirements: "Worker 1 CalcGrossPay(double hours, double rate) (trên 40h phần vượt nhân 1.5); Worker 2 CalcTax(double gross) (<= 5 triệu miễn thuế, trên 5 triệu tính 10% phần vượt); Boss PrintPaySlip(...) gọi 2 worker và in bảng lương.",
        testCase: "hours=45, rate=200000 -> kiểm tra Gross, Thuế, Thực lãnh."
      },
      {
        id: "B6-07",
        difficulty: "Trung bình 2/3",
        diffLevel: "medium",
        title: "Kiểm Tra Năm Nhuận & Ngày Tháng Hợp Lệ Bằng Hàm Ghép Nối",
        requirements: "Viết hàm kiểm tra năm nhuận IsLeapYear(int y), số ngày trong tháng DaysInMonth(int m, int y) và IsValidDate(int d, int m, int y) ghép nối các hàm trên.",
        testCase: "29/2/2024 -> Hợp lệ; 29/2/2025 -> Không hợp lệ; 31/4/2026 -> Không hợp lệ."
      },
      {
        id: "B6-08",
        difficulty: "Trung bình 2/3",
        diffLevel: "medium",
        title: "Hàm Hình Học Khoảng Cách & So Sánh Số Thực Với Epsilon 1e-6",
        requirements: "Viết Distance(x1, y1, x2, y2) và IsClose(double a, double b) kiểm tra Math.Abs(a - b) < 1e-6. Nhập 3 điểm A, B, C kiểm tra tam giác vuông tại A (AB^2 + AC^2 ≈ BC^2).",
        testCase: "A(0,0), B(1,1), C(-1,1) -> Vuông tại A."
      },
      {
        id: "B6-09",
        difficulty: "Trung bình 2/3",
        diffLevel: "medium",
        title: "Diễn Tập Call Stack (LIFO) & Biến Che Khuất (ScopeStackDrill)",
        requirements: "Biến static int level = 10; Main() gọi StepA() (local level = 20) -> StepB(level) (local level = x + 5) -> StepC(). In PUSH và POP kèm giá trị level.",
        testCase: "PUSH Main -> StepA(20) -> StepB(25) -> StepC(10); POP StepC -> StepB -> StepA -> Main."
      },
      {
        id: "B6-10",
        difficulty: "Khó 3/3",
        diffLevel: "hard",
        title: "Thí Nghiệm Tung Hai Xúc Xắc 600,000 Lần (Two-Dice Simulation)",
        requirements: "Viết RollDice() trả về 1..6; SimulateTwoDice(int trials) tung 2 xúc xắc 600,000 lần (RollDice() + RollDice()), đếm tần suất tổng 2..12 và in bảng tỷ lệ %.",
        testCase: "Tổng 7 xấp xỉ ~16.67%."
      },
      {
        id: "B6-11",
        difficulty: "Trung bình 2/3",
        diffLevel: "medium",
        title: "Bộ Thư Viện Hàm MathHelper Gồm 5 Công Cụ Số Học",
        requirements: "Xây dựng 5 hàm tĩnh: IsPrime(int n), Factorial(int n) (trả về long), Gcd(int a, int b) (Euclid vòng lặp), SumDigits(int n), PowerInt(int b, int e). Viết Main() kiểm thử cả 5 hàm.",
        testCase: "Prime(29)=True, 5!=120, Gcd(48,18)=6, Sum(-925)=16, 2^10=1024."
      },
      {
        id: "B6-12",
        difficulty: "Khó 3/3",
        diffLevel: "hard",
        title: "Capstone: LuckyArenaApp — Kiến Trúc Boss–Worker Đa Vòng",
        requirements: "Vốn ban đầu balance = 1000, enum GameOutcome { Win, Lose, Push }. Chọn cược hợp lệ 1..balance, tung 2 xúc xắc với máy. Thắng +bet, thua -bet, hòa giữ nguyên. Lặp đến khi dừng hoặc balance == 0.",
        testCase: "Cược <= 0 hoặc > balance bắt nhập lại; balance về 0 -> Game Over."
      }
    ];

    // Tạo khung code mẫu chuẩn (chỉ có comment đề bài + khung rỗng, KHÔNG có lời giải)
    function buildStarterCode(ex) {
      return `/*
 * ${ex.id} (${ex.difficulty}) — ${ex.title}
 * Yêu cầu: ${ex.requirements}
 * Test Case chuẩn: ${ex.testCase}
 */

using System;

class Program
{
    static void Main(string[] args)
    {
        // TODO: Viết lời gọi hàm và kiểm thử cho ${ex.id} tại đây
        
    }
}
`;
    }

    // =========================================================================
    // TRẠNG THÁI ỨNG DỤNG & THAM CHIẾU DOM
    // =========================================================================
    let currentExerciseIndex = 0;
    let currentTemplate = "";
    let fontSize = 15;
    let pendingModalAction = null;
    let toastTimer = null;

    const codeEditor = document.getElementById("codeEditor");
    const lineNumbers = document.getElementById("lineNumbers");
    const exerciseSelect = document.getElementById("exerciseSelect");
    const toggleProblemBtn = document.getElementById("toggleProblemBtn");
    const closeProblemBtn = document.getElementById("closeProblemBtn");
    const problemPanel = document.getElementById("problemPanel");
    const probCodeBadge = document.getElementById("probCodeBadge");
    const probDiffBadge = document.getElementById("probDiffBadge");
    const probTitle = document.getElementById("probTitle");
    const probReq = document.getElementById("probReq");
    const probTestCase = document.getElementById("probTestCase");
    const statusExercise = document.getElementById("statusExercise");
    const cursorPos = document.getElementById("cursorPos");
    const dirtyDot = document.getElementById("dirtyDot");
    const fontDecBtn = document.getElementById("fontDecBtn");
    const fontIncBtn = document.getElementById("fontIncBtn");
    const fontSizeLabel = document.getElementById("fontSizeLabel");
    const resetBtn = document.getElementById("resetBtn");
    const copyBtn = document.getElementById("copyBtn");
    const confirmModal = document.getElementById("confirmModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalMessage = document.getElementById("modalMessage");
    const modalCancelBtn = document.getElementById("modalCancelBtn");
    const modalConfirmBtn = document.getElementById("modalConfirmBtn");
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");

    // =========================================================================
    // CẬP NHẬT SỐ DÒNG, VỊ TRÍ CON TRỎ & TRẠNG THÁI CHỈNH SỬA
    // =========================================================================
    function updateLineNumbers() {
      const lines = codeEditor.value.split("\n").length;
      let nums = "";
      for (let i = 1; i <= lines; i++) {
        nums += i + (i < lines ? "\n" : "");
      }
      lineNumbers.textContent = nums;
    }

    function updateCursorPosition() {
      const pos = codeEditor.selectionStart;
      const textUpToCursor = codeEditor.value.substring(0, pos);
      const lines = textUpToCursor.split("\n");
      const ln = lines.length;
      const col = lines[lines.length - 1].length + 1;
      cursorPos.textContent = `Ln ${ln}, Col ${col}`;
    }

    function updateDirtyState() {
      const isModified = codeEditor.value !== currentTemplate;
      dirtyDot.classList.toggle("hidden", !isModified);
    }

    // Đặt con trỏ vào cuối dòng "// TODO:" đầu tiên trong Main() và focus ngay lập tức
    function focusAtTodoLine() {
      const val = codeEditor.value;
      const todoIdx = val.indexOf("// TODO:");
      codeEditor.focus();
      if (todoIdx !== -1) {
        const lineEnd = val.indexOf("\n", todoIdx);
        const targetPos = lineEnd !== -1 ? lineEnd : val.length;
        codeEditor.setSelectionRange(targetPos, targetPos);
      } else {
        codeEditor.setSelectionRange(0, 0);
      }
      updateCursorPosition();
    }

    // =========================================================================
    // TẢI BÀI TẬP & CẬP NHẬT GIAO DIỆN ĐỀ BÀI
    // =========================================================================
    function loadExercise(index) {
      currentExerciseIndex = index;
      const ex = EXERCISES[index];
      currentTemplate = buildStarterCode(ex);

      // Cập nhật dropdown & status bar
      exerciseSelect.value = String(index);
      statusExercise.textContent = ex.id;

      // Cập nhật bảng đề bài bên trái
      probCodeBadge.textContent = ex.id;
      probDiffBadge.textContent = ex.difficulty;
      probDiffBadge.className = "px-2 py-0.5 rounded text-xs font-semibold ";
      if (ex.diffLevel === "easy") {
        probDiffBadge.className += "bg-[#1e3a29] text-[#4ec9b0] border border-[#2d5a3f]";
      } else if (ex.diffLevel === "medium") {
        probDiffBadge.className += "bg-[#3d3017] text-[#dcdcaa] border border-[#6b5324]";
      } else {
        probDiffBadge.className += "bg-[#421f24] text-[#f48771] border border-[#73323b]";
      }

      probTitle.textContent = ex.title;
      probReq.textContent = ex.requirements;
      probTestCase.textContent = ex.testCase;

      // Nạp code mẫu vào editor
      codeEditor.value = currentTemplate;
      codeEditor.scrollTop = 0;
      codeEditor.scrollLeft = 0;
      lineNumbers.scrollTop = 0;

      updateLineNumbers();
      updateDirtyState();
      focusAtTodoLine();
    }

    // =========================================================================
    // MODAL XÁC NHẬN TÙY CHỈNH & TOAST THÔNG BÁO
    // =========================================================================
    function openModal(title, message, onConfirm) {
      modalTitle.textContent = title;
      modalMessage.textContent = message;
      pendingModalAction = onConfirm;
      confirmModal.classList.remove("hidden");
    }

    function closeModal() {
      confirmModal.classList.add("hidden");
      pendingModalAction = null;
      codeEditor.focus();
    }

    function showToast(message) {
      toastText.textContent = message;
      toast.classList.remove("hidden");
      toast.classList.add("toast-show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
        toast.classList.remove("toast-show");
      }, 3200);
    }

    // =========================================================================
    // SAO CHÉP CODE (Clipboard API + fallback execCommand)
    // =========================================================================
    function copyCodeToClipboard() {
      const code = codeEditor.value;
      const successMsg = "Đã sao chép code! Hãy dán vào khung chat để gửi Tutor.";

      const fallbackCopy = () => {
        try {
          const tempArea = document.createElement("textarea");
          tempArea.value = code;
          tempArea.style.position = "fixed";
          tempArea.style.opacity = "0";
          document.body.appendChild(tempArea);
          tempArea.select();
          document.execCommand("copy");
          document.body.removeChild(tempArea);
          showToast(successMsg);
        } catch (err) {
          showToast("Không thể sao chép tự động. Vui lòng nhấn Ctrl+A rồi Ctrl+C.");
        }
        codeEditor.focus();
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(code).then(() => {
          showToast(successMsg);
          codeEditor.focus();
        }).catch(() => {
          fallbackCopy();
        });
      } else {
        fallbackCopy();
      }
    }

    // =========================================================================
    // THAY ĐỔI CỠ CHỮ (12px - 24px)
    // =========================================================================
    function setFontSize(newSize) {
      fontSize = Math.max(12, Math.min(24, newSize));
      document.documentElement.style.setProperty("--editor-font-size", `${fontSize}px`);
      fontSizeLabel.textContent = `${fontSize}px`;
      codeEditor.focus();
    }

    // =========================================================================
    // KHỞI TẠO SỰ KIỆN
    // =========================================================================
    function init() {
      // Nạp danh sách bài tập vào dropdown
      EXERCISES.forEach((ex, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${ex.id} — ${ex.title}`;
        exerciseSelect.appendChild(opt);
      });

      // Đồng bộ cuộn giữa textarea và cột số dòng
      codeEditor.addEventListener("scroll", () => {
        lineNumbers.scrollTop = codeEditor.scrollTop;
      });

      // Nhấp vào cột số dòng sẽ focus ngay vào editor
      lineNumbers.addEventListener("click", () => {
        codeEditor.focus();
      });

      // Cập nhật số dòng, vị trí con trỏ và trạng thái chỉnh sửa
      codeEditor.addEventListener("input", () => {
        updateLineNumbers();
        updateCursorPosition();
        updateDirtyState();
      });

      codeEditor.addEventListener("keyup", updateCursorPosition);
      codeEditor.addEventListener("click", updateCursorPosition);

      // Xử lý phím Tab chèn 4 dấu cách không mất focus
      codeEditor.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = codeEditor.selectionStart;
          const end = codeEditor.selectionEnd;
          const value = codeEditor.value;
          codeEditor.value = value.substring(0, start) + "    " + value.substring(end);
          codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
          updateLineNumbers();
          updateCursorPosition();
          updateDirtyState();
        }
      });

      // Ẩn/Hiện bảng đề bài bên trái
      toggleProblemBtn.addEventListener("click", () => {
        const isHidden = problemPanel.classList.contains("hidden");
        problemPanel.classList.toggle("hidden", !isHidden);
        problemPanel.classList.toggle("flex", isHidden);
        codeEditor.focus();
      });

      closeProblemBtn.addEventListener("click", () => {
        problemPanel.classList.add("hidden");
        problemPanel.classList.remove("flex");
        codeEditor.focus();
      });

      // Chuyển bài tập trong dropdown (hỏi xác nhận nếu đã sửa code)
      exerciseSelect.addEventListener("change", () => {
        const nextIndex = parseInt(exerciseSelect.value, 10);
        const isModified = codeEditor.value !== currentTemplate;

        if (isModified) {
          // Giữ lại giá trị cũ trên dropdown trong lúc chờ xác nhận
          exerciseSelect.value = String(currentExerciseIndex);
          const nextEx = EXERCISES[nextIndex];
          openModal(
            "Chuyển bài tập?",
            `Bạn đã chỉnh sửa code của ${EXERCISES[currentExerciseIndex].id}. Chuyển sang ${nextEx.id} sẽ thay thế code hiện tại bằng khung mẫu mới. Bạn có chắc chắn muốn chuyển không?`,
            () => loadExercise(nextIndex)
          );
        } else {
          loadExercise(nextIndex);
        }
      });

      // Nút Đặt lại mẫu
      resetBtn.addEventListener("click", () => {
        const ex = EXERCISES[currentExerciseIndex];
        openModal(
          "Đặt lại code mẫu?",
          `Thao tác này sẽ xóa toàn bộ code bạn đang viết cho bài ${ex.id} và khôi phục về khung mẫu ban đầu. Bạn có chắc chắn không?`,
          () => loadExercise(currentExerciseIndex)
        );
      });

      // Nút Sao chép code gửi Tutor
      copyBtn.addEventListener("click", copyCodeToClipboard);

      // Nút tăng/giảm cỡ chữ
      fontDecBtn.addEventListener("click", () => setFontSize(fontSize - 1));
      fontIncBtn.addEventListener("click", () => setFontSize(fontSize + 1));

      // Sự kiện Modal
      modalCancelBtn.addEventListener("click", closeModal);
      modalConfirmBtn.addEventListener("click", () => {
        const action = pendingModalAction;
        closeModal();
        if (typeof action === "function") action();
      });
      confirmModal.addEventListener("click", (e) => {
        if (e.target === confirmModal) closeModal();
      });

      // Nạp mặc định bài B6-01
      setFontSize(15);
      loadExercise(0);
    }

    window.addEventListener("DOMContentLoaded", init);
  </script>
</body>
</html>
```

Không gian gõ code **C# (.NET 8) — Buổi 06** đã sẵn sàng cho bạn! Bạn có thể bấm nút **Đề bài** ở góc trên bên trái để xem yêu cầu chi tiết và Test Case chuẩn, chọn bài từ **B6-01** đến **B6-12**, gõ code trực tiếp rồi bấm **Sao chép code gửi Tutor** để mình chấm bài và góp ý nhé.

## User:

> 12/4/2026 9:11:52

tôi làm đến đây đã được chưa? /*  * B6-01 (Dễ 1/3) — Hàm Static Đầu Tiên: Lời Chào & Tính Chu Vi / Diện Tích Hình Chữ Nhật  * Yêu cầu: Viết 3 hàm static bên ngoài Main(): (1) PrintHeader(string title) (void) in tiêu đề trang trí;  (2) CalcPerimeter(double w, double h) trả về chu vi;  (3) CalcArea(double w, double h) trả về diện tích. Trong Main(), nhập chiều dài và chiều rộng rồi gọi 3 hàm này.  * Test Case chuẩn: w = 4.5, h = 2.0 => Chu vi = 13.00, Diện tích = 9.00.  */  using System;  class Program {     static void PrintHeader(string title)     {         Console.WriteLine("Chương trình Tính Chu Vi & Diện Tích Hình Chữ Nhật");     }     static void Main(string[] args)     {         // TODO: Viết lời gọi hàm và kiểm thử cho B6-01 tại đây         double w=4.5,h=2.0;                  PrintHeader();     } }

## Gemini:

> 12/4/2026 9:11:52 · 4 Neon

> **Thinking steps**
>
> **Evaluated shape tutoring resources**
>
> Determined instructional requirements and resource files for the tutoring framework without relying on external system lookups or formatting widgets.
>
> **Established tutoring parameters**
>
> Selected the easy difficulty level for the B6-01 content based on its initial classification and prepared to confirm the preferred instructional tier with the student.

Bạn khởi đầu rất đúng hướng ở cấu trúc: đã biết tách hàm `PrintHeader` ra ngoài `Main()` trong `class Program` và dùng từ khóa `static void` chuẩn chỉnh (tránh được lỗi `CS0120`).

Bài **`B6-01`** đang ở mức mặc định là 🟢 **Cấp độ Dễ** *(nếu bạn muốn đổi sang **Trung bình** hoặc **Khó**, cứ nhắn mình nhé)*. Trước khi làm tiếp, mình mở nhanh **Hộp Lý Thuyết** để bạn đối chiếu lỗi biên dịch hiện tại:

> ### 📖 HỘP LÝ THUYẾT CƠ BẢN (B6-01)
> * **Cú pháp hàm `static`:** `static <KieuTraVe> <TenHam>(<DanhSachThamSo>) { ... }`
> * **Quy tắc tham số & trả về:**
>   * Hàm chỉ in ra màn hình, không trả giá trị dùng `void`. Nếu khai báo có tham số `(string msg)` thì lúc gọi **bắt buộc** phải truyền chuỗi vào trong ngoặc.
>   * Hàm tính toán trả về số thực dùng kiểu `double` và kết thúc bằng lệnh `return <bieu_thuc>;`.
> * **Ví dụ mini (khác đề bài):**
>   `​`​`csharp
>   static void Greet(string name) { Console.WriteLine($"*** Xin chao {name} ***"); }
>   static double Square(double x) { return x * x; }
>   // Gọi trong Main: Greet("IT26M");  double kq = Square(3.5);
>   `​`​`
> * **Cảnh báo lỗi hay gặp:**
>   * `CS7036`: Khai báo hàm có tham số nhưng lúc gọi lại bỏ trống ngoặc `()`.
>   * `CS0120`: Quên chữ `static` trước kiểu trả về của hàm khi gọi từ `Main()`.

---

### 🔍 Nhận xét đoạn code hiện tại của bạn

Hiện tại code của bạn sẽ báo **1 lỗi biên dịch** và còn thiếu **2 hàm tính toán**:

1. **Lỗi thiếu đối số (`CS7036`) ở `PrintHeader`:**
   * Bạn khai báo `static void PrintHeader(string title)` (yêu cầu 1 chuỗi `title`), nhưng trong `Main()` lại gọi `PrintHeader();` không truyền gì cả.
   * Bên trong thân hàm `PrintHeader`, biến `title` chưa được dùng tới (đang in cứng một dòng cố định).

2. **Chưa có 2 hàm tính toán:** `CalcPerimeter(double w, double h)` và `CalcArea(double w, double h)`.

---

### 🛠️ Bước tiếp theo (Điền khuyết nhanh để tự gõ trên Canvas)

**Bước 1 — Sửa lại `PrintHeader` và lời gọi trong `Main()`:**
* Trong thân `PrintHeader`: dùng chuỗi nội suy `$"=== {____} ==="` để in chính biến `title` được truyền vào.
* Trong `Main()`: truyền tiêu đề vào lời gọi, ví dụ `PrintHeader("____");`.

**Bước 2 — Viết thêm 2 hàm trả về `double` bên ngoài `Main()`:**
`​`​`csharp
static ____ CalcPerimeter(double w, double h)
{
    return ____; // Gợi ý: chu vi hình chữ nhật = 2 * (dài + rộng)
}

static ____ CalcArea(double w, double h)
{
    return ____; // Gợi ý: diện tích = dài * rộng
}
`​`​`

Bạn sửa **Bước 1** và bổ sung **Bước 2** trên Canvas rồi dán lại đây để mình kiểm tra tiếp bước gọi hàm & in kết quả trong `Main()` nhé! *(Nếu muốn ôn lại phần nào, cứ nhắn `"cần ôn lại"` bất kỳ lúc nào).*

Powered by Gemini Exporter (https://www.ai-chat-exporter.com)
