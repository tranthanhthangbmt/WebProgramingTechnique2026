# -*- coding: utf-8 -*-
"""
Full Content Builder for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-08.docx
BUỔI 8: CHƯƠNG 4 (PHẦN 1) — LƯU ĐỒ THUẬT TOÁN (FLOWCHART), MÃ GIẢ (PSEUDOCODE),
CÂU LỆNH / KHỐI LỆNH {} & CẤU TRÚC RẼ NHÁNH IF–ELSE CHUYÊN SÂU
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
    """Build cover header, pedagogical roadmap, CLO table, and 3-period schedule."""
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
        "BUỔI 8: CHƯƠNG 4 (PHẦN 1) — LƯU ĐỒ THUẬT TOÁN (FLOWCHART), MÃ GIẢ (PSEUDOCODE), KHỐI LỆNH {} & CẤU TRÚC RẼ NHÁNH IF–ELSE",
        "Segoe UI", 11.8, bold=True, color_rgb=(37, 99, 235), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_sess.paragraph_format.space_after = Pt(6)

    p_meta = add_p(
        doc,
        "Học phần: Kỹ thuật Lập trình (4 Tín chỉ: 3 LT + 1 TH/Đồ án) | Môi trường: Visual Studio 2022 / .NET 8.0+ SDK\n"
        "Đối tượng: Sinh viên Lớp IT26M & Khóa 2026 | Thời lượng giảng dạy & thực hành: 3 Tiết (135 Phút Tích hợp)\n"
        "Căn cứ Đề cương (CNTT.2026.27): Bài 7 — Chương 4 (Mục 4.1–4.4) | Tham chiếu Giáo trình: Deitel — Visual C# How to Program (6th Ed.), Ch. 5",
        "Segoe UI", 9.0, italic=True, color_rgb=(75, 85, 99), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_meta.paragraph_format.space_after = Pt(12)

    add_callout(
        doc,
        "Tài liệu thực hành Buổi 08 được thiết kế theo nguyên tắc vàng của kỹ sư phần mềm: 'THINK BEFORE YOU CODE — THIẾT KẾ LƯU ĐỒ / MÃ GIẢ TRƯỚC KHI VIẾT C#' "
        "và lộ trình sư phạm 'TỪ DỄ ĐẾN KHÓ — NỀN VỮNG TRƯỚC, NÂNG CAO SAU' (đặc biệt phục vụ trực tiếp Chuẩn đầu ra CLO3 chiếm 20% điểm thi Cuối kỳ):\n"
        "• Mỗi phần kiến thức (Phần I → Phần IV) gồm:\n"
        "  1. Tóm tắt kiến thức cốt lõi & Bẫy lỗi biên dịch/logic thường gặp.\n"
        "  2. Hai Bài Mẫu Có Lời Giải Sẵn: Phân tích Lưu đồ / Mã giả, mã nguồn C# hoàn chỉnh chạy trên .NET 8+, Console Output thực tế và phân tích kỹ thuật.\n"
        "  3. Năm Bài Thực Hành Từ Dễ Đến Khó tương ứng trực tiếp với phần đó: gồm 3 Bài Mức Dễ [★☆☆] (có gợi ý giúp làm quen nhanh), "
        "1 Bài Mức Trung Bình [★★☆] và 1 Bài Mức Khó [★★★] kèm Bảng Test Cases kiểm thử biên.\n"
        "• Cuối tài liệu là Phần V — Hệ thống Bài Tập Thực Hành Tổng Hợp Buổi 08 (gồm Khởi động nhanh, Mini-Lab Kiểm tra Ngày Hợp Lệ IsValidDate, "
        "Đồ án Mini Capstone DecisionStudioApp có Rubric 10 điểm, Ngân hàng 5 câu thi CLO3 & 6 câu Trắc nghiệm) và Phần VI — Bảng Tra Cứu Lỗi & Quy Chuẩn Nộp Bài.",
        "LỘ TRÌNH THỰC HÀNH TỪ DỄ ĐẾN KHÓ — BUỔI 08",
        "info",
    )

    add_heading_2(doc, "Hệ Thống Chuẩn Đầu Ra Buổi 8 (Course Learning Outcomes - CLOs)")
    clo_headers = ["Mã CLO", "Mô tả chuẩn đầu ra kỳ vọng (Bám sát Đề cương CNTT.2026.27)", "Mức độ Bloom"]
    clo_rows = [
        ["CLO 8.1", "Trình bày được 5 đặc trưng của Thuật toán; vẽ và diễn giải chuẩn xác 5 ký hiệu Lưu đồ thuật toán (Flowchart) & đối chiếu UML Activity Diagram (CLO3 — 20% thi cuối kỳ).", "Mức 2 & 3 (Hiểu & Áp dụng)"],
        ["CLO 8.2", "Viết được Mã giả (Pseudocode) theo kỹ thuật Làm mịn từng bước từ trên xuống (Top-Down Stepwise Refinement) và truy vết bằng Trace Table trước khi viết code (CLO3).", "Mức 3 (Áp dụng)"],
        ["CLO 8.3", "Phân biệt Câu lệnh đơn (;), Câu lệnh rỗng (;), Khối lệnh ({}) và nắm vững 3 cấu trúc điều khiển vạn năng (Tuần tự, Rẽ nhánh, Lặp — Định lý Bohm-Jacopini) (CLO2).", "Mức 2 (Hiểu)"],
        ["CLO 8.4", "Thành thạo if đơn, if...else, if...else if bậc thang, Nested if, Guard Clauses, toán tử 3 ngôi ?:; xử lý triệt để Dangling-else, ; thừa, sai thứ tự miền & kiểm thử biên (CLO2, CLO5).", "Mức 3 & 4 (Áp dụng & Phân tích)"],
    ]
    add_table_custom(doc, clo_headers, clo_rows, [0.95, 4.75, 1.30])

    add_heading_2(doc, "Bảng Phân Bổ Thời Lượng Thực Hành Phòng Lab (3 Tiết — 135 Phút Tích Hợp)")
    timeline_headers = ["Tiết học", "Thời lượng", "Nội dung & Phần thực hành tương ứng", "Mục tiêu hoàn thành tại lớp"]
    timeline_rows = [
        ["Tiết 1", "45 phút", "Phần I: Thuật toán, Lưu đồ Flowchart (5 ký hiệu), Mã giả & Top-Down Refinement (Mục 4.1–4.2)", "Chạy mẫu 1.1–1.2 và vẽ/code xong 3 bài Dễ (1.3–1.5) + bài 1.6 (Năm nhuận)."],
        ["Tiết 2", "45 phút", "Phần II & III: Khối lệnh {}, Đoản mạch &&/||, 4 dạng if-else, Guard Clauses & Săn bug (Mục 4.3–4.4)", "Chạy mẫu 2.1–3.2, làm các bài Dễ 2.3–2.5, 3.3–3.5 và sửa sạch Dangling-else."],
        ["Tiết 3", "45 phút", "Phần IV & V: Ánh xạ Mã giả -> C#, Kiểm thử Biên & Mini-Lab IsValidDate (7 Test Cases)", "Hoàn thành mẫu 4.1–4.2, làm xong Mini-Lab 5.2 (29/02/1900 vs 2000) & nhận BTVN."],
    ]
    add_table_custom(doc, timeline_headers, timeline_rows, [0.8, 0.9, 3.2, 2.1])


def _add_part_1(doc):
    """PHẦN I: THUẬT TOÁN, LƯU ĐỒ (FLOWCHART) & MÃ GIẢ (PSEUDOCODE) — MỤC 4.1 & 4.2."""
    add_heading_1(doc, "PHẦN I: THUẬT TOÁN, LƯU ĐỒ (FLOWCHART) & MÃ GIẢ (PSEUDOCODE) — MỤC 4.1 & 4.2")

    add_p(
        doc,
        "Trước khi mở Visual Studio để viết mã lệnh C#, một lập trình viên chuyên nghiệp luôn xác định rõ Thuật toán (Algorithm) — tức dãy hữu hạn các thao tác rõ ràng biến Đầu vào (Input) thành Đầu ra (Output). "
        "Mọi thuật toán chuẩn mực phải thỏa mãn 5 đặc trưng: (1) Đầu vào xác định (0 hoặc nhiều giá trị), (2) Đầu ra có ít nhất 1 kết quả đúng đặc tả, (3) Tính xác định (mỗi bước chỉ hiểu theo 1 nghĩa duy nhất), "
        "(4) Tính hữu hạn (dừng sau hữu hạn bước), và (5) Tính hiệu quả (đủ đơn giản để thực thi chính xác). "
        "Hai công cụ thiết kế phổ biến nhất — chiếm 20% điểm thi Cuối kỳ theo CLO3 Đề cương — là Lưu đồ thuật toán (Flowchart) và Mã giả (Pseudocode).",
        "Segoe UI", 10.0,
    )

    add_table_custom(
        doc,
        ["Tên ký hiệu Flowchart", "Hình dáng chuẩn", "Chức năng sư phạm (Đáp án thi CLO3)", "Ánh xạ sang C# / UML Activity (Deitel Ch.5)"],
        [
            ["Oval (Terminal)", "Hình bầu dục / bo tròn", "Đánh dấu điểm Bắt đầu (Start) và Kết thúc (End) của thuật toán.", "Main() { ... } | UML: Chấm tròn đặc / viền ngoài"],
            ["Parallelogram (I/O)", "Hình bình hành", "Biểu diễn thao tác Nhập dữ liệu (Input) hoặc Xuất kết quả (Output).", "Console.ReadLine(), Console.WriteLine()"],
            ["Rectangle (Process)", "Hình chữ nhật", "Biểu diễn bước Xử lý, tính toán biểu thức hoặc phép gán giá trị.", "dtb = (toan * 2 + ly + hoa) / 4.0;"],
            ["Diamond (Decision)", "Hình thoi", "Kiểm tra Điều kiện rẽ nhánh; bắt buộc có 2 nhánh ghi nhãn Đúng (True) / Sai (False).", "if (cond) | UML: Guard [studentGrade >= 60]"],
            ["Flowline (Arrow)", "Đường mũi tên", "Chỉ hướng luồng điều khiển tuần tự nối tiếp giữa các khối.", "Thứ tự thực thi câu lệnh từ trên xuống dưới"],
        ],
        [1.35, 1.25, 2.35, 2.05],
    )

    add_callout(
        doc,
        "1. Bẫy thiếu Start/End hoặc mũi tên cụt: Mọi nhánh trong Flowchart đều phải dẫn được về khối Oval Kết thúc (End).\n"
        "2. Bẫy hình thoi không có nhãn: Luôn ghi rõ chữ 'Đúng / True' và 'Sai / False' (hoặc Yes/No) ngay cạnh hai mũi tên ra từ hình thoi.\n"
        "3. Bẫy dùng sai khối: Không dùng hình chữ nhật để hỏi điều kiện if, không dùng hình thoi cho phép tính tổng.\n"
        "4. Mã giả chuẩn mực (Pseudocode): Dùng cấu trúc phân khối rõ ràng (BAT DAU ... KET THUC, NEU ... THI ... NGUOC LAI ... KET THUC NEU) kết hợp tư duy Làm mịn từ trên xuống (Top-Down Stepwise Refinement) — không cần dấu ';' hay kiểu C# rườm rà trong bước thiết kế.",
        "4 LỖI MẤT ĐIỂM THI TỰ LUẬN CLO3 & QUY TẮC VIẾT MÃ GIẢ CHUẨN",
        "warning",
    )

    # 1.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 1.1: Kiểm Tra Chẵn / Lẻ & Tìm Max 3 Số (Thuật Toán 'Lính Canh')")
    add_p(
        doc,
        "Mục tiêu: Ôn trực tiếp Câu 2 & Câu 3 Ngân hàng Đề thi CLO3 — so sánh kiểm tra Chẵn/Lẻ (kể cả số âm -3, -4) và cài đặt thuật toán Tìm Max 3 số bằng kỹ thuật 'Lính canh max = a' tối ưu hơn viết biểu thức ghép &&.",
        "Segoe UI", 9.6, italic=True,
    )
    add_p(
        doc,
        "Mã giả chuẩn Tìm Max(a, b, c):\n"
        "  BAT DAU -> Nhap a, b, c -> Gan max <- a -> NEU (b > max) THI max <- b KET THUC NEU -> NEU (c > max) THI max <- c KET THUC NEU -> Xuat max -> KET THUC.",
        "Segoe UI", 9.3,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai1_1
{
    class AlgorithmBasicsDemo
    {
        // Dung ky thuat "Linh canh" max = a: tranh bay (a == b > c) va de mo rong cho N so
        static int FindMaxOfThree(int a, int b, int c)
        {
            int max = a;
            if (b > max) max = b;
            if (c > max) max = c;
            return max;
        }

        // Kiem tra chan le: LUON so sanh (n % 2 == 0) thay vi (n % 2 == 1) vi so am (-3)%2 == -1
        static string CheckParity(int n)
        {
            if (n % 2 == 0)
                return "So chan";
            else
                return "So le";
        }

        static void Main()
        {
            Console.WriteLine($"Max(10, 10, 3) = {FindMaxOfThree(10, 10, 3)} | -3 la {CheckParity(-3)} | -4 la {CheckParity(-4)}");
        }
    }
}""",
        "BaiThucHanh1_1_MaxAndParity.cs",
    )
    add_output_block(
        doc,
        """Max(10, 10, 3) = 10 | -3 la So le | -4 la So chan""",
    )
    add_p(
        doc,
        "Phân tích kỹ thuật: Khi hai số lớn nhất bằng nhau như (10, 10, 3), nhiều sinh viên viết if (a > b && a > c) ... else if (b > a && b > c) dẫn tới rơi nhầm vào nhánh else trả về c = 3! "
        "Cách đặt lính canh max = a chỉ cần đúng 2 phép so sánh độc lập và miễn nhiễm hoàn toàn với trường hợp các số bằng nhau.",
        "Segoe UI", 9.2,
    )

    # 1.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 1.2: Tư Duy Top-Down Stepwise Cho Bài Đánh Giá Điểm Đạt / Chưa Đạt (CLO3 #4)")
    add_p(
        doc,
        "Mục tiêu: Minh họa quá trình làm mịn 3 bước từ bài toán Đề thi CLO3 Câu 4 ('Nhập ĐTB, cho biết Đạt >= 5 hay Chưa đạt') kèm bước rào dữ liệu hợp lệ [0..10] trước khi xét.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai1_2
{
    class TopDownEvaluateDemo
    {
        /* LAM MIN TOP-DOWN:
         * Tang 0 (Tong quat): Nhap diem -> Kiem tra hop le -> Ket luan Dat / Chua dat
         * Tang 1 (Chi tiet) :
         *   NEU (dtb < 0 HOAC dtb > 10) THI Tra ve "Loi: Diem ngoai [0..10]"
         *   NEU (dtb >= 5.0) THI Tra ve "DAT"
         *   NGUOC LAI Tra ve "CHUA DAT"
         */
        static string EvaluateScore(double dtb)
        {
            if (dtb < 0.0 || dtb > 10.0)
                return "Loi: Diem ngoai [0..10]";

            if (dtb >= 5.0)
                return "DAT";

            return "CHUA DAT";
        }

        static void Main()
        {
            Console.WriteLine($"dtb=-1 -> {EvaluateScore(-1)} | dtb=4.9 -> {EvaluateScore(4.9)} | dtb=7.5 -> {EvaluateScore(7.5)}");
        }
    }
}""",
        "BaiThucHanh1_2_TopDownScore.cs",
    )
    add_output_block(
        doc,
        """dtb=-1 -> Loi: Diem ngoai [0..10] | dtb=4.9 -> CHUA DAT | dtb=7.5 -> DAT""",
    )

    # Chuỗi 5 bài thực hành Phần I
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần I (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 1.3 [Mức Dễ — ★☆☆]: Chuyển Đổi Nhiệt Độ & Kiểm Tra Nhiệt Độ Sốt Từ Mã Giả")
    add_p(
        doc,
        "Đề bài: Cho đoạn mã giả sau:\n"
        "  BAT DAU -> Nhap nhiet do theo do C (celsius) -> Tinh do F = celsius * 9.0 / 5.0 + 32 -> NEU (celsius >= 37.5) THI Xuat \"Canh bao: Co dau hieu sot!\" NGUOC LAI Xuat \"Nhiet do binh thuong\" KET THUC NEU -> KET THUC.\n"
        "Hãy viết chương trình C# (.NET 8) cài đặt đúng 1-1 mã giả trên và in thêm độ F làm tròn 1 chữ số thập phân (test với 36.6 và 38.2).",
        "Segoe UI", 9.7,
    )
    add_p(
        doc,
        "Gợi ý nhanh cho người mới: Đừng viết 9 / 5 trong C# vì phép chia 2 số nguyên trả về 1 thay vì 1.8! Hãy viết 9.0 / 5.0.",
        "Segoe UI", 9.1, italic=True, color_rgb=(37, 99, 235),
    )

    add_heading_3(doc, "Bài 1.4 [Mức Dễ — ★☆☆]: Viết Mã Giả & Hàm Tìm Số Nhỏ Nhất Trong 3 Số (FindMinOfThree)")
    add_p(
        doc,
        "Đề bài: Hãy viết mã giả và cài đặt hàm static int FindMinOfThree(int a, int b, int c) bằng kỹ thuật 'Lính canh min = a'.\n"
        "Thử nghiệm trên Main() với 3 bộ test: (15, 7, 22) -> 7; (-5, -12, -5) -> -12; và (9, 9, 9) -> 9.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 1.5 [Mức Dễ — ★☆☆]: Chia Hết Cho Cả 3 Và 5 (Vẽ Lưu Đồ + Code C#)")
    add_p(
        doc,
        "Đề bài: Vẽ sơ đồ khối Flowchart (5 ký hiệu chuẩn) trên giấy/Draw.io và cài đặt hàm static string CheckDiv3And5(int n):\n"
        "• Nếu n chia hết cho cả 3 và 5 (tức là chia hết cho 15) -> trả về \"Chia het cho 3 va 5\".\n"
        "• Ngược lại -> trả về \"Khong chia het cho ca 3 va 5\". Kiểm chứng với n = 30, n = -15, n = 10.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 1.6 [Mức Trung Bình — ★★☆]: Thiết Kế Flowchart + Mã Giả + Hàm Kiểm Tra Năm Nhuận (IsLeapYear)")
    add_p(
        doc,
        "Đề bài: Xây dựng đầy đủ Lưu đồ (trên giấy), Mã giả và hàm C# static bool IsLeapYear(int year):\n"
        "• Quy tắc lịch Dương lịch: Năm nhuận khi (year > 0) và [(year chia hết cho 400) HOẶC (year chia hết cho 4 VÀ không chia hết cho 100)].\n"
        "• Trong Main(), kiểm tra dữ liệu đầu vào year > 0 trước khi gọi hàm IsLeapYear(year).",
        "Segoe UI", 9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "Đầu vào (year)", "Kết quả mong đợi", "Lý do / Bẫy logic kiểm chứng"],
        [
            ["TC 01", "2024", "True (Năm nhuận)", "Chia hết cho 4 và không chia hết 100"],
            ["TC 02", "2000", "True (Năm nhuận)", "Năm thế kỷ chia hết cho 400"],
            ["TC 03", "1900", "False (Năm thường)", "Bẫy thế kỷ: chia hết cho 4 và 100 nhưng không chia hết 400"],
            ["TC 04", "2026", "False (Năm thường)", "Không chia hết cho 4"],
            ["TC 05", "-400", "Báo lỗi năm <= 0", "Kiểm tra chặn đầu vào không hợp lệ"],
        ],
        [0.85, 1.15, 1.65, 3.35],
    )

    add_heading_3(doc, "Bài 1.7 [Mức Khó — ★★★]: Top-Down Giải & Biện Luận Phương Trình Bậc Nhất ax + b = 0")
    add_p(
        doc,
        "Đề bài: Viết Mã giả chi tiết theo 2 lần làm mịn Top-Down và cài đặt hàm static string SolveLinearEquation(double a, double b):\n"
        "• Xét đủ 3 nhánh toán học: (1) a == 0 và b == 0 -> \"Vo so nghiem\"; (2) a == 0 và b != 0 -> \"Vo nghiem\"; (3) a != 0 -> tính x = -b / a.\n"
        "• Mẹo chuyên nghiệp: Khi a = 2, b = 0, phép tính -0.0 / 2.0 trong chuẩn IEEE 754 tạo ra giá trị âm zero '-0.00'! Hãy xử lý if (Math.Abs(x) < 1e-9) x = 0; để in đẹp 'x = 0.00'.",
        "Segoe UI", 9.7,
    )


def _add_part_2(doc):
    """PHẦN II: CÂU LỆNH, KHỐI LỆNH {}, KIỂU BOOL & RẼ NHÁNH ĐƠN / ĐÔI (IF / IF...ELSE)."""
    add_heading_1(doc, "PHẦN II: CÂU LỆNH, KHỐI LỆNH {}, KIỂU BOOL & RẼ NHÁNH ĐƠN / ĐÔI (MỤC 4.3 & 4.4)")

    add_p(
        doc,
        "Theo Mục 4.3 Đề cương & Deitel Ch. 5 (5.4–5.6): (1) Câu lệnh đơn (Simple Statement) kết thúc bằng dấu chấm phẩy ';'; "
        "(2) Câu lệnh rỗng (Empty/Null Statement) chỉ gồm duy nhất dấu ';', không thực hiện gì; (3) Khối lệnh (Compound Statement / Block) gói nhiều câu lệnh trong cặp ngoặc nhọn { ... } — trình biên dịch xem 1 Block y hệt 1 câu lệnh đơn và tạo ra Phạm vi cục bộ (Block Scope) cho biến khai báo bên trong nó. "
        "Điều kiện trong if (condition) của C# BẮT BUỘC có kiểu bool (true/false), khác với C/C++ (không chấp nhận số nguyên 1/0).",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "1. Luôn dùng ngoặc nhọn {} (Deitel Practice 5.1–5.2): Không bao giờ viết if không có {} dù thân chỉ có 1 lệnh — tránh thảm họa câu lệnh thứ 2 tự động chạy ngoài tầm kiểm soát của if.\n"
        "2. Cấm dấu chấm phẩy ';' ngay sau if (condition);: Dấu ';' biến thân if thành Lệnh Rỗng, khiến khối {...} bên dưới lúc nào cũng chạy!\n"
        "3. Bẫy gán nhầm '=' với '==' trên biến bool: Viết if (isVip = true) KHÔNG bị báo lỗi biên dịch mà gán thẳng true rồi luôn chạy nhánh if! Hãy viết ngắn gọn if (isVip) hoặc if (!isVip).\n"
        "4. Toán tử 3 ngôi '? :' (Mục 5.6.4): Tuyệt vời cho phép gán ngắn gọn trong 1 dòng, nhưng CẤM lồng ghép 3–4 tầng '? :' gây rối mắt.",
        "4 QUY TẮC SỐNG CÒN PHẦN II (KHỐI LỆNH, BOOL & IF...ELSE)",
        "warning",
    )

    # 2.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 2.1: Phối Hợp Khối Tuần Tự (Fig. 5.2) & Rẽ Nhánh Đôi (Fig. 5.4) Trong Hóa Đơn VIP")
    add_p(
        doc,
        "Mục tiêu: Kết hợp khối Tuần tự (tính tạm tính) với khối Rẽ nhánh đôi if...else (xét giảm giá 10% nếu là VIP hoặc hóa đơn >= 2,000,000đ) dùng kiểu decimal chính xác tiền tệ.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai2_1
{
    class SequenceAndSelectionBill
    {
        static decimal CalcVipBill(decimal price, int qty, bool isVip)
        {
            // Khoi Tuan tu (Sequence): tinh tong tam tinh
            decimal subTotal = price * qty;
            decimal discountRate;

            // Khoi Re nhanh doi (Double Selection if...else)
            if (isVip || subTotal >= 2000000m)
            {
                discountRate = 0.10m; // Giam 10%
            }
            else
            {
                discountRate = 0.00m;
            }

            // Khoi Tuan tu: tra ve thanh tien sau giam gia
            return subTotal * (1m - discountRate);
        }

        static void Main()
        {
            Console.WriteLine($"Khach thuong (1,500,000): {CalcVipBill(500000m, 3, false):N0} VND");
            Console.WriteLine($"Khach VIP    (1,500,000): {CalcVipBill(500000m, 3, true):N0} VND");
            Console.WriteLine($"Don lon >=2M (2,400,000): {CalcVipBill(800000m, 3, false):N0} VND");
        }
    }
}""",
        "BaiThucHanh2_1_VipBill.cs",
    )
    add_output_block(
        doc,
        """Khach thuong (1,500,000): 1,500,000 VND
Khach VIP    (1,500,000): 1,350,000 VND
Don lon >=2M (2,400,000): 2,160,000 VND""",
    )

    # 2.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 2.2: Cơ Chế Đoản Mạch (&& / ||) & Toán Tử Điều Kiện 3 Ngôi (? :)")
    add_p(
        doc,
        "Mục tiêu: Chứng minh cách đặt (count > 0 && ...) tận dụng Short-Circuit Evaluation để chặn lỗi DivideByZeroException và dùng '? :' sạch đẹp bên trong String Interpolation.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai2_2
{
    class ShortCircuitAndTernaryDemo
    {
        static void CheckAverageSafe(int totalScore, int count)
        {
            // Nho Doan mach (&&): neu count == 0, C# DUNG NGAY o ve trai, khong bao gio chia cho 0!
            if (count > 0 && (double)totalScore / count >= 5.0)
            {
                Console.WriteLine($"Trung binh = {(double)totalScore / count:F2} -> Dat!");
            }
            else
            {
                // Toan tu 3 ngoi ?: trong 1 dong gon gang
                Console.WriteLine(count <= 0 ? "Khong co du lieu chia (tranh loi chia 0)!" : "Chua dat!");
            }
        }

        static void Main()
        {
            CheckAverageSafe(100, 0);
            CheckAverageSafe(36, 5);
        }
    }
}""",
        "BaiThucHanh2_2_ShortCircuitTernary.cs",
    )
    add_output_block(
        doc,
        """Khong co du lieu chia (tranh loi chia 0)!
Trung binh = 7.20 -> Dat!""",
    )

    # Chuỗi 5 bài thực hành Phần II
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần II (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 2.3 [Mức Dễ — ★☆☆]: Kiểm Tra Tuổi Lái Xe / Bầu Cử & Tính Số Năm Còn Thiếu")
    add_p(
        doc,
        "Đề bài: Viết hàm static void CheckVotingAge(int age):\n"
        "• Nếu age < 0 -> in thông báo lỗi tuổi không hợp lệ.\n"
        "• Nếu age >= 18 -> in \"Du 18 tuoi: Co quyen bau cu va thi bang lai A1!\".\n"
        "• Ngược lại -> tính missing = 18 - age và in $\"Chua du tuoi (con thieu {missing} nam nua!).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.4 [Mức Dễ — ★☆☆]: Tính Lương Làm Thêm Giờ (Overtime 1.5x) Với decimal")
    add_p(
        doc,
        "Đề bài: Viết hàm static decimal CalcWeeklySalary(double hours, decimal hourlyRate):\n"
        "• Nếu hours <= 40: lương = (decimal)hours * hourlyRate.\n"
        "• Nếu hours > 40: 40 giờ đầu tính 100%, phần giờ vượt trên 40 tính nhân hệ số 1.5m (Overtime).\n"
        "Test với hours = 38, rate = 50,000đ -> 1,900,000đ; và hours = 45, rate = 50,000đ -> 2,375,000đ.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.5 [Mức Dễ — ★☆☆]: Thực Hành Toán Tử 3 Ngôi (? :) Trong Chuỗi Nội Suy $\"...\"")
    add_p(
        doc,
        "Đề bài: Không dùng từ khóa if, hãy chỉ dùng toán tử 3 ngôi (? :) để viết:\n"
        "1. Hàm static int MyAbs(int n) => ... trả về trị tuyệt đối của n.\n"
        "2. Hàm static int MaxTwo(int a, int b) => ... trả về số lớn hơn giữa a và b.\n"
        "3. In một câu kết quả chuẩn ngữ pháp số ít/nhiều tiếng Anh: $\"Ban co {files} {(files <= 1 ? \"file\" : \"files\")}\" (nhớ bọc ngoặc tròn quanh ? :). Test với files = 1 và files = 5.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.6 [Mức Trung Bình — ★★☆]: Bảo Vệ Đầu Vào Với Đoản Mạch && / || (Null & Chia Cho 0)")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm bắt buộc dùng cơ chế Đoản mạch để không bao giờ bị Exception:\n"
        "1. static bool IsValidPinCode(string pin): Trả về true chỉ khi pin khác null (pin != null), có đúng 6 ký tự (pin.Length == 6) VÀ ký tự đầu tiên khác '0' (pin[0] != '0'). "
        "(Lưu ý: nếu đảo pin.Length == 6 ra trước pin != null sẽ crash ngay khi truyền null!).\n"
        "2. static bool IsRatioAbove(int a, int b, double threshold): Trả về true nếu b != 0 && ((double)a / b >= threshold). Test với (null), (\"123456\"), (\"012345\") và IsRatioAbove(10, 0, 2.0).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.7 [Mức Khó — ★★★]: Mô Phỏng Rút Tiền ATM An Toàn Đa Điều Kiện (ref + out + decimal)")
    add_p(
        doc,
        "Đề bài: Thiết kế hàm static bool WithdrawATM(ref decimal balance, decimal amount, out string message) với quy định ngân hàng thực tế:\n"
        "• Quy tắc 1: Số tiền rút phải > 0 và chia hết cho 50,000đ (amount <= 0 || amount % 50000m != 0).\n"
        "• Quy tắc 2: Sau khi rút phải còn lại tối thiểu 50,000đ duy trì tài khoản (tức balance - amount < 50000m là từ chối!).\n"
        "• Quy tắc 3: Hạn mức rút tối đa 1 lần là 5,000,000đ.\n"
        "Nếu vi phạm bất kỳ quy tắc nào -> không sửa balance, gán rõ lý do vào message và return false. Hợp lệ -> trừ tiền từ balance, báo số dư mới và return true.",
        "Segoe UI", 9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "Số dư ban đầu", "Số tiền rút", "Return", "Kết quả & Số dư sau giao dịch"],
        [
            ["TC 01", "2,000,000", "125,000", "false", "Từ chối: Không chia hết cho 50,000đ (Số dư vẫn 2,000,000)"],
            ["TC 02", "2,000,000", "1,980,000 / 1,950,000", "false", "Từ chối: Phải giữ số dư tối thiểu 50,000đ"],
            ["TC 03", "10,000,000", "6,000,000", "false", "Từ chối: Vượt hạn mức 5,000,000đ/lần"],
            ["TC 04", "2,000,000", "1,500,000", "true", "Thành công! Số dư mới: 500,000đ"],
        ],
        [0.85, 1.25, 1.45, 0.75, 2.70],
    )


def _add_part_3(doc):
    """PHẦN III: CẤU TRÚC BẬC THANG IF...ELSE IF, NESTED IF, GUARD CLAUSES & PHÒNG TRÁNH DANGLING-ELSE."""
    add_heading_1(doc, "PHẦN III: CẤU TRÚC BẬC THANG, NESTED IF, GUARD CLAUSES & DANGLING-ELSE")

    add_p(
        doc,
        "Khi bài toán có từ 3 ngã rẽ loại trừ lẫn nhau trở lên (ví dụ xếp loại A/B/C/D/F hoặc tính thuế bậc thang), C# cung cấp cấu trúc bậc thang if...else if...else (Deitel Mục 5.6.1): "
        "kiểm tra lần lượt từ trên xuống, gặp điều kiện ĐÚNG đầu tiên sẽ thực thi và thoát ngay khỏi toàn bộ chuỗi. "
        "Đối với điều kiện phụ thuộc nhiều tầng, ta có thể dùng Nested if (if lồng nhau), hoặc ưu tiên kỹ thuật làm phẳng hàm hiện đại Guard Clauses (Early Return) để chặn lỗi ngay ở đầu hàm.",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "1. Bẫy Dangling-else (Mục 5.6.2): Khi thiếu {}, từ khóa else luôn tự động bám vào lệnh if GẦN NHẤT phía trên chưa có else, mặc kệ bạn thụt lề thế nào!\n"
        "2. Bẫy sai thứ tự miền điều kiện ('Nuốt nhánh'): Với chuỗi >= (lớn hơn hoặc bằng), BẮT BUỘC xếp từ giá trị LỚN nhất xuống NHỎ nhất (>= 9.0 -> >= 8.0 -> >= 6.5 -> >= 5.0). Nếu viết >= 5.0 trước sẽ nuốt chửng mọi điểm 9.0, 10.0!\n"
        "3. Bẫy so sánh bằng trên số thực double: Trong chuẩn IEEE 754, phép tính 0.1 + 0.2 cho 0.30000000000000004 nên (0.1 + 0.2 == 0.3) trả về False! Luôn so sánh theo ngưỡng sai số Math.Abs(a - b) < 1e-6 (hoặc 1e-4), hoặc dùng decimal cho tiền tệ.",
        "3 BẪY LOGIC KINH ĐIỂN TRONG CẤU TRÚC RẼ NHÁNH ĐA NHÁNH",
        "warning",
    )

    # 3.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 3.1: Làm Phẳng 'Tháp Nghiêng Nested If' Bằng Guard Clauses (Early Return)")
    add_p(
        doc,
        "Mục tiêu: Tái cấu trúc bài toán Xét Điều Kiện Dự Thi Cuối Kỳ (kiểm tra Học phí -> Chuyên cần >= 80% -> Điểm giữa kỳ >= 3.0) từ dạng lồng 3 tầng khó đọc thành hàm phẳng mượt mà.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai3_1
{
    class GuardClausesDemo
    {
        // Ky thuat Guard Clauses: Chan tung loi sai va thoat som (return ngay), khong long else sau!
        static string RegisterExamGuard(bool hasFee, int attendPercent, double midScore)
        {
            if (!hasFee)
                return "Tu choi: Chua hoan thanh hoc phi";

            if (attendPercent < 80)
                return $"Tu choi: Chuyen can {attendPercent}% < 80%";

            if (midScore < 3.0)
                return $"Tu choi: Diem giua ky {midScore:F1} < 3.0";

            // Nhanh chinh (Happy Path) nam phang o cuoi ham, cuc ky de doc!
            return "Chap thuan: Du dieu kien du thi!";
        }

        static void Main()
        {
            Console.WriteLine(RegisterExamGuard(true, 75, 8.5));
            Console.WriteLine(RegisterExamGuard(true, 92, 7.8));
        }
    }
}""",
        "BaiThucHanh3_1_GuardClauses.cs",
    )
    add_output_block(
        doc,
        """Tu choi: Chuyen can 75% < 80%
Chap thuan: Du dieu kien du thi!""",
    )

    # 3.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 3.2: Giải Cứu Bẫy So Sánh Số Thực double & Sửa Lỗi Dangling-else")
    add_p(
        doc,
        "Mục tiêu: Minh họa sự sai lệch của biểu thức (0.1 + 0.2 == 0.3) trên máy tính nhị phân và cách khắc phục chuẩn mực bằng sai số EPSILON kết hợp khối ngoặc nhọn {} chống Dangling-else.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai3_2
{
    class DoubleEpsilonAndDanglingFix
    {
        static void DoubleCompareFix()
        {
            double s = 0.1 + 0.2;
            bool exactCmp = (s == 0.3);             // False! (Do 0.30000000000000004)
            bool epsCmp = Math.Abs(s - 0.3) < 1e-9; // True! (So sanh theo sai so cho phep)
            Console.WriteLine($"0.1 + 0.2 = {s:R}");
            Console.WriteLine($"So sanh == : {exactCmp} | So sanh EPS : {epsCmp}");
        }

        // Sua Dangling-else: dong kin if ben trong bang cap ngoac {}
        static string CheckNumberCategory(int x, int y)
        {
            if (x > 5)
            {
                if (y > 5)
                {
                    return "Ca x va y deu lon hon 5";
                }
            }
            else
            {
                return "x nho hon hoac bang 5 (khong bi dinh else nham!)";
            }
            return "x > 5 nhung y <= 5";
        }

        static void Main()
        {
            DoubleCompareFix();
            Console.WriteLine(CheckNumberCategory(3, 10));
        }
    }
}""",
        "BaiThucHanh3_2_DoubleAndDangling.cs",
    )
    add_output_block(
        doc,
        """0.1 + 0.2 = 0.30000000000000004
So sanh == : False | So sanh EPS : True
x nho hon hoac bang 5 (khong bi dinh else nham!)""",
    )

    # Chuỗi 5 bài thực hành Phần III
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần III (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 3.3 [Mức Dễ — ★☆☆]: Phân Loại Thời Tiết Theo Nhiệt Độ (if...else if Đúng Thứ Tự)")
    add_p(
        doc,
        "Đề bài: Viết hàm static string ClassifyTemperature(double tempC) phân loại cảm giác thời tiết:\n"
        "• tempC >= 37 -> \"Nang nong gay gat\" | >= 28 -> \"Nong am\" | >= 20 -> \"Mat me ly tuong\" | >= 12 -> \"Se lanh\" | < 12 -> \"Ret dam / Lanh gia\".\n"
        "Hãy thử đổi ngược thứ tự lên trước rồi chạy kiểm tra tại sao nó sai, sau đó viết lại đúng thứ tự giảm dần.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.4 [Mức Dễ — ★☆☆]: Thực Hành Săn & Sửa Lỗi Đoạn Mã Bị Nuốt Nhánh + Dangling-else")
    add_p(
        doc,
        "Đề bài: Chép đoạn mã lỗi sau vào Program.cs, dự đoán bằng tay giá trị trả về của CheckSpeed(30) và CheckSpeed(95), rồi sửa lại toàn bộ cho đúng đặc tả:\n"
        "  if (speed < 0); return \"Loi am\";\n"
        "  if (speed > 40) if (speed <= 60) return \"Binh thuong\"; else return \"Di cham <= 40\";\n"
        "  if (speed >= 65) return \"Vuot nhe\"; else if (speed >= 80) return \"Phat nguoi!\";",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.5 [Mức Dễ — ★☆☆]: Làm Phẳng Nested If Bằng Guard Clauses Cho Hệ Thống Xếp Học Bổng")
    add_p(
        doc,
        "Đề bài: Viết lại hàm static string EvaluateScholarship(double gpa, int drl, bool noRetake) sử dụng Guard Clauses:\n"
        "• Điều kiện nhận Học bổng: (1) Không rớt môn nào (noRetake == true); (2) gpa >= 8.0 (nằm trong [0..10]); (3) Điểm rèn luyện drl >= 80 (nằm trong [0..100]).\n"
        "• Phải chặn dữ liệu ngoài biên trước tiên, rồi thông báo cụ thể lý do bị loại ở bước nào trước khi kết luận \"Dat Hoc Bong!\".",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.6 [Mức Trung Bình — ★★☆]: Đánh Giá Chỉ Số Khối Cơ Thể BMI Chuẩn WHO")
    add_p(
        doc,
        "Đề bài: Xây dựng hàm static string ClassifyBMI(double weightKg, double heightM) sử dụng công thức BMI = weightKg / (heightM * heightM):\n"
        "• Kiểm tra Guard Clause: Nếu weightKg <= 0 hoặc heightM <= 0 -> báo lỗi đầu vào không hợp lệ.\n"
        "• Bậc thang phân loại WHO: BMI < 18.5 (\"Gay - Thieu can\"), < 25.0 (\"Binh thuong\"), < 30.0 (\"Thua can\"), >= 30.0 (\"Beo phi\").",
        "Segoe UI", 9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "Cân nặng (kg) / Chiều cao (m)", "Chỉ số BMI", "Phân loại WHO mong đợi"],
        [
            ["TC 01", "50 kg / 1.72 m", "16.90", "Gay - Thieu can (< 18.5)"],
            ["TC 02", "62 kg / 1.70 m", "21.45", "Binh thuong (18.5 <= BMI < 25.0)"],
            ["TC 03", "72.25 kg / 1.70 m", "25.00 (Biên!)", "Thua can (>= 25.0 và < 30.0)"],
            ["TC 04", "95 kg / 1.70 m", "32.87", "Beo phi (>= 30.0)"],
            ["TC 05", "60 kg / 0 m", "N/A", "Bao loi dau vao (Guard Clause chia 0)"],
        ],
        [0.85, 1.85, 1.35, 2.95],
    )

    add_heading_3(doc, "Bài 3.7 [Mức Khó — ★★★]: Kiểm Tra 3 Cạnh Tam Giác & Phân Loại Đầy Đủ (double + EPS = 1e-4)")
    add_p(
        doc,
        "Đề bài: Viết hàm static string ClassifyTriangle(double a, double b, double c) theo đúng thứ tự bao hàm toán học:\n"
        "1. Bất đẳng thức tam giác: Nếu a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a -> \"Khong phai tam giac\".\n"
        "2. Đặt hàm phụ static bool Eq(double x, double y) => Math.Abs(x - y) < 1e-4; để kiểm tra tam giác Đều (Eq(a,b) && Eq(b,c)), Cân (2 cạnh bằng nhau) và Vuông (Pytago a^2 + b^2 ≈ c^2 hoặc hoán vị).\n"
        "3. BẮT BUỘC đặt Đều trước Cân, và kiểm tra kết hợp Vuông Cân trước Vuông / Cân đơn thuần! Kiểm chứng (1, 2, 3), (5, 5, 5), (3, 4, 5), (5, 5, 8), (1, 1, 1.414214) -> \"Tam giac Vuong Can\", và (4, 6, 7).",
        "Segoe UI", 9.7,
    )


def _add_part_4(doc):
    """PHẦN IV: ÁNH XẠ 1-1 MÃ GIẢ SANG C# & KỸ THUẬT KIỂM THỬ BIÊN (BOUNDARY VALUE TESTING)."""
    add_heading_1(doc, "PHẦN IV: CHUYỂN HÓA MÃ GIẢ SANG C# & KỸ THUẬT KIỂM THỬ BIÊN")

    add_p(
        doc,
        "Theo Câu 5 Ngân hàng Đề thi CLO3 Đề cương, sinh viên phải thành thạo chuyển đổi một đoạn Mã giả cho trước thành chương trình C# hoàn chỉnh, đồng thời tự thiết kế Bộ Test Cases Kiểm thử Giá trị Biên (Boundary Value Testing — CLO5) để bảo đảm không sót lỗi ngay tại điểm gãy (ví dụ: 0, 5, 10, 18 triệu trong thuế; 50, 100, 200 kWh trong giá điện).",
        "Segoe UI", 10.0,
    )

    add_table_custom(
        doc,
        ["Thành phần trong Mã giả", "Ánh xạ chuẩn sang C# (.NET 8)", "Lưu ý chống sai lệch khi chuyển đổi"],
        [
            ["Nhap so nguyen n / thuc x", "int.TryParse / double.TryParse + out", "Không dùng int.Parse trần nếu bài yêu cầu an toàn khi nhập chữ."],
            ["NEU (cond) THI ... KET THUC NEU", "if (cond) { ... }", "Luôn bao khối lệnh bằng cặp ngoặc nhọn {}."],
            ["NGUOC LAI NEU (cond2) THI", "else if (cond2) { ... }", "Giữ đúng thứ tự miền giá trị của mã giả."],
            ["NGUOC LAI ... KET THUC NEU", "else { ... }", "Đón trọn các trường hợp còn lại."],
            ["Gan a <- b / Xuat \"...\"", "a = b; / Console.WriteLine(...);", "Dùng kiểu decimal (hậu tố m) cho bài toán tiền tệ, thuế, hóa đơn."],
        ],
        [2.05, 2.25, 2.70],
    )

    # 4.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 4.1: Hệ Thống Tính Thuế Thu Nhập Cá Nhân Lũy Tiến 4 Bậc (Case Study 1)")
    add_p(
        doc,
        "Mục tiêu: Chuyển hóa trọn vẹn Mã giả bài toán Thuế Lũy Tiến từng phần (<=5M: 5%; 5..10M: 10%; 10..18M: 15%; >18M: 20%) sang C# dùng kiểu decimal và lập bảng 7 Test Cases biên kiểm chứng.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai4_1
{
    class ProgressiveTaxCaseStudy
    {
        // Tinh thue thu nhap luy tien tung phan (don vi: trieu VND)
        static decimal CalculateProgressiveTax(decimal incomeM)
        {
            if (incomeM < 0m) return -1m; // Guard bao loi thu nhap am

            if (incomeM <= 5m)
                return incomeM * 0.05m;
            else if (incomeM <= 10m)
                return 0.25m + (incomeM - 5m) * 0.10m;
            else if (incomeM <= 18m)
                return 0.75m + (incomeM - 10m) * 0.15m;
            else
                return 1.95m + (incomeM - 18m) * 0.20m;
        }

        static void Main()
        {
            foreach (decimal x in new[] { -1m, 0m, 5m, 10m, 12m, 18m, 25m })
            {
                Console.WriteLine($"Thu nhap {x,4}M -> Thue = {CalculateProgressiveTax(x):F3}M");
            }
        }
    }
}""",
        "BaiThucHanh4_1_ProgressiveTax.cs",
    )
    add_output_block(
        doc,
        """Thu nhap   -1M -> Thue = -1.000M
Thu nhap    0M -> Thue = 0.000M
Thu nhap    5M -> Thue = 0.250M
Thu nhap   10M -> Thue = 0.750M
Thu nhap   12M -> Thue = 1.050M
Thu nhap   18M -> Thue = 1.950M
Thu nhap   25M -> Thue = 3.350M""",
    )
    add_table_custom(
        doc,
        ["Test Case", "Đầu vào (incomeM)", "Thuế kỳ vọng", "Mục tiêu kiểm thử Giá trị Biên"],
        [
            ["TC 01", "-1 (Âm)", "-1.000M (Lỗi)", "Guard Clause chặn thu nhập âm"],
            ["TC 02", "0 (Biên dưới)", "0.000M", "Biên 0 của Bậc 1 (5% x 0 = 0)"],
            ["TC 03", "5 (Điểm gãy 5M)", "0.250M", "Kiểm tra chính xác ranh giới <= 5 vs > 5"],
            ["TC 04", "10 (Điểm gãy 10M)", "0.750M", "0.25 + 5 x 0.10 = 0.750M (khớp Bậc 2–3)"],
            ["TC 05", "12 (Giữa Bậc 3)", "1.050M", "0.75 + 2 x 0.15 = 1.050M (nhiều SV tính nhầm 12 x 15% = 1.8M!)"],
            ["TC 06", "18 (Điểm gãy 18M)", "1.950M", "0.75 + 8 x 0.15 = 1.950M (khớp Bậc 3–4)"],
            ["TC 07", "25 (Vượt Bậc 4)", "3.350M", "1.95 + 7 x 0.20 = 3.350M"],
        ],
        [0.85, 1.35, 1.15, 3.65],
    )

    # 4.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 4.2: Hệ Thống Tính Tiền Điện Sinh Hoạt 4 Bậc (Lũy Tiến Theo kWh)")
    add_p(
        doc,
        "Mục tiêu: Luyện thêm bài toán tính lũy tiến kinh điển dùng int kWh: Bậc 1 (0–50 kWh: 1,800đ); Bậc 2 (51–100: 2,000đ); Bậc 3 (101–200: 2,500đ); Bậc 4 (>200: 3,000đ).",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi08_Bai4_2
{
    class ElectricityBillDemo
    {
        static decimal CalcElectricityBill(int kwh)
        {
            if (kwh < 0) return -1m;
            if (kwh <= 50)
                return kwh * 1800m;
            else if (kwh <= 100)
                return 50 * 1800m + (kwh - 50) * 2000m;
            else if (kwh <= 200)
                return 50 * 1800m + 50 * 2000m + (kwh - 100) * 2500m;
            else
                return 50 * 1800m + 50 * 2000m + 100 * 2500m + (kwh - 200) * 3000m;
        }

        static void Main()
        {
            foreach (int k in new[] { 40, 80, 150, 250 })
                Console.WriteLine($"Tieu thu {k,3} kWh -> Tien dien = {CalcElectricityBill(k):N0} VND");
        }
    }
}""",
        "BaiThucHanh4_2_ElectricityBill.cs",
    )
    add_output_block(
        doc,
        """Tieu thu  40 kWh -> Tien dien = 72,000 VND
Tieu thu  80 kWh -> Tien dien = 150,000 VND
Tieu thu 150 kWh -> Tien dien = 315,000 VND
Tieu thu 250 kWh -> Tien dien = 590,000 VND""",
    )

    # Chuỗi 5 bài thực hành Phần IV
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần IV (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 4.3 [Mức Dễ — ★☆☆]: Chuyển Mã Giả Tính Cước Taxi Lũy Tiến Sang C#")
    add_p(
        doc,
        "Đề bài: Cho mã giả tính tiền cước Taxi theo số km di chuyển km (double km > 0):\n"
        "• Nếu km <= 1.0: Cước = 15,000đ (giá mở cửa cố định).\n"
        "• Nếu 1.0 < km <= 10.0: Cước = 15,000 + (km - 1.0) * 12,000.\n"
        "• Nếu km > 10.0: Cước = 15,000 + 9 * 12,000 + (km - 10.0) * 10,000.\n"
        "Hãy chuyển thành hàm static decimal CalcTaxiFare(double km) và kiểm chứng km = 0.8 (15,000đ), km = 5.0 (63,000đ), km = 15.0 (173,000đ).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 4.4 [Mức Dễ — ★☆☆]: Viết Bộ Kiểm Thử Tự Động (Assert Helper) Cho Hàm Xếp Loại Học Lực")
    add_p(
        doc,
        "Đề bài: Viết hàm static string ClassifyGrade(double gpa) (A+: >=9.0, A: >=8.0, B: >=6.5, C: >=5.0, F: <5.0) và viết thêm một hàm test tự động:\n"
        "  static void AssertTest(string tcName, double gpa, string expected)\n"
        "So sánh kết quả trả về với expected bằng if...else rồi in [PASS] hoặc [FAIL] cho tối thiểu 6 điểm biên (-0.5, 0.0, 4.99, 5.0, 8.0, 9.0, 10.5).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 4.5 [Mức Dễ — ★☆☆]: Hệ Thống Phạt Trả Sách Thư Viện Quá Hạn Từ Mã Giả")
    add_p(
        doc,
        "Đề bài: Cài đặt từ mã giả hàm static string CalcLibraryFine(int lateDays, out decimal fine):\n"
        "• lateDays < 0 -> báo lỗi, fine = 0; lateDays == 0 -> \"Tra dung han\", fine = 0.\n"
        "• 1..5 ngày -> 2,000đ/ngày; 6..14 ngày -> 5 ngày đầu x 2,000đ + phần vượt x 5,000đ/ngày; >= 15 ngày -> như trên cộng phạt khóa thẻ 50,000đ.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 4.6 [Mức Trung Bình — ★★☆]: Hệ Thống Phí Gửi Xe Thông Minh (Nested Conditions + Vé Tháng)")
    add_p(
        doc,
        "Đề bài: Thiết kế Flowchart + Mã giả + Hàm C# static decimal CalcParkingFee(int vehicleType, bool isOvernight, bool hasMonthlyPass):\n"
        "• vehicleType == 1 (Xe máy): 5,000đ/lượt ban ngày; nếu gửi qua đêm (isOvernight) cộng thêm 15,000đ.\n"
        "• vehicleType == 2 (Ô tô): 20,000đ/lượt ban ngày; nếu gửi qua đêm cộng thêm 50,000đ.\n"
        "• Nếu có thẻ tháng (hasMonthlyPass == true) được giảm 50% tổng phí (hoặc miễn phí ban ngày — chỉ tính phụ phí qua đêm nếu có).\n"
        "• Nếu vehicleType khác 1 và 2 -> trả về -1m báo sai loại xe.",
        "Segoe UI", 9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "Loại xe", "Qua đêm?", "Thẻ tháng?", "Phí kỳ vọng (VND)"],
        [
            ["TC 01", "1 (Xe máy)", "Không", "Không", "5,000 đ"],
            ["TC 02", "1 (Xe máy)", "Có", "Không", "20,000 đ"],
            ["TC 03", "2 (Ô tô)", "Có", "Không", "70,000 đ"],
            ["TC 04", "2 (Ô tô)", "Có", "Có (Giảm 50%)", "35,000 đ"],
            ["TC 05", "9 (Không hợp lệ)", "Không", "Không", "-1 (Báo lỗi loại xe)"],
        ],
        [0.85, 1.45, 1.15, 1.45, 2.10],
    )

    add_heading_3(doc, "Bài 4.7 [Mức Khó — ★★★]: Mô Hình Đánh Giá Rủi Ro Tín Dụng Ngân Hàng (AssessCreditRisk)")
    add_p(
        doc,
        "Đề bài: Xây dựng hàm static string AssessCreditRisk(int age, decimal monthlyIncome, double dtiRatio, bool hasBadDebt):\n"
        "• Guard Clauses: Từ chối ngay nếu tuổi < 18 hoặc > 70; hoặc đang có nợ xấu (hasBadDebt == true -> \"TU CHOI: Co no xau\"); hoặc income < 5,000,000đ; hoặc tỷ lệ nợ/thu nhập dtiRatio > 0.6.\n"
        "• Nếu qua hết Guard Clauses, phân hạng rủi ro theo bậc thang: nếu income >= 25,000,000đ && dtiRatio <= 0.25 -> \"HANG A (Rui ro Thap - Lai suat 7%/nam)\"; "
        "nếu income >= 12,000,000đ && dtiRatio <= 0.40 -> \"HANG B (Rui ro Trung binh - Lai suat 9%/nam)\"; ngược lại -> \"HANG C (Can xet duyet bo sung)\".",
        "Segoe UI", 9.7,
    )


def _add_part_5_and_6(doc):
    """PHẦN V: BÀI TẬP THỰC HÀNH TỔNG HỢP BUỔI 08 & PHẦN VI: TRA CỨU LỖI / NỘP BÀI."""
    add_heading_1(doc, "PHẦN V: BÀI TẬP THỰC HÀNH TỔNG HỢP CỦA BUỔI 08")

    add_p(
        doc,
        "Phần tổng hợp cuối buổi kết nối toàn diện Lưu đồ thuật toán, Mã giả Top-Down, Khối lệnh {}, Đoản mạch, Guard Clauses và Kiểm thử Biên qua chuỗi bài từ phản xạ nhanh -> Mini-Lab trọng tâm IsValidDate (Slide 38–42) -> Đồ án Mini Capstone & Ôn thi cuối kỳ CLO3/CLO2/CLO5.",
        "Segoe UI", 10.0,
    )

    # Nhóm A: Khởi động nhanh
    add_heading_2(doc, "1. Nhóm A — Khởi Động Nhanh [Mức Dễ — ★☆☆]: 3 Bài Luyện Phản Xạ Cấu Trúc Điều Khiển")
    add_p(
        doc,
        "• Bài 5.1A (Truy vết Dangling-else & Lệnh rỗng — Tự luận nhanh): Dự đoán kết quả in ra của đoạn mã:\n"
        "   int a = 4, b = 10; if (a > 6) if (b > 5) Console.Write(\"A\"); else Console.Write(\"B\"); if (a > 10); Console.Write(\"C\");\n"
        "   (Đáp án: Chỉ in \"C\"! Vì else gắn nhầm vào (b > 5) nên khi a <= 6 không chạy nhánh else; còn dấu ';' sau if (a > 10); khiến Console.Write(\"C\") chạy bất chấp).\n\n"
        "• Bài 5.1B (Sửa lỗi nuốt nhánh & biên số thực): Tạo file sửa lại đoạn xếp loại sai thứ tự if (s >= 5) ... else if (s >= 8) ... và phép so sánh (0.1 + 0.2 == 0.3) để test chạy đạt 100%.\n\n"
        "• Bài 5.1C (Ánh xạ 1-1 Mã giả sang Toán tử 3 ngôi): Chuyển mã giả kiểm tra số dương/âm/0 và tính phí ship 0đ nếu đơn >= 500k thành 2 hàm Clean Code ngắn gọn.",
        "Segoe UI", 9.6,
    )

    # Nhóm B: Mini-Lab Trọng Tâm (Bám sát Slide 38–42)
    add_heading_2(doc, "2. Nhóm B — Thực Hành Trọng Tâm [Mức Trung Bình — ★★☆]: Mini-Lab Kiểm Tra Ngày Hợp Lệ (IsValidDate)")
    add_p(
        doc,
        "Đề bài (Bài 5.2 — Bám sát Slide 38–42): Vẽ phác thảo Flowchart cho hàm đếm số ngày trong tháng, sau đó viết chương trình Console (.NET 8) tách bắt buộc 3 hàm static theo kiến trúc Boss–Worker:\n"
        "1. static bool IsLeapYear(int year): Trả về true nếu (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0).\n"
        "2. static int GetDaysInMonth(int month, int year): Trả về 0 nếu tháng ngoài [1..12]; tháng 2 dùng toán tử 3 ngôi (IsLeapYear(year) ? 29 : 28); tháng 4, 6, 9, 11 trả 30; các tháng còn lại trả 31.\n"
        "3. static bool IsValidDate(int day, int month, int year): Dùng Guard Clauses chặn year < 1 || month < 1 || month > 12 || day < 1 trước, rồi trả về day <= GetDaysInMonth(month, year).\n"
        "• Trong Main(): Dùng int.TryParse nhập an toàn 3 số nguyên, gọi IsValidDate(d, m, y) và in định dạng 2 chữ số {d:D2}/{m:D2}/{y} kèm nhãn (Nam nhuan / Nam thuong).",
        "Segoe UI", 9.7,
    )
    add_heading_3(doc, "Bảng 7 Test Cases Kiểm Thử Bắt Buộc Cho Mini-Lab 5.2 (Edge Cases):")
    add_table_custom(
        doc,
        ["Test Case", "Đầu vào (d / m / y)", "Output mong đợi", "Ý nghĩa kiểm thử biên (Boundary Check)"],
        [
            ["TC 01", "29 / 2 / 2024", "True (Nam nhuan)", "Kiểm tra năm nhuận thường (chia hết 4, không chia hết 100)"],
            ["TC 02", "29 / 2 / 1900", "False (Khong hop le)", "Bẫy thế kỷ kinh điển: 1900 chia hết 4 và 100 nhưng không chia hết 400!"],
            ["TC 03", "29 / 2 / 2000", "True (Nam nhuan)", "Năm thế kỷ chia hết 400 nên tháng 2 vẫn có 29 ngày"],
            ["TC 04", "31 / 4 / 2026", "False (Khong hop le)", "Kiểm tra chính xác nhóm tháng có tối đa 30 ngày (4, 6, 9, 11)"],
            ["TC 05", "0 / 5 / 2026", "False (Khong hop le)", "Kiểm tra Guard Clause chặn ngày biên dưới day < 1"],
            ["TC 06", "15 / 13 / 2026", "False (Khong hop le)", "Kiểm tra Guard Clause chặn tháng biên trên month > 12"],
            ["TC 07", "31 / 12 / 2026", "True (Nam thuong)", "Kiểm tra ngày cuối năm tháng 12 hợp lệ có 31 ngày"],
        ],
        [0.85, 1.35, 1.55, 3.25],
    )

    # Nhóm C: Đồ án Mini Capstone
    add_heading_2(doc, "3. Nhóm C — Đồ Án Mini Capstone [Mức Khó — ★★★]: Hệ Thống Xử Lý Nghiệp Vụ DecisionStudioApp")
    add_p(
        doc,
        "Đề bài (Bài 5.3): Xây dựng ứng dụng Console tổng hợp toàn bộ kỹ thuật Buổi 08 với Menu lặp lại có kiểm tra đầu vào an toàn bằng int.TryParse / double.TryParse / decimal.TryParse:\n"
        "• Chức năng 1 — Tính Thuế Thu Nhập Cá Nhân & Tiền Điện Lũy Tiến: Cho phép chọn loại hóa đơn, áp dụng kiểu decimal và in chi tiết từng bậc.\n"
        "• Chức năng 2 — Phân Tích & Phân Loại Tam Giác Chuẩn Kỹ Sư: Nhận 3 cạnh double, dùng Eq(x, y) sai số 1e-4 phân biệt rõ Đều, Vuông Cân, Vuông, Cân, Thường, Không hợp lệ.\n"
        "• Chức năng 3 — Kiểm Tra Lịch Hợp Lệ (IsValidDate): Tích hợp lại Mini-Lab 5.2 và chạy nút 'Auto-Test 7 Test Cases' tự động báo PASS/FAIL.\n"
        "• Chức năng 4 — Đánh Giá Rủi Ro Tín Dụng & Phí Gửi Xe: Kết hợp nhiều điều kiện logic && / || và Guard Clauses trả kết quả phân hạng tức thì.\n"
        "• Yêu cầu Thiết kế: Nộp kèm bản phác thảo Flowchart/Mã giả cho ít nhất 2 chức năng bên trong báo cáo ZIP!",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bảng Rubric Chấm Điểm Đồ Án Mini 5.3 (Thang Điểm 10):")
    add_table_custom(
        doc,
        ["Tiêu chí đánh giá", "Trọng số", "Yêu cầu đạt điểm tối đa"],
        [
            ["1. Lưu đồ Flowchart & Mã giả (CLO3)", "2.5 điểm", "Vẽ đúng 5 ký hiệu chuẩn Flowchart (đủ nhãn Đúng/Sai, không mũi tên cụt); Mã giả sạch sẽ ánh xạ 1-1 sang C#."],
            ["2. Cấu trúc if–else & Guard Clauses (CLO2)", "3.0 điểm", "Sắp đúng thứ tự bậc thang không nuốt nhánh; làm phẳng điều kiện bằng Guard Clauses; luôn dùng {} chống Dangling-else."],
            ["3. Kiểu dữ liệu & Kiểm thử Biên (CLO5)", "2.5 điểm", "Dùng decimal cho tiền tệ, EPSILON 1e-4 cho double, TryParse chống nhập chữ; đạt 100% các test biên (1900/2000, bậc lũy tiến)."],
            ["4. Tách hàm Boss–Worker & Clean Code", "2.0 điểm", "Hàm tính toán tách biệt hoàn toàn khỏi Console.WriteLine; đặt tên PascalCase/camelCase rõ nghĩa, thụt lề Allman 4 spaces."],
        ],
        [2.25, 1.0, 3.75],
    )

    # 5.4 Ngân hàng Đề thi & Trắc nghiệm
    add_heading_2(doc, "4. Bài Tập Về Nhà & Ôn Tập Ngân Hàng Đề Thi Đề Cương (CLO3 — 20% Điểm Thi, CLO2 & CLO5)")
    add_p(
        doc,
        "A. Năm câu hỏi Tự luận BẮT BUỘC chuẩn Ngân hàng Đề thi CLO3 Mục 8.2 (Thang chấm 2.0đ = 1.0đ Ý lý thuyết/nguyên lý + 1.0đ Vẽ/Mã giả/Code C#):\n"
        "• Câu 1 (CLO3): Sơ đồ khối (Flowchart) là gì? Hãy vẽ và nêu tên cùng chức năng của 5 ký hiệu cơ bản trong sơ đồ khối.\n"
        "• Câu 2 (CLO3): Hãy xây dựng sơ đồ khối biểu diễn thuật toán kiểm tra một số nguyên có phải là số chẵn hay không.\n"
        "• Câu 3 (CLO3): Viết mã giả cho thuật toán tìm số lớn nhất trong ba số nguyên a, b, c (nên dùng kỹ thuật lính canh max = a).\n"
        "• Câu 4 (CLO3): Cho bài toán: Nhập điểm trung bình của một học sinh và cho biết Đạt hay Chưa đạt (điểm >= 5 là Đạt). Hãy biểu diễn bằng sơ đồ khối VÀ viết mã giả.\n"
        "• Câu 5 (CLO3): Từ mã giả của bài toán cho trước (ví dụ xét dấu âm/dương/0 hoặc tính cước lũy tiến), hãy cài đặt thành chương trình C# hoàn chỉnh.\n"
        "• Câu bổ trợ (CLO5): Phân biệt lỗi cú pháp, lỗi runtime và lỗi logic; giải thích vai trò của kiểm thử với nhiều bộ dữ liệu biên.",
        "Segoe UI", 9.6,
    )

    add_heading_3(doc, "B. Bộ 6 Câu Trắc Nghiệm Nhanh Tự Kiểm Tra Kiến Thức Buổi 08:")
    add_table_custom(
        doc,
        ["Câu", "Nội dung câu hỏi & Phương án trả lời", "Đáp án & Giải thích nhanh"],
        [
            ["1", "Trong Lưu đồ thuật toán (Flowchart), ký hiệu Hình thoi dùng để biểu diễn thao tác nào?\nA) Bắt đầu/Kết thúc  B) Nhập/Xuất dữ liệu  C) Tính toán, phép gán  D) Kiểm tra điều kiện rẽ nhánh Đúng/Sai", "D: Hình thoi (Decision) luôn chứa biểu thức điều kiện và có 2 mũi tên gắn nhãn Đúng/True và Sai/False."],
            ["2", "Vì sao câu lệnh if (x > 5) if (y > 5) Console.Write(\"A\"); else Console.Write(\"B\"); in sai khi x = 3?\nA) Thiếu dấu ;  B) Bẫy Dangling-else làm else bám vào if (y > 5)  C) Sai kiểu biến  D) Lỗi chia 0", "B (Dangling-else): Thiếu {} khiến else luôn ghép với if gần nhất chưa có else ở phía trên."],
            ["3", "Đoạn code: int pin = 9; if (pin == 123); { Console.Write(\"OK\"); } sẽ in ra kết quả gì?\nA) Không in gì cả  B) Báo lỗi cú pháp  C) Vẫn in ra \"OK\" bất chấp pin sai  D) Crash lúc chạy", "C: Dấu ';' sau if (pin == 123); tạo thành Câu lệnh rỗng, khiến khối { Console.Write(\"OK\"); } đứng độc lập ngoài if."],
            ["4", "Trong thang bậc điểm: if (d >= 5.0) G=\"TB\"; else if (d >= 8.0) G=\"Gioi\"; nếu d = 9.5 thì G bằng bao nhiêu?\nA) \"Gioi\"  B) \"TB\"  C) Lỗi biên dịch  D) \"Gioi TB\"", "B (\"TB\"): Vì d >= 5.0 kiểm tra trước và đúng ngay tại bậc đầu, chuỗi else if thoát luôn mà không bao giờ tới >= 8.0."],
            ["5", "Cách viết nào ĐÚNG chuẩn C# (.NET) để bảo vệ phép chia khi count có thể bằng 0 bằng Đoản mạch?\nA) if (sum / count > 5 && count > 0)  B) if (count > 0 & sum / count > 5)  C) if (count > 0 && (double)sum / count > 5)  D) if (count = 0 || sum > 5)", "C: Đặt count > 0 bên trái toán tử đoản mạch && để C# dừng đánh giá vế phải khi count == 0."],
            ["6", "Tại sao kiểm tra ngày 29/02/1900 trả về False trong khi 29/02/2000 lại trả về True?\nA) 1900 chia hết 4 và 100 nhưng KHÔNG chia hết 400  B) C# không hỗ trợ năm nhỏ hơn 2000  C) 1900 là số lẻ  D) Lỗi toán tử %", "A: Theo lịch Dương lịch, năm tròn thế kỷ (chia hết 100) chỉ là năm nhuận nếu chia hết cho 400."],
        ],
        [0.45, 3.65, 2.9],
    )

    # PHẦN VI: TRA CỨU LỖI & NỘP BÀI
    add_heading_1(doc, "PHẦN VI: BẢNG TRA CỨU LỖI BUỔI 08 & QUY CHUẨN ĐÓNG GÓI NỘP BÀI")

    add_table_custom(
        doc,
        ["Lỗi / Hiện tượng C#", "Nguyên nhân bản chất trong Buổi 08", "Cách khắc phục chuẩn mực"],
        [
            ["Dấu ';' sau if (...);", "Đặt nhầm dấu chấm phẩy sau điều kiện biến thân if thành Câu lệnh rỗng.", "Xóa ngay dấu ';' sau ngoặc tròn if (...) và bọc thân lệnh bằng {}."],
            ["Dangling-else", "Thiếu ngoặc nhọn {} khi lồng if nên else bám nhầm vào if gần nhất.", "LUÔN dùng cặp ngoặc nhọn {} cho mọi nhánh if và else (Allman Style)."],
            ["Thụt lề giả (1 dòng)", "Viết 2 lệnh thụt đầu dòng dưới if không có {} -> lệnh thứ 2 luôn chạy.", "Bọc cả 2 lệnh trong khối { ... } bất kể số dòng."],
            ["Nuốt nhánh else if", "Xếp điều kiện rộng (vd >= 5.0) trước điều kiện hẹp (vd >= 8.0).", "Với >= luôn xếp từ LỚN xuống NHỎ; với < hoặc <= luôn xếp từ NHỎ lên LỚN."],
            ["CS0029 (int -> bool)", "Viết if (x = 5) hoặc if (1) giống C/C++ thay vì biểu thức boolean.", "Đổi sang phép so sánh if (x == 5) hoặc biến kiểu bool."],
            ["Gán nhầm bool (if (ok = true))", "Dùng 1 dấu = thay cho == trên biến bool khiến biến bị gán lại âm thầm.", "Viết gọn if (ok) hoặc if (!ok) — không bao giờ viết == true."],
            ["Sai số double (0.1+0.2 == 0.3)", "Biểu diễn nhị phân dấu phẩy động IEEE 754 có sai số nhỏ ở đuôi.", "So sánh bằng Math.Abs(a - b) < 1e-6 (hoặc 1e-4), dùng decimal cho tiền tệ."],
            ["CS0103 (Biến Block Scope)", "Khai báo biến bên trong khối if { int k = 1; } nhưng dùng bên ngoài {}.", "Khai báo biến ở phạm vi bên ngoài khối {} trước khi rẽ nhánh."],
            ["CS0173 (Toán tử 3 ngôi ?:)", "Hai vế sau '?' và ':' trả về 2 kiểu không tương thích (vd string và int).", "Bảo đảm cả biểu thức Đúng và Sai của '? :' cùng một kiểu dữ liệu."],
            ["Sai năm nhuận thế kỷ", "Chỉ kiểm tra year % 4 == 0 mà quên loại trừ bội 100 (1900) trừ bội 400 (2000).", "Áp dụng công thức chuẩn: (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)."],
        ],
        [1.45, 2.75, 2.80],
    )

    add_callout(
        doc,
        "Quy chuẩn đóng gói & nộp bài thực hành phòng Lab Buổi 08:\n"
        "1. Tạo thư mục theo cú pháp: [MSSV]_[HoVaTen]_LabBuoi08 (Ví dụ: 123456_NguyenVanA_LabBuoi08).\n"
        "2. Bao gồm đầy đủ ảnh/PDF Flowchart & Mã giả (bài 1.5, 1.6, 4.6, 5.2) cùng các Project mã nguồn (.cs/.csproj): Bai1_3_Den_1_7, Bai2_3_Den_2_7, Bai3_3_Den_3_7, Bai4_3_Den_4_7, Bai5_2_MiniLab_IsValidDate, Bai5_3_DecisionStudioApp.\n"
        "3. Xóa hai thư mục biên dịch bin/ và obj/ trước khi nén thành tệp .ZIP.\n"
        "4. Thực hành kiểm tra code bằng Tutor AI v7 (BaiTapCShape.pdf + canvas.txt) và nộp lên Canvas / E-Learning ĐH Đông Á trước khi bắt đầu Buổi 09 (Cấu trúc switch–case & Pattern Matching).",
        "QUY CHUẨN ĐÓNG GÓI & NỘP BÀI THỰC HÀNH BUỔI 08",
        "success",
    )


def build_document():
    """Assemble the complete Buổi 08 Word lab manual and save to Lab/."""
    doc = docx.Document()

    for s in doc.sections:
        s.top_margin = Inches(0.75)
        s.bottom_margin = Inches(0.75)
        s.left_margin = Inches(0.75)
        s.right_margin = Inches(0.75)
        configure_header_footer(
            s,
            "KỸ THUẬT LẬP TRÌNH C# (.NET 8) — TÀI LIỆU THỰC HÀNH BUỔI 08",
            "Khoa CNTT - Đại học Đông Á | Lớp IT26M Khóa 2026",
        )

    _add_cover_and_overview(doc)
    _add_part_1(doc)
    _add_part_2(doc)
    _add_part_3(doc)
    _add_part_4(doc)
    _add_part_5_and_6(doc)

    out_dir = os.path.join(os.getcwd(), "Lab")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-08.docx")
    doc.save(out_path)
    print(f"Successfully generated Word document at:\n{out_path}")
    return out_path


if __name__ == "__main__":
    docx_file = build_document()
    try:
        convert_docx_to_pdf(docx_file)
    except Exception as exc:
        print(f"PDF export skipped or failed: {exc}")
