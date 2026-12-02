# -*- coding: utf-8 -*-
"""
Full Content Builder for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-06.docx
BUỔI 6: HÀM VÀ CẤU TRÚC CHƯƠNG TRÌNH (PHẦN 1) —
HÀM STATIC, PHẠM VI BIẾN, CALL STACK, MATH / RANDOM / ENUM & TÁI CẤU TRÚC MÃ NGUỒN
"""

import os
import docx
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH

from build_lab06_docx import (
    configure_header_footer,
    add_p,
    add_heading_1,
    add_heading_2,
    add_heading_3,
    add_code_block,
    add_output_block,
    add_callout,
    add_table_custom,
    convert_docx_to_pdf,
)


def _add_cover_and_overview(doc):
    """Build cover header, pedagogy model callout, CLO table, and 3-period schedule."""
    p_inst = add_p(
        doc,
        "TRƯỜNG ĐẠI HỌC ĐÔNG Á — KHOA CÔNG NGHỆ THÔNG TIN",
        "Segoe UI", 10.0, bold=True, color_rgb=(30, 58, 138), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_inst.paragraph_format.space_after = Pt(2)

    p_sub = add_p(
        doc,
        "BỘ MÔN KỸ THUẬT PHẦN MỀM & HỆ THỐNG THÔNG TIN",
        "Segoe UI", 9.0, italic=True, color_rgb=(100, 116, 139), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_sub.paragraph_format.space_after = Pt(10)

    p_title = add_p(
        doc,
        "TÀI LIỆU HƯỚNG DẪN THỰC HÀNH VÀ BÀI TẬP LẬP TRÌNH C# CHUẨN MỰC",
        "Segoe UI", 15.5, bold=True, color_rgb=(30, 58, 138), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_title.paragraph_format.space_after = Pt(4)

    p_sess = add_p(
        doc,
        "BUỔI 6: HÀM VÀ CẤU TRÚC CHƯƠNG TRÌNH (PHẦN 1) — HÀM STATIC, PHẠM VI BIẾN, CALL STACK, MATH / RANDOM / ENUM & TÁI CẤU TRÚC",
        "Segoe UI", 12.0, bold=True, color_rgb=(37, 99, 235), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_sess.paragraph_format.space_after = Pt(6)

    p_meta = add_p(
        doc,
        "Học phần: Kỹ thuật Lập trình (4 Tín chỉ: 3 LT + 1 TH/Đồ án) | Môi trường: Visual Studio 2022 / .NET 8.0+ SDK\n"
        "Đối tượng: Sinh viên Lớp IT26M & Khóa 2026 | Thời lượng giảng dạy & thực hành: 3 Tiết (135 Phút Tích hợp)\n"
        "Căn cứ Đề cương: Chương 3 (Mục 3.1, 3.2) | Tham chiếu Giáo trình: Deitel — Visual C# How to Program (6th Ed.), Chapter 7",
        "Segoe UI", 9.0, italic=True, color_rgb=(75, 85, 99), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_meta.paragraph_format.space_after = Pt(12)

    add_callout(
        doc,
        "Tài liệu thực hành Buổi 06 giúp sinh viên chuyển từ tư duy viết dồn lệnh trong hàm Main() ('Spaghetti Main') "
        "sang tư duy Lập trình Mô-đun (Modular Programming) với các hàm static thuần thủ tục (chưa học OOP).\n"
        "Mỗi phần kiến thức (Phần I → Phần V) đều được thiết kế đồng nhất gồm:\n"
        "1. Kiến thức cốt lõi & Quy tắc phòng tránh lỗi biên dịch.\n"
        "2. Hai Bài Mẫu Có Lời Giải Chi Tiết: Phân tích mô hình Boss–Worker, mã nguồn C# chuẩn biên dịch được trên .NET 8+, kết quả chạy mẫu (Output) và giải phẫu kỹ thuật.\n"
        "3. Hai Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn): Kèm chữ ký hàm (Method Signature) gợi ý, thuật toán từng bước và Bảng Test Cases kiểm thử biên.\n"
        "Cuối tài liệu là Phần VI — Hệ thống Bài Tập Tự Luyện Tập Tổng Hợp Buổi 06 (gồm Bài tập Thư viện MathHelper, Đồ án Mini Capstone có Rubric, Bài về nhà & Ôn thi Đề cương CLO4/CLO6).",
        "LỘ TRÌNH THỰC HÀNH SƯ PHẠM 3 BƯỚC — BUỔI 06",
        "info",
    )

    add_heading_2(doc, "Hệ Thống Chuẩn Đầu Ra Buổi 6 (Course Learning Outcomes - CLOs)")
    clo_headers = ["Mã CLO", "Mô tả chuẩn đầu ra kỳ vọng (Theo thang đo Bloom)", "Mức độ Bloom"]
    clo_rows = [
        ["CLO 6.1", "Giải thích nguyên lý Chia để trị (Divide and Conquer), 4 lợi ích của lập trình hàm và phân biệt mô hình Boss Method – Worker Method.", "Mức 2 (Hiểu)"],
        ["CLO 6.2", "Thiết kế chuẩn xác cú pháp hàm C# static (kiểu trả về / void, PascalCase, Parameters, thân hàm, return) và phân biệt rõ Tham số vs Đối số.", "Mức 2 & 3 (Hiểu & Áp dụng)"],
        ["CLO 6.3", "Giải thích vì sao Main() phải là static, áp dụng quy tắc thăng cấp đối số (Argument Promotion) và sử dụng thành thạo lớp System.Math.", "Mức 3 (Áp dụng)"],
        ["CLO 6.4", "Phân tích phạm vi biến (Local, Block, Class-level static field), hiệu ứng che khuất (Shadowing) và mô phỏng Method-Call Stack (LIFO).", "Mức 4 (Phân tích)"],
        ["CLO 6.5", "Sử dụng Random (Shift & Scale) kết hợp enum triệt tiêu Magic Numbers; tái cấu trúc code theo Đơn nhiệm (SRP) và Debug bằng F10/F11.", "Mức 3 & 4 (Áp dụng & Phân tích)"],
    ]
    add_table_custom(doc, clo_headers, clo_rows, [0.95, 4.75, 1.30])

    add_heading_2(doc, "Bảng Phân Bổ Thời Lượng Thực Hành Phòng Lab (3 Tiết — 135 Phút Tích Hợp)")
    timeline_headers = ["Tiết học", "Thời lượng", "Nội dung & Phần thực hành tương ứng", "Mục tiêu hoàn thành tại lớp"]
    timeline_rows = [
        ["Tiết 1", "45 phút", "Phần I & II: Hàm Boss–Worker, Giải phẫu hàm static, Thư viện Math & Argument Promotion", "Hoàn thành chạy mẫu 1.1–2.2 và tự code Bài 1.3, 2.3."],
        ["Tiết 2", "45 phút", "Phần III & IV: Phạm vi biến, Call Stack (LIFO), FCL Namespaces, Random & enum", "Vẽ bảng Trace Call Stack Bài 3.3 và hoàn thành Bài 4.3 (Tung 2 xúc xắc)."],
        ["Tiết 3", "45 phút", "Phần V & VI: Tái cấu trúc SRP, Chữa 4 bẫy lỗi, Debug F10/F11 & Bài Tập Tổng Hợp", "Thực hành Debug 5.4, làm Bài tổng hợp 6.1 và nhận đề Đồ án Mini 6.2."],
    ]
    add_table_custom(doc, timeline_headers, timeline_rows, [0.8, 0.9, 3.2, 2.1])


def _add_part_1(doc):
    """PHẦN I: TỔ CHỨC CHƯƠNG TRÌNH MÔ-ĐUN (BOSS–WORKER) & GIẢI PHẪU HÀM STATIC."""
    add_heading_1(doc, "PHẦN I: TỔ CHỨC CHƯƠNG TRÌNH MÔ-ĐUN (BOSS–WORKER) & GIẢI PHẪU HÀM STATIC")

    add_p(
        doc,
        "Khi bài toán phình to lên hàng trăm dòng lệnh, việc nhồi nhét toàn bộ vào hàm Main() ('Spaghetti Main') khiến mã nguồn "
        "rối rắm, trùng lặp (vi phạm nguyên lý DRY — Don't Repeat Yourself) và không thể kiểm thử độc lập từng chức năng. "
        "Giải pháp kỹ thuật cốt lõi trong Mục 3.1 & 3.2 Đề cương là chia nhỏ bài toán thành các Hàm (Methods) theo mô hình phân cấp Boss–Worker:\n"
        "• Hàm Boss (thường là Main): Đóng vai trò nhạc trưởng, không làm chi tiết mà chỉ điều phối thứ tự gọi các hàm Worker.\n"
        "• Hàm Worker: Đảm nhận một nhiệm vụ cụ thể (nhập số an toàn, tính thuế, kiểm tra số nguyên tố, in kết quả...) và có thể gọi thêm các Worker cấp nhỏ hơn.\n"
        "• Giải phẫu 6 thành phần của hàm C#: [static] <KiểuTrảVề / void> <TênHàmPascalCase>(<DanhSáchThamSốHìnhThức>) { <ThânHàm>; [return giáTrị;] }.",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "1. Bẫy CS0120 (Quên từ khóa static): Hàm static void Main() CHỈ có thể gọi trực tiếp các hàm khác cùng gắn từ khóa static trong class Program.\n"
        "2. Bẫy CS0161 (Thiếu return ở nhánh ẩn): Mọi hàm khác void bắt buộc phải có lệnh return trên TẤT CẢ mọi đường đi rẽ nhánh khả dĩ (if không có else rất dễ dính lỗi này).\n"
        "3. Khai báo kiểu từng tham số: Phải viết (int a, int b) — tuyệt đối KHÔNG được viết gộp kiểu như (int a, b)!\n"
        "4. Tham số hình thức (Parameter) vs Đối số thực (Argument): Parameter là 'ổ cắm chờ' tại dòng định nghĩa hàm; Argument là giá trị thật truyền vào tại dòng gọi hàm. Trong truyền trị mặc định (Pass-by-Value), hàm con chỉ nhận 'bản sao', nên thay đổi tham số bên trong hàm con KHÔNG làm thay đổi biến gốc ở Main().",
        "4 QUY TẮC SỐNG CÒN KHI KHAI BÁO & GỌI HÀM C#",
        "warning",
    )

    # 1.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 1.1: Hệ Thống Tính Lương Nhân Viên Theo Mô Hình Boss–Worker")
    add_p(
        doc,
        "Mục tiêu: Thực hành tách chương trình nhập – tính – xuất thành 4 hàm Worker độc lập và 1 hàm Boss Main() sạch sẽ, truyền dữ liệu thuần qua tham số và return.",
        "Segoe UI", 9.6, italic=True,
    )
    add_p(
        doc,
        "Đề bài: Viết chương trình Console tính lương thực nhận hàng tháng cho nhân viên theo quy tắc:\n"
        "• Nhập an toàn Lương cơ bản (> 0) và Số giờ tăng ca (>= 0) bằng hàm tái sử dụng được.\n"
        "• Đơn giá giờ chuẩn = Lương cơ bản / 160.0; Tiền tăng ca = Số giờ tăng ca * Đơn giá giờ chuẩn * 1.5.\n"
        "• Tổng thu nhập (Gross) = Lương cơ bản + Tiền tăng ca.\n"
        "• Thuế thu nhập: Nếu Gross > 11,000,000 VNĐ thì đóng 10% phần vượt ngưỡng 11,000,000; ngược lại miễn thuế (0 VNĐ).\n"
        "• Thực nhận (Net) = Gross - Thuế. In phiếu lương định dạng chuẩn Việt Nam.",
        "Segoe UI", 9.8,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai1_1
{
    class BossWorkerPayroll
    {
        // Worker 1: Nhap so thuc khong am/duong an toan bang TryParse
        static double ReadDoubleWithMin(string prompt, double minAllowed)
        {
            while (true)
            {
                Console.Write(prompt);
                if (double.TryParse(Console.ReadLine(), out double val) && val >= minAllowed)
                    return val; // Tra gia tri hop le ngay ve cho ham Boss
                Console.WriteLine($"  [Loi] Vui long nhap so hop le (>= {minAllowed})!");
            }
        }

        // Worker 2: Tinh tien tang ca (Thuan tinh toan, khong in ra Console)
        static double CalcOvertimePay(double baseSalary, double overtimeHours)
        {
            double hourlyRate = baseSalary / 160.0;
            return overtimeHours * hourlyRate * 1.5;
        }

        // Worker 3: Tinh thue thu nhap ca nhan (10% phan vuot 11 trieu)
        static double CalcIncomeTax(double grossSalary)
        {
            const double TAX_THRESHOLD = 11_000_000.0;
            if (grossSalary <= TAX_THRESHOLD)
                return 0.0;
            return (grossSalary - TAX_THRESHOLD) * 0.10;
        }

        // Worker 4 (void): Chuyen trach trinh bay phieu luong ra man hinh
        static void PrintPayslip(string empName, double baseSalary, double otPay, double tax)
        {
            double gross = baseSalary + otPay;
            double net = gross - tax;

            Console.WriteLine("\\n+--------------------------------------------------+");
            Console.WriteLine($"| PHIEU LUONG THANG - NHAN VIEN: {empName,-18}|");
            Console.WriteLine("+--------------------------------------------------+");
            Console.WriteLine($"| Luong co ban    : {baseSalary,24:#,##0} VND   |");
            Console.WriteLine($"| Tien tang ca    : {otPay,24:#,##0} VND   |");
            Console.WriteLine($"| Tong thu nhap   : {gross,24:#,##0} VND   |");
            Console.WriteLine($"| Khau tru thue   : {tax,24:#,##0} VND   |");
            Console.WriteLine($"| THUC NHAN (NET) : {net,24:#,##0} VND   |");
            Console.WriteLine("+--------------------------------------------------+");
        }

        // Boss Main(): Dieu phoi luong xu ly chinh
        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            Console.WriteLine("=== HE THONG TINH LUONG MO-DUN (BOSS - WORKER) ===");

            Console.Write("Nhap ho ten nhan vien: ");
            string name = Console.ReadLine() ?? "Nhan vien";

            double baseSal = ReadDoubleWithMin("Nhap luong co ban (VND > 0): ", 1);
            double otHours = ReadDoubleWithMin("Nhap so gio tang ca (>= 0): ", 0);

            double otPay = CalcOvertimePay(baseSal, otHours);
            double tax = CalcIncomeTax(baseSal + otPay);

            PrintPayslip(name, baseSal, otPay, tax);
        }
    }
}""",
        "BaiThucHanh1_1_BossWorkerPayroll.cs",
    )

    add_output_block(
        doc,
        """=== HE THONG TINH LUONG MO-DUN (BOSS - WORKER) ===
Nhap ho ten nhan vien: Nguyen Minh Anh
Nhap luong co ban (VND > 0): 12000000
Nhap so gio tang ca (>= 0): 12.5

+--------------------------------------------------+
| PHIEU LUONG THANG - NHAN VIEN: Nguyen Minh Anh   |
+--------------------------------------------------+
| Luong co ban    :               12,000,000 VND   |
| Tien tang ca    :                1,406,250 VND   |
| Tong thu nhap   :               13,406,250 VND   |
| Khau tru thue   :                  240,625 VND   |
| THUC NHAN (NET) :               13,165,625 VND   |
+--------------------------------------------------+""",
    )

    add_p(
        doc,
        "Phân tích kỹ thuật: Main() chỉ dài hơn 10 dòng nhưng đọc lên như tiếng Việt tự nhiên nhờ đặt tên hàm động từ rõ nghĩa (Read..., Calc..., Print...). "
        "Đặc biệt hàm ReadDoubleWithMin được gọi lại 2 lần với 2 ngưỡng minAllowed khác nhau (1 và 0) — đó chính là sức mạnh tái sử dụng (DRY) của tham số hóa!",
        "Segoe UI", 9.2,
    )

    # 1.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 1.2: Hàm Trả Về Giá Trị vs Hàm void Trong Kiểm Định Số Học")
    add_p(
        doc,
        "Mục tiêu: Phân biệt rõ khi nào viết hàm trả về bool/int (để dùng trong biểu thức if hoặc cộng dồn) và khi nào viết hàm void (chỉ thực hiện hành động hiển thị, có thể dùng return; để thoát sớm).",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai1_2
{
    class ReturnVsVoidDemo
    {
        // Ham tra ve bool: Kiem tra so chan (Tan dung phep toan Bitwise Buoi 5)
        static bool IsEven(int n)
        {
            return (n & 1) == 0;
        }

        // Ham tra ve int: Tinh tong cac uoc thuc su (khong ke chinh n)
        static int SumProperDivisors(int n)
        {
            if (n <= 1) return 0;
            int sum = 1; // 1 luon la uoc cua moi so > 1
            for (int i = 2; i <= n / 2; i++)
            {
                if (n % i == 0) sum += i;
            }
            return sum;
        }

        // Thu tuc void: Hien thi danh sach uoc va dung "return;" de thoat som neu n <= 0
        static void PrintDivisorsReport(int n)
        {
            if (n <= 0)
            {
                Console.WriteLine($"[Thong bao] Bo qua gia tri {n} vi khong phai so nguyen duong.");
                return; // Thoat thu tuc void ngay lap tuc (early return)
            }

            Console.Write($"Cac uoc thuc su cua {n}: 1");
            for (int i = 2; i <= n / 2; i++)
            {
                if (n % i == 0) Console.Write($", {i}");
            }
            Console.WriteLine();
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            int[] samples = { -5, 6, 12, 15 };

            foreach (int num in samples)
            {
                Console.WriteLine($"\\n--- Kiem dinh so {num} ---");
                if (num > 0)
                {
                    Console.WriteLine($"-> Tinh chan/le     : {(IsEven(num) ? "So CHAN" : "So LE")}");
                    int divSum = SumProperDivisors(num);
                    Console.WriteLine($"-> Tong uoc thuc su : {divSum} ({(divSum == num ? "LA SO HOAN HAO" : "Chua phai so hoan hao")})");
                }
                PrintDivisorsReport(num);
            }
        }
    }
}""",
        "BaiThucHanh1_2_ReturnVsVoid.cs",
    )

    add_output_block(
        doc,
        """--- Kiem dinh so -5 ---
[Thong bao] Bo qua gia tri -5 vi khong phai so nguyen duong.

--- Kiem dinh so 6 ---
-> Tinh chan/le     : So CHAN
-> Tong uoc thuc su : 6 (LA SO HOAN HAO)
Cac uoc thuc su cua 6: 1, 2, 3

--- Kiem dinh so 12 ---
-> Tinh chan/le     : So CHAN
-> Tong uoc thuc su : 16 (Chua phai so hoan hao)
Cac uoc thuc su cua 12: 1, 2, 3, 4, 6

--- Kiem dinh so 15 ---
-> Tinh chan/le     : So LE
-> Tong uoc thuc su : 9 (Chua phai so hoan hao)
Cac uoc thuc su cua 15: 1, 3, 5""",
    )

    # 1.3 Bài tập luyện tập tương tự
    add_heading_2(doc, "3. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 1.3: Hệ Thống Tính Tiền Điện Bậc Thang Mô-Đun")
    add_p(
        doc,
        "Đề bài: Tái hiện bài toán Hóa đơn tiền điện bậc thang theo phong cách Mô-đun (Boss–Worker). Sinh viên nhập chỉ số điện cũ, chỉ số điện mới (yêu cầu chỉ số mới >= chỉ số cũ), "
        "tính sản lượng kWh tiêu thụ và xuất hóa đơn với bảng giá lũy tiến 4 bậc:\n"
        "• Bậc 1 (50 kWh đầu: 1–50): 1,800 VNĐ/kWh.\n"
        "• Bậc 2 (50 kWh kế tiếp: 51–100): 2,000 VNĐ/kWh.\n"
        "• Bậc 3 (100 kWh kế tiếp: 101–200): 2,500 VNĐ/kWh.\n"
        "• Bậc 4 (Từ kWh 201 trở lên): 3,000 VNĐ/kWh.\n"
        "Cuối cùng cộng thêm 8% thuế VAT.",
        "Segoe UI", 9.8,
    )
    add_p(
        doc,
        "Hướng dẫn thực hiện từng bước:\n"
        "1. Thiết kế 4 hàm static độc lập:\n"
        "   • static int ReadNonNegativeInt(string prompt, int minValue) — tái sử dụng cho cả chỉ số cũ (minValue = 0) và chỉ số mới (minValue = chiSoCu).\n"
        "   • static double CalcRawElectricityBill(int kwh) — dùng cấu trúc if...else if trả về tiền điện trước thuế (double), không in ra màn hình.\n"
        "   • static double CalcTotalWithVAT(double rawAmount, double vatRate) — trả về rawAmount * (1.0 + vatRate).\n"
        "   • static void PrintElectricInvoice(int oldIdx, int newIdx, int kwh, double raw, double total) — trình bày bảng hóa đơn.\n"
        "2. Với kWh > 200: Tổng tiền bậc 1..3 cố định = 50*1800 + 50*2000 + 100*2500 = 440,000, cộng thêm (kwh - 200) * 3000.",
        "Segoe UI", 9.2, italic=True,
    )
    add_heading_3(doc, "Bảng Test Cases Kiểm Thử Chuẩn Bài 1.3:")
    add_table_custom(
        doc,
        ["Test Case", "Chỉ số cũ -> mới", "Sản lượng (kWh)", "Tiền chưa VAT (VNĐ)", "Tổng thanh toán + 8% VAT"],
        [
            ["TC 01", "100 -> 140", "40", "72,000", "77,760 VNĐ (Bậc 1)"],
            ["TC 02", "200 -> 280", "80", "150,000", "162,000 VNĐ (Bậc 1 + 2)"],
            ["TC 03", "500 -> 650", "150", "315,000", "340,200 VNĐ (Bậc 1..3)"],
            ["TC 04", "1000 -> 1250", "250", "590,000", "637,200 VNĐ (Cả 4 bậc)"],
        ],
        [0.85, 1.35, 1.1, 1.6, 2.1],
    )

    # 1.4 Bài tập luyện tập tương tự
    add_heading_2(doc, "4. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 1.4: Bộ Thẩm Định Lịch Pháp (Năm Nhuận & Ngày Hợp Lệ)")
    add_p(
        doc,
        "Đề bài: Xây dựng bộ 3 hàm static lồng gọi nhau (Worker gọi Worker) để kiểm tra tính hợp lệ của một ngày dương lịch (day/month/year):\n"
        "• static bool IsLeapYear(int year): Trả về true nếu năm nhuận ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)).\n"
        "• static int GetDaysInMonth(int month, int year): Trả về số ngày của tháng (1..12); riêng tháng 2 gọi lại IsLeapYear(year) để trả về 29 hoặc 28; tháng sai trả về -1.\n"
        "• static bool IsValidDate(int day, int month, int year): Gọi GetDaysInMonth(month, year) để kiểm tra day có nằm trong [1..maxDays] hay không.",
        "Segoe UI", 9.8,
    )
    add_p(
        doc,
        "Hướng dẫn & Test Cases kiểm thử: Kiểm tra đủ các mốc lịch sử năm 2024 (nhuận -> 29/02 hợp lệ), năm 1900 (chia hết 100 nhưng không chia hết 400 -> 29/02 KHÔNG hợp lệ), "
        "năm 2000 (chia hết 400 -> 29/02 hợp lệ), ngày 31/04/2026 (false) và 15/13/2026 (false).",
        "Segoe UI", 9.2, italic=True,
    )


def _add_part_2(doc):
    """PHẦN II: THƯ VIỆN CHUẨN .NET SYSTEM.MATH & QUY TẮC THĂNG CẤP ĐỐI SỐ."""
    add_heading_1(doc, "PHẦN II: THƯ VIỆN CHUẨN .NET SYSTEM.MATH & QUY TẮC THĂNG CẤP ĐỐI SỐ")

    add_p(
        doc,
        "Một nguyên tắc vàng của kỹ thuật phần mềm hiện đại là không phát minh lại bánh xe (Reinvent the Wheel): trước khi tự viết hàm toán học, hãy tận dụng "
        "lớp tĩnh System.Math trong thư viện .NET FCL (Deitel Fig. 7.2). Đồng thời khi truyền đối số cho hàm, trình biên dịch C# áp dụng quy tắc "
        "Thăng cấp Đối số Ngầm định (Implicit Argument Promotion — Fig. 7.4): sbyte/byte -> short/ushort -> int -> long -> float -> double.",
        "Segoe UI", 10.0,
    )

    add_table_custom(
        doc,
        ["Hàm System.Math", "Kiểu tham số & Trả về", "Chức năng & Ví dụ chuẩn (Chú ý bẫy số âm)"],
        [
            ["Math.Abs(x)", "int / double / decimal", "Trị tuyệt đối: Math.Abs(-7.5) = 7.5"],
            ["Math.Sqrt(x)", "double -> double", "Căn bậc hai: Math.Sqrt(25.0) = 5.0 (x < 0 trả về NaN)"],
            ["Math.Pow(x, y)", "(double, double) -> double", "Lũy thừa x^y: Math.Pow(2, 10) = 1024 (C# không có toán tử mũ ^)"],
            ["Math.Floor(x)", "double -> double", "Làm tròn XUỐNG tới số nguyên <= x: Math.Floor(-4.2) = -5.0 (khác (int)-4.2 = -4!)"],
            ["Math.Ceiling(x)", "double -> double", "Làm tròn LÊN tới số nguyên >= x: Math.Ceiling(-4.2) = -4.0; Math.Ceiling(4.1) = 5.0"],
            ["Math.Round(x, digits)", "double / decimal", "Mặc định dùng Banker's Rounding (ToEven): Round(2.5)=2, Round(3.5)=4; dùng MidpointRounding.AwayFromZero để làm tròn kiểu học đường."],
            ["Math.Max(a, b) / Min", "int / double...", "Trả về giá trị lớn hơn / nhỏ hơn trong 2 đối số."],
            ["Math.Clamp(val, min, max)", "int / double...", "Khóa giá trị val nằm gọn trong đoạn [min, max] (.NET Core / .NET 8+)."],
        ],
        [1.55, 1.55, 3.9],
    )

    # 2.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 2.1: Hàm Maximum(x, y, z) & Khám Phá Bẫy Số Âm Trong System.Math")
    add_p(
        doc,
        "Mục tiêu: Xây dựng hàm Maximum(double x, double y, double z) phỏng theo Deitel Fig. 7.3 bằng cách tái sử dụng Math.Max, đồng thời đối chứng trực tiếp "
        "cách làm tròn của Math.Floor, Math.Ceiling, ép kiểu (int) và Math.Round trên cùng tập dữ liệu âm/dương.",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai2_1
{
    class MathToolkitDemo
    {
        // Deitel Fig. 7.3: Tai su dung Math.Max de tim so lon nhat trong 3 so
        static double Maximum(double x, double y, double z)
        {
            return Math.Max(x, Math.Max(y, z));
        }

        // Tinh khoang cach Euclid giua 2 diem A(x1, y1) va B(x2, y2)
        static double CalcEuclideanDistance(double x1, double y1, double x2, double y2)
        {
            double dx = x2 - x1;
            double dy = y2 - y1;
            return Math.Sqrt(Math.Pow(dx, 2) + Math.Pow(dy, 2));
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            Console.WriteLine("=== KHAM PHA SYSTEM.MATH VA HAM MAXIMUM (FIG. 7.2 - 7.3) ===");

            double maxVal = Maximum(12.4, 29.8, 17.6);
            double dist = CalcEuclideanDistance(1, 2, 4, 6); // Tam giac 3-4-5 -> 5.0
            Console.WriteLine($"Maximum(12.4, 29.8, 17.6)       = {maxVal:F2}");
            Console.WriteLine($"Khoang cach A(1,2) -> B(4,6)    = {dist:F2}");

            // Doi chung Floor vs Ceiling vs (int) tren so am -4.2
            double neg = -4.2;
            Console.WriteLine($"\\n--- Doi chung voi so am {neg} ---");
            Console.WriteLine($"  (int)({neg})        = {(int)neg}");
            Console.WriteLine($"  Math.Floor({neg})  = {Math.Floor(neg)}");
            Console.WriteLine($"  Math.Ceiling({neg})= {Math.Ceiling(neg)}");

            // Doi chung Banker's Rounding vs AwayFromZero
            double rEven1 = Math.Round(2.5), rEven2 = Math.Round(3.5);
            double rAway1 = Math.Round(2.5, MidpointRounding.AwayFromZero);
            double rAway2 = Math.Round(3.5, MidpointRounding.AwayFromZero);
            Console.WriteLine("\\n--- Doi chung Math.Round voi 2.5 va 3.5 ---");
            Console.WriteLine($"  Mac dinh ToEven (2.5, 3.5)       = {rEven1}, {rEven2}");
            Console.WriteLine($"  Hoc duong AwayFromZero (2.5, 3.5)= {rAway1}, {rAway2}");
        }
    }
}""",
        "BaiThucHanh2_1_MathLibrary.cs",
    )

    add_output_block(
        doc,
        """=== KHAM PHA SYSTEM.MATH VA HAM MAXIMUM (FIG. 7.2 - 7.3) ===
Maximum(12.4, 29.8, 17.6)       = 29.80
Khoang cach A(1,2) -> B(4,6)    = 5.00

--- Doi chung voi so am -4.2 ---
  (int)(-4.2)        = -4
  Math.Floor(-4.2)  = -5
  Math.Ceiling(-4.2)= -4

--- Doi chung Math.Round voi 2.5 va 3.5 ---
  Mac dinh ToEven (2.5, 3.5)       = 2, 4
  Hoc duong AwayFromZero (2.5, 3.5)= 3, 4""",
    )

    # 2.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 2.2: Minh Chứng Argument Promotion & Ép Kiểu Thu Hẹp")
    add_p(
        doc,
        "Mục tiêu: Quan sát thực tế trình biên dịch tự động nâng kiểu khi truyền đối số hẹp hơn cho tham số rộng hơn (int -> double) và ngược lại bắt buộc ép kiểu tường minh khi thu hẹp (double -> int).",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai2_2
{
    class ArgumentPromotionDemo
    {
        // Tham so la double (kich thuoc 64-bit, mien rong)
        static double CalcHypotenuse(double a, double b)
        {
            return Math.Sqrt(a * a + b * b);
        }

        // Tham so la long (64-bit) tinh giai thua
        static long CalcFactorial(int n)
        {
            long fact = 1;
            for (int i = 2; i <= n; i++) fact *= i;
            return fact;
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            int intA = 3;
            byte byteB = 4; // byte (8-bit) < int (32-bit) < double (64-bit)

            // HOP LE 100%: byte -> double va int -> double duoc nang cap ngam dinh (Fig. 7.4)!
            double canhHuyen = CalcHypotenuse(intA, byteB);
            Console.WriteLine($"Canh huyen (truyen int 3, byte 4 vao double): {canhHuyen}");

            double rawInput = 5.8;
            // CalcFactorial(rawInput); // NEU VIET THE NAY SE LOI CS1503: cannot convert 'double' to 'int'!

            // Hai cach ep kieu thu hep khac nhau dan den 2 ket qua khac nhau:
            long fTruncate = CalcFactorial((int)rawInput);               // Cat cut -> 5! = 120
            long fRounded  = CalcFactorial(Convert.ToInt32(rawInput));   // Lam tron -> 6! = 720
            Console.WriteLine($"Ep kieu cat cut (int)5.8  -> 5! = {fTruncate}");
            Console.WriteLine($"Convert.ToInt32(5.8)      -> 6! = {fRounded}");
        }
    }
}""",
        "BaiThucHanh2_2_ArgumentPromotion.cs",
    )

    add_output_block(
        doc,
        """Canh huyen (truyen int 3, byte 4 vao double): 5
Ep kieu cat cut (int)5.8  -> 5! = 120
Convert.ToInt32(5.8)      -> 6! = 720""",
    )

    # 2.3 Bài tập luyện tập tương tự
    add_heading_2(doc, "3. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 2.3: Bộ Công Cụ Hình Học Chính Xác")
    add_p(
        doc,
        "Đề bài (Khớp Mini-Lab Slide 38–41): Tạo bộ tiện ích hình học gồm 2 hàm static:\n"
        "1. static double CalcTrapezoidArea(double dayLon, double dayBe, double chieuCao): Tính diện tích hình thang S = (dayLon + dayBe) * chieuCao / 2.0. "
        "Nếu có bất kỳ kích thước nào <= 0, trả về -1.\n"
        "2. static bool IsRightTriangle(double a, double b, double c): Kiểm tra a, b, c có tạo thành tam giác hợp lệ hay không (a, b, c > 0 và tổng 2 cạnh > cạnh còn lại). "
        "Sau đó kiểm tra định lý Pythagoras cho cả 3 hoán vị cạnh huyền với ngưỡng sai số thực EPS = 1e-6 (dùng Math.Abs(...) < EPS).",
        "Segoe UI", 9.8,
    )
    add_p(
        doc,
        "Hướng dẫn kỹ thuật quan trọng: Tuyệt đối KHÔNG viết a*a + b*b == c*c cho số thực double! Với tam giác vuông cân cạnh (1.0, 1.0, Math.Sqrt(2)), "
        "Math.Sqrt(2) * Math.Sqrt(2) trong chuẩn IEEE 754 là 2.0000000000000004 nên phép == sẽ trả về false sai lệch!",
        "Segoe UI", 9.2, italic=True,
    )
    add_heading_3(doc, "Bảng Test Cases Kiểm Thử Bài 2.3:")
    add_table_custom(
        doc,
        ["Hàm kiểm thử", "Đối số truyền vào (Arguments)", "Kết quả mong đợi", "Ý nghĩa kiểm thử biên"],
        [
            ["CalcTrapezoidArea", "(10, 6, 4)", "32.00", "Trường hợp chuẩn (nâng int -> double)"],
            ["CalcTrapezoidArea", "(10, -2, 4)", "-1", "Bảo vệ đầu vào cạnh âm"],
            ["IsRightTriangle", "(3, 4, 5)", "true", "Bộ ba Pythagoras nguyên chuẩn"],
            ["IsRightTriangle", "(1.0, 1.0, Math.Sqrt(2))", "true", "Kiểm tra sai số thực IEEE 754 (< 1e-6)"],
            ["IsRightTriangle", "(1, 2, 3)", "false", "Vi phạm bất đẳng thức tam giác (1 + 2 == 3)"],
        ],
        [1.45, 1.85, 1.25, 2.45],
    )

    # 2.4 Bài tập luyện tập tương tự
    add_heading_2(doc, "4. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 2.4: Giải Phương Trình Bậc Hai An Toàn Số Thực")
    add_p(
        doc,
        "Đề bài: Tách bài toán giải phương trình ax^2 + bx + c = 0 thành hàm static double CalcDelta(double a, double b, double c) và hàm thủ tục "
        "static void SolveQuadratic(double a, double b, double c).\n"
        "• Kiểm tra hệ số a bằng Math.Abs(a) < 1e-9 (suy biến về phương trình bậc nhất bx + c = 0).\n"
        "• Nếu |a| >= 1e-9: Gọi CalcDelta(a, b, c). Biện luận Delta < -1e-9 (vô nghiệm thực), |Delta| <= 1e-9 (nghiệm kép -b/(2a)), và Delta > 1e-9 (2 nghiệm dùng Math.Sqrt(delta), làm tròn 4 chữ số với Math.Round).",
        "Segoe UI", 9.8,
    )
    add_p(
        doc,
        "Bộ Test Cases tự chạy: (1, -3, 2) -> x1=2, x2=1; (1, -2, 1) -> nghiệm kép x=1; (1, 1, 1) -> vô nghiệm thực; (0, 2, -6) -> phương trình bậc nhất x=3; (0, 0, 0) -> vô số nghiệm.",
        "Segoe UI", 9.2, italic=True,
    )


def _add_part_3(doc):
    """PHẦN III: PHẠM VI BIẾN (SCOPE), CHE KHUẤT BIẾN & NGĂN XẾP LỜI GỌI HÀM (CALL STACK)."""
    add_heading_1(doc, "PHẦN III: PHẠM VI BIẾN (SCOPE), CHE KHUẤT & NGĂN XẾP LỜI GỌI HÀM (CALL STACK)")

    add_p(
        doc,
        "Mỗi biến trong C# đều có 'tuổi thọ' và 'vùng nhìn thấy' (Scope) xác định trên bộ nhớ:\n"
        "1. Biến cục bộ (Local Variable) & Tham số hàm: Sinh ra trong Stack Frame khi hàm bắt đầu chạy và tự hủy ngay khi hàm kết thúc (return). "
        "Biến trong khối con if/for (Block Scope) còn hẹp hơn: ra khỏi cặp ngoặc nhọn { } là biến biến mất.\n"
        "2. Biến tĩnh cấp lớp (Class-level static field): Khai báo ngay trong class (ngoài mọi hàm), tồn tại xuyên suốt từ khi khởi động đến khi tắt chương trình.\n"
        "3. Hiệu ứng che khuất (Variable Shadowing — Deitel Fig. 7.9): Khi một hàm khai báo biến cục bộ trùng tên với biến static cấp lớp, mọi lệnh trong hàm đó chỉ nhìn thấy biến cục bộ của riêng mình.\n"
        "4. Ngăn xếp lời gọi hàm (Method-Call Stack — Fig. 7.10–7.13): Hoạt động theo nguyên lý LIFO (Last-In, First-Out — Vào sau Ra trước). Mỗi lần gọi hàm sẽ đẩy (Push) một Stack Frame mới chứa tham số, biến cục bộ và địa chỉ quay về; khi gặp return thì rút (Pop) Frame đó ra khỏi RAM.",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "• Chỉ dùng biến static cấp lớp cho HẰNG SỐ (const) hoặc trạng thái toàn cục thật sự cần thiết (như Random dùng chung). Không dùng biến static để lười truyền tham số vì dễ gây lỗi ngầm khi nhiều hàm cùng sửa biến!\n"
        "• Hiểm họa StackOverflowException: Bộ nhớ Stack có dung lượng giới hạn (khoảng ~1MB mặc định trên Windows .NET). Nếu hàm A tự gọi lại chính nó (hoặc A gọi B, B gọi A) mà không có điều kiện dừng, Stack Frame sẽ chất đống tới khi tràn RAM và chương trình sập ngay lập tức (không thể bắt bằng try...catch trong .NET hiện đại)!",
        "CẢNH BÁO KIẾN TRÚC BỘ NHỚ RAM & STACK OVERFLOW",
        "warning",
    )

    # 3.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 3.1: Giải Mã Che Khuất Biến Scope.cs (Phỏng Theo Deitel Fig. 7.9)")
    add_p(
        doc,
        "Mục tiêu: Phân biệt rạch ròi sự khác nhau giữa biến cục bộ (tạo mới mỗi lần gọi hàm) và biến static cấp lớp (ghi nhớ trạng thái qua nhiều lần gọi hàm).",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai3_1
{
    class ScopeAndShadowingDemo
    {
        // Bien tinh cap lop (ton tai suot vong doi ung dung)
        private static int x = 1;

        static void UseLocalVariable()
        {
            int x = 25; // Che khuat (shadow) bien static x; tao moi moi lan goi!
            Console.WriteLine($"  -> Vao UseLocalVariable : x cuc bo = {x}");
            ++x;
            Console.WriteLine($"  <- Roi UseLocalVariable : x cuc bo = {x} (se bi huy ngay)");
        }

        static void UseStaticVariable()
        {
            // Khong co bien cuc bo ten x -> truy cap truc tiep bien static x cua lop
            Console.WriteLine($"  -> Vao UseStaticVariable: static x = {x}");
            x *= 10;
            Console.WriteLine($"  <- Roi UseStaticVariable: static x = {x} (van giu trong RAM)");
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            int x = 5; // Bien cuc bo cua Main che khuat static x
            Console.WriteLine($"[Tai Main - Ban dau] x cuc bo = {x}");

            UseLocalVariable();   // 25 -> 26 (roi huy)
            UseStaticVariable();  // 1  -> 10 (luu lai)
            UseLocalVariable();   // 25 -> 26 (khoi tao lai tu 25!)
            UseStaticVariable();  // 10 -> 100 (ke thua gia tri 10 truoc do!)

            Console.WriteLine($"[Tai Main - Ket thuc] x cuc bo cua Main van la {x}");
        }
    }
}""",
        "BaiThucHanh3_1_VariableScopeShadowing.cs",
    )

    add_output_block(
        doc,
        """[Tai Main - Ban dau] x cuc bo = 5
  -> Vao UseLocalVariable : x cuc bo = 25
  <- Roi UseLocalVariable : x cuc bo = 26 (se bi huy ngay)
  -> Vao UseStaticVariable: static x = 1
  <- Roi UseStaticVariable: static x = 10 (van giu trong RAM)
  -> Vao UseLocalVariable : x cuc bo = 25
  <- Roi UseLocalVariable : x cuc bo = 26 (se bi huy ngay)
  -> Vao UseStaticVariable: static x = 10
  <- Roi UseStaticVariable: static x = 100 (van giu trong RAM)
[Tai Main - Ket thuc] x cuc bo cua Main van la 5""",
    )

    # 3.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 3.2: Truy Vết Ngăn Xếp Lời Gọi Hàm 3 Tầng (Method-Call Stack LIFO)")
    add_p(
        doc,
        "Mục tiêu: Quan sát trực quan cơ chế đẩy vào (Push) và rút ra (Pop) từng Stack Frame trên RAM khi Main() gọi hàm trung gian và hàm trung gian gọi tiếp hàm tính toán.",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai3_2
{
    class CallStackTraceDemo
    {
        // Tang 3 (Dinh Stack sau cung - thuc thi xong truoc tien)
        static int Square(int val)
        {
            int sq = val * val;
            Console.WriteLine($"    [Tang 3 - Square]   val = {val}, sq = {sq} -> Pop Frame");
            return sq;
        }

        // Tang 2 (Trung gian)
        static int CalcOrderBonus(int code, int qty)
        {
            Console.WriteLine($"  [Tang 2 - OrderBonus] Goi Square({qty})...");
            int bonus = Square(qty) * 1000;
            Console.WriteLine($"  [Tang 2 - OrderBonus] code = {code}, bonus = {bonus} -> Pop Frame");
            return bonus;
        }

        // Tang 1 (Day Stack cua ung dung)
        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            int orderId = 2026;
            int items = 4;
            Console.WriteLine($"[Tang 1 - Main] Khoi tao orderId = {orderId}, items = {items}");
            int result = CalcOrderBonus(orderId, items);
            Console.WriteLine($"[Tang 1 - Main] Nhan ket qua cuoi = {result:N0} VND (Ket thuc)");
        }
    }
}""",
        "BaiThucHanh3_2_CallStackTrace.cs",
    )

    add_heading_3(doc, "Bảng Mô Phỏng Stack Frames Trên Bộ Nhớ RAM (Nguyên Tắc LIFO — Deitel Fig. 7.11–7.13):")
    add_table_custom(
        doc,
        ["Bước", "Sự kiện trên Call Stack", "Nội dung Ngăn xếp (Từ Đáy -> Đỉnh)", "Trạng thái dữ liệu & Địa chỉ quay về"],
        [
            ["B1", "Hệ điều hành gọi Main()", "[Main Frame]", "Tạo orderId=2026, items=4"],
            ["B2", "Main() gọi CalcOrderBonus(2026, 4)", "[Main] -> [CalcOrderBonus]", "Lưu địa chỉ quay về Main; tạo code=2026, qty=4"],
            ["B3", "CalcOrderBonus() gọi Square(4)", "[Main] -> [CalcOrderBonus] -> [Square]", "Đỉnh Stack là Square(val=4); Main & CalcOrderBonus đang tạm dừng chờ"],
            ["B4", "Square() thực hiện return 16", "[Main] -> [CalcOrderBonus]", "Pop hủy Square Frame (val, sq biến mất); trả 16 về CalcOrderBonus"],
            ["B5", "CalcOrderBonus() return 16000", "[Main]", "Pop hủy CalcOrderBonus Frame; gán result = 16000 trong Main"],
            ["B6", "Main() kết thúc", "(Stack rỗng)", "Pop hủy Main Frame; trả quyền điều khiển về hệ điều hành"],
        ],
        [0.55, 1.85, 2.25, 2.35],
    )

    # 3.3 Bài tập luyện tập tương tự
    add_heading_2(doc, "3. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 3.3: Thử Thách Dự Đoán Output & Truy Vết Stack")
    add_p(
        doc,
        "Đề bài: Không chạy máy tính vội! Hãy đọc kỹ đoạn mã dưới đây, dựng Bảng Trace Stack Frame từng bước để dự đoán chính xác 5 dòng chữ sẽ in ra màn hình; "
        "sau đó gõ vào Visual Studio 2022, đặt Breakpoint (F9) và bấm F11 quan sát cửa sổ Debug -> Windows -> Call Stack & Locals để kiểm chứng.",
        "Segoe UI", 9.8,
    )
    add_code_block(
        doc,
        """class ScopeStackDrill
{
    static int k = 10; // Bien tinh cap lop

    static void Main()
    {
        int k = 5;
        Console.WriteLine($"M1: k = {k}");
        StepA(k);
        StepB();
        Console.WriteLine($"M2: k = {k}");
    }

    static void StepA(int k)
    {
        k += 3;
        StepB();
        Console.WriteLine($"A1: k = {k}");
    }

    static void StepB()
    {
        k *= 2;
        Console.WriteLine($"B1: k = {k}");
    }
}""",
        "Drill_3_3_PredictScopeAndStack.cs",
    )
    add_p(
        doc,
        "Hướng dẫn tự giải từng bước:\n"
        "1. M1 chạy trong Main(): có biến cục bộ k = 5 che khuất static k -> In ra M1.\n"
        "2. StepA(k) nhận bản sao giá trị 5 vào tham số k riêng của StepA; dòng k += 3 chỉ nâng tham số của StepA lên 8 (Main không đổi, static k vẫn là 10).\n"
        "3. StepA gọi StepB(): bên trong StepB KHÔNG có biến cục bộ k -> nên k *= 2 tác động thẳng lên static k! Rồi trả về StepA in A1.\n"
        "4. Main gọi tiếp StepB() lần nữa (static k tiếp tục nhân đôi), rồi in M2 (biến cục bộ Main vẫn nguyên vẹn!).\n"
        "Đáp án để sinh viên đối chiếu sau khi tự trace: M1: k = 5 | B1: k = 20 | A1: k = 8 | B1: k = 40 | M2: k = 5.",
        "Segoe UI", 9.2, italic=True,
    )

    # 3.4 Bài tập luyện tập tương tự
    add_heading_2(doc, "4. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 3.4: Nhận Diện & Phòng Tránh Lỗi StackOverflowException")
    add_p(
        doc,
        "Đề bài: Một sinh viên viết hai hàm đếm lùi sau nhưng khi chạy bị đứng chương trình và văng StackOverflowException:\n"
        "   static void CountdownBroken(int n) { Console.Write(n + \" \"); CountdownBroken(n - 1); }\n"
        "Yêu cầu:\n"
        "1. Giải thích bằng thuật ngữ Stack Frame tại sao CountdownBroken(5) lại làm sập chương trình.\n"
        "2. Sửa lại thành hàm static void CountdownSafe(int n) bằng cách bổ sung điều kiện dừng (if (n < 0) return;) và kiểm tra thêm ngưỡng an toàn đầu vào (ví dụ n <= 5000).\n"
        "3. Viết thêm phiên bản dùng vòng lặp CountdownLoop(int n) chỉ tốn duy nhất 1 Stack Frame để thấy sự tiết kiệm RAM.",
        "Segoe UI", 9.8,
    )


def _add_part_4(doc):
    """PHẦN IV: THƯ VIỆN FCL, SINH SỐ NGẪU NHIÊN RANDOM & KIỂU LIỆT KÊ ENUM."""
    add_heading_1(doc, "PHẦN IV: THƯ VIỆN .NET (FCL), SINH SỐ NGẪU NHIÊN RANDOM & KIỂU LIỆT KÊ ENUM")

    add_p(
        doc,
        "• Bản đồ Namespace .NET (Deitel Fig. 7.5): Thay vì viết lại mọi thứ, using System; System.IO; System.Text; System.Globalization giúp tái sử dụng hàng nghìn lớp có sẵn.\n"
        "• Sinh số ngẫu nhiên với lớp Random (Fig. 7.6): Cú pháp sinh số nguyên ngẫu nhiên trong đoạn đóng [min, max] (bao gồm cả 2 đầu mút) là: rnd.Next(min, max + 1) hoặc "
        "tổng quát dạng Dịch & Co giãn: min + rnd.Next(max - min + 1). Chú ý cực kỳ quan trọng: cận trên trong Next(min, upperBound) là CẬN LOẠI TRỪ (không bao gồm upperBound)!\n"
        "• Kiểu liệt kê enum: Định nghĩa tập hằng số đặt tên rõ nghĩa (ví dụ GameStatus.Won thay cho mã số vô hồn như 1, 2, 3), loại bỏ 'Magic Numbers' và giúp trình biên dịch kiểm tra chặt chẽ kiểu dữ liệu.",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "TUYỆT ĐỐI KHÔNG khởi tạo 'new Random()' bên trong vòng lặp hoặc bên trong hàm bị gọi liên tục hàng nghìn lần!\n"
        "Lý do: Hãy tạo MỘT đối tượng Random rnd = new Random(); ở hàm Main() (hoặc biến static Random) rồi truyền rnd vào các hàm Worker dưới dạng tham số: static int RollDie(Random rnd).",
        "QUY TẮC VÀNG KHI DÙNG RANDOM TRONG HÀM",
        "tip",
    )

    # 4.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 4.1: Kiểm Nghiệm Xác Suất Xúc Xắc (Fig. 7.7) & Trò Chơi Với enum")
    add_p(
        doc,
        "Mục tiêu: Vận dụng công thức Random.Next(1, 7) chạy mô phỏng 600,000 lần kiểm chứng quy luật số lớn (mỗi mặt ~16.67%), đồng thời dùng enum GameStatus điều khiển trạng thái thắng/thua/tiếp tục.",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai4_1
{
    // Dinh nghia kieu liet ke trang thai tro choi (Loai bo Magic Numbers 0, 1, 2)
    enum GameStatus
    {
        Continue,
        Won,
        Lost
    }

    class RandomAndEnumDemo
    {
        // Worker 1: Mo phong tung 1 xuc xac N lan va in bang tan suat (Deitel Fig. 7.7)
        static void SimulateDieFrequency(Random rnd, int rolls)
        {
            int f1 = 0, f2 = 0, f3 = 0, f4 = 0, f5 = 0, f6 = 0;

            for (int i = 0; i < rolls; i++)
            {
                int face = rnd.Next(1, 7); // Sinh so tu 1 den 6 (7 bi loai tru!)
                switch (face)
                {
                    case 1: f1++; break;
                    case 2: f2++; break;
                    case 3: f3++; break;
                    case 4: f4++; break;
                    case 5: f5++; break;
                    case 6: f6++; break;
                }
            }

            Console.WriteLine($"Ket qua tung xuc xac {rolls:N0} lan:");
            Console.WriteLine($"  Mat 1: {f1,7:N0} ({f1 * 100.0 / rolls:F2}%) | Mat 2: {f2,7:N0} ({f2 * 100.0 / rolls:F2}%)");
            Console.WriteLine($"  Mat 3: {f3,7:N0} ({f3 * 100.0 / rolls:F2}%) | Mat 4: {f4,7:N0} ({f4 * 100.0 / rolls:F2}%)");
            Console.WriteLine($"  Mat 5: {f5,7:N0} ({f5 * 100.0 / rolls:F2}%) | Mat 6: {f6,7:N0} ({f6 * 100.0 / rolls:F2}%)");
        }

        // Worker 2: Tung 2 vien xuc xac va tra ve tong diem (2..12)
        static int RollTwoDiceSum(Random rnd)
        {
            int d1 = rnd.Next(1, 7);
            int d2 = rnd.Next(1, 7);
            int sum = d1 + d2;
            Console.WriteLine($"  -> Tung duoc: {d1} + {d2} = {sum}");
            return sum;
        }

        // Worker 3: Danh gia luot mo dau tro choi Craps tra ve kieu enum GameStatus
        static GameStatus EvaluateFirstRoll(int sumOfDice)
        {
            if (sumOfDice == 7 || sumOfDice == 11) return GameStatus.Won;
            if (sumOfDice == 2 || sumOfDice == 3 || sumOfDice == 12) return GameStatus.Lost;
            return GameStatus.Continue;
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            Random rnd = new Random(2026); // Seed co dinh 2026 de minh hoa tai lap duoc; thuc te dung new Random()

            Console.WriteLine("=== PHAN A: KIEM NGHIEM XAC SUAT TUNG XUC XAC ===");
            SimulateDieFrequency(rnd, 600_000);

            Console.WriteLine("\\n=== PHAN B: MO PHONG LUOT DAU CRAPS VOI ENUM ===");
            int point = RollTwoDiceSum(rnd);
            GameStatus status = EvaluateFirstRoll(point);
            Console.WriteLine($"Trang thai sau luot tung dau tien: {status}");

            if (status == GameStatus.Continue)
                Console.WriteLine($"-> Muc tieu (Point) can tung lai o cac luot sau: {point}");
        }
    }
}""",
        "BaiThucHanh4_1_RandomEnumCraps.cs",
    )

    add_output_block(
        doc,
        """=== PHAN A: KIEM NGHIEM XAC SUAT TUNG XUC XAC ===
Ket qua tung xuc xac 600,000 lan:
  Mat 1: 100,034 (16.67%) | Mat 2:  99,994 (16.67%)
  Mat 3: 100,010 (16.67%) | Mat 4: 100,125 (16.69%)
  Mat 5:  99,889 (16.65%) | Mat 6:  99,948 (16.66%)

=== PHAN B: MO PHONG LUOT DAU CRAPS VOI ENUM ===
  -> Tung duoc: 1 + 2 = 3
Trang thai sau luot tung dau tien: Lost""",
    )

    # 4.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 4.2: Phân Hạng Thành Viên & Chiết Khấu Với enum MembershipTier")
    add_p(
        doc,
        "Mục tiêu: Dùng enum làm kiểu trả về và tham số hàm thay cho chuỗi hay con số rời rạc dễ gõ sai chính tả.",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai4_2
{
    enum MembershipTier
    {
        Standard = 1,
        Silver = 2,
        Gold = 3,
        Diamond = 4
    }

    class EnumMembershipDemo
    {
        static MembershipTier DetermineTier(double totalSpentVnd)
        {
            if (totalSpentVnd >= 20_000_000) return MembershipTier.Diamond;
            if (totalSpentVnd >= 10_000_000) return MembershipTier.Gold;
            if (totalSpentVnd >= 3_000_000)  return MembershipTier.Silver;
            return MembershipTier.Standard;
        }

        static double GetDiscountRate(MembershipTier tier)
        {
            switch (tier)
            {
                case MembershipTier.Diamond: return 0.15;
                case MembershipTier.Gold:    return 0.10;
                case MembershipTier.Silver:  return 0.05;
                default:                     return 0.00;
            }
        }

        static double CalcPayableAmount(double orderValue, MembershipTier tier)
        {
            return orderValue * (1.0 - GetDiscountRate(tier));
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            double spentHistory = 14_500_000;
            double newOrder = 2_000_000;

            MembershipTier tier = DetermineTier(spentHistory);
            double rate = GetDiscountRate(tier);
            double finalBill = CalcPayableAmount(newOrder, tier);

            Console.WriteLine($"Tong chi tieu tich luy : {spentHistory:N0} VND -> Hang: {tier}");
            Console.WriteLine($"Chiet khau ap dung     : {rate * 100:F0}%");
            Console.WriteLine($"Don hang {newOrder:N0} VND -> Can thanh toan: {finalBill:N0} VND");
        }
    }
}""",
        "BaiThucHanh4_2_EnumTierSystem.cs",
    )

    add_output_block(
        doc,
        """Tong chi tieu tich luy : 14,500,000 VND -> Hang: Gold
Chiet khau ap dung     : 10%
Don hang 2,000,000 VND -> Can thanh toan: 1,800,000 VND""",
    )

    # 4.3 Bài tập luyện tập tương tự
    add_heading_2(doc, "3. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 4.3: Kiểm Nghiệm Xác Suất Tung 2 Xúc Xắc Tổng Bằng 7")
    add_p(
        doc,
        "Đề bài (Khớp Mini-Lab Slide 38–41): Viết hàm static double SimulateTwoDiceSum7(Random rnd, int trials) thực hiện tung 2 viên xúc xắc 6 mặt trong trials lần, "
        "trả về tỷ lệ phần trăm (%) số lần tổng hai mặt đúng bằng 7. Mở rộng đếm thêm số lần ra tổng bằng 2 (Snake Eyes) và tổng bằng 12 (Boxcars).",
        "Segoe UI", 9.8,
    )
    add_p(
        doc,
        "Hướng dẫn giải thuật & Công thức lý thuyết:\n"
        "• Có 36 cặp mặt (d1, d2) đồng khả năng từ (1,1) đến (6,6).\n"
        "• Các cặp có tổng = 7 gồm 6 cặp: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) -> xác suất lý thuyết = 6/36 = 16.67%.\n"
        "• Cặp tổng = 2 chỉ có (1,1) (1/36 ≈ 2.78%); cặp tổng = 12 chỉ có (6,6) (1/36 ≈ 2.78%).\n"
        "• Khi tính tỷ lệ phần trăm trả về: Bắt buộc viết (double)countSum7 / trials * 100.0 (tránh chia nguyên!). Chạy thử với trials = 600,000.",
        "Segoe UI", 9.2, italic=True,
    )

    # 4.4 Bài tập luyện tập tương tự
    add_heading_2(doc, "4. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 4.4: Mô Phỏng Vòng Quay Gacha Với Random & enum Rarity")
    add_p(
        doc,
        "Đề bài: Tạo enum Rarity { Common, Rare, Epic, Legendary }. Viết hàm static Rarity RollGachaItem(Random rnd) bốc số nguyên trong đoạn [1, 100] bằng rnd.Next(1, 101) theo tỷ lệ:\n"
        "• 1..50 -> Common (50%) | 51..80 -> Rare (30%) | 81..95 -> Epic (15%) | 96..100 -> Legendary (5%).\n"
        "Từ Main(), gọi hàm quay 10,000 lần liên tiếp, đếm số lượng mỗi bậc hiếm và đối chiếu % thực nghiệm với % thiết kế.",
        "Segoe UI", 9.8,
    )
    add_p(
        doc,
        "Gợi ý kỹ thuật: Tạo đúng 1 biến Random rnd = new Random(); ở Main() rồi truyền vào RollGachaItem(rnd) trong vòng lặp 10,000 lần. Nếu tạo new Random() bên trong RollGachaItem(), "
        "tốc độ CPU quá nhanh khiến nhiều lượt quay có cùng seed đồng hồ và sinh kết quả giống hệt nhau!",
        "Segoe UI", 9.2, italic=True,
    )


def _add_part_5(doc):
    """PHẦN V: TÁI CẤU TRÚC MÃ NGUỒN (REFACTORING), ĐƠN NHIỆM (SRP) & GỠ LỖI HÀM (F10/F11)."""
    add_heading_1(doc, "PHẦN V: TÁI CẤU TRÚC MÃ NGUỒN (REFACTORING), ĐƠN NHIỆM (SRP) & GỠ LỖI HÀM")

    add_p(
        doc,
        "• Tái cấu trúc mã nguồn (Refactoring): Quá trình cải tổ cấu trúc bên trong của đoạn code chạy được (như cắt nhỏ Spaghetti Main 80 dòng) thành các hàm ngắn gọn mà không làm thay đổi kết quả đầu ra.\n"
        "• Nguyên lý Đơn nhiệm (Single Responsibility Principle - SRP): Mỗi hàm chỉ làm tốt MỘT việc duy nhất. Đặc biệt, hàm tính toán nghiệp vụ (như IsPrime, CalcTax) "
        "KHÔNG tự gọi Console.ReadLine() hay Console.WriteLine() — hãy trả kết quả về để Boss hoặc hàm Print trình bày!\n"
        "• Kỹ năng Debug hàm trong Visual Studio 2022:\n"
        "   - F9 (Breakpoint): Đặt chấm đỏ tạm dừng tại dòng gọi hàm.\n"
        "   - F10 (Step Over): Chạy lướt qua trọn vẹn hàm con (coi như hộp đen).\n"
        "   - F11 (Step Into): Bước thẳng VÀO BÊN TRONG thân hàm con để soi từng dòng tính toán và quan sát cửa sổ Call Stack & Locals.\n"
        "   - Shift + F11 (Step Out): Thoát nhanh phần còn lại của hàm con để trở về hàm gọi.",
        "Segoe UI", 10.0,
    )

    # 5.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 5.1: Bộ Phân Tích Số Học Mô-Đun (ModularNumberAnalyzer — Slide 33–34)")
    add_p(
        doc,
        "Mục tiêu: Minh họa một chương trình chuẩn mực kết hợp kiến thức Buổi 5 (Bitwise `(n & 1) == 0`, TryParse) và Buổi 6 (Tách 3 Worker thuần túy + 1 Boss Main).",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai5_1
{
    class ModularNumberAnalyzer
    {
        // Worker 1: Nhap so nguyen duong an toan bang TryParse
        static int ReadPositiveInt(string prompt)
        {
            while (true)
            {
                Console.Write(prompt);
                if (int.TryParse(Console.ReadLine(), out int value) && value > 0)
                    return value;
                Console.WriteLine("[Loi] Vui long nhap mot so nguyen duong (> 0)!");
            }
        }

        // Worker 2: Kiem tra So Nguyen To toi uu (Don nhiem: chi tra ve bool)
        static bool IsPrime(int n)
        {
            if (n < 2) return false;
            if (n == 2) return true;
            if ((n & 1) == 0) return false; // Loai nhanh so chan bang Bitwise
            int limit = (int)Math.Sqrt(n);
            for (int i = 3; i <= limit; i += 2)
                if (n % i == 0) return false;
            return true;
        }

        // Worker 3: Tinh tong cac chu so cua n
        static int SumDigits(int n)
        {
            int sum = 0;
            while (n > 0)
            {
                sum += n % 10;
                n /= 10;
            }
            return sum;
        }

        // Worker 4: Dem so luong chu so cua n
        static int CountDigits(int n)
        {
            int count = 0;
            do
            {
                count++;
                n /= 10;
            } while (n > 0);
            return count;
        }

        // Boss Main(): Dieu phoi luong va trinh bay bao cao
        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;
            Console.WriteLine("=== BO PHAN TICH SO HOC MO-DUN ===");
            int num = ReadPositiveInt("Nhap so nguyen duong n: ");

            bool prime = IsPrime(num);
            int digitCount = CountDigits(num);
            int digitSum = SumDigits(num);

            Console.WriteLine($"-> So da nhap     : {num}");
            Console.WriteLine($"-> So chu so      : {digitCount}");
            Console.WriteLine($"-> Tong cac chu so: {digitSum}");
            Console.WriteLine($"-> Kiem tra NT    : {(prime ? "LA so nguyen to" : "KHONG phai so nguyen to")}");
        }
    }
}""",
        "BaiThucHanh5_1_ModularNumberAnalyzer.cs",
    )

    add_output_block(
        doc,
        """=== BO PHAN TICH SO HOC MO-DUN ===
Nhap so nguyen duong n: 197
-> So da nhap     : 197
-> So chu so      : 3
-> Tong cac chu so: 17
-> Kiem tra NT    : LA so nguyen to""",
    )

    # 5.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 5.2: Phòng Khám Chữa 4 Bẫy Lỗi Kinh Điển Khi Viết Hàm")
    add_p(
        doc,
        "Mục tiêu: Nhận diện nhanh thông báo lỗi trình biên dịch và lỗi thiết kế SRP khi mới viết hàm C#, đối chiếu trực tiếp đoạn sai (trong chú thích) và đoạn đã sửa đúng.",
        "Segoe UI", 9.6, italic=True,
    )

    add_code_block(
        doc,
        """using System;

namespace Buoi06_Bai5_2
{
    class BugClinicFixed
    {
        // [BAY 1 DA SUA]: Truoc day thieu 'static' -> Gay loi CS0120 khi goi tu Main()
        static int Square(int x)
        {
            return x * x;
        }

        // [BAY 2 DA SUA]: Truoc day thieu return o nhanh else -> Gay loi CS0161!
        // [BAY 4 DA SUA]: Tach Console.WriteLine ra ngoai de giu nguyen ly Don nhiem SRP
        static string ClassifyScore(double score)
        {
            if (score >= 5.0)
                return "DAT";
            else
                return "CHUA DAT"; // Moi duong di deu phai co return!
        }

        static void PrintStudentResult(int age, string name, string rank)
        {
            Console.WriteLine($"Sinh vien: {name} | Tuoi: {age} | Ket qua: {rank}");
        }

        static void Main()
        {
            Console.OutputEncoding = System.Text.Encoding.UTF8;

            // [BAY 3 DA SUA]: Truoc day goi PrintStudentResult("An", 19, ...) -> CS1503 sai thu tu doi so!
            int age = 19;
            string studentName = "Tran Gia Bao";
            string status = ClassifyScore(8.5);
            PrintStudentResult(age, studentName, status);

            // Goi ham tra ve gia tri phai hung lay ket qua vao bien hoac in truc tiep
            int s = Square(9);
            Console.WriteLine($"Binh phuong cua 9 = {s}");
        }
    }
}""",
        "BaiThucHanh5_2_BugClinicFixed.cs",
    )

    add_output_block(
        doc,
        """Sinh vien: Tran Gia Bao | Tuoi: 19 | Ket qua: DAT
Binh phuong cua 9 = 81""",
    )

    # 5.3 Bài tập luyện tập tương tự
    add_heading_2(doc, "3. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 5.3: Tái Cấu Trúc Chương Trình Quản Lý Điểm Sinh Viên")
    add_p(
        doc,
        "Đề bài: Dưới đây là một đoạn code 'Spaghetti Main()' viết gộp toàn bộ nhập liệu, tính toán và xếp loại trong một hàm duy nhất. "
        "Hãy thực hiện Refactoring tách thành 4 hàm sạch theo nguyên lý Đơn nhiệm (SRP):",
        "Segoe UI", 9.8,
    )
    add_code_block(
        doc,
        """// DOAN CODE CAN TAI CAU TRUC (SPAGHETTI MAIN):
Console.Write("Nhap diem Toan (0..10): ");
double toan = double.Parse(Console.ReadLine());
Console.Write("Nhap diem Ly (0..10): ");
double ly = double.Parse(Console.ReadLine());
Console.Write("Nhap diem Hoa (0..10): ");
double hoa = double.Parse(Console.ReadLine());
double dtb = (toan * 2 + ly + hoa) / 4.0;
string xl = (dtb >= 8.0) ? "Gioi" : (dtb >= 6.5 ? "Kha" : (dtb >= 5.0 ? "Trung Binh" : "Yeu"));
Console.WriteLine($"DTB = {dtb:F2} -> Xep loai: {xl}");""",
        "SpaghettiInput_BeforeRefactor.cs",
    )
    add_p(
        doc,
        "Hướng dẫn tách 4 hàm chuẩn:\n"
        "1. static double ReadValidScore(string subjectName): Vòng lặp while + double.TryParse kiểm tra điểm thuộc [0.0, 10.0].\n"
        "2. static double CalcWeightedAverage(double math, double phys, double chem): Tính (math * 2.0 + phys + chem) / 4.0 (Toán hệ số 2).\n"
        "3. static string GetAcademicRank(double avg): Trả về chuỗi xếp loại Giỏi / Khá / Trung Bình / Yếu.\n"
        "4. static void PrintScoreReport(double t, double l, double h, double avg, string rank): Trình bày kết quả.\n"
        "Test Cases tự kiểm tra: (9, 8, 8) -> DTB 8.50 (Giỏi) | (7, 6, 7) -> DTB 6.75 (Khá) | (5, 5, 5) -> DTB 5.00 (Trung Bình) | (4, 5, 4) -> DTB 4.25 (Yếu).",
        "Segoe UI", 9.2, italic=True,
    )

    # 5.4 Bài tập luyện tập tương tự
    add_heading_2(doc, "4. Bài Tập Luyện Tập Tương Tự (Có Hướng Dẫn) 5.4: Thực Hành Gỡ Lỗi Visual Studio (F10 vs F11)")
    add_p(
        doc,
        "Đề bài: Viết một chương trình nhỏ tính chỉ số BMI gồm 3 hàm gọi nối tiếp: Main() -> EvaluateHealth(weight, height) -> CalcBMI(w, h).\n"
        "Thực hiện đúng 5 bước gỡ lỗi tại máy:\n"
        "• Bước 1: Đặt Breakpoint (F9) ngay tại dòng gọi EvaluateHealth trong Main(). Nhấn F5 chạy Debug.\n"
        "• Bước 2: Thử bấm F10 (Step Over) ở hàm nhập liệu để bỏ qua chi tiết vòng lặp TryParse.\n"
        "• Bước 3: Tại dòng gọi EvaluateHealth, bấm F11 (Step Into) để nhảy vào thân hàm; tiếp tục bấm F11 khi tới dòng gọi CalcBMI.\n"
        "• Bước 4: Mở cửa sổ Debug -> Windows -> Call Stack và ghi lại 3 tầng ngăn xếp đang hiển thị từ dưới lên trên.\n"
        "• Bước 5: Nhấn Shift + F11 (Step Out) để thoát khỏi CalcBMI và quan sát biến tạm trên cửa sổ Locals bị hủy như thế nào.",
        "Segoe UI", 9.8,
    )


def _add_part_6_and_7(doc):
    """PHẦN VI: BÀI TẬP TỰ LUYỆN TẬP TỔNG HỢP BUỔI 06 & PHẦN VII: TRA CỨU LỖI / NỘP BÀI."""
    add_heading_1(doc, "PHẦN VI: BÀI TẬP TỰ LUYỆN TẬP TỔNG HỢP CUỐI BUỔI 06")

    add_p(
        doc,
        "Phần tổng hợp dưới đây kiểm tra khả năng kết hợp nhuần nhuyễn toàn bộ kỹ năng Buổi 06 (Boss–Worker, Parameters/Return, Math, Phạm vi biến, Call Stack, Random, enum, SRP và TryParse Buổi 05). "
        "Sinh viên tự thiết kế mã nguồn hoàn chỉnh không dựa vào code mẫu có sẵn và đối chiếu với các bảng Test Cases / Rubric.",
        "Segoe UI", 10.0,
    )

    # 6.1 Thư viện MathHelper 5 hàm
    add_heading_2(doc, "1. Bài Tập Tổng Hợp 6.1 (Thực Chiến Tại Lớp): Thư Viện Số Học MathHelper (5 Hàm + Menu)")
    add_p(
        doc,
        "Đề bài: Xây dựng chương trình Console có Menu lặp cho phép người dùng chọn kiểm tra các bài toán số học. "
        "Toàn bộ logic phải được đóng gói thành 5 hàm static độc lập tuân thủ SRP:\n"
        "1. static bool IsPerfectNumber(int n): Kiểm tra số hoàn hảo (tổng các ước dương thực sự bằng chính nó; số <= 1 trả về false).\n"
        "2. static int GCD(int a, int b): Tìm Ước chung lớn nhất bằng thuật toán Euclid (xử lý số âm bằng Math.Abs, nếu cả 2 bằng 0 trả về 0).\n"
        "3. static long LCM(int a, int b): Tìm Bội chung nhỏ nhất bằng cách GỌI LẠI hàm GCD(a, b) theo công thức Math.Abs((long)a / gcd * b) để tránh tràn số int.\n"
        "4. static int ReverseNumber(int n): Đảo ngược các chữ số của một số nguyên (ví dụ 1234 -> 4321; hỗ trợ giữ nguyên dấu âm nếu muốn hoặc xử lý cho n >= 0).\n"
        "5. static bool IsPalindrome(int n): Kiểm tra số đối xứng bằng cách GỌI LẠI ReverseNumber(n) (số âm trả về false).",
        "Segoe UI", 9.8,
    )

    add_heading_3(doc, "Bảng Test Cases Kiểm Thử Chuẩn Cho Thư Viện MathHelper (Bài 6.1):")
    add_table_custom(
        doc,
        ["Tên Hàm", "Đầu vào (Arguments)", "Kết quả mong đợi", "Ghi chú kiểm tra"],
        [
            ["IsPerfectNumber", "(6), (28), (496)", "true", "Các số hoàn hảo chuẩn"],
            ["IsPerfectNumber", "(1), (12), (-6)", "false", "Biên <= 1 và số không hoàn hảo"],
            ["GCD", "(-48, 18)", "6", "Thuật toán Euclid chuẩn hóa dấu âm"],
            ["LCM", "(12, 18) và (0, 5)", "36 và 0", "Gọi lại GCD; chia trước nhân sau chống tràn"],
            ["ReverseNumber", "(12050)", "5021", "Loại số 0 đầu sau khi đảo"],
            ["IsPalindrome", "(12321) và (-121)", "true và false", "Số âm không phải số đối xứng"],
        ],
        [1.4, 1.65, 1.35, 2.6],
    )

    # 6.2 Đồ án Mini Capstone
    add_heading_2(doc, "2. Bài Tập Tổng Hợp 6.2 (Đồ Án Mini Cuối Buổi — Capstone Project): Ứng Dụng LuckyArenaApp")
    add_p(
        doc,
        "Đề bài: Xây dựng trò chơi mô phỏng Console 'Vòng Quay May Mắn & Quản Lý Tài Khoản Đổi Thưởng' (LuckyArenaApp) tích hợp toàn diện Buổi 05 + Buổi 06:\n"
        "• Khai báo 2 kiểu liệt kê: enum RewardBox { Empty = 0, Bronze = 1, Silver = 2, Gold = 3, Jackpot = 4 } và enum BetValidation { Ok, InvalidAmount, InsufficientCoins }.\n"
        "• Quản lý số xu khởi điểm playerCoins = 1000 (truyền qua lại rõ ràng hoặc giữ bằng biến static private trong lớp).\n"
        "• Viết các hàm Worker độc lập:\n"
        "   - ValidateBet(int bet, int currentCoins) -> BetValidation\n"
        "   - SpinRewardBox(Random rnd) -> RewardBox (tỷ lệ: 35% Empty, 30% Bronze [x1.5], 20% Silver [x2], 12% Gold [x3], 3% Jackpot [x10])\n"
        "   - CalcPayout(int bet, RewardBox box) -> int (Bắt buộc dùng khối checked { ... } chống tràn số khi đặt cược quá lớn!)\n"
        "   - PrintRoundSummary(int bet, RewardBox box, int payout, int balanceAfter) -> void\n"
        "• Hàm Main() chạy vòng lặp cho phép chơi nhiều ván, tự dừng nếu hết xu (0 xu) hoặc người chơi chọn thoát, cuối game in thống kê số lượt thắng/thua và tỷ lệ thắng (%).",
        "Segoe UI", 9.8,
    )

    add_heading_3(doc, "Bảng Tiêu Chí Chấm Điểm Rubric Đồ Án Mini 6.2 (Thang Điểm 10):")
    add_table_custom(
        doc,
        ["Tiêu chí đánh giá", "Trọng số", "Yêu cầu đạt điểm tối đa"],
        [
            ["1. Tổ chức Boss–Worker & Đơn nhiệm (SRP)", "2.5 điểm", "Hàm Main gọn gàng; hàm tính toán không nhúng Console.ReadLine/WriteLine; tái sử dụng TryParse an toàn."],
            ["2. Vận dụng Random & enum chuẩn xác", "2.5 điểm", "Khởi tạo duy nhất 1 Random; phân chia xác suất 1..100 khớp 100%; dùng enum loại bỏ Magic Numbers."],
            ["3. Phạm vi biến sạch & Khối checked", "2.0 điểm", "Không lạm dụng biến static bừa bãi; có khối checked bảo vệ phép nhân tiền thưởng chống OverflowException."],
            ["4. Xử lý biên & Thống kê cuối phiên", "1.5 điểm", "Kiểm tra số xu cược âm, bằng 0 hoặc vượt số dư; thống kê đúng % thắng (ép kiểu double khi chia)."],
            ["5. Clean Code & Trình bày giao diện Console", "1.5 điểm", "Đặt tên PascalCase cho hàm, camelCase cho biến, comment rõ ràng và định dạng tiền xu dễ đọc."],
        ],
        [2.2, 1.0, 3.8],
    )

    # 6.3 Bài tập mở rộng về nhà
    add_heading_2(doc, "3. Bài Tập Tổng Hợp 6.3 (Mở Rộng Về Nhà): Hai Dự Án Luyện Tư Duy Mô-Đun")
    add_p(
        doc,
        "• Dự án 6.3A — Bộ Chuyển Đổi Đơn Vị Đo Lường Đa Năng (UnitConverterApp):\n"
        "  Xây dựng 5 hàm chuyển đổi thuần túy: CelsiusToFahrenheit(double c), FahrenheitToCelsius(double f), KmToMiles(double km), KgToPounds(double kg), VndToUsd(double vnd, double exchangeRate). "
        "Tách riêng hàm ShowConverterMenu() và ReadMenuOption(int min, int max). Làm tròn kết quả 2 chữ số thập phân bằng Math.Round.\n\n"
        "• Dự án 6.3B — Máy Phân Tích Số Chủ Đạo Ngày Sinh (NumerologyHelper):\n"
        "  Xây dựng hàm SumDigits(int n) và hàm ReduceLifePathNumber(int rawSum) thực hiện gọi lặp lại SumDigits() cho tới khi kết quả chỉ còn 1 chữ số (1..9) hoặc rơi vào các Master Number (11, 22, 33). "
        "Kết hợp enum LifePathCategory để trả về nhận xét tính cách ngắn gọn tương ứng với từng con số chủ đạo.",
        "Segoe UI", 9.8,
    )

    # 6.4 Ôn tập ngân hàng đề thi Đề cương
    add_heading_2(doc, "4. Bài Tập Tự Luyện 6.4: Câu Hỏi Ngân Hàng Đề Thi Đề Cương (CLO4 & CLO6) & Tự Kiểm Tra")
    add_p(
        doc,
        "A. Hai câu hỏi Tự luận chuẩn Đề cương Mục 8.2 (Thang chấm 2.0đ = 1.0đ Lý thuyết bản chất + 1.0đ Mã nguồn C# minh họa):\n"
        "• Câu hỏi 1 (Ngân hàng CLO6): 'Vì sao chương trình nên được tổ chức thành nhiều hàm nhỏ thay vì viết tất cả trong Main()?' "
        "(Yêu cầu nêu đủ 4 lợi ích: Chia để trị, Tái sử dụng DRY, Dễ kiểm thử/sửa lỗi từng phần, Dễ chia việc nhóm + ví dụ tách hàm IsPrime hoặc ReadPositiveInt).\n"
        "• Câu hỏi 2 (Ngân hàng CLO4): 'Nêu các thành phần cơ bản của khai báo hàm trong C# và phân biệt tham số hình thức (Parameter) với đối số thực (Argument) khi gọi hàm.' "
        "(Yêu cầu vẽ/liệt kê đủ static, ReturnType/void, MethodName, Params, Body, return + viết code minh họa chú thích rõ chỗ nào là Parameter, chỗ nào là Argument).",
        "Segoe UI", 9.6,
    )

    add_heading_3(doc, "B. Bộ 6 Câu Trắc Nghiệm Nhanh Tự Kiểm Tra Kiến Thức Buổi 06:")
    add_table_custom(
        doc,
        ["Câu", "Nội dung câu hỏi & Phương án trả lời", "Đáp án & Giải thích nhanh"],
        [
            ["1", "Kết quả của Math.Floor(-4.2) và (int)-4.2 lần lượt là bao nhiêu?\nA) -4 và -4   B) -5.0 và -4   C) -5.0 và -5   D) -4.0 và -5", "B (-5.0 và -4): Floor luôn kéo xuống số nguyên nhỏ hơn hoặc bằng; ép kiểu (int) chỉ cắt bỏ phần thập phân."],
            ["2", "Cấu trúc dữ liệu nào quản lý các Stack Frame khi gọi hàm?\nA) Queue (FIFO)   B) Stack (LIFO)   C) HashTable   D) LinkedList", "B (Stack LIFO): Hàm nào được gọi sau cùng sẽ nằm trên đỉnh và phải kết thúc (return) trước tiên."],
            ["3", "Vì sao khai báo static int Add(int a, b) gây lỗi biên dịch?\nA) Thiếu public   B) Thiếu kiểu cho tham số b   C) Sai kiểu trả về   D) Thiếu ;", "B: C# yêu cầu khai báo rõ kiểu dữ liệu riêng cho TỪNG tham số: (int a, int b)."],
            ["4", "Lời gọi rnd.Next(1, 7) có thể sinh ra số nguyên nào?\nA) Từ 1 đến 7   B) Từ 0 đến 6   C) Từ 1 đến 6   D) Từ 0 đến 7", "C (1 đến 6): Tham số thứ hai (maxValue = 7) là cận trên bị loại trừ (exclusive)."],
            ["5", "Nếu hàm static Main() gọi trực tiếp hàm CalcSum() thiếu từ khóa static, trình biên dịch báo mã lỗi nào?\nA) CS0161   B) CS0120   C) CS1503   D) CS0103", "B (CS0120): An object reference is required for the non-static method."],
            ["6", "Khi gọi Increment(x) truyền trị (Pass-by-Value), biến x ở Main thay đổi ra sao nếu hàm con tăng tham số lên 10?\nA) Tăng thêm 10   B) Giữ nguyên giá trị cũ   C) Trở về 0   D) Lỗi runtime", "B (Giữ nguyên): Tham số truyền trị chỉ là bản sao nằm trên Stack Frame riêng của hàm con."],
        ],
        [0.45, 3.65, 2.9],
    )

    # PHẦN VII: TRA CỨU LỖI & NỘP BÀI
    add_heading_1(doc, "PHẦN VII: BẢNG TRA CỨU LỖI BIÊN DỊCH HÀM & QUY CHUẨN NỘP BÀI LAB 06")

    add_table_custom(
        doc,
        ["Mã lỗi C#", "Nguyên nhân bản chất khi viết Hàm", "Cách khắc phục chuẩn mực"],
        [
            ["CS0120", "Gọi trực tiếp hàm không có static từ bên trong hàm static void Main().", "Thêm từ khóa static vào dòng khai báo hàm Worker."],
            ["CS0161", "Không phải mọi nhánh rẽ đều dẫn tới lệnh return (not all code paths return a value).", "Bổ sung return mặc định ở nhánh else hoặc cuối thân hàm."],
            ["CS1501", "Truyền sai SỐ LƯỢNG đối số so với danh sách tham số hàm (No overload takes N arguments).", "Đếm lại số đối số lúc gọi khớp với định nghĩa hàm."],
            ["CS1503", "Truyền sai KIỂU hoặc sai THỨ TỰ đối số (Cannot convert from 'A' to 'B').", "Kiểm tra đúng thứ tự tham số; ép kiểu tường minh (int) nếu thu hẹp kiểu."],
            ["CS0111", "Khai báo trùng hoàn toàn tên hàm và danh sách kiểu tham số trong cùng một lớp.", "Đổi tên hàm phân biệt hoặc thay đổi danh sách tham số."],
            ["CS0103", "Gọi biến cục bộ của hàm A hoặc khối con { } từ bên ngoài phạm vi cho phép.", "Di chuyển khai báo biến ra phạm vi đúng hoặc truyền qua tham số/return."],
        ],
        [1.0, 2.9, 3.1],
    )

    add_callout(
        doc,
        "Quy chuẩn đóng gói & nộp bài thực hành phòng lab Buổi 06:\n"
        "1. Tạo thư mục theo cú pháp: [MSSV]_[HoVaTen]_LabBuoi06 (Ví dụ: 123456_NguyenVanA_LabBuoi06).\n"
        "2. Sắp xếp các Project con theo từng phần rõ ràng (Bai1_3_TienDien, Bai2_3_HinhHoc, Bai4_3_XucXac, Bai5_3_DiemSV, Bai6_1_MathHelper, Bai6_2_LuckyArena).\n"
        "3. Xóa hai thư mục biên dịch bin/ và obj/ để tối ưu dung lượng trước khi nén thành tệp .ZIP.\n"
        "4. Nộp lên hệ thống Canvas / E-Learning Đại học Đông Á trước khi bắt đầu Buổi 07 (Tham số ref/out, Nạp chồng, Đệ quy & Generic <T>).",
        "QUY CHUẨN ĐÓNG GÓI & NỘP BÀI THỰC HÀNH BUỔI 06",
        "success",
    )


def build_document():
    """Assemble the complete Buổi 06 Word lab manual and save to Lab/."""
    doc = docx.Document()

    for s in doc.sections:
        s.top_margin = Inches(0.75)
        s.bottom_margin = Inches(0.75)
        s.left_margin = Inches(0.75)
        s.right_margin = Inches(0.75)
        configure_header_footer(
            s,
            "KỸ THUẬT LẬP TRÌNH C# (.NET 8) — TÀI LIỆU THỰC HÀNH BUỔI 06",
            "Khoa CNTT - Đại học Đông Á | Lớp IT26M Khóa 2026",
        )

    _add_cover_and_overview(doc)
    _add_part_1(doc)
    _add_part_2(doc)
    _add_part_3(doc)
    _add_part_4(doc)
    _add_part_5(doc)
    _add_part_6_and_7(doc)

    out_dir = os.path.join(os.getcwd(), "Lab")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-06.docx")
    doc.save(out_path)
    print(f"Successfully generated Word document at:\n{out_path}")
    return out_path


if __name__ == "__main__":
    docx_file = build_document()
    try:
        convert_docx_to_pdf(docx_file)
    except Exception as exc:
        print(f"PDF export skipped or failed: {exc}")
