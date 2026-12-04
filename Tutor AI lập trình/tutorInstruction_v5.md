<!DOCTYPE html>
<html lang="vi" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tutor AI C# (.NET 8) — Canvas Thực Hành</title>
    
    <!-- Google Fonts: Inter & Fira Code -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['Fira Code', 'monospace'],
                    },
                    colors: {
                        ide: {
                            bg: '#0f111a',
                            panel: '#161925',
                            editor: '#12141e',
                            toolbar: '#1b1f2e',
                            border: '#262b3d',
                            hover: '#1f2437'
                        }
                    }
                }
            }
        }
    </script>

    <style>
        /* Custom Scrollbars for Dark IDE feel */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #0f111a;
        }
        ::-webkit-scrollbar-thumb {
            background: #262b3d;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #3b425c;
        }

        /* Code Editor & Line Numbers Synchronization */
        #code-editor, #line-numbers {
            font-family: 'Fira Code', monospace;
            font-size: 14px;
            line-height: 1.6;
            tab-size: 4;
        }

        #code-editor {
            resize: none;
            outline: none;
            white-space: pre;
            overflow-wrap: normal;
            overflow-x: auto;
        }

        #line-numbers {
            white-space: pre;
            user-select: none;
            overflow: hidden;
        }

        /* Resizer Handle Styling */
        #resizer, #v-resizer {
            transition: background-color 0.15s ease;
        }
        #resizer:hover, #resizer.resizing,
        #v-resizer:hover, #v-resizer.resizing {
            background-color: #6366f1;
        }

        /* Responsive layout for small screens (<= 900px) */
        @media (max-width: 900px) {
            #workspace {
                flex-direction: column;
            }
            #left-panel {
                width: 100% !important;
                max-width: 100% !important;
                min-width: 0 !important;
                max-height: 42vh;
                border-right-width: 0;
                border-bottom: 1px solid #262b3d;
            }
            #resizer {
                display: none !important;
            }
        }

        /* Toast Animation */
        @keyframes slideInUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .toast-enter {
            animation: slideInUp 0.25s ease-out forwards;
        }
    </style>
</head>
<body class="bg-ide-bg text-slate-200 font-sans antialiased overflow-hidden select-none">

    <!-- ================= HEADER (Fixed 60px) ================= -->
    <header class="h-[60px] bg-ide-panel border-b border-ide-border px-4 flex items-center justify-between gap-4 z-20 relative">
        <!-- Left: Logo & Title -->
        <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
            </div>
            <div class="min-w-0">
                <div class="flex items-center gap-2">
                    <h1 class="text-sm md:text-base font-bold text-slate-100 truncate">Tutor AI C# (.NET 8) — Canvas Thực Hành</h1>
                    <span class="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">PLAYGROUND</span>
                </div>
                <p class="text-xs text-slate-400 truncate hidden sm:block">Chế độ Khởi động — Chọn Buổi 01 → Buổi 07 để bắt đầu</p>
            </div>
        </div>

        <!-- Right: 3 Level Toggle Buttons -->
        <div class="flex items-center bg-ide-bg p-1 rounded-lg border border-ide-border shrink-0" role="group" aria-label="Chọn cấp độ hướng dẫn">
            <button id="btn-level-easy" onclick="setLevel('easy')" class="level-btn px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer">
                <span>🟢</span> <span class="hidden sm:inline">Dễ</span>
            </button>
            <button id="btn-level-medium" onclick="setLevel('medium')" class="level-btn px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer">
                <span>🟡</span> <span class="hidden sm:inline">Trung bình</span>
            </button>
            <button id="btn-level-hard" onclick="setLevel('hard')" class="level-btn px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer">
                <span>🔴</span> <span class="hidden sm:inline">Khó</span>
            </button>
        </div>
    </header>

    <!-- ================= WORKSPACE (calc(100vh - 60px)) ================= -->
    <main id="workspace" class="flex w-full h-[calc(100vh-60px)] overflow-hidden relative">

        <!-- 1. LEFT PANEL: Problem & Guidance -->
        <aside id="left-panel" class="w-[40%] min-w-[280px] max-w-[65%] bg-ide-panel border-r border-ide-border overflow-y-auto p-4 space-y-4 select-text transition-[width] duration-75 ease-out">
            
            <!-- Card 1: Playground Khởi động -->
            <section class="bg-ide-editor border border-ide-border rounded-xl p-4 shadow-sm">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                        PLAYGROUND KHỞI ĐỘNG
                    </span>
                    <span class="text-xs text-slate-500 font-mono">.NET 8 / C# 12</span>
                </div>
                
                <h2 class="text-lg font-bold text-slate-100 mb-2">Làm quen Canvas Thực Hành C# (.NET 8)</h2>
                
                <p class="text-sm text-slate-300 leading-relaxed mb-3">
                    Chào mừng bạn đến với không gian thực hành C# tương tác. Bạn có thể gõ code trực tiếp vào khung soạn thảo <code class="text-indigo-300 bg-ide-toolbar px-1.5 py-0.5 rounded text-xs font-mono">Program.cs</code> bên phải, nhấn <strong>▶ Chạy thử &amp; Kiểm tra</strong> để xem kết quả giả lập, dùng thanh kéo ở giữa để điều chỉnh kích thước khung, hoặc nhấn <kbd class="px-1.5 py-0.5 text-xs bg-ide-toolbar border border-ide-border rounded text-slate-300 font-mono">Ctrl+B</kbd> để thu gọn/mở rộng đề bài.
                </p>

                <!-- Session Summary Table -->
                <div class="mt-4">
                    <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                        </svg>
                        Danh sách các buổi học hiện có (CSDL PDF)
                    </h3>
                    <div class="overflow-x-auto rounded-lg border border-ide-border">
                        <table class="w-full text-left text-xs border-collapse">
                            <thead>
                                <tr class="bg-ide-toolbar text-slate-300 border-b border-ide-border">
                                    <th class="py-2 px-3 font-semibold w-24">Buổi</th>
                                    <th class="py-2 px-3 font-semibold">Nội dung trọng tâm</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-ide-border text-slate-300">
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 01</td>
                                    <td class="py-2 px-3">Máy tính &amp; Visual C#</td>
                                </tr>
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 02</td>
                                    <td class="py-2 px-3">Visual Studio IDE &amp; RAD</td>
                                </tr>
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 03</td>
                                    <td class="py-2 px-3">Console, Biến, Số học &amp; If</td>
                                </tr>
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 04</td>
                                    <td class="py-2 px-3">Lab 01 — Thủ tục &amp; Thuật toán</td>
                                </tr>
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 05</td>
                                    <td class="py-2 px-3">Biểu thức, Toán tử, Bitwise &amp; Ép kiểu</td>
                                </tr>
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 06</td>
                                    <td class="py-2 px-3">Hàm, Static, Scope, Stack &amp; Random</td>
                                </tr>
                                <tr class="hover:bg-ide-hover/60 transition-colors">
                                    <td class="py-2 px-3 font-mono font-medium text-indigo-300">Buổi 07</td>
                                    <td class="py-2 px-3">Tham số, Overloading, Generic &amp; Đệ quy</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- Card 2: Dynamic Guidance Card -->
            <section id="guidance-card" class="rounded-xl p-4 border transition-all duration-200">
                <!-- Populated dynamically by JS based on selected level -->
            </section>

        </aside>

        <!-- 2. RESIZER BAR (6px) -->
        <div id="resizer" class="w-[6px] bg-ide-border cursor-col-resize flex items-center justify-center shrink-0 z-10 group" title="Kéo để thay đổi độ rộng">
            <div class="w-[2px] h-10 bg-slate-500 rounded-full group-hover:bg-white transition-colors"></div>
        </div>

        <!-- 3. RIGHT PANEL: Editor + Console -->
        <section id="right-panel" class="flex-1 flex flex-col min-w-0 bg-ide-editor overflow-hidden">
            
            <!-- Editor Toolbar -->
            <div class="h-11 bg-ide-toolbar border-b border-ide-border px-3 flex items-center justify-between gap-2 shrink-0">
                <!-- Left Controls -->
                <div class="flex items-center gap-2 min-w-0">
                    <button id="toggle-sidebar-btn" onclick="toggleSidebar()" class="px-2.5 py-1.5 rounded-md text-xs font-medium bg-ide-panel hover:bg-ide-hover text-slate-300 border border-ide-border transition-colors flex items-center gap-1.5 cursor-pointer shrink-0" title="Ẩn/Hiện đề bài (Ctrl+B)">
                        <span>« Thu gọn đề</span>
                    </button>
                    <button id="toggle-console-btn" onclick="toggleConsole()" class="px-2.5 py-1.5 rounded-md text-xs font-semibold bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/40 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0" title="Mở/Ẩn Console (Ctrl+J)">
                        <span>▲ Mở Console</span>
                    </button>
                    <div class="h-5 w-[1px] bg-ide-border mx-0.5 hidden sm:block"></div>
                    <div class="flex items-center gap-2 px-3 py-1.5 rounded-t-md bg-ide-editor border-t-2 border-indigo-500 text-xs font-mono font-medium text-slate-200 shrink-0">
                        <span class="text-purple-400 font-bold">C#</span>
                        <span>Program.cs</span>
                    </div>
                </div>

                <!-- Right Actions -->
                <div class="flex items-center gap-2 shrink-0">
                    <button onclick="resetCode()" class="px-2.5 py-1.5 rounded-md text-xs font-medium bg-ide-panel hover:bg-ide-hover text-slate-300 border border-ide-border transition-colors cursor-pointer" title="Khôi phục code mẫu ban đầu">
                        <span class="hidden md:inline">Khôi phục khung mẫu</span>
                        <span class="md:hidden">Khôi phục</span>
                    </button>
                    <button onclick="copyCode()" class="px-2.5 py-1.5 rounded-md text-xs font-medium bg-ide-panel hover:bg-ide-hover text-slate-300 border border-ide-border transition-colors cursor-pointer" title="Sao chép toàn bộ code">
                        <span class="hidden md:inline">Sao chép code</span>
                        <span class="md:hidden">Chép</span>
                    </button>
                    <button onclick="runCode()" class="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-900/30 transition-colors flex items-center gap-1.5 cursor-pointer">
                        <span>▶</span>
                        <span>Chạy thử &amp; Kiểm tra</span>
                    </button>
                </div>
            </div>

            <!-- Editor Area (Line Numbers + Textarea) -->
            <div class="flex-1 flex min-h-0 bg-ide-editor relative overflow-hidden">
                <div id="line-numbers" onclick="document.getElementById('code-editor').focus()" class="w-[50px] py-3 pr-3 text-right text-slate-500 bg-ide-editor border-r border-ide-border/60 shrink-0 cursor-text">1</div>
                <textarea id="code-editor" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" class="flex-1 w-full h-full py-3 px-4 bg-ide-editor text-slate-100 caret-indigo-400 select-text"></textarea>
            </div>

            <!-- Editor Status Bar -->
            <div class="h-7 bg-ide-toolbar border-y border-ide-border px-3 flex items-center justify-between text-[11px] text-slate-400 font-mono shrink-0">
                <div class="truncate">UTF-8 | Spaces: 4 | .NET 8 (C# 12) | Ctrl+B: Ẩn/Hiện đề | Ctrl+J: Ẩn/Hiện Console</div>
                <div id="cursor-position" class="shrink-0 pl-2">Ln 1, Col 1</div>
            </div>

            <!-- Vertical Resizer Bar (Hidden when Console is collapsed) -->
            <div id="v-resizer" class="hidden h-[6px] bg-ide-border cursor-row-resize flex items-center justify-center shrink-0 z-10 group" title="Kéo để thay đổi chiều cao Console">
                <div class="h-[2px] w-10 bg-slate-500 rounded-full group-hover:bg-white transition-colors"></div>
            </div>

            <!-- Console & Auto-Test Panel (Hidden by default) -->
            <div id="console-panel" class="hidden h-[40%] min-h-[160px] bg-ide-panel flex-col overflow-hidden shrink-0">
                <!-- Console Header & Input Bar -->
                <div class="px-3 py-2 bg-ide-toolbar/70 border-b border-ide-border flex flex-wrap items-center justify-between gap-2 shrink-0">
                    <div class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-300">CONSOLE &amp; KIỂM THỬ TỰ ĐỘNG</h3>
                    </div>
                    <div class="flex items-center gap-2 flex-1 max-w-lg justify-end">
                        <input id="console-input" type="text" placeholder="Nhập Input giả lập (cách nhau bằng dấu ;)" class="flex-1 min-w-[140px] bg-ide-bg border border-ide-border rounded-md px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500">
                        <button onclick="runCode()" class="px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer shrink-0">
                            Chạy với Input này
                        </button>
                        <button onclick="clearConsole()" class="px-2.5 py-1 rounded-md text-xs font-medium bg-ide-panel hover:bg-ide-hover text-slate-300 border border-ide-border transition-colors cursor-pointer shrink-0">
                            Xóa log
                        </button>
                        <button onclick="toggleConsole(false)" class="px-2.5 py-1 rounded-md text-xs font-medium bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 transition-colors cursor-pointer shrink-0" title="Ẩn khung Console (Ctrl+J)">
                            ✕ Ẩn
                        </button>
                    </div>
                </div>

                <!-- Console Body (Scrollable) -->
                <div class="flex-1 overflow-y-auto p-3 space-y-3 select-text">
                    <!-- Static Analysis Feedback -->
                    <div id="static-feedback" class="hidden rounded-lg p-2.5 text-xs border"></div>

                    <!-- Console Output -->
                    <div>
                        <div class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Kết quả Console (Output):</div>
                        <pre id="console-output" class="bg-ide-bg border border-ide-border rounded-lg p-3 font-mono text-xs text-slate-300 min-h-[60px] whitespace-pre-wrap">Nhấn "▶ Chạy thử &amp; Kiểm tra" để chạy chương trình C# của bạn...</pre>
                    </div>

                    <!-- Automated Test Cases Grid -->
                    <div>
                        <div class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Kiểm thử tự động (Test Cases):</div>
                        <div id="test-cases-grid" class="grid grid-cols-1 gap-2">
                            <!-- Test case card populated by JS -->
                        </div>
                    </div>
                </div>
            </div>

        </section>
    </main>

    <!-- Toast Notification Container -->
    <div id="toast-container" class="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"></div>

    <!-- ================= JAVASCRIPT LOGIC ================= -->
    <script>
        // --- 1. CONSTANTS & INITIAL STATE ---
        const STARTER_CODE = `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Xin chao Tutor AI C# (.NET 8)!");
    }
}`;

        const LEVEL_GUIDANCE = {
            easy: {
                badge: '🟢 CHẾ ĐỘ DỄ (HƯỚNG DẪN CHI TIẾT)',
                borderClass: 'border-emerald-500/30 bg-emerald-500/5',
                titleClass: 'text-emerald-400',
                desc: 'Phù hợp khi mới làm quen cú pháp C# (.NET 8) hoặc cần hệ thống lại kiến thức nền tảng.',
                points: [
                    'Luôn hiển thị <strong>Hộp Lý Thuyết Cơ Bản</strong> ngay trong đề bài.',
                    'Cung cấp gợi ý nhớ nhanh cú pháp (ví dụ: <code>Console.WriteLine</code>, khai báo biến, kiểu dữ liệu).',
                    'Có sẵn <strong>khung sườn điền chỗ trống</strong> và <strong>checklist từng bước</strong> để bạn làm theo dễ dàng.'
                ]
            },
            medium: {
                badge: '🟡 CHẾ ĐỘ TRUNG BÌNH (GỢI MỞ SOCRATIC)',
                borderClass: 'border-amber-500/30 bg-amber-500/5',
                titleClass: 'text-amber-400',
                desc: 'Phù hợp để rèn tư duy giải quyết vấn đề và tự viết code dựa trên các câu hỏi định hướng.',
                points: [
                    'Áp dụng phương pháp <strong>gợi mở Socratic từng bước</strong>, không đưa đáp án trực tiếp.',
                    'Chỉ mở lại phần lý thuyết cơ bản khi bạn gõ <code>"cần ôn lại"</code> hoặc khi gặp lỗi bị kẹt nhiều lần.',
                    'Khuyến khích tự phân tích Input/Output và tự kiểm tra logic trước khi nộp bài.'
                ]
            },
            hard: {
                badge: '🔴 CHẾ ĐỘ KHÓ (TỰ LỰC 100%)',
                borderClass: 'border-rose-500/30 bg-rose-500/5',
                titleClass: 'text-rose-400',
                desc: 'Thử thách kỹ năng lập trình độc lập như khi đi thi hoặc làm bài kiểm tra thực tế.',
                points: [
                    '<strong>Không gợi ý code hay lý thuyết</strong> — bạn tự lực thiết kế và cài đặt 100%.',
                    'Tập trung kiểm thử khắt khe các <strong>trường hợp biên (edge cases)</strong> và tối ưu hóa cấu trúc hàm.',
                    'Đánh giá dựa trên độ chính xác tuyệt đối của kết quả Console và chuẩn code C# (.NET 8).'
                ]
            }
        };

        let currentLevel = 'easy';
        let isSidebarCollapsed = false;
        let savedLeftWidth = '40%';
        let isConsoleOpen = false;
        let savedConsoleHeight = '40%';

        // DOM Elements
        const editor = document.getElementById('code-editor');
        const lineNumbers = document.getElementById('line-numbers');
        const cursorPosition = document.getElementById('cursor-position');
        const leftPanel = document.getElementById('left-panel');
        const rightPanel = document.getElementById('right-panel');
        const resizer = document.getElementById('resizer');
        const vResizer = document.getElementById('v-resizer');
        const consolePanel = document.getElementById('console-panel');
        const toggleSidebarBtn = document.getElementById('toggle-sidebar-btn');
        const toggleConsoleBtn = document.getElementById('toggle-console-btn');
        const guidanceCard = document.getElementById('guidance-card');
        const staticFeedback = document.getElementById('static-feedback');
        const consoleOutput = document.getElementById('console-output');
        const testCasesGrid = document.getElementById('test-cases-grid');
        const consoleInput = document.getElementById('console-input');
        // --- 4. SIDEBAR & CONSOLE COLLAPSE + SHORTCUTS (CTRL+B, CTRL+J) ---
        function toggleSidebar() {
            isSidebarCollapsed = !isSidebarCollapsed;
            if (isSidebarCollapsed) {
                savedLeftWidth = leftPanel.style.width || '40%';
                leftPanel.style.width = '0px';
                leftPanel.style.minWidth = '0px';
                leftPanel.style.padding = '0px';
                leftPanel.style.borderRightWidth = '0px';
                leftPanel.classList.add('overflow-hidden');
                resizer.classList.add('hidden');
                toggleSidebarBtn.innerHTML = '<span>» Mở đề bài</span>';
            } else {
                leftPanel.style.width = savedLeftWidth;
                leftPanel.style.minWidth = '280px';
                leftPanel.style.padding = '';
                leftPanel.style.borderRightWidth = '';
                leftPanel.classList.remove('overflow-hidden');
                resizer.classList.remove('hidden');
                toggleSidebarBtn.innerHTML = '<span>« Thu gọn đề</span>';
            }
        }

        function toggleConsole(forceState) {
            isConsoleOpen = typeof forceState === 'boolean' ? forceState : !isConsoleOpen;
            if (isConsoleOpen) {
                consolePanel.classList.remove('hidden');
                consolePanel.classList.add('flex');
                consolePanel.style.height = savedConsoleHeight;
                vResizer.classList.remove('hidden');
                toggleConsoleBtn.innerHTML = '<span>▼ Ẩn Console</span>';
            } else {
                if (consolePanel.style.height) {
                    savedConsoleHeight = consolePanel.style.height;
                }
                consolePanel.classList.add('hidden');
                consolePanel.classList.remove('flex');
                vResizer.classList.add('hidden');
                toggleConsoleBtn.innerHTML = '<span>▲ Mở Console</span>';
            }
        }

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
                e.preventDefault();
                toggleSidebar();
            } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
                e.preventDefault();
                toggleConsole();
            }
        });

        // --- 5. RESIZER DRAG LOGIC (HORIZONTAL & VERTICAL) ---
        let isResizing = false;
        let isVResizing = false;

        resizer.addEventListener('mousedown', (e) => {
            isResizing = true;
            resizer.classList.add('resizing');
            leftPanel.classList.remove('transition-[width]');
            document.body.style.cursor = 'col-resize';
            e.preventDefault();
        });

        vResizer.addEventListener('mousedown', (e) => {
            isVResizing = true;
            vResizer.classList.add('resizing');
            document.body.style.cursor = 'row-resize';
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (isResizing) {
                const workspaceRect = document.getElementById('workspace').getBoundingClientRect();
                let newWidth = e.clientX - workspaceRect.left;
                const minW = 280;
                const maxW = workspaceRect.width * 0.65;

                if (newWidth < minW) newWidth = minW;
                if (newWidth > maxW) newWidth = maxW;

                leftPanel.style.width = `${newWidth}px`;
                savedLeftWidth = `${newWidth}px`;
            } else if (isVResizing) {
                const rightRect = rightPanel.getBoundingClientRect();
                let newHeight = rightRect.bottom - e.clientY;
                const minH = 160;
                const maxH = rightRect.height * 0.7;

                if (newHeight < minH) newHeight = minH;
                if (newHeight > maxH) newHeight = maxH;

                consolePanel.style.height = `${newHeight}px`;
                savedConsoleHeight = `${newHeight}px`;
            }
        });

        document.addEventListener('mouseup', () => {
            if (isResizing) {
                isResizing = false;
                resizer.classList.remove('resizing');
                leftPanel.classList.add('transition-[width]');
                document.body.style.cursor = '';
            }
            if (isVResizing) {
                isVResizing = false;
                vResizer.classList.remove('resizing');
                document.body.style.cursor = '';
            }
        });

        // --- 6. EDITOR FEATURES (Line Numbers, Tab, Cursor Pos) ---
        function updateLineNumbers() {
            const lines = editor.value.split('\n').length;
            let nums = '';
            for (let i = 1; i <= lines; i++) {
                nums += i + (i < lines ? '\n' : '');
            }
            lineNumbers.textContent = nums;
        }

        function updateCursorPosition() {
            const textBeforeCursor = editor.value.substring(0, editor.selectionStart);
            const lines = textBeforeCursor.split('\n');
            const lineNum = lines.length;
            const colNum = lines[lines.length - 1].length + 1;
            cursorPosition.textContent = `Ln ${lineNum}, Col ${colNum}`;
        }

        editor.addEventListener('input', () => {
            updateLineNumbers();
            updateCursorPosition();
        });

        editor.addEventListener('scroll', () => {
            lineNumbers.scrollTop = editor.scrollTop;
        });

        editor.addEventListener('click', updateCursorPosition);
        editor.addEventListener('keyup', updateCursorPosition);

        editor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = editor.selectionStart;
                const end = editor.selectionEnd;
                editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
                editor.selectionStart = editor.selectionEnd = start + 4;
                updateLineNumbers();
                updateCursorPosition();
            }
        });

        // --- 7. TOOLBAR ACTIONS (Reset, Copy, Clear) ---
        function resetCode() {
            editor.value = STARTER_CODE;
            updateLineNumbers();
            updateCursorPosition();
            showToast('Đã khôi phục khung code mẫu!', 'info');
        }

        function copyCode() {
            editor.select();
            try {
                document.execCommand('copy');
                showToast('Đã sao chép code vào bộ nhớ tạm!', 'success');
            } catch (err) {
                showToast('Không thể sao chép tự động. Hãy nhấn Ctrl+C.', 'error');
            }
            // Deselect to keep UI clean
            window.getSelection().removeAllRanges();
        }

        function clearConsole() {
            staticFeedback.classList.add('hidden');
            consoleOutput.textContent = 'Đã xóa log. Nhấn "▶ Chạy thử & Kiểm tra" để chạy lại...';
            renderInitialTestCase();
        }

        function showToast(message, type = 'success') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            const colors = {
                success: 'bg-emerald-600 border-emerald-500 text-white',
                info: 'bg-indigo-600 border-indigo-500 text-white',
                error: 'bg-rose-600 border-rose-500 text-white'
            };
            toast.className = `toast-enter px-4 py-2.5 rounded-lg border shadow-lg text-xs font-medium flex items-center gap-2 ${colors[type]}`;
            toast.textContent = message;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }, 2500);
        }

        // --- 8. STATIC ANALYSIS & C# SIMULATOR ---
        function checkStaticErrors(code) {
            const warnings = [];

            if (/Console\.Writeline\b/.test(code)) {
                warnings.push('Lỗi chính tả chữ hoa/thường: C# phân biệt chữ hoa — hãy sửa <code>Console.Writeline</code> thành <code>Console.WriteLine</code>.');
            }
            if (/Console\.Readline\b/.test(code)) {
                warnings.push('Lỗi chính tả chữ hoa/thường: Hãy sửa <code>Console.Readline</code> thành <code>Console.ReadLine</code>.');
            }

            // Check balanced curly braces (ignoring strings)
            const stripped = code.replace(/"(?:\\.|[^"\\])*"/g, '""').replace(/\/\/.*$/gm, '');
            const openBraces = (stripped.match(/\{/g) || []).length;
            const closeBraces = (stripped.match(/\}/g) || []).length;
            if (openBraces !== closeBraces) {
                warnings.push(`Ngoặc nhọn không khớp: có ${openBraces} dấu <code>{</code> nhưng chỉ có ${closeBraces} dấu <code>}</code>.`);
            }

            return warnings;
        }

        /**
         * Lightweight C# (.NET 8) Simulator for Playground:
         * Supports Console.WriteLine, Console.Write, Console.ReadLine,
         * basic variables (string, int, double, var), string interpolation $"...",
         * and simple static method calls.
         */
        function simulateCSharp(code, rawInput) {
            const inputs = rawInput.trim() ? rawInput.split(';').map(s => s.trim()) : [];
            let inputIdx = 0;
            let output = '';

            // Remove single-line comments
            let cleanCode = code.replace(/\/\/.*$/gm, '');

            // Extract static methods if any
            const methodMap = {};
            const methodRegex = /static\s+(?:void|int|double|string|bool)\s+(\w+)\s*\(([^)]*)\)\s*\{([\s\S]*?)\n\s*\}/g;
            let m;
            while ((m = methodRegex.exec(cleanCode)) !== null) {
                const name = m[1];
                const paramsStr = m[2].trim();
                const body = m[3];
                const params = paramsStr
                    ? paramsStr.split(',').map(p => p.trim().split(/\s+/).pop())
                    : [];
                methodMap[name] = { params, body };
            }

            // Helper to evaluate expressions in a variable scope
            function evalExpr(expr, scope) {
                expr = expr.trim();
                if (!expr) return '';

                // Console.ReadLine()
                if (/^Console\.ReadLine\s*\(\s*\)$/.test(expr)) {
                    return inputIdx < inputs.length ? inputs[inputIdx++] : '';
                }

                // int.Parse / double.Parse wrapping ReadLine or expr
                const parseMatch = expr.match(/^(?:int|double|decimal)\.Parse\s*\((.*)\)$/);
                if (parseMatch) {
                    const inner = evalExpr(parseMatch[1], scope);
                    const num = Number(inner);
                    return isNaN(num) ? 0 : num;
                }

                // Interpolated string $"..."
                if (expr.startsWith('$"') && expr.endsWith('"')) {
                    const inner = expr.slice(2, -1);
                    return inner.replace(/\{([^}]+)\}/g, (_, token) => {
                        const [varExpr, format] = token.split(':');
                        let val = evalExpr(varExpr.trim(), scope);
                        if (format && typeof val === 'number') {
                            const fMatch = format.match(/^F(\d+)$/i);
                            if (fMatch) return val.toFixed(parseInt(fMatch[1], 10));
                        }
                        return val;
                    });
                }

                // Standard string literal "..."
                if (expr.startsWith('"') && expr.endsWith('"')) {
                    return expr.slice(1, -1).replace(/\\n/g, '\n').replace(/\\t/g, '\t');
                }

                // Static method call: MethodName(args)
                const callMatch = expr.match(/^(\w+)\s*\((.*)\)$/);
                if (callMatch && methodMap[callMatch[1]]) {
                    const fn = methodMap[callMatch[1]];
                    const argVals = callMatch[2].trim()
                        ? callMatch[2].split(',').map(a => evalExpr(a.trim(), scope))
                        : [];
                    const localScope = {};
                    fn.params.forEach((pName, i) => {
                        localScope[pName] = argVals[i];
                    });
                    return executeBlock(fn.body, localScope);
                }

                // Direct variable lookup
                if (Object.prototype.hasOwnProperty.call(scope, expr)) {
                    return scope[expr];
                }

                // Numeric literal or basic JS-compatible arithmetic/string concatenation
                try {
                    const keys = Object.keys(scope);
                    const vals = Object.values(scope);
                    const fn = new Function(...keys, `return (${expr});`);
                    return fn(...vals);
                } catch {
                    return expr;
                }
            }

            // Execute lines inside a method block
            function executeBlock(blockCode, scope) {
                const lines = blockCode.split(';').map(l => l.trim()).filter(Boolean);
                for (const line of lines) {
                    // Return statement
                    if (line.startsWith('return ')) {
                        return evalExpr(line.slice(7), scope);
                    }

                    // Console.WriteLine(...)
                    const wlMatch = line.match(/^Console\.WriteLine\s*\(([\s\S]*)\)$/);
                    if (wlMatch) {
                        const val = wlMatch[1].trim() ? evalExpr(wlMatch[1], scope) : '';
                        output += String(val) + '\n';
                        continue;
                    }

                    // Console.Write(...)
                    const wMatch = line.match(/^Console\.Write\s*\(([\s\S]*)\)$/);
                    if (wMatch) {
                        const val = wMatch[1].trim() ? evalExpr(wMatch[1], scope) : '';
                        output += String(val);
                        continue;
                    }

                    // Variable declaration: type name = expr
                    const varMatch = line.match(/^(?:var|string|int|double|float|bool|decimal)\s+(\w+)\s*=\s*([\s\S]+)$/);
                    if (varMatch) {
                        scope[varMatch[1]] = evalExpr(varMatch[2], scope);
                        continue;
                    }

                    // Standalone static method call
                    const callMatch = line.match(/^(\w+)\s*\((.*)\)$/);
                    if (callMatch && methodMap[callMatch[1]]) {
                        evalExpr(line, scope);
                    }
                }
                return undefined;
            }

            if (methodMap['Main']) {
                executeBlock(methodMap['Main'].body, {});
            } else {
                // Fallback for top-level statements
                executeBlock(cleanCode, {});
            }

            return output.trimEnd();
        }

        // --- 9. RUN & TEST CASES ---
        function renderInitialTestCase() {
            testCasesGrid.innerHTML = `
                <div class="bg-ide-bg border border-ide-border rounded-lg p-3 flex items-center justify-between gap-3">
                    <div>
                        <div class="text-xs font-semibold text-slate-200">Test #1: Kiểm tra lời chào khởi động</div>
                        <div class="text-[11px] text-slate-400 mt-0.5">Yêu cầu: Chương trình in ra một chuỗi lời chào hợp lệ (không rỗng) trên Console.</div>
                    </div>
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-700/60 text-slate-300 shrink-0">Chưa chạy</span>
                </div>
            `;
        }

        function runCode() {
            // Auto-open Console panel if currently hidden
            if (!isConsoleOpen) {
                toggleConsole(true);
            }

            const code = editor.value;
            const rawInput = consoleInput.value;

            // 1. Static Check
            const warnings = checkStaticErrors(code);
            if (warnings.length > 0) {
                staticFeedback.className = 'rounded-lg p-2.5 text-xs border border-amber-500/40 bg-amber-500/10 text-amber-200 space-y-1';
                staticFeedback.innerHTML = `
                    <div class="font-bold text-amber-400">⚠ Phát hiện lỗi cú pháp / chính tả C#:</div>
                    <ul class="list-disc list-inside space-y-0.5">
                        ${warnings.map(w => `<li>${w}</li>`).join('')}
                    </ul>
                `;
                staticFeedback.classList.remove('hidden');
            } else {
                staticFeedback.className = 'rounded-lg p-2.5 text-xs border border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
                staticFeedback.innerHTML = '✔ Kiểm tra cú pháp tĩnh: Không phát hiện lỗi chính tả C# cơ bản.';
                staticFeedback.classList.remove('hidden');
            }

            // 2. Simulate Execution
            let result = '';
            try {
                result = simulateCSharp(code, rawInput);
                consoleOutput.textContent = result || '(Chương trình không in ra nội dung nào)';
            } catch (err) {
                consoleOutput.textContent = 'Lỗi thực thi giả lập: ' + err.message;
            }

            // 3. Evaluate Starter Test Case
            const passed = warnings.length === 0 && result.trim().length > 0;
            testCasesGrid.innerHTML = `
                <div class="bg-ide-bg border ${passed ? 'border-emerald-500/40' : 'border-rose-500/40'} rounded-lg p-3 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                        <div class="text-xs font-semibold text-slate-200">Test #1: Kiểm tra lời chào khởi động</div>
                        <div class="text-[11px] text-slate-400 mt-0.5 truncate">
                            Kết quả thực tế: <code class="text-indigo-300 font-mono">${result ? result.replace(/</g, '&lt;') : '(rỗng)'}</code>
                        </div>
                    </div>
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${passed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'}">
                        ${passed ? '✔ ĐẠT (PASS)' : '✘ CHƯA ĐẠT'}
                    </span>
                </div>
            `;
        }
    </script>
</body>
</html>