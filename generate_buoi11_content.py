# -*- coding: utf-8 -*-
"""
Word & PDF Lab Manual Generator for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-11.docx & .pdf

Session 11: Lab 02 — Modular Functions (ref/out, Generic <T>),
Nested Loops, Visual Studio Debugger (F9/F10/F11) & ATM Capstone (.NET 8)
"""

import os
import docx
from docx.enum.text import WD_ALIGN_PARAGRAPH

from build_lab06_docx import (
    configure_header_footer,
    add_p,
    add_heading_1,
    add_heading_2,
    add_code_block,
    add_output_block,
    add_callout,
    add_table_custom,
    convert_docx_to_pdf,
)


def _add_cover_and_overview(doc):
    add_p(doc, "KHOA CÔNG NGHỆ THÔNG TIN — ĐẠI HỌC ĐÔNG Á", "Segoe UI", 10.5, bold=True, color_rgb=(30, 58, 138), space_before=4, space_after=4, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "TÀI LIỆU HƯỚNG DẪN THỰC HÀNH\nKỸ THUẬT LẬP TRÌNH C# (.NET 8)", "Segoe UI", 20.0, bold=True, color_rgb=(15, 23, 42), space_before=4, space_after=6, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "BUỔI 11: THỰC HÀNH LAB 02 — HÀM MÔ-ĐUN (REF/OUT, GENERIC),\nVÒNG LẶP LỒNG NHAU & VISUAL STUDIO DEBUGGER", "Segoe UI", 12.5, bold=True, color_rgb=(13, 148, 136), space_before=0, space_after=10, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_callout(
        doc,
        "MỤC TIÊU BUỔI THỰC HÀNH 11 (LAB 02 — 135 PHÚT)",
        [
            "CLO 11.1: Phân rã bài toán trung bình thành các Hàm static độc lập (dùng ref/out và Generic <T>).",
            "CLO 11.2: Cài đặt thành thạo Vòng lặp lồng nhau, phối hợp switch, break, continue cho bài toán hình học, tài chính và mô phỏng.",
            "CLO 11.3: Sử dụng thành thạo Visual Studio Debugger (F9 Breakpoint, F10 Step Over, F11 Step Into, Watch) để truy vết lỗi logic.",
        ],
        "0D9488",
    )

    add_table_custom(
        doc,
        ["Thời lượng", "Nội dung trọng tâm", "Tài liệu / Công cụ"],
        [
            ["00' – 45'", "Tiết 1: Chuẩn hóa Debugger (F9/F10/F11) & Hàm mô-đun + ref/out", "Phần 1–2 + VS 2022 / VS Code"],
            ["45' – 90'", "Tiết 2: Vòng lặp lồng nhau, Lịch trả nợ (decimal) & Craps (enum)", "Phần 2–3"],
            ["90' – 135'", "Tiết 3: Thử thách ATM Lab 02 + Chấm Rubric 10đ + Ôn tập Giữa kỳ", "Phần 4–6"],
        ],
        [1.1, 3.4, 2.0],
    )


def _add_part1_theory(doc):
    add_heading_1(doc, "PHẦN 1: QUY TRÌNH DEBUGGER & TƯ DUY HÀM MÔ-ĐUN")
    add_heading_2(doc, "1.1. Bộ phím tắt Visual Studio Debugger (CLO 11.3)")
    add_table_custom(
        doc,
        ["Phím tắt", "Tên chức năng", "Công dụng thực chiến"],
        [
            ["F9", "Toggle Breakpoint", "Đặt/gỡ điểm dừng màu đỏ tại dòng code cần kiểm tra."],
            ["F5", "Start Debugging", "Chạy chương trình và dừng lại đúng tại Breakpoint."],
            ["F10", "Step Over", "Chạy từng dòng lệnh, đi QUA lời gọi hàm."],
            ["F11", "Step Into", "Chui VÀO BÊN TRONG hàm đang gọi để xem từng dòng."],
        ],
        [1.1, 1.8, 3.6],
    )


def _add_part2_examples(doc):
    add_heading_1(doc, "PHẦN 2: 6 VÍ DỤ MẪU TRỌNG TÂM (.NET 8)")
    examples = [
        ("Ví dụ 1: Phân tích Số nguyên tố trong đoạn [A, B] dùng out",
         "Dùng out trả về đồng thời số lượng và tổng các số nguyên tố.",
         """using System;
class Program {
    static bool IsPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }
    static void AnalyzePrimes(int a, int b, out int count, out int sum) {
        count = 0; sum = 0;
        for (int x = a; x <= b; x++) if (IsPrime(x)) { count++; sum += x; }
    }
    static void Main() {
        AnalyzePrimes(10, 30, out int c, out int s);
        Console.WriteLine($"So luong: {c}, Tong: {s}");
    }
}""",
         "So luong: 6, Tong: 112"),
        ("Ví dụ 2: Rút gọn Phân số dùng ref",
         "Dùng thuật toán Euclid tìm GCD và chuẩn hóa dấu phân số.",
         """using System;
class Program {
    static int Gcd(int a, int b) {
        a = Math.Abs(a); b = Math.Abs(b);
        while (b != 0) { int r = a % b; a = b; b = r; }
        return a == 0 ? 1 : a;
    }
    static void Simplify(ref int tu, ref int mau) {
        if (mau < 0) { tu = -tu; mau = -mau; }
        int g = Gcd(tu, mau);
        tu /= g; mau /= g;
    }
    static void Main() {
        int tu = -12, mau = 18;
        Simplify(ref tu, ref mau);
        Console.WriteLine($"{tu}/{mau}");
    }
}""",
         "-2/3"),
        ("Ví dụ 3: Hàm Generic Swap<T> và Clamp<T>",
         "Tái sử dụng hàm cho mọi kiểu dữ liệu so sánh được.",
         """using System;
class Program {
    static void Swap<T>(ref T a, ref T b) { T tmp = a; a = b; b = tmp; }
    static T Clamp<T>(T val, T min, T max) where T : IComparable<T> {
        if (val.CompareTo(min) < 0) return min;
        if (val.CompareTo(max) > 0) return max;
        return val;
    }
    static void Main() {
        int x = 5, y = 9; Swap(ref x, ref y);
        Console.WriteLine($"Swap: {x}, {y} | Clamp(15,0,10): {Clamp(15, 0, 10)}");
    }
}""",
         "Swap: 9, 5 | Clamp(15,0,10): 10"),
        ("Ví dụ 4: Vẽ Tam giác cân đặc bằng Vòng lặp lồng nhau",
         "Công thức: space = h - i, star = 2 * i - 1.",
         """using System;
class Program {
    static void Main() {
        int h = 4;
        for (int i = 1; i <= h; i++) {
            Console.Write(new string(' ', h - i));
            Console.WriteLine(new string('*', 2 * i - 1));
        }
    }
}""",
         "   *\n  ***\n *****\n*******"),
        ("Ví dụ 5: Lịch trả nợ vay ngân hàng (decimal)",
         "Tính gốc cố định và lãi theo dư nợ giảm dần.",
         """using System;
class Program {
    static void Main() {
        decimal P = 12000000m, duNo = P;
        int n = 3; decimal rThang = 12m / 12m / 100m;
        decimal goc = P / n;
        for (int k = 1; k <= n; k++) {
            decimal lai = duNo * rThang;
            duNo -= goc;
            Console.WriteLine($"Thang {k}: Goc={goc:N0}, Lai={lai:N0}, DuNo={duNo:N0}");
        }
    }
}""",
         "Thang 1: Goc=4,000,000, Lai=120,000, DuNo=8,000,000\nThang 2: Goc=4,000,000, Lai=80,000, DuNo=4,000,000\nThang 3: Goc=4,000,000, Lai=40,000, DuNo=0"),
        ("Ví dụ 6: Mô phỏng Craps (enum + switch + while)",
         "Mô phỏng 1 ván xúc xắc theo Deitel Fig. 7.8.",
         """using System;
class Program {
    enum GameStatus { Continue, Won, Lost }
    static void Main() {
        int[] rolls = { 8, 5, 8 };
        int idx = 0, sum = rolls[idx++], myPoint = 0;
        GameStatus status = (sum == 7 || sum == 11) ? GameStatus.Won :
                            (sum == 2 || sum == 3 || sum == 12) ? GameStatus.Lost : GameStatus.Continue;
        if (status == GameStatus.Continue) myPoint = sum;
        while (status == GameStatus.Continue && idx < rolls.Length) {
            sum = rolls[idx++];
            if (sum == myPoint) status = GameStatus.Won;
            else if (sum == 7) status = GameStatus.Lost;
        }
        Console.WriteLine($"Ket qua: {status} (Point={myPoint})");
    }
}""",
         "Ket qua: Won (Point=8)"),
    ]
    for title, desc, code, out in examples:
        add_heading_2(doc, title)
        add_p(doc, desc)
        add_code_block(doc, code)
        add_output_block(doc, out)


def _add_part3_exercises(doc):
    add_heading_1(doc, "PHẦN 3: BÀI TẬP THỰC HÀNH LAB 02 (12 BÀI)")
    items = [
        "Bài 1: Viết hàm IsPrime(int n) và AnalyzePrimes(a, b, out count, out sum).",
        "Bài 2: Viết hàm IsPerfect(int n) và liệt kê các số hoàn hảo trong [1, 10000].",
        "Bài 3: Viết hàm Simplify(ref int tu, ref int mau) rút gọn phân số.",
        "Bài 4: Viết hàm Generic Swap<T>(ref T a, ref T b) và Clamp<T>(val, min, max).",
        "Bài 5: Vẽ tam giác cân đặc và tam giác cân rỗng chiều cao h.",
        "Bài 6: Vẽ hình thoi (Diamond) bằng dấu sao (*) với chiều cao nửa trên h.",
        "Bài 7: Lập bảng Lịch trả nợ vay ngân hàng theo dư nợ giảm dần (decimal).",
        "Bài 8: Mô phỏng trò chơi Craps dùng enum GameStatus và vòng lặp while.",
        "Bài 9: Viết hàm Login(string correctPin, int maxAttempts) cho ATM (sai 3 lần khóa).",
        "Bài 10: Viết hàm Withdraw(ref decimal balance, decimal amount, out decimal fee).",
        "Bài 11: Xây dựng Menu ATM hoàn chỉnh (do...while + switch) có thống kê cuối phiên.",
        "Bài 12: Dùng Debugger (F9, F10, F11) truy vết và sửa lỗi Off-by-One trong vòng lặp lồng.",
    ]
    for it in items:
        add_p(doc, it)


def _add_part4_rubric(doc):
    add_heading_1(doc, "PHẦN 4: RUBRIC CHẤM ĐIỂM LAB 02 (THANG 10)")
    add_table_custom(
        doc,
        ["Tiêu chí", "Điểm", "Yêu cầu đạt chuẩn"],
        [
            ["Biên dịch & Luồng Menu ATM", "3.0 đ", "Đăng nhập PIN tối đa 3 lần, Menu lặp do...while + switch chạy mượt."],
            ["Hàm mô-đun (ref/out)", "3.0 đ", "Tách hàm Login, Withdraw (ref balance, out fee), Deposit chuẩn."],
            ["Kiểm tra biên & TryParse", "2.0 đ", "Chặn số âm, bội 50.000đ, đủ balance >= amount + fee."],
            ["Code sạch & Debug", "2.0 đ", "Đặt tên chuẩn, thụt lề đẹp, biết dùng F9/F10/F11 kiểm tra biến."],
        ],
        [2.0, 1.0, 3.5],
    )


def main():
    os.makedirs("Lab", exist_ok=True)
    doc = docx.Document()
    configure_header_footer(doc.sections[0], "Học phần Kỹ thuật lập trình (C# .NET 8) — Buổi 11: Lab 02", "Khoa CNTT — Đại học Đông Á | IT26M")
    _add_cover_and_overview(doc)
    _add_part1_theory(doc)
    _add_part2_examples(doc)
    _add_part3_exercises(doc)
    _add_part4_rubric(doc)

    docx_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-11.docx")
    pdf_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-11.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
