# -*- coding: utf-8 -*-
"""
Word & PDF Lab Manual Generator for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-09.docx & .pdf

Session 09: Chapter 4 (Part 2) — Switch-Case Selection,
If-Else vs Switch Comparison (Mục 4.6) & C# Modern Pattern Matching (.NET 8)
Aligned with DevPlan_Buoi_09_CauTruc_Switch_Case_IT26M.md & Slide_Buoi_09 (45 slides).
"""

import os
import docx
from docx.shared import Inches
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
    """Cover header, roadmap callout, CLOs table, and 135-minute allocation."""
    add_p(
        doc,
        "KHOA CÔNG NGHỆ THÔNG TIN — ĐẠI HỌC ĐÔNG Á",
        "Segoe UI",
        10.5,
        bold=True,
        color_rgb=(30, 58, 138),
        space_before=4,
        space_after=4,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    add_p(
        doc,
        "TÀI LIỆU HƯỚNG DẪN THỰC HÀNH\nKỸ THUẬT LẬP TRÌNH C# (.NET 8)",
        "Segoe UI",
        20.0,
        bold=True,
        color_rgb=(15, 23, 42),
        space_before=4,
        space_after=6,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    add_p(
        doc,
        "BUỔI 09: CHƯƠNG 4 (PHẦN 2) — CẤU TRÚC SWITCH–CASE,\nSO SÁNH IF–ELSE VS SWITCH & PATTERN MATCHING (.NET 8)",
        "Segoe UI",
        12.0,
        bold=True,
        color_rgb=(37, 99, 235),
        space_before=2,
        space_after=6,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    add_p(
        doc,
        "Mã HP: IT26M (4 Tín chỉ) | Đề cương CNTT.2026.27: Chương 4 (Mục 4.5–4.6) | Deitel Ch. 6 (Mục 6.8–6.9)",
        "Segoe UI",
        9.4,
        italic=True,
        color_rgb=(100, 116, 139),
        space_before=0,
        space_after=10,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )

    add_callout(
        doc,
        "Ở Buổi 08, sinh viên đã làm chủ cấu trúc rẽ nhánh tổng quát if...else if, lưu đồ Flowchart và kỹ thuật làm phẳng Guard Clauses. "
        "Buổi 09 tiếp nối với cấu trúc rẽ nhánh đa hướng switch...case...break...default (Mục 4.5), Case Stacking trên giá trị rời rạc, "
        "cú pháp hiện đại của C# (.NET 8) gồm switch Expression (=>, _), Pattern Matching (or, >=, when), và Trọng tâm Thi Cử Mục 4.6: "
        "So sánh chuyên sâu If–Else If vs Switch–Case (Câu 1 Ngân hàng Đề thi CLO2).\n"
        "• Phạm vi kiến thức: Tiếp tục dùng hàm static tách biệt (Buổi 6–7), enum, TryParse & out; CHƯA dùng vòng lặp while/for (học ở Buổi 10). "
        "Các ứng dụng Menu-Driven trong Buổi 09 xử lý trọn vẹn 1 lượt chọn để sẵn sàng ghép vòng lặp do...while ở Buổi 10.",
        "LỘ TRÌNH THỰC HÀNH BUỔI 09: TỪ DỄ ĐẾN KHÓ (MỤC 4.5–4.6)",
        "info",
    )

    add_heading_3(doc, "1. Chuẩn Đầu Ra Buổi Thực Hành (CLOs Buổi 09)")
    clo_headers = ["Mã CLO", "Mục tiêu năng lực cần đạt sau 3 tiết Lab Buổi 09", "Trọng tâm đánh giá"]
    clo_rows = [
        [
            "CLO 9.1\n(CLO 1/2)",
            "Viết chính xác câu lệnh switch...case...break...default trên int, char, string, enum; nắm vững quy tắc No Implicit Fall-Through (CS0163), Case Stacking và mẹo chia nguyên score / 10.",
            "Phần I & Bài 1.3–1.7",
        ],
        [
            "CLO 9.2\n(CLO 2)",
            "Làm chủ cú pháp C# 8–12 (.NET 8): chuẩn hóa chuỗi .Trim().ToUpperInvariant(), switch Expression (=> / _), toán tử mẫu 'or', mẫu quan hệ (>=) và điều kiện phụ 'when'.",
            "Phần II & Bài 2.3–2.7",
        ],
        [
            "CLO 9.3\n(CLO 2 #1)",
            "Trình bày đầy đủ 6 tiêu chí so sánh If–Else If vs Switch–Case (Câu 1 Ngân hàng Đề thi CLO2 — 20% điểm thi), phân tích Jump Table O(1) và tránh 4 bẫy biên dịch CS0163/CS0152/CS0150/CS0128.",
            "Phần III & Bài 3.3–3.7",
        ],
        [
            "CLO 9.4\n(CLO 3/5)",
            "Thiết kế kiến trúc Menu-Driven 3 lớp (ShowMenu / TryReadChoice / Worker), tách hàm tránh switch lồng sâu, tính tiền tệ bằng decimal và đạt 6/6 Test Cases Mini-Lab Đồ Uống.",
            "Phần IV, V & Capstone",
        ],
    ]
    add_table_custom(doc, clo_headers, clo_rows, [0.95, 4.75, 1.30])

    doc.add_page_break()
    add_heading_3(doc, "2. Bảng Phân Bổ Thời Lượng 135 Phút (3 Tiết Phòng Lab)")
    timeline_headers = ["Tiết", "Thời lượng", "Nội dung trọng tâm & Hình thức tổ chức", "Bài tập hoàn thành"]
    timeline_rows = [
        [
            "Tiết 1",
            "45 phút",
            "Phần I & II: Cú pháp switch–case, CS0163, Case Stacking (GetDaysInMonth, score/10), char/string/enum & switch Expression (.NET 8).",
            "Bài mẫu 1.1–2.2;\nBài 1.3–2.7",
        ],
        [
            "Tiết 2",
            "45 phút",
            "Phần III & IV: Bảng 6 tiêu chí so sánh If vs Switch (CLO2 #1), Phòng Lab Săn 4 bẫy lỗi, Kiến trúc Menu-Driven & BOT GetTollFee.",
            "Bài mẫu 3.1–4.2;\nBài 3.3–4.7",
        ],
        [
            "Tiết 3",
            "45 phút",
            "Phần V & VI: Khởi động 5.1, Mini-Lab Quầy Order Đồ Uống IT26M (6 Test Cases), Mini Capstone FinanceAndServiceMenuApp & 6 MCQ ôn thi.",
            "Bài 5.1, 5.2 (6 TC),\n5.3 + Đề thi CLO2",
        ],
    ]
    add_table_custom(doc, timeline_headers, timeline_rows, [0.80, 0.90, 3.35, 1.95])


def _add_part_1(doc):
    """PHẦN I: CÚ PHÁP SWITCH–CASE, QUY TẮC BREAK (CS0163) & CASE STACKING — MỤC 4.5."""
    add_heading_1(doc, "PHẦN I: CÚ PHÁP SWITCH–CASE, QUY TẮC BREAK (CS0163) & CASE STACKING — MỤC 4.5")

    add_p(
        doc,
        "Câu lệnh switch trong C# là cấu trúc rẽ nhánh đa hướng (Multi-way Selection) chuyên dùng để đối chiếu giá trị của một Biểu thức kiểm soát "
        "(Controlling Expression) với danh sách các nhãn hằng số (Case Labels). Trong sơ đồ UML Activity (Deitel Fig. 6.10), mỗi nhãn case tương ứng "
        "một nhánh rẽ xuất phát từ nút điều kiện và tất cả đều hội tụ về điểm kết thúc sau khi hoàn tất câu lệnh break hoặc return.",
        "Segoe UI",
        10.0,
    )

    add_table_custom(
        doc,
        ["Thành phần switch", "Quy định cú pháp chuẩn C# (.NET 8)", "Bẫy lỗi hay gặp của người mới", "Ví dụ chuẩn mực"],
        [
            [
                "switch (expr)",
                "Biểu thức kiểm soát có thể thuộc kiểu hằng: int, char, string, enum, bool (C# 7+ mở rộng Pattern).",
                "Quên kiểm soát ngoại lệ đầu vào khiến giá trị rơi lọt ngoài dự kiến.",
                "switch (month) { ... }",
            ],
            [
                "case <hằng>:",
                "Nhãn sau case PHẢI là hằng số biên dịch (literal hoặc const), không được dùng biến thường.",
                "Lỗi CS0150: viết case minVal: khi minVal chỉ là biến int cục bộ.",
                "const int VIP = 1;\ncase VIP: ...",
            ],
            [
                "break; / return;",
                "BẮT BUỘC kết thúc mọi thân case có chứa ít nhất 1 câu lệnh (No Implicit Fall-Through).",
                "Lỗi CS0163: thiếu break cuối case như C/C++ -> C# chặn ngay lúc biên dịch!",
                "case 1:\n  res = 10;\n  break;",
            ],
            [
                "Case Stacking",
                "Gom nhiều nhãn rỗng (không có lệnh xen giữa) liên tiếp nhau để dùng chung 1 khối xử lý.",
                "Đặt lệnh Console.Write giữa 2 nhãn rồi mới break sẽ lập tức bị CS0163.",
                "case 4: case 6:\ncase 9: case 11:\n  return 30;",
            ],
            [
                "default:",
                "Nhánh dự phòng chạy khi không có case nào khớp; luôn kết thúc bằng break; hoặc return.",
                "Bỏ qua default làm người dùng nhập sai mã menu nhưng chương trình im lặng.",
                "default:\n  return 0;",
            ],
        ],
        [1.15, 2.25, 2.05, 1.55],
    )

    add_callout(
        doc,
        "1. CS0163 — Cấm rơi xuyên ngầm (No Implicit Fall-Through): Khác với C/C++, C# KHÔNG cho phép chạy xuyên từ cuối case trên xuống case dưới nếu case trên đã có câu lệnh. Mọi nhánh có lệnh đều phải khép bằng break;, return;, throw hoặc goto case.\n"
        "2. Case Stacking hợp lệ: Chỉ được xếp chồng nhiều nhãn case khi các nhãn đứng trên KHÔNG chứa bất kỳ câu lệnh nào (ví dụ: case 1: case 3: case 5: ... break;).\n"
        "3. CS0152 — Cấm trùng nhãn: Hai nhãn case trong cùng một lệnh switch không được trùng giá trị hằng số.\n"
        "4. CS0128 — Trùng biến cục bộ trong cùng switch: Tất cả các case chia sẻ chung một phạm vi khối { }. Nếu khai báo 'int x;' ở cả case 1 và case 2 sẽ báo CS0128; hãy khai báo biến trước switch hoặc bọc mỗi case bằng cặp ngoặc nhọn { ... }.",
        "4 QUY TẮC THÉP CỦA CÂU LỆNH SWITCH TRONG C# (DEITEL FIG. 6.9–6.10)",
        "warning",
    )

    # 1.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 1.1: Chuyển Đổi Thứ Trong Tuần & Tính Số Ngày Trong Tháng (Case Stacking)")
    add_p(
        doc,
        "Mục tiêu: Thực hành viết switch chuẩn trên số nguyên int cho 2 bài toán kinh điển: (a) Đổi số nguyên 2..8 sang tên thứ trong tuần; "
        "(b) Dùng Case Stacking gom nhóm các tháng 31 ngày, nhóm các tháng 30 ngày và tách riêng tháng 2 xét năm nhuận.",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai1_1
{
    class SwitchBasicsDemo
    {
        static bool IsLeapYear(int year)
        {
            return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
        }

        static string GetDayName(int day)
        {
            switch (day)
            {
                case 2: return "Thu Hai";
                case 3: return "Thu Ba";
                case 4: return "Thu Tu";
                case 5: return "Thu Nam";
                case 6: return "Thu Sau";
                case 7: return "Thu Bay";
                case 8: return "Chu Nhat";
                default: return "Khong hop le (chi nhap 2..8)";
            }
        }

        static int GetDaysInMonth(int month, int year)
        {
            switch (month)
            {
                // Case Stacking: cac nhan rong gom chung 1 nhom xu ly
                case 1: case 3: case 5: case 7: case 8: case 10: case 12:
                    return 31;
                case 4: case 6: case 9: case 11:
                    return 30;
                case 2:
                    return IsLeapYear(year) ? 29 : 28;
                default:
                    return 0; // Thang ngoai [1..12]
            }
        }

        static void Main()
        {
            Console.WriteLine($"Day 2 -> {GetDayName(2)} | Day 9 -> {GetDayName(9)}");
            Console.WriteLine(
                $"Thang 02/2024: {GetDaysInMonth(2, 2024)} ngay | " +
                $"Thang 02/1900: {GetDaysInMonth(2, 1900)} ngay | " +
                $"Thang 04/2026: {GetDaysInMonth(4, 2026)} ngay | " +
                $"Thang 13: {GetDaysInMonth(13, 2026)}");
        }
    }
}""",
        "BaiThucHanh1_1_CaseStacking.cs",
    )
    add_output_block(
        doc,
        """Day 2 -> Thu Hai | Day 9 -> Khong hop le (chi nhap 2..8)
Thang 02/2024: 29 ngay | Thang 02/1900: 28 ngay | Thang 04/2026: 30 ngay | Thang 13: 0""",
    )

    # 1.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 1.2: Quy Đổi Điểm Chữ LetterGrades (Deitel Fig. 6.9 — Kỹ Thuật Chia Nguyên score / 10)")
    add_p(
        doc,
        "Mục tiêu: Trong switch cổ điển không thể viết 'case 90..100:'. Theo kinh điển Deitel Fig. 6.9, ta rào điểm hợp lệ [0..100] bằng Guard Clause, "
        "sau đó lấy thương nguyên score / 10 để nén hàng trăm điểm rời rạc thành đúng 11 giá trị 0..10 đưa vào switch.",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai1_2
{
    class LetterGradesIntDivDemo
    {
        static string GetLetterGradeByIntDiv(int score)
        {
            // Guard Clause bat buoc: neu bo buoc nay, score = -5 -> (-5)/10 = 0 roi nham vao F,
            // hoac score = 105 -> 105/10 = 10 roi nham vao case 10 (A)!
            if (score < 0 || score > 100)
                return "Loi: Diem ngoai [0..100]";

            switch (score / 10)
            {
                case 10: // Diem 100
                case 9:  // Diem 90..99
                    return "A (Xuat sac)";
                case 8:  // Diem 80..89
                    return "B (Gioi)";
                case 7:  // Diem 70..79
                    return "C (Kha)";
                case 6:  // Diem 60..69
                    return "D (Trung binh)";
                default: // Diem 0..59 (0..5)
                    return "F (Chua dat)";
            }
        }

        static void Main()
        {
            foreach (int s in new[] { 96, 85, 72, 60, 48, 105 })
                Console.WriteLine($"Diem {s,3} -> {GetLetterGradeByIntDiv(s)}");
        }
    }
}""",
        "BaiThucHanh1_2_LetterGrades.cs",
    )
    add_output_block(
        doc,
        """Diem  96 -> A (Xuat sac)
Diem  85 -> B (Gioi)
Diem  72 -> C (Kha)
Diem  60 -> D (Trung binh)
Diem  48 -> F (Chua dat)
Diem 105 -> Loi: Diem ngoai [0..100]""",
    )

    # Chuỗi 5 bài thực hành Phần I
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần I (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 1.3 [Mức Dễ — ★☆☆]: Phân Loại Ngày Làm Việc & Cuối Tuần Bằng Case Stacking")
    add_p(
        doc,
        "Đề bài: Viết hàm static string ClassifyWeekDay(int day) nhận số nguyên 2..8:\n"
        "• Dùng Case Stacking gom case 2: case 3: case 4: case 5: case 6: -> trả về \"Ngay lam viec (Hanh chinh)\".\n"
        "• Gom case 7: case 8: -> trả về \"Cuoi tuan (Nghi ngoi)\"; mọi số khác (ví dụ 1, 9, -2) -> \"Ma ngay khong hop le\".\n"
        "• Trong Main(), dùng int.TryParse để nhập an toàn và in kết quả.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 1.4 [Mức Dễ — ★☆☆]: Xác Định Quý Trong Năm & Mùa Du Lịch Theo Tháng")
    add_p(
        doc,
        "Đề bài: Viết hàm static bool TryGetQuarterAndSeason(int month, out int quarter, out string season):\n"
        "• Dùng switch (month) kết hợp Case Stacking cho 12 tháng: Tháng 1,2,3 -> Quý 1 (Xuan); 4,5,6 -> Quý 2 (Ha); 7,8,9 -> Quý 3 (Thu); 10,11,12 -> Quý 4 (Dong).\n"
        "• Nếu month ngoài [1..12], trả về false, quarter = 0, season = \"Khong hop le\".",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 1.5 [Mức Dễ — ★☆☆]: Quy Đổi Điểm Thang 100 Sang Điểm Chữ & Hệ Số GPA 4.0")
    add_p(
        doc,
        "Đề bài: Mở rộng Bài mẫu 1.2 thành hàm static string ConvertToGpa4(int score, out double gpa4):\n"
        "• Kiểm tra Guard Clause score < 0 || score > 100 (gpa4 = -1.0, trả về thông báo lỗi).\n"
        "• Dùng switch (score / 10): case 10, 9 -> \"A\", gpa4 = 4.0; case 8 -> \"B\", gpa4 = 3.0; case 7 -> \"C\", gpa4 = 2.0; case 6 -> \"D\", gpa4 = 1.0; default -> \"F\", gpa4 = 0.0.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 1.6 [Mức Trung Bình — ★★☆]: Điều Khiển Đèn Giao Thông & Minh Họa Rơi Có Chủ Đích (goto case)")
    add_p(
        doc,
        "Đề bài: Xây dựng hàm static string SimulateTrafficLight(int signalCode) với các mã trạng thái: 1 = \"Xanh (Di chuyen)\", 2 = \"Vang (Giam toc)\", 3 = \"Do (Dung lai)\", 4 = \"Chop vang ban dem\".\n"
        "• Yêu cầu nâng cao: Bổ sung thêm case 99 (Khẩn cấp toàn tuyến) sử dụng câu lệnh goto case 3; để điều hướng tường minh sang trạng thái Đèn Đỏ và gắn hậu tố cảnh báo. Kiểm thử đủ bảng 5 Test Cases sau:",
        "Segoe UI",
        9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "signalCode", "Kết quả mong đợi", "Kiến thức kiểm chứng"],
        [
            ["TC 01", "1", "\"Xanh (Di chuyen)\"", "Nhánh case 1 tiêu chuẩn kết thúc bằng break/return"],
            ["TC 02", "2", "\"Vang (Giam toc)\"", "Nhánh case 2 độc lập"],
            ["TC 03", "3", "\"Do (Dung lai)\"", "Nhánh case 3 tiêu chuẩn"],
            ["TC 04", "99", "\"[KHAN CAP] -> Do (Dung lai)\"", "Dùng goto case 3 tường minh (hợp lệ thay cho fall-through ngầm)"],
            ["TC 05", "0 hoặc 7", "\"Tin hieu loi (Kiem tra cam bien)\"", "Nhánh default bắt mọi mã lạ"],
        ],
        [0.85, 0.95, 2.35, 2.85],
    )

    add_heading_3(doc, "Bài 1.7 [Mức Khó — ★★★]: Hệ Thống Tính Tiền Gói Cước Internet Theo Mã Bậc & Chu Kỳ Đóng Trước")
    add_p(
        doc,
        "Đề bài: Viết hàm static decimal CalcInternetBill(int planTier, int prepaidMonths, out string planLabel):\n"
        "• Gói cước theo planTier (switch): 1 = \"Basic 150Mbps\" (180,000đ/tháng); 2 = \"Home 300Mbps\" (240,000đ/tháng); 3 = \"Gamer 500Mbps\" (320,000đ/tháng); 4 = \"Business 1Gbps\" (550,000đ/tháng); khác -> \"Goi khong ton tai\", trả -1m.\n"
        "• Chu kỳ đóng trước prepaidMonths dùng switch thứ hai: case 1: trả đủ 1 tháng (không tặng); case 6: tính tiền 6 tháng và ghi chú \"Tang 1 thang thu 7\"; case 12: tính tiền 12 tháng giảm 10% (* 0.90m) và ghi chú \"Tang 2 thang\"; khác 1/6/12 -> trả -1m báo lỗi chu kỳ.",
        "Segoe UI",
        9.7,
    )


def _add_part_2(doc):
    """PHẦN II: SWITCH TRÊN CHAR, STRING, ENUM & SWITCH EXPRESSION HIỆN ĐẠI (.NET 8)."""
    add_heading_1(doc, "PHẦN II: SWITCH TRÊN CHAR, STRING, ENUM & SWITCH EXPRESSION HIỆN ĐẠI (.NET 8)")

    add_p(
        doc,
        "Trong thực tế lập trình phần mềm, người dùng hiếm khi chỉ nhập các con số 1, 2, 3 mà thường gõ ký tự phép toán ('+', '*', 'M'), "
        "mã chuỗi văn bản (\"ts01\", \" pa \", \"VIP\") hoặc trạng thái đơn hàng dùng enum (OrderStatus.Shipped). "
        "Từ C# 8.0 trở lên (.NET 8), ngôn ngữ cung cấp thêm Biểu thức switch (switch Expression) với ký hiệu '=>' và '_' cực kỳ cô đọng, an toàn kiểu.",
        "Segoe UI",
        10.0,
    )

    add_callout(
        doc,
        "1. Bẫy phân biệt HOA/thường & khoảng trắng trên string: Trong C#, \"pa\" != \"PA\" và \" PA \" != \"PA\". "
        "LUÔN chuẩn hóa đầu vào bằng: string clean = (input ?? \"\").Trim().ToUpperInvariant(); (hoặc char.ToUpperInvariant(ch)) trước khi đưa vào switch!\n"
        "2. Sức mạnh của enum (Buổi 6): Dùng enum kết hợp switch giúp xóa bỏ hoàn toàn Magic Numbers (1, 2, 3) và giúp trình biên dịch cảnh báo nếu bạn quên xử lý một trạng thái nào đó.\n"
        "3. Biểu thức switch (switch Expression — C# 8+): Viết trực tiếp 'res = x switch { 1 => \"Mot\", _ => \"Khac\" };' — không cần viết lặp từ khóa case hay break; và dấu '_' đóng vai trò thay thế default.\n"
        "4. Pattern Matching C# 9+: Hỗ trợ gộp nhiều mẫu bằng chữ 'or' (\"CT\" or \"NY\"), so sánh khoảng bằng Relational Pattern (>= 9.0) và điều kiện phụ bằng 'when' (\"VIP\" when bill >= 1_000_000m).",
        "4 NGUYÊN TẮC VÀNG CHO CHAR, STRING, ENUM & SWITCH EXPRESSION (.NET 8)",
        "tip",
    )

    # 2.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 2.1: Máy Tính Bốn Phép Toán An Toàn Với char (Switch Cổ Điển + out)")
    add_p(
        doc,
        "Mục tiêu: Minh họa switch trên kiểu char ('+', '-', '*', '/'), bảo vệ phép chia 0 bằng epsilon 1e-12, và thông báo lỗi phép toán lạ qua nhánh default kết hợp tham số out.",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai2_1
{
    class SafeCharCalculatorDemo
    {
        static bool TryCalculate(double a, char op, double b, out double result, out string error)
        {
            error = "";
            result = 0;

            switch (op)
            {
                case '+':
                    result = a + b;
                    return true;
                case '-':
                    result = a - b;
                    return true;
                case '*':
                    result = a * b;
                    return true;
                case '/':
                    if (Math.Abs(b) < 1e-12)
                    {
                        error = "Khong the chia cho 0!";
                        return false;
                    }
                    result = a / b;
                    return true;
                default:
                    error = $"Phep toan '{op}' khong duoc ho tro!";
                    return false;
            }
        }

        static void Main()
        {
            foreach (var (a, op, b) in new[] { (15.0, '+', 4.5), (20.0, '/', 0.0), (12.0, '*', 2.5), (9.0, '^', 2.0) })
            {
                if (TryCalculate(a, op, b, out double res, out string err))
                    Console.WriteLine($"{a} {op} {b} = {res:F2}");
                else
                    Console.WriteLine($"{a} {op} {b} -> LOI: {err}");
            }
        }
    }
}""",
        "BaiThucHanh2_1_CharCalculator.cs",
    )
    add_output_block(
        doc,
        """15 + 4.5 = 19.50
20 / 0 -> LOI: Khong the chia cho 0!
12 * 2.5 = 30.00
9 ^ 2 -> LOI: Phep toan '^' khong duoc ho tro!""",
    )

    # 2.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 2.2: AutoPolicy (Deitel Fig. 6.11), Enum Trạng Thái & Switch Expression (.NET 8)")
    add_p(
        doc,
        "Mục tiêu: Kết hợp Case Study AutoPolicy chuẩn sách giáo khoa Deitel (kiểm tra bang bảo hiểm No-Fault tại Mỹ), enum OrderStatus, và biểu thức switch có điều kiện phụ 'when'.",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai2_2
{
    enum OrderStatus { Pending, Processing, Shipped, Delivered, Cancelled }

    class ModernSwitchDemo
    {
        // Case Study AutoPolicy (Deitel Fig. 6.11) + Chuan hoa chuoi + 'or' Pattern
        static bool IsNoFaultState(string stateCode)
        {
            string norm = (stateCode ?? "").Trim().ToUpperInvariant();
            return norm switch
            {
                "CT" or "MA" or "ME" or "NH" or "NJ" or "NY" or "PA" or "VT" => true,
                _ => false
            };
        }

        // Ket hop enum + switch Expression
        static string GetOrderStatusMessage(OrderStatus status) => status switch
        {
            OrderStatus.Pending    => "Cho xac nhan don hang",
            OrderStatus.Processing => "Dang dong goi tai kho",
            OrderStatus.Shipped    => "Da ban giao don vi van chuyen",
            OrderStatus.Delivered  => "Giao hang thanh cong",
            OrderStatus.Cancelled  => "Don hang da bi huy",
            _                      => "Trang thai khong xac dinh"
        };

        // Ket hop Case Guard 'when' trong switch Expression (.NET 8)
        static string EvaluateMemberDiscount(string rank, decimal bill)
        {
            string key = (rank ?? "").Trim().ToUpperInvariant();
            return key switch
            {
                "VIP" when bill >= 1_000_000m => "Giam 20% + FreeShip",
                "VIP"                          => "Giam 12%",
                "SILVER" when bill >= 500_000m => "Giam 8%",
                "MEMBER"                       => "Giam 5%",
                _                              => "Khong giam gia (0%)"
            };
        }

        static void Main()
        {
            Console.WriteLine($"Bang ' pa ' -> NoFault={IsNoFaultState(" pa ")} | Bang 'TX' -> NoFault={IsNoFaultState("TX")}");
            Console.WriteLine($"OrderStatus.Shipped -> {GetOrderStatusMessage(OrderStatus.Shipped)}");
            Console.WriteLine($"VIP (1.2M) -> {EvaluateMemberDiscount(" vip ", 1_200_000m)} | VIP (300k) -> {EvaluateMemberDiscount("VIP", 300_000m)}");
        }
    }
}""",
        "BaiThucHanh2_2_ModernSwitchPattern.cs",
    )
    add_output_block(
        doc,
        """Bang ' pa ' -> NoFault=True | Bang 'TX' -> NoFault=False
OrderStatus.Shipped -> Da ban giao don vi van chuyen
VIP (1.2M) -> Giam 20% + FreeShip | VIP (300k) -> Giam 12%""",
    )

    # Chuỗi 5 bài thực hành Phần II
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần II (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 2.3 [Mức Dễ — ★☆☆]: Phân Loại Ký Tự Bằng Pattern Matching Trên char")
    add_p(
        doc,
        "Đề bài: Viết hàm static string ClassifyChar(char ch) sử dụng switch Expression C# 9+ (.NET 8):\n"
        "• Nếu thuộc nguyên âm thường/hoa ('a','e','i','o','u','A','E','I','O','U') -> \"Nguyen am\".\n"
        "• Dùng Relational Pattern '>= '0' and <= '9'' -> \"Chu so thap phan\".\n"
        "• Nếu thuộc '+', '-', '*', '/', '%' -> \"Toan tu so hoc\".\n"
        "• Nếu thuộc (>= 'a' and <= 'z') or (>= 'A' and <= 'Z') (đặt SAU nhánh nguyên âm!) -> \"Phu am\".\n"
        "• Còn lại '_' -> \"Ky tu dac biet / Khoang trang\".",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 2.4 [Mức Dễ — ★☆☆]: Tra Cứu Mã Bang AutoPolicy & Tên Đầy Đủ (Deitel Mở Rộng)")
    add_p(
        doc,
        "Đề bài: Nâng cấp Bài mẫu 2.2 thành hàm static string DescribeUsState(string code, out bool isNoFault):\n"
        "• Chuẩn hóa code bằng .Trim().ToUpperInvariant().\n"
        "• Trả về tên đầy đủ + trạng thái No-Fault cho 8 bang (ví dụ \"NY\" -> \"New York (AutoPolicy: No-Fault State)\", isNoFault = true), "
        "\"CA\", \"TX\", \"FL\" -> tên bang + \"Traditional Fault State\" (false), còn lại -> \"Ma bang chua co trong danh ba\".",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 2.5 [Mức Dễ — ★☆☆]: Chuyển Đổi Enum TransportMode Sang Switch Expression")
    add_p(
        doc,
        "Đề bài: Định nghĩa enum TransportMode { Walk, Bicycle, Motorbike, Car, Metro }. Viết hàm bằng switch Expression:\n"
        "• static decimal EstimateTravelCost(TransportMode mode, double distanceKm): Walk/Bicycle -> 0đ; Motorbike -> 2,500đ/km; Car -> 12,000đ/km; Metro -> đồng giá 15,000đ/lượt (với distanceKm > 0).\n"
        "• static string GetModeAdvice(TransportMode mode): Trả về gợi ý sử dụng an toàn theo từng phương tiện.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 2.6 [Mức Trung Bình — ★★☆]: Hệ Thống Xét Học Bổng IT26M Bằng Relational Pattern & when")
    add_p(
        doc,
        "Đề bài: Viết hàm static string EvaluateScholarship(double gpa, int credits, bool hasConductWarning) sử dụng switch Expression:\n"
        "• Rào bằng Guard Clause: nếu hasConductWarning == true -> \"Khong du dieu kien (Bi ky luat)\"; nếu gpa < 0 || gpa > 10 || credits < 0 -> \"Du lieu khong hop le\".\n"
        "• Dùng gpa switch kết hợp 'when credits >= 15':\n"
        "  - >= 9.0 when credits >= 15 -> \"Hoc bong Xuat sac (100% hoc phi)\"\n"
        "  - >= 8.0 when credits >= 15 -> \"Hoc bong Gioi (50% hoc phi)\"\n"
        "  - >= 7.0 when credits >= 12 -> \"Hoc bong Khuyen khich (2,000,000 VND)\"\n"
        "  - _ -> \"Chua dat nguong hoc bong\". Kiểm chứng tối thiểu 5 Test Cases biên (9.2 với 14 tín chỉ vs 15 tín chỉ).",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 2.7 [Mức Khó — ★★★]: Bộ Chuyển Đổi Đa Đơn Vị Tiền Tệ Bằng Tuple Switch Expression (from, to)")
    add_p(
        doc,
        "Đề bài: Viết hàm static decimal ConvertCurrency(decimal amount, string fromCurrency, string toCurrency) hỗ trợ VND, USD, EUR, JPY:\n"
        "• Chuẩn hóa cả hai chuỗi tiền tệ bằng .Trim().ToUpperInvariant().\n"
        "• Dùng Tuple Switch Expression '(fromNorm, toNorm) switch' cho các cặp trực tiếp (1 USD = 25,400 VND; 1 EUR = 27,500 VND; 1 JPY = 165 VND), cặp trùng nhau (\"USD\", \"USD\") trả nguyên amount, hoặc quy đổi trung gian qua VND để mọi cặp trong 4 loại tiền đều chuyển đổi chéo chính xác (trả -1m nếu mã lạ hoặc amount < 0).",
        "Segoe UI",
        9.7,
    )


def _add_part_3(doc):
    """PHẦN III: MỤC 4.6 — SO SÁNH IF–ELSE IF VS SWITCH & PHÒNG LAB SĂN BẪY LỖI."""
    add_heading_1(doc, "PHẦN III: MỤC 4.6 — SO SÁNH IF–ELSE IF VS SWITCH & PHÒNG LAB SĂN BẪY LỖI")

    add_p(
        doc,
        "Mục 4.6 trong Đề cương học phần CNTT.2026.27 yêu cầu sinh viên KHÔNG CHỈ viết được code chạy đúng, mà còn phải giải thích thấu đáo "
        "bản chất khác biệt giữa hai cấu trúc rẽ nhánh lớn nhất của C#: if–else if và switch–case. Đây là Câu hỏi số 1 thuộc Ngân hàng Đề thi CLO2 (chiếm 20% tổng điểm thi).",
        "Segoe UI",
        10.0,
    )

    add_heading_3(doc, "Bảng 1: So Sánh Chuyên Sâu If–Else If vs Switch–Case (6 Tiêu Chí Chuẩn Đề Thi CLO2 #1)")
    add_table_custom(
        doc,
        ["Tiêu chí so sánh", "Cấu trúc if – else if – else", "Cấu trúc switch – case (C# / .NET 8)"],
        [
            [
                "1. Bản chất điều kiện kiểm tra",
                "Đánh giá MỌI biểu thức logic trả về bool (tổ hợp &&, ||, !, <, >, ==, hàm gọi động).",
                "Đối chiếu MỘT biểu thức đầu vào với tập nhãn hằng rời rạc (int, char, string, enum) hoặc Pattern C# 8+.",
            ],
            [
                "2. So sánh khoảng & số thực (double/float)",
                "Lý tưởng nhất (ví dụ: dtb >= 8.0, |a - b| < 1e-6, kiểm tra miền âm/dương liên tục).",
                "switch CỔ ĐIỂN không dùng được cho khoảng liên tục hay float/double cổ điển (chỉ C# 9+ mới thêm mẫu >=, <).",
            ],
            [
                "3. Điều kiện đa biến (Multiple Variables)",
                "Tự nhiên & linh hoạt tuyệt đối: if (age >= 18 && hasTicket && !isBlocked).",
                "Chỉ xoay quanh 1 giá trị chính trong switch(x); kết hợp thêm biến khác phải dùng case guard 'when'.",
            ],
            [
                "4. Khả năng đọc với >= 3 nhánh rời rạc",
                "Rườm rà vì phải lặp lại tên biến: if (choice == 1) ... else if (choice == 2) ...",
                "Cực kỳ mạch lạc, thẳng hàng như bảng tra cứu; dễ thêm/xóa một mã case mới mà ít sai sót.",
            ],
            [
                "5. Cơ chế thực thi & Hiệu năng biên dịch",
                "Kiểm tra tuần tự từng nhánh từ trên xuống dưới → Độ phức tạp trung bình O(n).",
                "Trình biên dịch C# tự tối ưu thành Jump Table O(1) khi nhãn số dày đặc, hoặc Hash/Binary Search với string.",
            ],
            [
                "6. Quy tắc kết thúc & Bẫy lỗi",
                "Tự thoát sau khi hết 1 nhánh đúng; nguy cơ lớn nhất là thiếu {} gây Dangling-else.",
                "Bắt buộc break/return mỗi nhánh có lệnh (tránh lỗi CS0163); không cho fall-through ngầm.",
            ],
        ],
        [1.45, 2.75, 2.80],
    )

    add_heading_3(doc, "Bảng 2: Hướng Dẫn Chọn Nhanh Cấu Trúc Cho 5 Tình Huống Thực Tế")
    add_table_custom(
        doc,
        ["Bài toán cụ thể", "Nên chọn cấu trúc nào?", "Lý do kỹ thuật thuyết phục"],
        [
            ["Menu chọn chức năng 1..5 hoặc mã đồ uống \"TS01\"", "switch / switch Expression", "Các giá trị hoàn toàn rời rạc, tường minh, tối ưu Jump Table / readability."],
            ["Tính thuế TNCN 4 bậc / Tiền điện 4 bậc lũy tiến", "if – else if – else", "Xét khoảng số thực liên tục [0..5M], (5M..10M]... với nhiều mốc phân đoạn."],
            ["Phân loại tam giác (Đều / Vuông Cân / Vuông / Thường)", "if – else if – else", "Điều kiện phụ thuộc đồng thời 3 biến double a, b, c và sai số EPSILON."],
            ["Xác định số ngày trong tháng 1..12 hoặc trạng thái enum", "switch (Case Stacking)", "Nhóm nhiều hằng số rời rạc dùng chung kết quả (4,6,9,11 -> 30 ngày)."],
            ["Tính cước phí theo Hạng VIP x Tổng hóa đơn", "switch Expression + when", "Phân tách rõ trục rời rạc chính (rank) và ngưỡng điều kiện phụ (bill >= 1M)."],
        ],
        [2.45, 1.65, 2.90],
    )

    add_callout(
        doc,
        "Mẹo đạt trọn 2.0/2.0 điểm Câu 1 Ngân hàng Đề thi CLO2 trên giấy:\n"
        "• Ý 1 (1.0 điểm Lý thuyết): Nêu rõ cú pháp switch–case–break–default + Kẻ bảng ít nhất 4 tiêu chí rõ ràng từ Bảng 1 (Loại điều kiện, Số biến tham gia, Khả năng đọc với nhãn rời rạc, Cơ chế Jump Table vs tuần tự).\n"
        "• Ý 2 (1.0 điểm Minh họa): Viết cặp ví dụ đối chiếu cụ thể — dùng switch cho menu/ngày trong tuần và giải thích vì sao bài toán điểm số thực dtb >= 8.5 && toan >= 6.5 phải dùng if–else if.",
        "BÍ QUYẾT TRẢ LỜI TRỌN ĐIỂM CÂU 1 NGÂN HÀNG ĐỀ THI CLO2 (MỤC 4.6)",
        "info",
    )

    # 3.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 3.1: Kết Hợp Đúng Vai Trò — Switch Cho Vùng Giao Hàng & If–Else Cho Trọng Lượng")
    add_p(
        doc,
        "Mục tiêu: Minh họa tư duy kỹ sư phần mềm thực thụ: trong cùng 1 hệ thống tính cước giao hàng, dùng switch Expression cho mã vùng rời rạc "
        "và dùng if–else if cho bậc trọng lượng thực double kg liên tục — mỗi công cụ phát huy đúng thế mạnh.",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai3_1
{
    class StructureSelectionDemo
    {
        // Dung switch Expression cho ma vung roi rac
        static decimal CalcShippingRateByZone(string zone) => (zone ?? "").Trim().ToUpperInvariant() switch
        {
            "NOI_THANH"   => 15_000m,
            "NGOAI_THANH" => 25_000m,
            "LIEN_TINH"   => 40_000m,
            _             => -1m
        };

        // Dung if - else if cho khoang trong luong so thuc double lien tuc
        static decimal CalcWeightSurcharge(double kg)
        {
            if (kg <= 0) return -1m;
            if (kg <= 2.0)
                return 0m;
            else if (kg <= 5.0)
                return 10_000m;
            else
                return 10_000m + (decimal)Math.Ceiling(kg - 5.0) * 4_000m;
        }

        static void Main()
        {
            Console.WriteLine($"Noi thanh + 6.5 kg -> Ship = {CalcShippingRateByZone("noi_thanh") + CalcWeightSurcharge(6.5):N0} VND");
            Console.WriteLine($"Lien tinh + 1.5 kg -> Ship = {CalcShippingRateByZone("LIEN_TINH") + CalcWeightSurcharge(1.5):N0} VND");
        }
    }
}""",
        "BaiThucHanh3_1_IfVsSwitchCombo.cs",
    )
    add_output_block(
        doc,
        """Noi thanh + 6.5 kg -> Ship = 33,000 VND
Lien tinh + 1.5 kg -> Ship = 40,000 VND""",
    )

    # 3.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 3.2: Phòng Lab Săn Lỗi (Bug Hunt) — Sửa 4 Bẫy Switch Kinh Điển (CS0163, CS0152, CS0150 & Chuỗi Thô)")
    add_p(
        doc,
        "Mục tiêu: Phân tích 4 đoạn mã bị lỗi phổ biến nhất trong phòng thi thực hành (viết chú thích chỉ rõ nguyên nhân lỗi) và đối chiếu bản code đã vá sạch lỗi biên dịch/logic trên .NET 8.",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai3_2
{
    class SwitchBugHuntFixedDemo
    {
        /* CAC BAY LOI THUONG GAP TRUOC KHI SUA:
         * Bay 1 (Chuoi tho): switch(rawChannel) ma khong .Trim().ToUpperInvariant() -> " app " lot vao default!
         * Bay 2 (CS0163):    case "APP": label = "Kenh Online"; (thieu break; bi C# chan fall-through!)
         * Bay 3 (CS0150):    int tier1 = 1; case tier1: -> LOI vi tier1 la bien, khong phai const!
         * Bay 4 (CS0152):    Viet 2 nhanh cung co nhan 'case 1:' trong 1 switch -> trung nhan!
         */
        static string ClassifyChannelFixed(string rawChannel, int promoTier)
        {
            const int TIER_FLASH = 1; // Sua Bay 3: khai bao hang so const
            string clean = (rawChannel ?? "").Trim().ToUpperInvariant(); // Sua Bay 1: chuan hoa
            string label;

            switch (clean)
            {
                case "WEB":
                case "APP":
                    label = "Kenh Online";
                    break; // Sua Bay 2: ket thuc bang break de tranh CS0163
                case "POS":
                    label = "Tai quay";
                    break;
                default:
                    label = "Kenh khac";
                    break;
            }

            switch (promoTier)
            {
                case TIER_FLASH: // Gia tri 1
                    return $"{label} [Flash Sale]";
                case 2:          // Sua Bay 4: khong trung nhan voi case 1
                    return $"{label} [Tich diem x2]";
                default:
                    return $"{label} [Thuong]";
            }
        }

        static void Main()
        {
            Console.WriteLine(ClassifyChannelFixed("  app ", 1));
            Console.WriteLine(ClassifyChannelFixed("POS", 2));
            Console.WriteLine(ClassifyChannelFixed("ZALO", 9));
        }
    }
}""",
        "BaiThucHanh3_2_BugHuntFixed.cs",
    )
    add_output_block(
        doc,
        """Kenh Online [Flash Sale]
Tai quay [Tich diem x2]
Kenh khac [Thuong]""",
    )

    # Chuỗi 5 bài thực hành Phần III
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần III (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 3.3 [Mức Dễ — ★☆☆]: Phân Tích & Chọn Cấu Trúc Cho 6 Bài Toán Nhỏ (Ghi Giải Thích)")
    add_p(
        doc,
        "Đề bài: Trong file Bai3_3_SelectStructure.cs, hãy viết chú thích giải thích vì sao chọn if–else if hay switch cho 6 bài toán sau, "
        "rồi tự tay cài đặt hoàn chỉnh 2 hàm tiêu biểu bất kỳ:\n"
        "(1) Đọc mã lỗi HTTP 200/400/401/403/404/500; (2) Tính chỉ số BMI và xếp loại Gầy/Bình thường/Béo phì; "
        "(3) Đổi số tháng 1..12 sang tên tiếng Anh; (4) Giải phương trình bậc 2 ax^2 + bx + c = 0; "
        "(5) Phân loại cấp độ gió bão theo tốc độ double km/h; (6) Xử lý phím điều hướng game 'W'/'A'/'S'/'D'.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 3.4 [Mức Dễ — ★☆☆]: Thực Hành Sửa 4 Lỗi Biên Dịch C# (CS0163, CS0128, CS0150, CS0152)")
    add_p(
        doc,
        "Đề bài: Tạo đoạn mã chủ động mô phỏng (ghi rõ lý do lỗi ở dòng comment) và khắc phục triệt để cả 4 lỗi sau:\n"
        "• CS0128: Khai báo trùng tên biến 'decimal bonus;' ở cả case \"A\" và case \"B\" trong cùng 1 switch (sửa bằng 1 trong 2 cách: đưa biến ra ngoài switch, hoặc bọc từng nhánh bằng { ... }).\n"
        "• CS0163, CS0150, CS0152 như đã phân tích ở Bài mẫu 3.2.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 3.5 [Mức Dễ — ★☆☆]: Tái Cấu Trúc (Refactor) Chuỗi If–Else Dài 7 Nhánh Sang Switch Expression")
    add_p(
        doc,
        "Đề bài: Cho đoạn mã cũ dùng 7 câu lệnh if (statusCode == ...) ... else if (statusCode == ...) cho mã trạng thái HTTP (200, 201, 400, 401, 403, 404, 500). "
        "Hãy viết lại toàn bộ thành hàm 1 biểu thức switch Expression gọn nhẹ static string ExplainHttpStatus(int statusCode), bổ sung nhánh 502/503 gom chung bằng 'or' và nhánh '_' mặc định.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 3.6 [Mức Trung Bình — ★★☆]: Bộ Phân Tích Lệnh CLI Đơn Giản (Command Parser)")
    add_p(
        doc,
        "Đề bài: Viết hàm static string ExecuteCliCommand(string commandLine) nhận chuỗi dạng \"SUM 10 25\", \"SUB 30 12\", \"HELLO Nam\", hoặc \"HELP\":\n"
        "• Tách từ khóa lệnh bằng commandLine.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries).\n"
        "• Chuẩn hóa từ khóa đầu parts[0].ToUpperInvariant() rồi đưa vào switch: kiểm tra đủ số lượng tham số và double.TryParse trước khi tính toán; nhánh default báo \"Lenh khong ton tai — go HELP de xem huong dan\".",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 3.7 [Mức Khó — ★★★]: Hệ Thống Tính Cước Logistics Hỗn Hợp (Vùng x Trọng Lượng x Dịch Vụ)")
    add_p(
        doc,
        "Đề bài: Kết hợp nhuần nhuyễn cả 2 cấu trúc vào hàm static decimal CalcLogisticsFee(string zoneCode, double weightKg, string serviceType, bool isFragile):\n"
        "• Bước 1 (if–else if): Kiểm tra Guard weightKg <= 0 hoặc > 500 (trả -1m), tính hệ số cân nặng (<=2kg: x1.0; <=10kg: x1.4; >10kg: x2.0).\n"
        "• Bước 2 (switch vùng): \"BAC\" -> 28,000đ; \"TRUNG\" -> 22,000đ; \"NAM\" -> 30,000đ; khác -> -1m.\n"
        "• Bước 3 (switch dịch vụ): \"STANDARD\" -> giữ nguyên; \"EXPRESS\" -> +25,000đ; \"SAMEDAY\" -> x1.8; khác -> -1m. Nếu isFragile == true cộng thêm phí bảo hiểm hàng dễ vỡ +15,000đ.",
        "Segoe UI",
        9.7,
    )


def _add_part_4(doc):
    """PHẦN IV: KIẾN TRÚC MENU-DRIVEN APP & CASE STUDY BOT TOLL FEE (TRÁNH SWITCH LỒNG SÂU)."""
    add_heading_1(doc, "PHẦN IV: KIẾN TRÚC MENU-DRIVEN APP & CASE STUDY PHÍ GIAO THÔNG (TRÁNH SWITCH LỒNG SÂU)")

    add_p(
        doc,
        "Ứng dụng Console thực tế thường có giao diện chọn chức năng (Menu-Driven Application). Một Menu chuyên nghiệp KHÔNG BAO GIỜ dồn hàng trăm dòng tính toán "
        "vào trong từng nhánh case của Main(), mà phải áp dụng kiến trúc 3 tầng tách biệt: (1) ShowMenuHeader() chỉ lo in giao diện; "
        "(2) TryReadChoice(out int choice) lo kiểm tra int.TryParse an toàn; và (3) switch (choice) làm Bộ Điều Phối (Dispatcher) gọi sang các hàm Worker độc lập.",
        "Segoe UI",
        10.0,
    )

    # 4.1 Bài mẫu
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 4.1: Kiến Trúc Menu Công Cụ Tiện Ích Học Tập IT26M (Dispatcher Sạch)")
    add_p(
        doc,
        "Mục tiêu: Minh họa mô hình ShowMenuHeader() + DispatchMenuOption(int choice) xử lý sạch 1 lượt chọn (ở Buổi 10 sẽ bọc thêm vòng lặp do...while ngoài Main() để chạy liên tục).",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai4_1
{
    class MenuArchitectureDemo
    {
        static void ShowMenuHeader()
        {
            Console.WriteLine("=== CONG CU TIEN ICH HOC TAP IT26M ===");
            Console.WriteLine("1. Doi nhiet do C -> F");
            Console.WriteLine("2. Quy doi USD -> VND (1 USD = 25,400 VND)");
            Console.WriteLine("3. Xem so ngay cua thang 02/2024");
            Console.WriteLine("0. Thoat chuong trinh");
        }

        // Bo dieu phoi switch sach se: moi case chi goi 1 Worker hoac tinh gon trong vai dong
        static string DispatchMenuOption(int choice)
        {
            switch (choice)
            {
                case 1:
                    double c = 37.0;
                    double f = c * 9.0 / 5.0 + 32.0;
                    return $"Ket qua: {c:F1} C = {f:F1} F";
                case 2:
                    decimal usd = 50m;
                    decimal vnd = usd * 25_400m;
                    return $"Ket qua: {usd:N0} USD = {vnd:N0} VND";
                case 3:
                    int daysFeb2024 = 29; // Da kiem chung nhuan qua GetDaysInMonth(2, 2024)
                    return $"Thang 02/2024 co {daysFeb2024} ngay";
                case 0:
                    return "Tam biet! Hen gap lai o Buoi 10.";
                default:
                    return $"Lua chon {choice} khong hop le (nhap 0..3)!";
            }
        }

        static void Main()
        {
            ShowMenuHeader();
            // Chay mo phong thu tung ma lua chon (trong app tuong tac dung Console.ReadLine + int.TryParse)
            foreach (int c in new[] { 1, 2, 3, 99, 0 })
                Console.WriteLine($"[Chon {c}] {DispatchMenuOption(c)}");
        }
    }
}""",
        "BaiThucHanh4_1_MenuArchitecture.cs",
    )
    add_output_block(
        doc,
        """=== CONG CU TIEN ICH HOC TAP IT26M ===
1. Doi nhiet do C -> F
2. Quy doi USD -> VND (1 USD = 25,400 VND)
3. Xem so ngay cua thang 02/2024
0. Thoat chuong trinh
[Chon 1] Ket qua: 37.0 C = 98.6 F
[Chon 2] Ket qua: 50 USD = 1,270,000 VND
[Chon 3] Thang 02/2024 co 29 ngay
[Chon 99] Lua chon 99 khong hop le (nhap 0..3)!
[Chon 0] Tam biet! Hen gap lai o Buoi 10.""",
    )

    # 4.2 Bài mẫu
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 4.2: Case Study Phí Trạm Thu Phí BOT (GetTollFee) & Tránh Switch Lồng Sâu")
    add_p(
        doc,
        "Mục tiêu: Minh họa cách tách hàm và làm phẳng điều kiện để tránh viết switch lồng trong switch (Nested Switch Anti-Pattern). "
        "Phí cơ bản: XEMAY 5,000đ | OTO4 35,000đ | OTOTAI 75,000đ | CONTAINER 140,000đ; giờ cao điểm phụ thu +15% (* 1.15m).",
        "Segoe UI",
        9.6,
        italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi09_Bai4_2
{
    class BotTollFeeDemo
    {
        static decimal GetTollFee(string vehicleType, bool isPeakHour)
        {
            string code = (vehicleType ?? "").Trim().ToUpperInvariant();
            decimal baseFee = code switch
            {
                "XEMAY"     => 5_000m,
                "OTO4"      => 35_000m,
                "OTOTAI"    => 75_000m,
                "CONTAINER" => 140_000m,
                _           => -1m
            };

            // Guard Clause: neu sai loai xe thi tra ve -1m ngay, khong nhan he so phu thu
            if (baseFee < 0) return -1m;
            return isPeakHour ? baseFee * 1.15m : baseFee;
        }

        static void Main()
        {
            Console.WriteLine($"OTO4 (cao diem) = {GetTollFee(" oto4 ", true):N0} VND");
            Console.WriteLine($"CONTAINER (thuong) = {GetTollFee("Container", false):N0} VND");
            Console.WriteLine($"XE_DAP (sai) = {GetTollFee("XE_DAP", true):N0}");
        }
    }
}""",
        "BaiThucHanh4_2_BotTollFee.cs",
    )
    add_output_block(
        doc,
        """OTO4 (cao diem) = 40,250 VND
CONTAINER (thuong) = 140,000 VND
XE_DAP (sai) = -1""",
    )

    # Chuỗi 5 bài thực hành Phần IV
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần IV (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 4.3 [Mức Dễ — ★☆☆]: Menu Điều Khiển Máy ATM Mô Phỏng (1 Lượt Chọn)")
    add_p(
        doc,
        "Đề bài: Khởi tạo số dư giả lập decimal balance = 5_000_000m. Xây dựng Menu ATM 1 lượt với 4 lựa chọn:\n"
        "• 1: Xem số dư hiện tại (định dạng :N0 VND); 2: Rút tiền (nhập số tiền decimal.TryParse, kiểm tra > 0, <= balance và là bội số 50,000đ); "
        "3: Nạp tiền (kiểm tra > 0); 4: Đổi mã PIN (kiểm tra đúng 4 hoặc 6 chữ số); 0: Thoát -> trả thẻ an toàn.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 4.4 [Mức Dễ — ★☆☆]: Hệ Thống Đặt Vé Rạp Chiếu Phim Theo Ghế & Suất Chiếu")
    add_p(
        doc,
        "Đề bài: Tách 2 hàm Worker rõ ràng:\n"
        "• GetSeatBasePrice(string seatType): \"STD\" -> 70,000đ; \"VIP\" -> 95,000đ; \"COUPLE\" -> 190,000đ; khác -> -1m.\n"
        "• CalcTicketPrice(string seatType, string format, bool isStudent): \"2D\" giữ nguyên; \"3D\" +25,000đ; \"IMAX\" +60,000đ; khác -> -1m. "
        "Nếu isStudent == true (chỉ áp dụng cho STD/VIP) được giảm 20,000đ/vé.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 4.5 [Mức Dễ — ★☆☆]: Tái Cấu Trúc Switch Lồng Sâu 3 Cấp (Hotel Room Billing)")
    add_p(
        doc,
        "Đề bài: Viết lại bài toán tính tiền khách sạn sao cho KHÔNG CÓ bất kỳ câu lệnh switch nào nằm lồng bên trong một case khác:\n"
        "• Tách GetRoomRate(string roomClass): \"STANDARD\" (600,000đ), \"DELUXE\" (950,000đ), \"SUITE\" (1,800,000đ).\n"
        "• Tách GetDayMultiplier(string dayType): \"WEEKDAY\" (x1.0), \"WEEKEND\" (x1.25), \"HOLIDAY\" (x1.50).\n"
        "• Hàm tổng hợp kiểm tra lỗi -1m của 2 hàm con, nhân với số đêm nights >= 1 bằng kiểu decimal.",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bài 4.6 [Mức Trung Bình — ★★☆]: Trạm Thu Phí Không Dừng ePass / VETC Mở Rộng")
    add_p(
        doc,
        "Đề bài: Mở rộng Bài mẫu 4.2 thành hàm static decimal CalcElectronicToll(string vehicleType, string passType, bool isPeakHour):\n"
        "• Chuẩn hóa cả hai chuỗi đầu vào. Nếu vehicleType là \"CUUTHUONG\" hoặc \"CONGVU\" -> miễn phí 0m ngay lập tức.\n"
        "• Còn lại giữ bảng phí cơ bản + phụ thu +15% giờ cao điểm, sau đó xét passType: \"LUOT\" (x1.0), \"THANG\" (x0.70 — giảm 30%), \"QUY\" (x0.60 — giảm 40%), khác -> -1m. Kiểm thử đủ 6 Test Cases sau:",
        "Segoe UI",
        9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "vehicleType", "passType", "isPeakHour", "Phí kỳ vọng (VND)"],
        [
            ["TC 01", "\"oto4\"", "\"luot\"", "true", "40,250 VND (35,000 x 1.15)"],
            ["TC 02", "\"OTOTAI\"", "\"THANG\"", "false", "52,500 VND (75,000 x 0.70)"],
            ["TC 03", "\"Container\"", "\"QUY\"", "true", "96,600 VND (140,000 x 1.15 x 0.60)"],
            ["TC 04", "\" cuuthuong \"", "\"LUOT\"", "true", "0 VND (Xe ưu tiên miễn phí)"],
            ["TC 05", "\"XEMAY\"", "\"NAM\"", "false", "-1 (Sai loại vé passType)"],
            ["TC 06", "\"TAUVU\"", "\"LUOT\"", "false", "-1 (Sai loại phương tiện)"],
        ],
        [0.80, 1.35, 1.15, 0.95, 2.75],
    )

    add_heading_3(doc, "Bài 4.7 [Mức Khó — ★★★]: Hệ Thống Điều Phối Sự Cố IT Helpdesk (Triage & SLA)")
    add_p(
        doc,
        "Đề bài: Xây dựng hàm static string RouteSupportTicket(string priorityCode, string moduleCode, out int slaMinutes):\n"
        "• Mức độ ưu tiên priorityCode: \"P1\" (Khẩn cấp — SLA 15 phút), \"P2\" (Cao — SLA 60 phút), \"P3\" (Trung bình — SLA 240 phút), \"P4\" (Thấp — SLA 1440 phút), khác -> SLA -1.\n"
        "• Bộ phận tiếp nhận moduleCode: \"AUTH\" -> \"Nhom Bao Mat\", \"PAY\" -> \"Nhom Thanh Toan\", \"UI\" -> \"Nhom Giao Dien\", \"DB\" -> \"Nhom Co So Du Lieu\", khác -> \"Bo phan Tiep nhan chung\".\n"
        "• Kết hợp thông điệp cảnh báo [CANH BAO EMAIL QUAN LY] bằng biểu thức điều kiện khi priorityCode là \"P1\" hoặc moduleCode == \"PAY\".",
        "Segoe UI",
        9.7,
    )


def _add_part_5_and_6(doc):
    """PHẦN V: TỔNG HỢP BUỔI 09 (KHỞI ĐỘNG + MINI-LAB ĐỒ UỐNG + CAPSTONE + ÔN THI) & PHẦN VI."""
    add_heading_1(doc, "PHẦN V: BÀI TẬP THỰC HÀNH TỔNG HỢP CỦA BUỔI 09")

    add_p(
        doc,
        "Phần tổng hợp kết nối toàn diện cú pháp switch cổ điển, Case Stacking, chuẩn hóa string, switch Expression (.NET 8), "
        "so sánh If vs Switch (CLO2 #1) và Kiến trúc Menu-Driven qua Nhóm A (Phản xạ nhanh) -> Nhóm B (Mini-Lab trọng tâm Quầy Order Đồ Uống IT26M) "
        "-> Nhóm C (Mini Capstone) -> Bộ câu hỏi Tự luận & Trắc nghiệm Ngân hàng Đề thi.",
        "Segoe UI",
        10.0,
    )

    # Nhóm A
    add_heading_2(doc, "1. Nhóm A — Khởi Động Nhanh [Mức Dễ — ★☆☆]: 3 Bài Luyện Phản Xạ Switch–Case")
    add_p(
        doc,
        "• Bài 5.1A (Truy vết CS0163 & Case Stacking — Tự luận nhanh): Xét đoạn code:\n"
        "   int k = 2; switch (k) { case 1: Console.Write(\"1\"); case 2: case 3: Console.Write(\"23\"); break; }\n"
        "   Hỏi: Trình biên dịch C# báo lỗi ở dòng nào? Giải thích nguyên nhân CS0163 và sửa lại đúng để không còn lỗi.\n"
        "   (Đáp án: Lỗi CS0163 tại case 1 vì đã có lệnh Console.Write(\"1\"); mà thiếu break; trước khi rơi sang case 2! Trong khi case 2: đứng liền kề case 3: không có lệnh ở giữa lại hoàn toàn HỢP LỆ nhờ Case Stacking).\n\n"
        "• Bài 5.1B (Chuyển nhanh 3 hàm sang switch Expression 1 dòng): Viết lại bằng '=>' các hàm đổi xếp loại A/B/C/D/F -> nhận xét, đổi số tháng -> số ngày cơ bản (trừ T2), và mã ngôn ngữ \"VI\"/\"EN\"/\"JP\" -> lời chào.\n\n"
        "• Bài 5.1C (Săn bẫy string thô & default): Sửa một hàm nhận mã giảm giá \" sale20 \" không dùng .Trim().ToUpperInvariant() và bổ sung default trả thông báo \"Ma khong hop le\".",
        "Segoe UI",
        9.6,
    )

    # Nhóm B: Mini-Lab Trọng Tâm (Bám sát Slide 37–42)
    add_heading_2(doc, "2. Nhóm B — Thực Hành Trọng Tâm [Mức Trung Bình — ★★☆]: Mini-Lab Quầy Order Đồ Uống IT26M")
    add_p(
        doc,
        "Đề bài (Bài 5.2 — Bám sát Slide 37–42): Xây dựng chương trình Console (.NET 8) mô phỏng quầy thu ngân đồ uống tách bắt buộc 3 hàm static độc lập theo mô hình Boss–Worker:\n"
        "1. static decimal GetDrinkPrice(string drinkCode, out string drinkName): Chuẩn hóa mã bằng .Trim().ToUpperInvariant(). Hỗ trợ đúng 5 mã đồ uống chuẩn thực đơn:\n"
        "   • \"TS01\" -> \"Tra sua Truyen thong\" (25,000đ)   |   \"TS02\" -> \"Tra sua Matcha\" (32,000đ)\n"
        "   • \"CF01\" -> \"Ca phe Sua da\" (22,000đ)          |   \"CF02\" -> \"Bac xiu\" (26,000đ)\n"
        "   • \"TR01\" -> \"Tra dao Cam sa\" (30,000đ)         |   Mã khác -> \"KHONG TON TAI\", trả về -1m.\n"
        "2. static decimal GetSizeSurcharge(char size): Dùng char.ToUpperInvariant(size): 'S' -> 0m; 'M' -> 5,000m; 'L' -> 10,000m; ký tự khác -> -1m.\n"
        "3. static decimal CalcOrderTotal(string drinkCode, char size, int qty, bool isMember): Guard Clause kiểm tra qty < 1 || qty > 50 -> trả về -1m; gọi 2 hàm con kiểm tra âm -> -1m; tính (basePrice + surcharge) * qty; nếu isMember == true nhân thêm 0.90m (giảm 10%).\n"
        "• Yêu cầu kiểm thử: Trong Main(), viết hàm tự động đối chiếu ĐỦ 6 Test Cases sau và in hóa đơn đẹp với định dạng :N0 VND!",
        "Segoe UI",
        9.7,
    )
    add_heading_3(doc, "Bảng 6 Test Cases Kiểm Thử Bắt Buộc Cho Mini-Lab 5.2 (Khớp Slide 40):")
    add_table_custom(
        doc,
        ["Test Case", "Đầu vào (code, size, qty, member)", "Tổng tiền kỳ vọng", "Công thức kiểm chứng & Mục tiêu test biên"],
        [
            ["TC 01", "(\"ts01\", 'l', 2, true)", "63,000 VND", "Chuẩn hóa chữ thường 'ts01'/'l': (25,000 + 10,000) x 2 x 0.90"],
            ["TC 02", "(\"CF02\", 'M', 1, false)", "31,000 VND", "Không có thẻ thành viên: (26,000 + 5,000) x 1"],
            ["TC 03", "(\"TR01\", 'S', 3, true)", "81,000 VND", "Size S phụ thu 0đ + giảm 10%: (30,000 + 0) x 3 x 0.90"],
            ["TC 04", "(\"XX99\", 'M', 1, false)", "-1 (Sai mã đồ uống)", "Kiểm tra nhánh default trong GetDrinkPrice chặn mã không tồn tại"],
            ["TC 05", "(\"TS01\", 'X', 1, false)", "-1 (Sai size ly)", "Kiểm tra nhánh default trong GetSizeSurcharge chặn size khác S/M/L"],
            ["TC 06", "(\"TS01\", 'S', 0, false)", "-1 (Sai số lượng)", "Kiểm tra Guard Clause qty ngoài miền [1..50]"],
        ],
        [0.80, 1.85, 1.45, 2.90],
    )

    # Nhóm C: Mini Capstone
    add_heading_2(doc, "3. Nhóm C — Đồ Án Mini Capstone [Mức Khó — ★★★]: Hệ Thống Đa Dịch Vụ FinanceAndServiceMenuApp")
    add_p(
        doc,
        "Đề bài (Bài 5.3): Tổng hợp toàn bộ kỹ thuật Buổi 09 vào ứng dụng Menu-Driven 4 chức năng (kèm tùy chọn 0 thoát và TryParse chống nhập chữ):\n"
        "• Chức năng 1 — Quầy Order Đồ Uống IT26M: Tích hợp toàn bộ Mini-Lab 5.2 và có chế độ in biên lai chi tiết (Tên món, Size, Số lượng, Chiết khấu, Thành tiền) + tự kiểm 6/6 Test Cases.\n"
        "• Chức năng 2 — Bộ Quy Đổi Tiền Tệ Đa Chiều (VND/USD/EUR/JPY): Áp dụng Tuple Switch Expression '(from, to) switch' và định dạng tiền tệ decimal.\n"
        "• Chức năng 3 — Trạm Thu Phí BOT Thông Minh (GetTollFee & ePass): Chuẩn hóa chuỗi loại xe, tính giờ cao điểm +15% và ưu tiên xe công vụ 0đ.\n"
        "• Chức năng 4 — Tra Cứu Can Chi 12 Con Giáp & Số Ngày Trong Tháng: Dùng switch (year % 12) trả về Con Giáp tương ứng (0=Thân, 1=Dậu, ..., 11=Mùi) kết hợp GetDaysInMonth(m, y).",
        "Segoe UI",
        9.7,
    )

    add_heading_3(doc, "Bảng Rubric Chấm Điểm Đồ Án Mini 5.3 (Thang Điểm 10):")
    add_table_custom(
        doc,
        ["Tiêu chí đánh giá", "Trọng số", "Yêu cầu đạt điểm tối đa"],
        [
            ["1. Cấu trúc switch & Case Stacking (CLO 9.1)", "2.5 điểm", "Dùng switch cổ điển & Case Stacking hợp lý; 0 lỗi CS0163/CS0152; mọi switch đều có default phòng thủ."],
            ["2. Chuẩn hóa & Pattern Matching (CLO 9.2)", "2.5 điểm", "Chuẩn hóa chuỗi .Trim().ToUpperInvariant(), dùng được enum / switch Expression (=>, _, or, when) mạch lạc."],
            ["3. Kiến trúc Menu & Tách hàm (CLO 9.3–9.4)", "3.0 điểm", "Tách ShowMenu, TryReadChoice, Dispatcher & các hàm Worker độc lập; không viết switch lồng sâu > 2 cấp."],
            ["4. Kiểu decimal & Test Cases Biên (CLO 5)", "2.0 điểm", "Dùng decimal cho toàn bộ phép tính tiền, int/decimal.TryParse an toàn và đạt 6/6 Test Cases Quầy Đồ Uống."],
        ],
        [2.25, 1.00, 3.75],
    )

    # 5.4 BTVN & Ngân hàng đề thi
    add_heading_2(doc, "4. Bài Tập Về Nhà & Ôn Tập Ngân Hàng Đề Thi Đề Cương (CLO2 #1, CLO3 & CLO5)")
    add_p(
        doc,
        "A. Câu hỏi Tự luận & Thực hành Ôn tập Trọng tâm Ngân hàng Đề thi (CLO2 chiếm 20% điểm thi):\n"
        "• Câu 1 (CLO2 — Trọng tâm số 1): Trình bày cú pháp, nguyên tắc hoạt động của câu lệnh switch...case trong C#. "
        "So sánh chi tiết sự khác biệt giữa if...else if và switch...case (6 tiêu chí), kèm ví dụ minh họa nên chọn cấu trúc nào và giải thích lý do.\n"
        "• Câu 2 (CLO2): Quy tắc No Implicit Fall-Through (lỗi CS0163) là gì? Phân biệt khi nào một đoạn gom case bị lỗi biên dịch và khi nào là Case Stacking hợp lệ (minh họa qua bài đếm số ngày trong tháng).\n"
        "• Câu 3 (CLO2 Hiện đại): Phân biệt switch statement cổ điển với switch expression C# 8+ (=>, _, or, Relational Pattern, when).\n"
        "• BTVN 1 (Con Giáp & Cung Hoàng Đạo): Nhập ngày/tháng/năm sinh hợp lệ, tra 12 Con Giáp bằng switch (year % 12) và Cung Hoàng Đạo bằng switch (month) kết hợp Toán tử 3 ngôi ngày chuyển giao.\n"
        "• BTVN 2 (Đặt phòng Du lịch theo Menu): Mở rộng Bài 4.5 thành màn hình đặt phòng có chọn hạng phòng, loại ngày và mã giảm giá mùa du lịch.",
        "Segoe UI",
        9.6,
    )

    add_heading_3(doc, "B. Bộ 6 Câu Trắc Nghiệm Nhanh Tự Kiểm Tra Kiến Thức Buổi 09:")
    add_table_custom(
        doc,
        ["Câu", "Nội dung câu hỏi & Phương án trả lời", "Đáp án & Giải thích nhanh"],
        [
            [
                "1",
                "Tại sao đoạn mã: switch(x) { case 1: x++; case 2: x += 5; break; } báo lỗi biên dịch CS0163 trong C#?\nA) Thiếu dấu ; sau switch  B) C# cấm rơi xuyên ngầm khi case 1 đã có câu lệnh nhưng thiếu break  C) Sai kiểu biến x  D) Thiếu default",
                "B (Lỗi CS0163): Mọi case có ít nhất 1 lệnh trong C# bắt buộc kết thúc bằng break/return/throw/goto case.",
            ],
            [
                "2",
                "Với đoạn code: switch(m) { case 4: case 6: case 9: case 11: d = 30; break; }, kỹ thuật này gọi là gì và có hợp lệ không?\nA) Fall-through lỗi  B) Case Stacking hợp lệ  C) Nested switch  D) Ternary operator",
                "B (Case Stacking hợp lệ): Các nhãn rỗng không chứa lệnh xen giữa được phép gom chung vào một khối xử lý.",
            ],
            [
                "3",
                "Trong C#, vì sao cần viết (code ?? \"\").Trim().ToUpperInvariant() trước khi truyền chuỗi vào switch?\nA) Tăng tốc vòng lặp  B) Ép sang kiểu int  C) Tránh trượt nhánh vì null, khoảng trắng thừa và phân biệt HOA/thường  D) Bắt buộc để tránh CS0150",
                "C: C# so sánh string phân biệt HOA/thường và khoảng trắng (\" ts01\" != \"TS01\").",
            ],
            [
                "4",
                "Theo nội dung Mục 4.6 (CLO2 #1), khi gặp bài toán tính tiền điện 4 bậc lũy tiến theo số kWh, ta nên ưu tiên cấu trúc nào?\nA) switch cổ điển  B) if – else if – else  C) Chỉ dùng Case Stacking  D) goto case",
                "B (if – else if – else): Xếp hạng theo các khoảng giá trị số liên tục là sở trường của chuỗi if–else if.",
            ],
            [
                "5",
                "Trong switch Expression của C# (.NET 8), ký tự '_' có ý nghĩa gì?\nA) Kết thúc chương trình  B) Tạo biến toàn cục  C) Discard pattern — tương đương nhánh default bắt mọi trường hợp còn lại  D) Tạm dừng màn hình",
                "C (Discard '_'): Nhánh mặc định bắt buộc hoặc dự phòng trong biểu thức switch.",
            ],
            [
                "6",
                "Khi viết 2 nhánh case trong cùng 1 switch đều khai báo 'int fee = 100;', C# báo lỗi gì và cách sửa nhanh nhất là gì?\nA) CS0128 (trùng biến cục bộ cùng phạm vi switch) -> Đưa biến ra ngoài switch hoặc bọc từng case bằng { }\nB) CS0163 -> Thêm break  C) CS0152 -> Đổi sang enum  D) Lỗi chia 0",
                "A (CS0128): Các nhánh case trong một switch chia sẻ chung một block scope.",
            ],
        ],
        [0.45, 3.65, 2.90],
    )

    # PHẦN VI: TRA CỨU LỖI & QUY CHUẨN NỘP BÀI
    add_heading_1(doc, "PHẦN VI: BẢNG TRA CỨU LỖI BUỔI 09 & QUY CHUẨN ĐÓNG GÓI NỘP BÀI")

    add_table_custom(
        doc,
        ["Lỗi / Hiện tượng C#", "Nguyên nhân bản chất trong Buổi 09", "Cách khắc phục chuẩn mực"],
        [
            ["CS0163 (Fall-through)", "Một nhánh case đã có câu lệnh thực thi nhưng quên break;, return;, hoặc goto case.", "Thêm break; (hoặc return) vào cuối mọi nhánh có câu lệnh."],
            ["CS0152 (Duplicate case)", "Viết hai nhánh case có cùng giá trị hằng số trong cùng một câu lệnh switch.", "Kiểm tra lại toàn bộ danh sách case và gộp/sửa nhãn trùng."],
            ["CS0150 (Constant expected)", "Đặt biến thường (int limit = 10;) ngay sau từ khóa case limit:.", "Đổi sang hằng số const int LIMIT = 10; hoặc viết trực tiếp giá trị literal."],
            ["CS0128 (Trùng biến Scope)", "Khai báo cùng một tên biến cục bộ ở hai nhánh case khác nhau trong cùng switch.", "Khai báo biến ở phía trên switch hoặc bọc riêng từng case trong { ... }."],
            ["Chuỗi lọt vào default", "So sánh string thô khi người dùng gõ chữ thường hoặc dư dấu cách (\" ts01 \").", "Chuẩn hóa (input ?? \"\").Trim().ToUpperInvariant() trước khi switch."],
            ["Dùng || thay 'or' trong case", "Viết sai cú pháp 'case \"A\" || \"B\":' gây lỗi toán tử trên string.", "Dùng Case Stacking (case \"A\": case \"B\":) hoặc 'case \"A\" or \"B\":' (C# 9+)."],
            ["Bẫy score / 10 vượt biên", "Quên Guard [0..100] khiến score = 105 (105/10 = 10 -> nhầm A) hoặc -5 (0 -> nhầm F).", "Luôn viết Guard Clause: if (score < 0 || score > 100) return ...; trước switch."],
            ["CS8509 / SwitchExpressionException", "Biểu thức switch Expression thiếu nhánh '_' mặc định cho giá trị ngoại lệ.", "LUÔN kết thúc switch Expression bằng nhánh mặc định '_ => ...'."],
            ["Switch lồng sâu 3 cấp", "Nhồi switch bên trong case của switch khác làm code rối mù, khó kiểm thử.", "Tách mỗi cấp phân loại thành 1 hàm Worker độc lập (ví dụ GetDrinkPrice + GetSizeSurcharge)."],
        ],
        [1.55, 2.70, 2.75],
    )

    add_callout(
        doc,
        "Quy chuẩn đóng gói & nộp bài thực hành phòng Lab Buổi 09:\n"
        "1. Tạo thư mục theo cú pháp: [MSSV]_[HoVaTen]_LabBuoi09 (Ví dụ: 123456_NguyenVanA_LabBuoi09).\n"
        "2. Bao gồm đầy đủ các Project mã nguồn (.cs/.csproj): Bai1_3_Den_1_7, Bai2_3_Den_2_7, Bai3_3_Den_3_7, Bai4_3_Den_4_7, Bai5_2_MiniLab_DrinkOrder (đạt 6/6 Test Cases), Bai5_3_FinanceAndServiceMenuApp.\n"
        "3. Xóa sạch hai thư mục biên dịch bin/ và obj/ trước khi nén thành tệp .ZIP (giảm dung lượng nộp bài).\n"
        "4. Tự luyện kiểm tra code bằng Tutor AI v7 (BaiTapCShape.pdf + canvas.txt) và nộp lên Canvas / E-Learning ĐH Đông Á trước Buổi 10 (Chương 5: Vòng lặp while, do...while, for & foreach).",
        "QUY CHUẨN ĐÓNG GÓI & NỘP BÀI THỰC HÀNH BUỔI 09",
        "success",
    )


def build_document():
    """Assemble the complete Buổi 09 Word lab manual and save to Lab/."""
    doc = docx.Document()

    for s in doc.sections:
        s.top_margin = Inches(0.75)
        s.bottom_margin = Inches(0.75)
        s.left_margin = Inches(0.75)
        s.right_margin = Inches(0.75)
        configure_header_footer(
            s,
            "KỸ THUẬT LẬP TRÌNH C# (.NET 8) — TÀI LIỆU THỰC HÀNH BUỔI 09",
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
    out_path = os.path.join(out_dir, "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-09.docx")
    doc.save(out_path)
    print(f"Successfully generated Word document at:\n{out_path}")
    return out_path


if __name__ == "__main__":
    docx_file = build_document()
    try:
        convert_docx_to_pdf(docx_file)
    except Exception as exc:
        print(f"PDF export skipped or failed: {exc}")
