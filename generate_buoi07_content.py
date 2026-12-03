# -*- coding: utf-8 -*-
"""
Full Content Builder for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-07.docx
BUỔI 7: HÀM VÀ CẤU TRÚC CHƯƠNG TRÌNH (PHẦN 2) —
TRUYỀN THAM SỐ (VALUE, REF, OUT, IN), NẠP CHỒNG HÀM, HÀM GENERIC <T> & ĐỆ QUY (RECURSION)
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
        "BUỔI 7: HÀM VÀ CẤU TRÚC CHƯƠNG TRÌNH (PHẦN 2) — TRUYỀN THAM SỐ (REF/OUT/IN), NẠP CHỒNG HÀM, HÀM GENERIC <T> & ĐỆ QUY",
        "Segoe UI", 11.8, bold=True, color_rgb=(37, 99, 235), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_sess.paragraph_format.space_after = Pt(6)

    p_meta = add_p(
        doc,
        "Học phần: Kỹ thuật Lập trình (4 Tín chỉ: 3 LT + 1 TH/Đồ án) | Môi trường: Visual Studio 2022 / .NET 8.0+ SDK\n"
        "Đối tượng: Sinh viên Lớp IT26M & Khóa 2026 | Thời lượng giảng dạy & thực hành: 3 Tiết (135 Phút Tích hợp)\n"
        "Căn cứ Đề cương: Chương 3 (Mục 3.3, 3.4) | Tham chiếu Giáo trình: Deitel — Visual C# How to Program (6th Ed.), Ch. 7 & Ch. 20",
        "Segoe UI", 9.0, italic=True, color_rgb=(75, 85, 99), align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    p_meta.paragraph_format.space_after = Pt(12)

    add_callout(
        doc,
        "Tài liệu thực hành Buổi 07 được thiết kế theo thang bậc sư phạm 'TỪ DỄ ĐẾN KHÓ — NỀN VỮNG TRƯỚC, NÂNG CAO SAU' "
        "nhằm giúp sinh viên IT26M làm chủ bốn chủ đề trọng tâm của Chương 3 (Phần 2) bằng lập trình thủ tục thuần (hàm static):\n"
        "• Mỗi phần kiến thức (Phần I → Phần IV) gồm:\n"
        "  1. Tóm tắt kiến thức cốt lõi & Quy tắc phòng tránh lỗi biên dịch.\n"
        "  2. Hai Bài Mẫu Có Lời Giải Sẵn: Mã nguồn C# hoàn chỉnh chạy trên .NET 8+, Console Output thực tế và phân tích cơ chế bộ nhớ / Call Stack.\n"
        "  3. Năm Bài Thực Hành Từ Dễ Đến Khó tương ứng trực tiếp với phần đó: gồm 3 Bài Mức Dễ [★☆☆] (có khung gợi ý giúp làm quen nhanh), "
        "1 Bài Mức Trung Bình [★★☆] và 1 Bài Mức Khó [★★★] kèm Bảng Test Cases kiểm thử.\n"
        "• Cuối tài liệu là Phần V — Hệ thống Bài Tập Thực Hành Tổng Hợp Buổi 07 (gồm khởi động nhanh, Mini-Lab Giải PT bậc 2, "
        "Đồ án Mini Capstone có Rubric 10 điểm, Bài về nhà & Ôn thi CLO5/CLO6) và Phần VI — Bảng Tra Cứu Lỗi & Quy Chuẩn Nộp Bài.",
        "LỘ TRÌNH THỰC HÀNH TỪ DỄ ĐẾN KHÓ — BUỔI 07",
        "info",
    )

    add_heading_2(doc, "Hệ Thống Chuẩn Đầu Ra Buổi 7 (Course Learning Outcomes - CLOs)")
    clo_headers = ["Mã CLO", "Mô tả chuẩn đầu ra kỳ vọng (Theo thang đo Bloom)", "Mức độ Bloom"]
    clo_rows = [
        ["CLO 7.1", "Phân tích bản chất vùng nhớ Tham trị (Pass-by-Value) vs Tham chiếu (Alias); giải thích rạch ròi điều kiện và hướng dữ liệu của ref, out, in.", "Mức 4 (Phân tích)"],
        ["CLO 7.2", "Vận dụng thuần thục ref để hoán đổi/cập nhật biến và out (kể cả inline out / discard out _) để xây dựng hàm trả về đa giá trị & mẫu TryParse.", "Mức 3 (Áp dụng)"],
        ["CLO 7.3", "Thiết kế Nạp chồng hàm (Overloading), Tham số tùy chọn, Named Arguments, biểu thức gọn => và viết Hàm Generic <T> kèm ràng buộc IComparable<T>.", "Mức 3 (Áp dụng)"],
        ["CLO 7.4", "Cài đặt hàm Đệ quy (Recursion) đúng Base Case & Recursive Step; theo dõi Call Stack bằng Debugger F11 và đánh giá đánh đổi với vòng lặp.", "Mức 3 & 4 (Áp dụng & Phân tích)"],
    ]
    add_table_custom(doc, clo_headers, clo_rows, [0.95, 4.75, 1.30])

    add_heading_2(doc, "Bảng Phân Bổ Thời Lượng Thực Hành Phòng Lab (3 Tiết — 135 Phút Tích Hợp)")
    timeline_headers = ["Tiết học", "Thời lượng", "Nội dung & Phần thực hành tương ứng", "Mục tiêu hoàn thành tại lớp"]
    timeline_rows = [
        ["Tiết 1", "45 phút", "Phần I: Truyền Tham Số (Value, ref, out, in) — Mục 3.3 Đề cương", "Chạy mẫu 1.1–1.2 và tự code xong 3 bài Dễ (1.3–1.5) + 1.6."],
        ["Tiết 2", "45 phút", "Phần II & III: Overloading, Tham số linh hoạt & Hàm Generic <T> — Mục 3.4", "Chạy mẫu 2.1–3.2 và tự code xong các bài Dễ 2.3–2.5, 3.3–3.5."],
        ["Tiết 3", "45 phút", "Phần IV & V: Tư duy Đệ quy, Debug F11/Call Stack & Bài Tập Tổng Hợp Buổi 07", "Hoàn thành bài Dễ 4.3–4.5, chạy Mini-Lab 5.2 (PT Bậc 2 + <T>) và nhận BTVN."],
    ]
    add_table_custom(doc, timeline_headers, timeline_rows, [0.8, 0.9, 3.2, 2.1])


def _add_part_1(doc):
    """PHẦN I: TRUYỀN THAM SỐ (VALUE, REF, OUT, IN) — MỤC 3.3 ĐỀ CƯƠNG."""
    add_heading_1(doc, "PHẦN I: TRUYỀN THAM SỐ (VALUE, REF, OUT, IN) — MỤC 3.3 ĐỀ CƯƠNG")

    add_p(
        doc,
        "Mặc định khi gọi một hàm trong C#, CLR thực hiện Truyền Tham Trị (Pass-by-Value — Deitel Fig. 7.18): tạo một bản sao của giá trị đối số "
        "vào Stack Frame riêng của hàm con. Nhờ đó dữ liệu gốc được bảo vệ an toàn, nhưng hàm con không thể hoán đổi hoặc trực tiếp sửa biến gốc bên ngoài. "
        "Khi muốn hàm con tác động trực tiếp vào ô nhớ gốc (khái niệm Bí danh — Alias, Fig. 7.19) hoặc trả về nhiều kết quả cùng lúc, C# cung cấp 3 từ khóa mở rộng: ref, out và in.",
        "Segoe UI", 10.0,
    )

    add_table_custom(
        doc,
        ["Cơ chế", "Hướng dữ liệu", "Biến ngoài phải gán trước?", "Quyền đọc / ghi trong hàm con", "Ứng dụng phổ biến"],
        [
            ["Mặc định (Value)", "1 chiều Vào", "Bắt buộc", "Chỉ đọc & sửa bản sao cục bộ", "Hàm tính toán thông thường, bảo vệ dữ liệu gốc"],
            ["ref (Reference)", "2 chiều Vào & Ra", "Bắt buộc (thiếu -> CS0165)", "Vừa đọc được giá trị gốc, vừa sửa trực tiếp ô nhớ gốc", "Hoán đổi Swap(ref a, ref b), cộng dồn điểm/số dư"],
            ["out (Output)", "1 chiều Ra", "Không cần (inline: out int x)", "Cấm đọc trước; BẮT BUỘC gán mọi nhánh trước return (CS0177)", "Trả về đa giá trị (x1, x2), mẫu int.TryParse"],
            ["in (Readonly ref)", "1 chiều Vào", "Bắt buộc", "Đọc trực tiếp ô nhớ gốc, CẤM sửa (CS8331)", "Truyền cấu trúc lớn hiệu năng cao mà vẫn bất biến"],
        ],
        [1.15, 1.05, 1.35, 1.85, 1.60],
    )

    add_callout(
        doc,
        "1. Lỗi CS0165: Biến truyền vào tham số ref chưa được khởi tạo giá trị trước khi gọi hàm.\n"
        "2. Lỗi CS1620: Quên ghi từ khóa ref hoặc out ngay tại vị trí GỌI HÀM (C# bắt buộc ghi tường minh ở cả 2 đầu khai báo và lời gọi).\n"
        "3. Lỗi CS0177: Thoát khỏi hàm (return) trên một nhánh rẽ mà chưa gán giá trị cho tất cả các tham số out.\n"
        "4. Lỗi CS0206: Truyền hằng số (ref 5) hoặc biểu thức (out a + b) thay vì tên biến có ô nhớ thật.\n"
        "5. Mẹo hiện đại C# 7.0+: Có thể khai báo ngay biến nhận kết quả tại lời gọi (Inline out: int.TryParse(s, out int x)) hoặc dùng discard (out _) để bỏ qua giá trị không cần.",
        "5 QUY TẮC VÀNG PHÒNG TRÁNH LỖI KHI DÙNG REF / OUT / IN",
        "warning",
    )

    # 1.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 1.1: Phân Biệt Pass-by-Value vs ref Trong Hoán Đổi & Cộng Dồn Điểm")
    add_p(
        doc,
        "Mục tiêu: Quan sát trực tiếp tại sao SwapFail (tham trị) không làm đổi biến gốc trong Main(), trong khi SwapRef và AddBonusRef (dùng ref) sửa thẳng vào biến gốc.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai1_1
{
    class RefDemo
    {
        // Truyen tham tri: chi doi ban sao x, y trong Stack Frame cua SwapFail
        static void SwapFail(int x, int y)
        {
            int temp = x;
            x = y;
            y = temp;
        }

        // Truyen tham chieu (ref): x va y la bi danh (Alias) tro thang vao a, b o Main
        static void SwapRef(ref int x, ref int y)
        {
            int temp = x;
            x = y;
            y = temp;
        }

        // Cap nhat diem 2 chieu: doc score hien tai, cong bonus va chan tran maxScore
        static void AddBonusRef(ref double score, double bonus, double maxScore)
        {
            score += bonus;
            if (score > maxScore) score = maxScore;
        }

        static void Main()
        {
            int a = 10, b = 25;
            SwapFail(a, b);
            Console.WriteLine($"Sau SwapFail: a = {a}, b = {b}");

            SwapRef(ref a, ref b); // Bat buoc ghi 'ref' tai loi goi!
            Console.WriteLine($"Sau SwapRef : a = {a}, b = {b}");

            double myScore = 8.5;
            AddBonusRef(ref myScore, 2.0, 10.0);
            Console.WriteLine($"Diem sau cong thuong (tran 10): {myScore:F1}");
        }
    }
}""",
        "BaiThucHanh1_1_ValueVsRef.cs",
    )
    add_output_block(
        doc,
        """Sau SwapFail: a = 10, b = 25
Sau SwapRef : a = 25, b = 10
Diem sau cong thuong (tran 10): 10.0""",
    )
    add_p(
        doc,
        "Phân tích kỹ thuật: Khi gọi SwapFail(a, b), CLR sao chép giá trị 10 và 25 sang 2 ô nhớ mới; khi hàm SwapFail kết thúc, Stack Frame bị thu hồi nên a vẫn là 10, b vẫn là 25. "
        "Ngược lại, SwapRef(ref a, ref b) truyền địa chỉ thật của a và b, nên mọi phép gán lên x, y cập nhật tức thì giá trị ở Main().",
        "Segoe UI", 9.2,
    )

    # 1.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 1.2: Hàm Trả Về Đa Giá Trị Với out, Inline out _, và Tham Số Chỉ Đọc in")
    add_p(
        doc,
        "Mục tiêu: Sử dụng out để hàm trả đồng thời kết quả đúng/sai (bool) và hai kết quả tính toán ra ngoài; đồng thời minh họa từ khóa in bảo vệ tham số đầu vào không bị sửa.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai1_2
{
    class OutAndInDemo
    {
        // Chia lay nguyen + du an toan: tra ve false neu chia cho 0
        static bool DivideWithRemainder(int a, int b, out int quotient, out int remainder)
        {
            if (b == 0)
            {
                quotient = 0;  // BAT BUOC gan gia tri cho moi bien out du bi loi!
                remainder = 0; // Neu quen se bi loi bien dich CS0177
                return false;
            }
            quotient = a / b;
            remainder = a % b;
            return true;
        }

        // Ket hop 'in' (chi doc) va 'out' (tra ve 2 gia tri chu vi, dien tich)
        static void CalcCircleStats(in double radius, out double area, out double perimeter)
        {
            // radius = 10; // Neu bo comment se loi CS8331 vi 'in' la readonly!
            area = Math.PI * radius * radius;
            perimeter = 2 * Math.PI * radius;
        }

        static void Main()
        {
            // Cach 1: Inline out (khai bao ngay tai cho goi q, r)
            if (DivideWithRemainder(29, 6, out int q, out int r))
                Console.WriteLine($"29 chia 6 = {q}, du {r}");

            // Cach 2: Dung discard (out _) khi chi quan tam trang thai true/false
            bool valid = DivideWithRemainder(10, 0, out _, out _);
            Console.WriteLine($"Chia cho 0 hop le? {valid}");

            // Ket hop in + out
            CalcCircleStats(5.0, out double area, out double peri);
            Console.WriteLine($"Hinh tron r=5: Chu vi = {peri:F2}, Dien tich = {area:F2}");
        }
    }
}""",
        "BaiThucHanh1_2_OutAndInDemo.cs",
    )
    add_output_block(
        doc,
        """29 chia 6 = 4, du 5
Chia cho 0 hop le? False
Hinh tron r=5: Chu vi = 31.42, Dien tich = 78.54""",
    )

    # Chuỗi bài thực hành Phần I (5 bài: 3 Dễ + 1 Trung bình + 1 Khó)
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần I (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 1.3 [Mức Dễ — ★☆☆]: Nhân Đôi & Đặt Về Không Bằng ref")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm void đơn giản dùng từ khóa ref:\n"
        "• static void DoubleValue(ref int n) — nhân đôi giá trị của biến n truyền vào.\n"
        "• static void ResetIfNegative(ref int n) — nếu n < 0 thì gán n = 0, ngược lại giữ nguyên.\n"
        "Trong Main(): khai báo int x = 7; gọi DoubleValue(ref x); rồi in x (ra 14); khai báo int y = -12; gọi ResetIfNegative(ref y); rồi in y (ra 0).",
        "Segoe UI", 9.7,
    )
    add_p(
        doc,
        "Gợi ý nhanh cho người mới: Đừng quên đặt từ khóa ref ở cả phần khai báo tham số (ref int n) lẫn lúc gọi hàm trong Main (DoubleValue(ref x);).",
        "Segoe UI", 9.1, italic=True, color_rgb=(37, 99, 235),
    )

    add_heading_3(doc, "Bài 1.4 [Mức Dễ — ★☆☆]: Đọc Số Nguyên An Toàn Với Inline out & Kiểm Tra Bằng out _")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm nhỏ thực hành mẫu TryParse hiện đại:\n"
        "• static bool IsNumericString(string s) — chỉ trả về true/false chuỗi s có phải số nguyên hợp lệ không bằng lệnh một dòng: return int.TryParse(s, out _);\n"
        "• static int ReadIntInRange(string prompt, int min, int max) — dùng while (true) và int.TryParse(Console.ReadLine(), out int val) ép người dùng nhập số nằm trong [min..max].\n"
        "Thử nghiệm IsNumericString(\"2026\") (True) và IsNumericString(\"12abc\") (False), sau đó gọi ReadIntInRange(\"Nhap tuoi (18..60): \", 18, 60).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 1.5 [Mức Dễ — ★☆☆]: Tính Tổng & Hiệu Đồng Thời Dùng out")
    add_p(
        doc,
        "Đề bài: Xây dựng hàm static void CalcSumAndDiff(int a, int b, out int sum, out int diff) gán sum = a + b và diff = Math.Abs(a - b) (hiệu không âm).\n"
        "Trong Main(): Gọi thử với 2 cặp số (15, 4) -> sum = 19, diff = 11 và (3, 10) -> sum = 13, diff = 7 bằng cú pháp inline out int s, out int d.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 1.6 [Mức Trung Bình — ★★☆]: Quy Đổi Tổng Số Giây Sang Giờ : Phút : Giây (out)")
    add_p(
        doc,
        "Đề bài: Xây dựng hàm static bool SplitTime(int totalSeconds, out int hours, out int minutes, out int seconds).\n"
        "• Nếu totalSeconds < 0: gán hours = minutes = seconds = 0 và return false.\n"
        "• Ngược lại: hours = totalSeconds / 3600; minutes = (totalSeconds % 3600) / 60; seconds = totalSeconds % 60; return true.\n"
        "Trong Main(): In kết quả định dạng 2 chữ số {hours:D2}:{minutes:D2}:{seconds:D2}.",
        "Segoe UI", 9.7,
    )
    add_table_custom(
        doc,
        ["Test Case", "Đầu vào (totalSeconds)", "Return mong đợi", "Kết quả giờ:phút:giây"],
        [
            ["TC 01", "0", "true", "00:00:00"],
            ["TC 02", "3665", "true", "01:01:05"],
            ["TC 03", "86399", "true", "23:59:59"],
            ["TC 04", "-15", "false", "00:00:00 (Báo lỗi đầu vào âm)"],
        ],
        [0.9, 1.5, 1.3, 3.3],
    )

    add_heading_3(doc, "Bài 1.7 [Mức Khó — ★★★]: Sắp Xếp 3 Số Bằng ref & Giao Dịch Rút Tiền ATM (ref + out)")
    add_p(
        doc,
        "Đề bài: Hoàn thiện 2 bài toán thao tác trực tiếp bộ nhớ:\n"
        "1. static void SortThreeRef(ref double a, ref double b, ref double c): Gọi lại SwapRef nếu cần sao cho sau khi kết thúc, bộ ba luôn thỏa điều kiện a <= b <= c (Test với (9.5, 2.1, 5.4) -> (2.1, 5.4, 9.5)).\n"
        "2. static bool WithdrawSafe(ref long balance, long amount, out string statusMessage): Cho số dư balance khởi tạo (ví dụ 2,000,000đ). Nếu amount <= 0 hoặc amount % 50000 != 0 -> gán statusMessage báo sai bội số 50,000đ, return false (không đổi balance). "
        "Nếu amount > balance -> báo không đủ số dư, return false. Hợp lệ -> trừ thẳng balance -= amount, gán statusMessage thông báo thành công kèm số dư mới và return true.",
        "Segoe UI", 9.7,
    )


def _add_part_2(doc):
    """PHẦN II: NẠP CHỒNG HÀM (OVERLOADING), THAM SỐ TÙY CHỌN & ĐỐI SỐ ĐẶT TÊN."""
    add_heading_1(doc, "PHẦN II: NẠP CHỒNG HÀM (OVERLOADING), THAM SỐ TÙY CHỌN & ĐỐI SỐ ĐẶT TÊN")

    add_p(
        doc,
        "Nạp chồng hàm (Method Overloading — Deitel Mục 7.12, Fig. 7.14) cho phép định nghĩa nhiều hàm CÙNG TÊN trong cùng một lớp nhưng khác Chữ ký hàm (Method Signature = Tên hàm + Danh sách kiểu tham số). "
        "Bên cạnh đó, C# hỗ trợ Tham số Tùy chọn (Optional Parameters — Fig. 7.15), Đối số Đặt tên (Named Arguments) và Hàm Biểu thức Gọn (Expression-Bodied Methods =>) giúp API sạch gọn như thư viện chuẩn .NET.",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "1. Bẫy CS0111 (Trùng chữ ký hàm): Kiểu trả về (Return Type) KHÔNG thuộc về Chữ ký hàm! Do đó viết static int Foo(int x) và static double Foo(int x) trong cùng class sẽ LỖI BIÊN DỊCH.\n"
        "2. Bẫy CS1737 (Sai vị trí tham số mặc định): Mọi tham số tùy chọn (có dấu = giá_trị_hằng) BẮT BUỘC phải đặt ở CUỐI danh sách, sau toàn bộ tham số bắt buộc.\n"
        "3. Bẫy CS0121 (Ambiguous Call): Tránh viết hai hàm nạp chồng đối xứng kiểu (int x, long y) và (long x, int y), vì gọi F(5, 10) khiến trình biên dịch bối rối không biết ép kiểu bên nào.",
        "3 BẪY CẦN TRÁNH TRONG OVERLOADING & OPTIONAL PARAMETERS",
        "warning",
    )

    # 2.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 2.1: Bộ Hàm CalcArea Nạp Chồng & PrintBanner Với Tham Số Tùy Chọn")
    add_p(
        doc,
        "Mục tiêu: Minh họa nạp chồng 3 phiên bản CalcArea theo số lượng tham số (1, 2, 3 tham số) kết hợp PrintBanner dùng Optional Parameter và Named Arguments.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai2_1
{
    class OverloadingAndNamedDemo
    {
        // Phien ban 1 (1 tham so): Dien tich hinh tron
        static double CalcArea(double radius) => Math.PI * radius * radius;

        // Phien ban 2 (2 tham so): Dien tich hinh chu nhat
        static double CalcArea(double width, double height) => width * height;

        // Phien ban 3 (3 tham so): Dien tich hinh thang
        static double CalcArea(double topBase, double bottomBase, double height)
            => (topBase + bottomBase) * height / 2.0;

        // Tham so tuy chon: width = 36 va border = '*' phai dat o cuoi danh sach
        static void PrintBanner(string title, int width = 36, char border = '*')
        {
            string line = new string(border, width);
            Console.WriteLine(line);
            Console.WriteLine($"  {title}");
            Console.WriteLine(line);
        }

        static void Main()
        {
            PrintBanner("KET QUA TINH DIEN TICH"); // Dung ca 2 gia tri mac dinh
            Console.WriteLine($"Hinh tron (r=3)      : {CalcArea(3.0):F2}");
            Console.WriteLine($"Hinh chu nhat (4x6)  : {CalcArea(4.0, 6.0):F2}");
            Console.WriteLine($"Hinh thang (3,7,h=5) : {CalcArea(3.0, 7.0, 5.0):F2}");

            // Named Arguments: dao thu tu truyen & bo qua tham so tuy y!
            PrintBanner("GOI BANG NAMED ARGUMENTS", border: '=', width: 32);
        }
    }
}""",
        "BaiThucHanh2_1_OverloadingNamed.cs",
    )
    add_output_block(
        doc,
        """************************************
  KET QUA TINH DIEN TICH
************************************
Hinh tron (r=3)      : 28.27
Hinh chu nhat (4x6)  : 24.00
Hinh thang (3,7,h=5) : 25.00
================================
  GOI BANG NAMED ARGUMENTS
================================""",
    )

    # 2.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 2.2: Giải Phẫu Giáo Trình Fig. 7.14 (Square) & Fig. 7.15 (Power Tùy Chọn)")
    add_p(
        doc,
        "Mục tiêu: Ôn lại hai ví dụ kinh điển của Deitel Chapter 7: nạp chồng theo KIỂU dữ liệu (int vs double) và thiết lập tham số mặc định cho hàm tính lũy thừa.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai2_2
{
    class TextbookMethodOverloads
    {
        // Fig. 7.14: Cung ten Square, khac kieu tham so + cu phap =>
        static int Square(int x) => x * x;
        static double Square(double x) => x * x;

        // Fig. 7.15: Tinh luy thua voi so mu mac dinh exp = 2 (binh phuong)
        static int Power(int baseVal, int exp = 2)
        {
            int res = 1;
            for (int i = 0; i < exp; i++) res *= baseVal;
            return res;
        }

        static void Main()
        {
            Console.WriteLine($"Square(7) = {Square(7)}, Square(7.5) = {Square(7.5)}");
            Console.WriteLine($"Power(5) = {Power(5)}, Power(2, 5) = {Power(2, 5)}");
            Console.WriteLine($"Power(exp: 4, baseVal: 3) = {Power(exp: 4, baseVal: 3)}");
        }
    }
}""",
        "BaiThucHanh2_2_SquareAndPower.cs",
    )
    add_output_block(
        doc,
        """Square(7) = 49, Square(7.5) = 56.25
Power(5) = 25, Power(2, 5) = 32
Power(exp: 4, baseVal: 3) = 81""",
    )

    # Chuỗi bài thực hành Phần II (5 bài: 3 Dễ + 1 Trung bình + 1 Khó)
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần II (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 2.3 [Mức Dễ — ★☆☆]: Nạp Chồng Hàm Nhân Multiply Đa Dạng Tham Số")
    add_p(
        doc,
        "Đề bài: Viết 3 hàm cùng tên Multiply sử dụng biểu thức gọn =>:\n"
        "• static int Multiply(int a, int b) => a * b;\n"
        "• static int Multiply(int a, int b, int c) => a * b * c;\n"
        "• static double Multiply(double a, double b) => a * b;\n"
        "Gọi thử cả 3 hàm trong Main() với (3, 4), (2, 3, 5) và (2.5, 4.2) rồi in kết quả (12, 30, 10.5).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.4 [Mức Dễ — ★☆☆]: Hàm Chào Hỏi Tham Số Tùy Chọn GreetStudent")
    add_p(
        doc,
        "Đề bài: Viết hàm static void GreetStudent(string name, string className = \"IT26M\", string greeting = \"Xin chao\") "
        "in ra định dạng \"{greeting}, ban {name} (Lop {className})!\".\n"
        "Trong Main(), gọi hàm bằng 4 cách khác nhau:\n"
        "1. Chỉ truyền tên: GreetStudent(\"An\");\n"
        "2. Truyền tên và lớp: GreetStudent(\"Binh\", \"IT26A\");\n"
        "3. Dùng Named Argument đổi lời chào mà GIỮ NGUYÊN lớp mặc định: GreetStudent(\"Chi\", greeting: \"Chuc mung nam moi\");\n"
        "4. Truyền đủ 3 đối số.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.5 [Mức Dễ — ★☆☆]: Viết 4 Hàm Một Dòng Chuẩn C# Hiện Đại (Expression-Bodied =>)")
    add_p(
        doc,
        "Đề bài: Thực hành chuyển đổi các hàm logic đơn giản sang cú pháp => một dòng và chạy kiểm thử trong Main():\n"
        "• static int Cube(int n) — trả về n^3.\n"
        "• static bool IsPositive(double x) — trả về x > 0.\n"
        "• static int MaxTwo(int a, int b) — dùng toán tử ba ngôi ?: trả về số lớn hơn.\n"
        "• static double CelsiusToFahrenheit(double c) — trả về c * 9.0 / 5.0 + 32.0.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.6 [Mức Trung Bình — ★★☆]: Tính Giá Bán Sau Chiết Khấu & Thuế VAT Với Optional + Named Args")
    add_p(
        doc,
        "Đề bài: Viết hàm static double CalcFinalPrice(double basePrice, double discountPercent = 0.0, double vatPercent = 8.0) "
        "tính theo công thức: giaSauGiam = basePrice * (1 - discountPercent / 100.0); thanhToan = giaSauGiam * (1 + vatPercent / 100.0).\n"
        "• Kiểm thử trong Main() với sản phẩm 1,000,000đ theo 4 tình huống: (a) Không giảm giá, VAT mặc định 8%; "
        "(b) Giảm 20%, VAT mặc định 8%; (c) Không giảm giá nhưng chịu VAT 10% bằng Named Argument CalcFinalPrice(1000000, vatPercent: 10); "
        "(d) Giảm 15% và VAT 10%.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 2.7 [Mức Khó — ★★★]: Thiết Kế Hệ Thống Ghi Log Đa Năng & Giải Quyết Bẫy Mơ Hồ (CS0121)")
    add_p(
        doc,
        "Đề bài: Xây dựng bộ hàm LogMessage nạp chồng phục vụ ứng dụng Console thực tế:\n"
        "• Phiên bản 1: static void Log(string message) — gọi tiếp phiên bản 2 với level = \"INFO\" và includeTime = true.\n"
        "• Phiên bản 2: static void Log(string level, string message, bool includeTime = true) — in dạng [HH:mm:ss] [LEVEL] message (hoặc bỏ thời gian nếu includeTime == false).\n"
        "• Thử thách phản tư: Hãy giải thích trong comment vì sao nếu viết thêm hàm static void Log(string message, string author = \"System\") lại gây lỗi nhập nhằng khi gọi Log(\"Test\")!",
        "Segoe UI", 9.7,
    )


def _add_part_3(doc):
    """PHẦN III: HÀM GENERIC <T> & RÀNG BUỘC KIỂU (WHERE T : ICOMPARABLE<T>) — MỤC 3.4."""
    add_heading_1(doc, "PHẦN III: HÀM GENERIC <T> & RÀNG BUỘC KIỂU (IComparable<T>) — MỤC 3.4 ĐỀ CƯƠNG")

    add_p(
        doc,
        "Khi thuật toán bên trong các hàm là GIỐNG HỆT NHAU và chỉ khác kiểu dữ liệu (như Swap hay DisplayArray — Deitel Fig. 20.1 & 20.3), việc nạp chồng nhiều hàm gây lặp code (vi phạm DRY). "
        "Hàm Generic đặt Tham số Kiểu <T> (Type Parameter) ngay sau tên hàm để viết ĐÚNG 1 KHUÔN MẪU duy nhất chạy cho mọi kiểu dữ liệu. "
        "Khi gọi hàm, trình biên dịch C# có khả năng Suy diễn kiểu tự động (Type Inference) dựa vào đối số truyền vào.",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "1. Tại sao không viết được if (y > max) bên trong hàm Generic <T>? Vì trình biên dịch không dám chắc mọi kiểu T đều có toán tử '>' (gây lỗi CS0019).\n"
        "2. Cách giải quyết chuẩn Mục 3.4: Gắn 'tấm vé chứng nhận' where T : IComparable<T> ngay sau danh sách tham số (Deitel Fig. 20.4) rồi dùng a.CompareTo(b):\n"
        "   • a.CompareTo(b) > 0  ==>  a lớn hơn (đứng sau) b.\n"
        "   • a.CompareTo(b) == 0 ==>  a bằng b.\n"
        "   • a.CompareTo(b) < 0  ==>  a nhỏ hơn (đứng trước) b.\n"
        "3. Hàm Generic hỗ trợ đồng thời nhiều tham số kiểu cách nhau bởi dấu phẩy, theo quy ước bắt đầu bằng chữ T: <TKey, TVal>.",
        "BÍ QUYẾT LÀM CHỦ GENERIC <T> & RÀNG BUỘC ICOMPARABLE<T>",
        "tip",
    )

    # 3.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 3.1: Bộ Hàm Generic Swap<T>, DisplayArray<T> & Đa Tham Số <TKey, TVal>")
    add_p(
        doc,
        "Mục tiêu: Viết 1 hàm Swap<T> hoán đổi được cả int lẫn string; 1 hàm DisplayArray<T> thay thế cho 3 hàm trùng lặp trong Fig. 20.1; và hàm nhận 2 kiểu dữ liệu khác nhau.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai3_1
{
    class GenericBasicsDemo
    {
        // Ket hop Generic <T> va tham chieu ref
        static void Swap<T>(ref T a, ref T b)
        {
            T temp = a; // Bien tam mang chinh kieu T
            a = b;
            b = temp;
        }

        // Tu 3 ham DisplayArray (int[], double[], string[]) rut gon con 1 ham!
        static void DisplayArray<T>(T[] arr)
        {
            foreach (T item in arr)
                Console.Write(item + " ");
            Console.WriteLine();
        }

        // Nhieu tham so kieu: TKey va TVal co the khac kieu nhau
        static void DisplayPair<TKey, TVal>(TKey key, TVal val)
        {
            Console.WriteLine($"[{key}] => {val}");
        }

        static void Main()
        {
            int x = 100, y = 200;
            Swap(ref x, ref y); // Suy dien kieu (Type Inference): T = int

            string s1 = "C#", s2 = ".NET 8";
            Swap<string>(ref s1, ref s2); // Ghi tuong minh kieu <string>

            Console.WriteLine($"Swap<int>: x={x}, y={y}");
            Console.WriteLine($"Swap<string>: s1={s1}, s2={s2}");

            DisplayArray(new int[] { 2, 4, 6, 8 });
            DisplayArray(new string[] { "An", "Binh", "Chi" });
            DisplayPair("IT26M", 9.25);
        }
    }
}""",
        "BaiThucHanh3_1_GenericBasics.cs",
    )
    add_output_block(
        doc,
        """Swap<int>: x=200, y=100
Swap<string>: s1=.NET 8, s2=C#
2 4 6 8
An Binh Chi
[IT26M] => 9.25""",
    )

    # 3.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 3.2: Maximum<T> (Fig. 20.4), FindMinMax<T> (+ out) & Clamp<T>")
    add_p(
        doc,
        "Mục tiêu: Sử dụng thành thạo ràng buộc where T : IComparable<T> và .CompareTo() để so sánh tổng quát cho số nguyên, số thực và chuỗi ký tự.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai3_2
{
    class GenericConstraintDemo
    {
        // Deitel Fig. 20.4: Tim lon nhat trong 3 phan tu kieu T bat ky
        static T Maximum<T>(T x, T y, T z) where T : IComparable<T>
        {
            T max = x;
            if (y.CompareTo(max) > 0) max = y;
            if (z.CompareTo(max) > 0) max = z;
            return max;
        }

        // Ket hop Generic <T> + IComparable<T> + tham so 'out'
        static void FindMinMax<T>(T a, T b, out T min, out T max) where T : IComparable<T>
        {
            if (a.CompareTo(b) <= 0) { min = a; max = b; }
            else { min = b; max = a; }
        }

        // Chan gia tri val nam trong khoang [min..max]
        static T Clamp<T>(T val, T min, T max) where T : IComparable<T>
        {
            if (val.CompareTo(min) < 0) return min;
            if (val.CompareTo(max) > 0) return max;
            return val;
        }

        static void Main()
        {
            Console.WriteLine($"Max(15, 42, 27) = {Maximum(15, 42, 27)}");
            Console.WriteLine($"Max(pear, apple, orange) = {Maximum("pear", "apple", "orange")}");

            FindMinMax(7.8, 3.4, out double mn, out double mx);
            Console.WriteLine($"Min={mn}, Max={mx}");

            Console.WriteLine($"Clamp(120, 0, 100) = {Clamp(120, 0, 100)}");
        }
    }
}""",
        "BaiThucHanh3_2_GenericComparable.cs",
    )
    add_output_block(
        doc,
        """Max(15, 42, 27) = 42
Max(pear, apple, orange) = pear
Min=3.4, Max=7.8
Clamp(120, 0, 100) = 100""",
    )

    # Chuỗi bài thực hành Phần III (5 bài: 3 Dễ + 1 Trung bình + 1 Khó)
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần III (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 3.3 [Mức Dễ — ★☆☆]: Hàm Generic In Hai Lần PrintTwice<T> & Kiểm Tra Bằng Nhau IsEqual<T>")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm Generic cơ bản (chưa dùng phức tạp):\n"
        "1. static void PrintTwice<T>(T value) — in ra màn hình: Lan 1: {value} | Lan 2: {value}.\n"
        "2. static bool IsEqual<T>(T a, T b) where T : IComparable<T> — trả về true nếu a.CompareTo(b) == 0, ngược lại trả về false.\n"
        "Kiểm thử trong Main() với (10, 10), (3.14, 3.15) và (\"UDA\", \"UDA\").",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.4 [Mức Dễ — ★☆☆]: Hàm Generic Tìm Giá Trị Nhỏ Hơn MinTwo<T>")
    add_p(
        doc,
        "Đề bài: Dựa theo cấu trúc hàm Maximum<T>, viết hàm static T MinTwo<T>(T a, T b) where T : IComparable<T> trả về giá trị nhỏ hơn giữa a và b.\n"
        "Gợi ý 1 dòng: return a.CompareTo(b) <= 0 ? a : b; — kiểm thử trên 3 kiểu: int (12, 5), double (4.8, 9.1), string (\"Java\", \"C#\").",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.5 [Mức Dễ — ★☆☆]: Hàm Đa Tham Số Kiểu PrintField<TLabel, TValue>")
    add_p(
        doc,
        "Đề bài: Viết hàm static void PrintField<TLabel, TValue>(TLabel label, TValue val) để in đẹp mắt thẻ hồ sơ sinh viên theo dạng \"- {label,-15}: {val}\".\n"
        "Trong Main(), gọi hàm 4 lần với các cặp kiểu khác nhau: (\"Ma Sinh Vien\", \"IT26M001\"), (\"Nam Nhap Hoc\", 2026), (\"Diem Tich Luy\", 8.65), (\"Dat Hoc Bong\", true).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.6 [Mức Trung Bình — ★★☆]: Tìm Kiếm & Đếm Số Lần Xuất Hiện Generic Trong Mảng 1D")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm tiện ích dùng chung cho mọi kiểu mảng có hỗ trợ so sánh:\n"
        "• static bool ContainsItem<T>(T[] arr, T target) where T : IComparable<T> — duyệt vòng lặp foreach, nếu item.CompareTo(target) == 0 thì return true; hết mảng trả về false.\n"
        "• static int CountOccurrences<T>(T[] arr, T target) where T : IComparable<T> — đếm và trả về số lần target xuất hiện trong arr.\n"
        "Test thử với mảng int[] { 5, 2, 5, 8, 5 } (tìm số 5 -> True, 3 lần) và mảng string[] { \"C#\", \"Python\", \"C#\" } (tìm \"Java\" -> False, 0 lần).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 3.7 [Mức Khó — ★★★]: Sắp Xếp 3 Biến Generic (ref + IComparable) & Kiểm Tra Mảng Tăng Dần")
    add_p(
        doc,
        "Đề bài: Kết hợp nhuần nhuyễn ref + Generic <T> + IComparable<T>:\n"
        "1. static void SortThreeGeneric<T>(ref T a, ref T b, ref T c) where T : IComparable<T>: Tái sử dụng Swap<T> để sắp xếp 3 biến theo thứ tự không giảm a <= b <= c.\n"
        "   Kiểm thử thành công với 3 chuỗi (\"Zebra\", \"Cat\", \"Ant\") -> \"Ant, Cat, Zebra\" và 3 số thực (9.2, 1.5, 4.0).\n"
        "2. static bool IsSortedAscending<T>(T[] arr) where T : IComparable<T>: Trả về true nếu mọi phần tử liên tiếp thỏa arr[i].CompareTo(arr[i + 1]) <= 0 (mảng 0 hoặc 1 phần tử mặc định true).",
        "Segoe UI", 9.7,
    )


def _add_part_4(doc):
    """PHẦN IV: TƯ DUY ĐỆ QUY (RECURSION), CALL STACK & ĐÁNH ĐỔI HIỆU NĂNG."""
    add_heading_1(doc, "PHẦN IV: TƯ DUY ĐỆ QUY (RECURSION), CALL STACK & ĐÁNH ĐỔI HIỆU NĂNG")

    add_p(
        doc,
        "Hàm Đệ quy (Recursive Method — Deitel Mục 7.16) là hàm tự gọi lại chính nó để giải quyết một bài toán lớn thông qua bài toán con đồng dạng nhưng kích thước nhỏ hơn. "
        "Mỗi lời gọi đệ quy đẩy thêm một Stack Frame mới lên Method-Call Stack (pha đi xuống) cho tới khi chạm điểm neo, rồi thu hồi và tính ngược kết quả lên (pha hồi quy LIFO — Fig. 7.16).",
        "Segoe UI", 10.0,
    )

    add_callout(
        doc,
        "1. Mọi hàm Đệ quy BẮT BUỘC có đủ 2 thành phần sống còn:\n"
        "   • Điểm neo dừng (Base Case): Trường hợp nhỏ nhất biết ngay kết quả để return thẳng, KHÔNG tự gọi lại.\n"
        "   • Bước thu nhỏ (Recursive Step): Tự gọi lại chính hàm đó với tham số TIẾN SÁT VỀ Base Case.\n"
        "2. Bẫy StackOverflowException: Quên Base Case hoặc truyền tham số không thu nhỏ sẽ đẩy Stack Frame tới cạn kiệt vùng nhớ Stack và làm sập ngay chương trình!\n"
        "3. Kỹ năng Debug Visual Studio: Đặt Breakpoint (F9) bên trong hàm đệ quy -> nhấn F11 (Step Into) -> mở cửa sổ Debug > Windows > Call Stack (Ctrl+Alt+C) để nhìn từng tầng n, n-1, n-2... xếp chồng lên nhau.\n"
        "4. Đánh đổi hiệu năng: Đệ quy code ngắn gọn (Tháp Hà Nội, Euclid GCD, cây thư mục), nhưng đệ quy 2 nhánh như Fibonacci(n) lặp lại vô số phép tính O(2^n); khi vòng lặp for làm được đơn giản thì vòng lặp luôn nhanh và ít tốn RAM hơn.",
        "2 ĐIỀU KIỆN SỐNG CÒN CỦA ĐỆ QUY & KỸ NĂNG DEBUG CALL STACK",
        "info",
    )

    # 4.1 Bài mẫu có lời giải
    add_heading_2(doc, "1. Bài Mẫu Có Lời Giải 4.1: Giai Thừa Factorial (Fig. 7.17), Tổng SumToN & Đếm Ngược Countdown")
    add_p(
        doc,
        "Mục tiêu: Nắm chắc cấu trúc Base Case + Recursive Step trên 3 ví dụ đệ quy tuyến tính dễ hiểu nhất (trả về số nguyên long, int và thủ tục void).",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai4_1
{
    class BasicRecursionDemo
    {
        // Deitel Fig. 7.17: Tinh n!
        static long Factorial(int n)
        {
            if (n <= 1) return 1;            // 1. Base Case: 0! = 1, 1! = 1
            return n * Factorial(n - 1);     // 2. Recursive Step: thu nho ve 1
        }

        // Tinh tong 1 + 2 + ... + n
        static int SumToN(int n)
        {
            if (n <= 0) return 0;            // Base Case
            return n + SumToN(n - 1);        // Recursive Step
        }

        // Ham void de quy dem nguoc
        static void Countdown(int n)
        {
            if (n <= 0)
            {
                Console.WriteLine("Phong!");
                return; // Dung de quy
            }
            Console.Write($"{n}... ");
            Countdown(n - 1);
        }

        static void Main()
        {
            Console.WriteLine($"5! = {Factorial(5)}, 0! = {Factorial(0)}");
            Console.WriteLine($"Tong 1..10 = {SumToN(10)}");
            Countdown(5);
        }
    }
}""",
        "BaiThucHanh4_1_BasicRecursion.cs",
    )
    add_output_block(
        doc,
        """5! = 120, 0! = 1
Tong 1..10 = 55
5... 4... 3... 2... 1... Phong!""",
    )

    # 4.2 Bài mẫu có lời giải
    add_heading_2(doc, "2. Bài Mẫu Có Lời Giải 4.2: Ba Thuật Toán Kinh Điển (Euclid GCD, Đổi Nhị Phân & Tháp Hà Nội)")
    add_p(
        doc,
        "Mục tiêu: Thấy được vẻ đẹp thực sự của đệ quy khi tận dụng cơ chế hồi quy LIFO để in số nhị phân xuôi chiều và giải Tháp Hà Nội (Deitel Fig. 7.24) kết hợp đếm bước bằng ref.",
        "Segoe UI", 9.6, italic=True,
    )
    add_code_block(
        doc,
        """using System;

namespace Buoi07_Bai4_2
{
    class ClassicRecursionDemo
    {
        // 1. Uoc chung lon nhat (Euclid)
        static int GCD(int a, int b)
        {
            a = Math.Abs(a);
            b = Math.Abs(b);
            if (b == 0) return a;
            return GCD(b, a % b);
        }

        // 2. Doi so thap phan sang nhi phan: nho LIFO Stack tu dao chieu!
        static void PrintBinary(int n)
        {
            if (n > 1) PrintBinary(n / 2); // Di xuong truoc
            Console.Write(n % 2);          // In phan du luc hoi quy!
        }

        // 3. Thap Ha Noi (Fig. 7.24) + ref int steps dem tong so buoc (2^n - 1)
        static void Hanoi(int n, char src, char aux, char dest, ref int steps)
        {
            if (n == 1)
            {
                steps++;
                Console.WriteLine($"Buoc {steps}: Dia 1 ({src} -> {dest})");
                return;
            }
            Hanoi(n - 1, src, dest, aux, ref steps);
            steps++;
            Console.WriteLine($"Buoc {steps}: Dia {n} ({src} -> {dest})");
            Hanoi(n - 1, aux, src, dest, ref steps);
        }

        static void Main()
        {
            Console.WriteLine($"GCD(48, 18) = {GCD(48, 18)}");
            Console.Write("13 sang nhi phan = ");
            PrintBinary(13);
            Console.WriteLine();

            int steps = 0;
            Hanoi(3, 'A', 'B', 'C', ref steps);
            Console.WriteLine($"Tong so buoc di chuyen: {steps}");
        }
    }
}""",
        "BaiThucHanh4_2_ClassicRecursion.cs",
    )
    add_output_block(
        doc,
        """GCD(48, 18) = 6
13 sang nhi phan = 1101
Buoc 1: Dia 1 (A -> C)
Buoc 2: Dia 2 (A -> B)
Buoc 3: Dia 1 (C -> B)
Buoc 4: Dia 3 (A -> C)
Buoc 5: Dia 1 (B -> A)
Buoc 6: Dia 2 (B -> C)
Buoc 7: Dia 1 (A -> C)
Tong so buoc di chuyen: 7""",
    )

    # Chuỗi bài thực hành Phần IV (5 bài: 3 Dễ + 1 Trung bình + 1 Khó)
    add_heading_2(doc, "3. Chuỗi Bài Thực Hành Phần IV (Từ Dễ Đến Khó)")

    add_heading_3(doc, "Bài 4.3 [Mức Dễ — ★☆☆]: In Dãy Số Tăng Dần & Giảm Dần (Hiểu Pha Đi Xuống vs Hồi Quy)")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm void đệ quy gần giống nhau để thấy sức mạnh của thứ tự đặt lệnh Console.Write:\n"
        "• static void PrintDesc(int n): In từ n xuống 1 (đặt Console.Write($\"{n} \") TRƯỚC lời gọi PrintDesc(n - 1); khi n <= 0 thì return;).\n"
        "• static void PrintAsc(int n): In từ 1 lên n (gọi PrintAsc(n - 1) TRƯỚC, sau đó mới đặt Console.Write($\"{n} \")).\n"
        "Chạy với n = 5 để quan sát Output: PrintDesc(5) -> \"5 4 3 2 1\" và PrintAsc(5) -> \"1 2 3 4 5\".",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 4.4 [Mức Dễ — ★☆☆]: Tính Tổng Số Chẵn & Tổng Bình Phương Bằng Đệ Quy")
    add_p(
        doc,
        "Đề bài: Thực hành biến đổi công thức truy hồi đơn giản sang C#:\n"
        "1. static int SumEven(int n): Tính S = 2 + 4 + ... + (2*n). Gợi ý: Base case if (n <= 0) return 0; Recursive step: return 2 * n + SumEven(n - 1); (Test n = 4 -> 2+4+6+8 = 20).\n"
        "2. static long SumSquares(int n): Tính S = 1^2 + 2^2 + ... + n^2. Gợi ý: if (n <= 0) return 0; return (long)n * n + SumSquares(n - 1); (Test n = 3 -> 14).",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 4.5 [Mức Dễ — ★☆☆]: Đếm Số Chữ Số (CountDigits) & Tính Lũy Thừa Dương (PowSimple)")
    add_p(
        doc,
        "Đề bài: Viết 2 hàm đệ quy rất phổ biến trong phỏng vấn thực tập:\n"
        "1. static int CountDigits(int n): Đếm số lượng chữ số của số nguyên không âm n. Gợi ý: chuẩn hóa n = Math.Abs(n); nếu n < 10 trả về 1 (Base Case); ngược lại trả về 1 + CountDigits(n / 10). Test: (0) -> 1, (7) -> 1, (2026) -> 4.\n"
        "2. static double PowSimple(double x, int exp): Tính x^exp với exp >= 0 (if (exp == 0) return 1; return x * PowSimple(x, exp - 1);). Test: (2, 5) -> 32.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bài 4.6 [Mức Trung Bình — ★★☆]: Tổng Các Chữ Số & So Sánh Số Bước Gọi Fibonacci(n) (Đệ Quy vs Vòng Lặp)")
    add_p(
        doc,
        "Đề bài:\n"
        "1. static int SumDigits(int n): Tính tổng các chữ số (ví dụ SumDigits(1234) = 1 + 2 + 3 + 4 = 10; gợi ý: if (n < 10) return n; return (n % 10) + SumDigits(n / 10);).\n"
        "2. Viết hàm static long FibRecCount(int n, ref int callCount) tăng callCount++ mỗi lần hàm được gọi, và hàm static long FibLoop(int n) dùng vòng lặp for.\n"
        "   Chạy thử với n = 10, n = 20, n = 35 để ghi nhận callCount tăng vọt ra sao theo cấp số nhân O(2^n) và kiểm chứng hai hàm cho cùng một đáp án!",
        "Segoe UI", 9.7,
    )
    add_table_custom(
        doc,
        ["Giá trị n", "Kết quả Fibonacci(n)", "Số lần gọi Đệ quy (callCount)", "Số bước vòng lặp for"],
        [
            ["n = 5", "5", "15 lần", "4 bước"],
            ["n = 10", "55", "177 lần", "9 bước"],
            ["n = 20", "6,765", "21,891 lần", "19 bước"],
            ["n = 35", "9,227,465", "29,860,703 lần (~30 triệu lần!)", "34 bước"],
        ],
        [1.1, 1.5, 2.5, 1.9],
    )

    add_heading_3(doc, "Bài 4.7 [Mức Khó — ★★★]: Kiểm Tra Chuỗi Đối Xứng Bằng Đệ Quy (IsPalindromeRec) & Thụt Lề Trace Call Stack")
    add_p(
        doc,
        "Đề bài: Viết hàm static bool IsPalindromeRec(string s, int left, int right) kiểm tra chuỗi s từ chỉ số left đến right có đối xứng không (không phân biệt hoa/thường):\n"
        "• Base Case 1: Nếu left >= right -> toàn bộ cặp hai đầu đã khớp -> return true.\n"
        "• Base Case 2: Nếu char.ToLower(s[left]) != char.ToLower(s[right]) -> return false.\n"
        "• Recursive Step: return IsPalindromeRec(s, left + 1, right - 1);\n"
        "Kiểm thử với \"Radar\" (True), \"Level\" (True), \"Hello\" (False) và \"a\" (True). Thử mở rộng thêm tham số bool debugTrace = false để in dấu thụt lề mỗi tầng Stack Frame.",
        "Segoe UI", 9.7,
    )


def _add_part_5_and_6(doc):
    """PHẦN V: BÀI TẬP THỰC HÀNH TỔNG HỢP BUỔI 07 & PHẦN VI: TRA CỨU LỖI / NỘP BÀI."""
    add_heading_1(doc, "PHẦN V: BÀI TẬP THỰC HÀNH TỔNG HỢP CỦA BUỔI 07")

    add_p(
        doc,
        "Phần cuối tổng hợp toàn diện 4 mảng kiến thức trọng tâm của Buổi 07 (ref/out/in, Method Overloading/Optional/Named/=>, Generic <T> + IComparable<T>, và Đệ quy + Debug) "
        "theo lộ trình từ bài khởi động phản xạ nhanh -> Mini-Lab trọng tâm tại lớp -> Đồ án Mini Capstone & Ôn thi cuối kỳ CLO5/CLO6.",
        "Segoe UI", 10.0,
    )

    # Nhóm A: Khởi động nhanh (Mức Dễ)
    add_heading_2(doc, "1. Nhóm A — Khởi Động Nhanh [Mức Dễ — ★☆☆]: 3 Bài Luyện Phản Xạ Tổng Hợp")
    add_p(
        doc,
        "• Bài 5.1A (Truy vết RAM — Tự luận ngắn): Cho hàm static void Mystery(int a, ref int b, out int c) { a += 5; b *= 3; c = a + b; }. "
        "Nếu trong Main có int x = 2, y = 4, z = 99; Mystery(x, ref y, out z); thì giá trị (x, y, z) in ra lần lượt là bao nhiêu?\n"
        "  (Tự kiểm chứng: x vẫn là 2 vì tham trị; y thành 12 vì ref; z bị ghi đè thành 7 + 12 = 19 vì out).\n\n"
        "• Bài 5.1B (Sửa 4 lỗi biên dịch phổ biến): Tạo một file Program.cs mới, chép 4 đoạn code lỗi sau, biên dịch để tự mắt thấy mã lỗi Visual Studio báo (CS0165, CS1620, CS0177, CS0111) rồi sửa lại cho chạy xanh 100%:\n"
        "   (1) int k; DoubleValue(ref k);   (2) SwapRef(x, y);   (3) void F(bool ok, out int r) { if (ok) r = 1; }   (4) int M(int x)=>x; double M(int x)=>x;\n\n"
        "• Bài 5.1C (Nâng cấp hàm sang Generic <T>): Lấy 2 hàm int MaxInt(int a, int b) và double MaxDouble(double a, double b) viết gộp thành 1 hàm duy nhất MaxGeneric<T>(T a, T b) where T : IComparable<T>.",
        "Segoe UI", 9.6,
    )

    # Nhóm B: Mini-Lab Trọng Tâm (Mức Trung Bình)
    add_heading_2(doc, "2. Nhóm B — Thực Hành Trọng Tâm [Mức Trung Bình — ★★☆]: Mini-Lab Phương Trình Bậc 2 + Generic + Đệ Quy")
    add_p(
        doc,
        "Đề bài (Bài 5.2 — Bám sát Slide 40--43): Xây dựng chương trình Console có 3 hàm static phối hợp chặt chẽ (tuân thủ SRP, không đặt Console.WriteLine trong hàm tính toán):\n"
        "1. static void Swap<T>(ref T a, ref T b): Hàm Generic hoán đổi hai biến bất kỳ.\n"
        "2. static int SolveQuadratic(double a, double b, double c, out double x1, out double x2): Giải ax^2 + bx + c = 0:\n"
        "   - Trả về -1 nếu vô số nghiệm (x1 = x2 = double.NaN).\n"
        "   - Trả về 0 nếu vô nghiệm thực (x1 = x2 = double.NaN).\n"
        "   - Trả về 1 nếu có 1 nghiệm (hoặc nghiệm kép x1 = x2, xử lý cả trường hợp suy biến a == 0, b != 0).\n"
        "   - Trả về 2 nếu có 2 nghiệm phân biệt; GỌI LẠI Swap(ref x1, ref x2) nếu x1 > x2 để bảo đảm luôn x1 <= x2 ngay cả khi a < 0!\n"
        "3. static double PowerRec(double baseVal, int exp): Tính baseVal^exp bằng Đệ quy, hỗ trợ cả exp == 0 và exp < 0 (1.0 / PowerRec(baseVal, -exp)).",
        "Segoe UI", 9.7,
    )
    add_heading_3(doc, "Bảng 7 Test Cases Kiểm Thử Chuẩn Cho Bài Mini-Lab 5.2:")
    add_table_custom(
        doc,
        ["Test Case", "Đầu vào", "Return mong đợi", "Giá trị out x1, x2 / Output", "Mục tiêu kiểm thử biên"],
        [
            ["TC 01", "SolveQuadratic(1, -3, 2)", "2", "x1 = 1, x2 = 2", "Hai nghiệm phân biệt (delta > 0)"],
            ["TC 02", "SolveQuadratic(1, -4, 4)", "1", "x1 = 2, x2 = 2", "Nghiệm kép (delta = 0), gán đủ 2 out"],
            ["TC 03", "SolveQuadratic(1, 1, 1)", "0", "NaN, NaN", "Vô nghiệm (delta < 0), không quên gán out"],
            ["TC 04", "SolveQuadratic(0, 2, -8)", "1", "x1 = 4, x2 = 4", "Bẫy a = 0: tránh chia 2*a gây NaN/Infinity"],
            ["TC 05", "SolveQuadratic(0, 0, 0)", "-1", "NaN, NaN", "Phương trình 0x = 0 vô số nghiệm"],
            ["TC 06", "SolveQuadratic(-1, 3, -2)", "2", "x1 = 1, x2 = 2", "Kiểm chứng Swap<double> khi a < 0"],
            ["TC 07", "PowerRec(2, 5) & (2, -2)", "---", "32 và 0.25", "Kiểm tra đệ quy mũ dương và mũ âm"],
        ],
        [0.8, 1.55, 1.0, 1.45, 2.2],
    )

    add_heading_2(doc, "3. Nhóm B — Bài Tập Thực Hành 5.3 [Mức Trung Bình — ★★☆]: Bộ Tiện Ích Thống Kê ArrayMathHelper")
    add_p(
        doc,
        "Đề bài: Xây dựng lớp Program chứa 3 hàm tiện ích làm việc trên mảng số nguyên và tham số linh hoạt:\n"
        "• static bool GetArrayStats(int[] arr, out int min, out int max, out double avg): Nếu mảng null hoặc rỗng gán 0 hết và return false; ngược lại tìm min, max, trung bình cộng (chia thực) và return true.\n"
        "• static int CountInRange<T>(T[] arr, T low, T high) where T : IComparable<T>: Đếm có bao nhiêu phần tử thuộc đoạn [low..high] dùng .CompareTo().\n"
        "• static void PrintArrayStyled<T>(T[] arr, string separator = \", \", string prefix = \"[\", string suffix = \"]\"): Dùng Optional Parameters in mảng gọn đẹp (ví dụ [10, 20, 30]).",
        "Segoe UI", 9.7,
    )

    # Nhóm C: Đồ án Mini Capstone & Về Nhà (Mức Khó)
    add_heading_2(doc, "4. Nhóm C — Đồ Án Mini Capstone [Mức Khó — ★★★]: Ứng Dụng Khám Phá Thuật Toán AlgoExplorerApp")
    add_p(
        doc,
        "Đề bài: Xây dựng một ứng dụng Console có Menu tương tác lặp lại (dùng chung toàn bộ kỹ thuật Chương 3 — Buổi 06 + Buổi 07):\n"
        "• Chức năng 1 — Giải Phương trình Bậc 2 An toàn: Tái sử dụng SolveQuadratic(..., out x1, out x2) & Swap<double>.\n"
        "• Chức năng 2 — Mô phỏng Tháp Hà Nội & Kiểm chứng Công thức 2^n - 1: Nhập số đĩa n (1..6, dùng TryParse giới hạn an toàn để không in quá dài), gọi Hanoi(n, 'A', 'B', 'C', ref steps) rồi đối chiếu tổng bước steps thu được với (int)Math.Pow(2, n) - 1.\n"
        "• Chức năng 3 — So sánh Đa kiểu & Chặn khoảng Generic: Cho phép nhập 3 giá trị (hoặc chạy bộ test sẵn cho int, double, string) gọi Maximum<T>, FindMinMax<T> và Clamp<T>.\n"
        "• Chức năng 4 — Bộ công cụ Đệ quy Số học: Nhập 2 số nguyên dương -> tính GCD(a, b) bằng đệ quy Euclid, tổng chữ số SumDigits(a) và đổi sang Nhị phân PrintBinary(a).\n"
        "• Yêu cầu Clean Code: Tách riêng ShowMenu(), ReadIntSafe(prompt, min, max), tuyệt đối không copy-paste lặp logic, có xử lý mọi trường hợp nhập chữ sai định dạng.",
        "Segoe UI", 9.7,
    )

    add_heading_3(doc, "Bảng Rubric Chấm Điểm Đồ Án Mini 5.4 (Thang Điểm 10):")
    add_table_custom(
        doc,
        ["Tiêu chí đánh giá", "Trọng số", "Yêu cầu đạt điểm tối đa"],
        [
            ["1. Vận dụng ref / out / in chuẩn xác", "2.5 điểm", "Dùng out cho đa giá trị và TryParse; dùng ref chuẩn cho Swap và biến đếm steps Tháp Hà Nội; không dính CS0177."],
            ["2. Hàm Generic <T> & IComparable<T>", "2.5 điểm", "Viết đúng khuôn mẫu Swap<T>, Maximum<T>, Clamp<T> kèm ràng buộc IComparable<T>; không copy-paste hàm theo kiểu dữ liệu."],
            ["3. Tư duy Đệ quy & Xử lý biên", "2.5 điểm", "Hanoi, GCD, PrintBinary, PowerRec đủ Base Case và Recursive Step tiến sát điểm dừng; chặn biên n để không StackOverflow."],
            ["4. Overloading / Optional / Tách UI SRP", "1.5 điểm", "Hàm tính toán tách biệt hoàn toàn với Console.WriteLine; Menu dùng TryParse bền vững, hỗ trợ Optional/Named Args."],
            ["5. Clean Code & Trình bày Console", "1.0 điểm", "Đặt tên chuẩn PascalCase/camelCase, code thụt lề sạch, giải thích rõ ràng khi chạy Demo & Debug F11."],
        ],
        [2.2, 1.0, 3.8],
    )

    # 5.5 Ôn tập Ngân hàng Đề thi & Trắc nghiệm
    add_heading_2(doc, "5. Bài Tập Về Nhà & Ôn Tập Ngân Hàng Đề Thi Đề Cương (CLO5 & CLO6)")
    add_p(
        doc,
        "A. Ba câu hỏi Tự luận chuẩn Đề cương Mục 8.2 (Thang chấm 2.0đ = 1.0đ Lý thuyết bản chất + 1.0đ Code C# minh họa):\n"
        "• Câu hỏi 1 (CLO5): So sánh sự khác nhau giữa truyền tham số theo giá trị (Pass-by-Value), từ khóa ref và từ khóa out trong C# về điều kiện khởi tạo biến trước khi gọi, "
        "quyền đọc/ghi trong thân hàm và cho ví dụ minh họa hàm chia lấy nguyên và dư dùng out.\n"
        "• Câu hỏi 2 (CLO6): Thế nào là Nạp chồng hàm (Method Overloading) và Hàm Generic <T>? Vì sao hàm tìm Max<T> cần thêm ràng buộc where T : IComparable<T>? Viết code minh họa cả hai.\n"
        "• Câu hỏi 3 (CLO5): Nêu 2 điều kiện bắt buộc của một hàm Đệ quy (Base Case & Recursive Step), giải thích nguyên nhân gây ra lỗi StackOverflowException và khi nào nên ưu tiên vòng lặp thay cho đệ quy.",
        "Segoe UI", 9.6,
    )

    add_heading_3(doc, "B. Bộ 6 Câu Trắc Nghiệm Nhanh Tự Kiểm Tra Kiến Thức Buổi 07:")
    add_table_custom(
        doc,
        ["Câu", "Nội dung câu hỏi & Phương án trả lời", "Đáp án & Giải thích nhanh"],
        [
            ["1", "Khác biệt bắt buộc nhất giữa tham số ref và out là gì?\nA) ref nhanh hơn out  B) ref đòi hỏi biến ngoài khởi tạo trước, out bắt buộc hàm con gán trước khi thoát  C) out chỉ dùng cho int  D) Không khác gì nhau", "B: Biến vào ref phải có giá trị sẵn; biến vào out không cần khởi tạo trước nhưng hàm con bắt buộc gán đủ mọi nhánh."],
            ["2", "Cặp khai báo static int F(int a) và static double F(int a) cùng lớp có hợp lệ không?\nA) Có, vì khác kiểu trả về  B) Không, báo lỗi CS0111  C) Chỉ lỗi khi gọi  D) Hợp lệ nếu thêm ref", "B (CS0111): Kiểu trả về (Return Type) KHÔNG nằm trong Chữ ký hàm (Method Signature) của C#."],
            ["3", "Vì sao khai báo static void Show(int x = 1, int y) gây lỗi biên dịch?\nA) Thiếu return  B) x và y cùng kiểu int  C) Tham số tùy chọn không đứng cuối danh sách  D) Sai tên hàm", "C (CS1737): Tham số mặc định (= 1) bắt buộc phải đặt sau mọi tham số bắt buộc."],
            ["4", "Trong hàm Generic static T Max<T>(T a, T b), để gọi được a.CompareTo(b) cần thêm gì?\nA) where T : new()  B) where T : struct  C) where T : IComparable<T>  D) Không cần thêm gì", "C (IComparable<T>): Bảo đảm kiểu T hỗ trợ phương thức so sánh CompareTo() lúc biên dịch."],
            ["5", "Nếu viết hàm Đệ quy tính Factorial(n) nhưng quên nhánh điều kiện dừng if (n <= 1) return 1;, lỗi gì xảy ra lúc chạy?\nA) CS0165  B) DivideByZeroException  C) FormatException  D) StackOverflowException", "D (StackOverflowException): Đệ quy gọi vô hạn làm đầy bộ nhớ ngăn xếp Stack."],
            ["6", "Với bài toán Tháp Hà Nội gồm n = 4 đĩa, số bước di chuyển tối thiểu là bao nhiêu?\nA) 7 bước  B) 15 bước  C) 16 bước  D) 31 bước", "B (15 bước): Áp dụng công thức 2^n - 1 = 2^4 - 1 = 15."],
        ],
        [0.45, 3.65, 2.9],
    )

    # PHẦN VI: TRA CỨU LỖI & NỘP BÀI
    add_heading_1(doc, "PHẦN VI: BẢNG TRA CỨU LỖI BUỔI 07 & QUY CHUẨN ĐÓNG GÓI NỘP BÀI")

    add_table_custom(
        doc,
        ["Mã lỗi C#", "Nguyên nhân bản chất trong Buổi 07", "Cách khắc phục chuẩn mực"],
        [
            ["CS0165", "Truyền biến chưa được gán giá trị vào tham số ref.", "Khởi tạo giá trị cho biến trước khi gọi, hoặc đổi sang dùng out."],
            ["CS1620", "Quên viết từ khóa ref hoặc out ngay tại dòng gọi hàm.", "Ghi đầy đủ ref / out ở cả dòng khai báo lẫn dòng gọi hàm."],
            ["CS0177", "Hàm kết thúc (hoặc rẽ nhánh return) trước khi gán giá trị cho tham số out.", "Bảo đảm mọi nhánh if/else đều gán biến out trước khi return."],
            ["CS0206", "Truyền hằng số (ref 5) hoặc biểu thức (out a + b) vào tham số ref/out.", "Khai báo một biến cụ thể rồi mới truyền vào ref/out."],
            ["CS0111", "Hai hàm trùng tên và danh sách tham số (chỉ khác kiểu trả về).", "Thay đổi số lượng/kiểu tham số hoặc đặt tên hàm khác nhau."],
            ["CS1737", "Đặt tham số tùy chọn (= default) đứng trước tham số bắt buộc.", "Di chuyển toàn bộ tham số tùy chọn về cuối danh sách tham số."],
            ["CS0019", "Dùng toán tử >, <, >=, <= trực tiếp trên kiểu Generic <T> chưa ràng buộc.", "Thêm where T : IComparable<T> và so sánh bằng a.CompareTo(b)."],
            ["CS0311", "Truyền vào hàm Generic kiểu không thỏa mãn ràng buộc IComparable<T>.", "Chỉ truyền kiểu hỗ trợ so sánh như int, double, char, string, DateTime."],
            ["CS0121", "Lời gọi nạp chồng bị mơ hồ (nhiều phiên bản khớp ngang nhau).", "Chỉnh lại chữ ký hàm hoặc chỉ rõ kiểu đối số / Named Argument."],
            ["StackOverflow", "Lỗi Runtime do hàm Đệ quy thiếu Base Case hoặc không thu nhỏ tiến về điểm dừng.", "Kiểm tra lại điều kiện thoát đệ quy và đảm bảo n thực sự giảm về Base Case."],
        ],
        [1.15, 2.85, 3.0],
    )

    add_callout(
        doc,
        "Quy chuẩn đóng gói & nộp bài thực hành phòng Lab Buổi 07:\n"
        "1. Tạo thư mục theo cú pháp: [MSSV]_[HoVaTen]_LabBuoi07 (Ví dụ: 123456_NguyenVanA_LabBuoi07).\n"
        "2. Sắp xếp các Project rõ ràng theo từng phần đã làm (ví dụ: Bai1_3_Den_1_7_RefOut, Bai2_3_Den_2_7_Overload, Bai3_3_Den_3_7_Generic, Bai4_3_Den_4_7_Recursion, Bai5_2_MiniLab_PTBac2, Bai5_4_AlgoExplorerApp).\n"
        "3. Xóa hai thư mục biên dịch bin/ và obj/ trước khi nén thành tệp .ZIP.\n"
        "4. Nộp lên hệ thống Canvas / E-Learning Đại học Đông Á trước khi bắt đầu Buổi 08 (Lưu đồ Thuật toán, Mã giả & Cấu trúc Điều khiển If–Else).",
        "QUY CHUẨN ĐÓNG GÓI & NỘP BÀI THỰC HÀNH BUỔI 07",
        "success",
    )


def build_document():
    """Assemble the complete Buổi 07 Word lab manual and save to Lab/."""
    doc = docx.Document()

    for s in doc.sections:
        s.top_margin = Inches(0.75)
        s.bottom_margin = Inches(0.75)
        s.left_margin = Inches(0.75)
        s.right_margin = Inches(0.75)
        configure_header_footer(
            s,
            "KỸ THUẬT LẬP TRÌNH C# (.NET 8) — TÀI LIỆU THỰC HÀNH BUỔI 07",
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
    out_path = os.path.join(out_dir, "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-07.docx")
    doc.save(out_path)
    print(f"Successfully generated Word document at:\n{out_path}")
    return out_path


if __name__ == "__main__":
    docx_file = build_document()
    try:
        convert_docx_to_pdf(docx_file)
    except Exception as exc:
        print(f"PDF export skipped or failed: {exc}")
