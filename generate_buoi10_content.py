# -*- coding: utf-8 -*-
"""
Word & PDF Lab Manual Generator for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-10.docx & .pdf

Session 10: Chapter 4 (Part 3) — Loops (while, do...while, for),
break & continue, Nested Loops & Menu-Driven Programs (.NET 8)
Aligned with DevPlan_Buoi_10_VongLap_For_While_DoWhile_IT26M.md & Slide_Buoi_10 (45 slides).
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
        "BUỔI 10: CHƯƠNG 4 (PHẦN 3) — CẤU TRÚC LẶP (WHILE, DO...WHILE, FOR),\nBREAK & CONTINUE VÀ VÒNG LẶP LỒNG NHAU",
        "Segoe UI",
        12.5,
        bold=True,
        color_rgb=(13, 148, 136),
        space_before=0,
        space_after=10,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )

    add_callout(
        doc,
        "MỤC TIÊU BUỔI THỰC HÀNH 10 (135 PHÚT — 3 TIẾT)",
        [
            "Nắm vững 3 cấu trúc lặp trong C# (.NET 8): while (kiểm tra trước), do...while (kiểm tra sau, chạy ít nhất 1 lần) và for (đếm bước xác định).",
            "Vận dụng thành thạo biến đếm (counter), biến tích lũy (accumulator) và giá trị canh (sentinel) để xử lý dãy dữ liệu đầu vào.",
            "Kiểm soát luồng lặp an toàn với break (thoát vòng lặp) và continue (bỏ qua lượt hiện tại), tránh lỗi lặp vô tận và off-by-one.",
            "Xây dựng chương trình menu lặp tương tác (do...while + switch) và vẽ hình/bảng cửu chương bằng vòng lặp lồng nhau.",
        ],
        "0D9488",
    )

    add_table_custom(
        doc,
        ["Mã CLO", "Chuẩn đầu ra chi tiết của Buổi 10", "Hoạt động đánh giá"],
        [
            ["CLO 10.1", "Phân biệt và lựa chọn đúng giữa while, do...while và for theo bản chất bài toán.", "Ví dụ 1–3, Trắc nghiệm 1–2"],
            ["CLO 10.2", "Viết vòng lặp kiểm soát bằng biến đếm và giá trị canh (sentinel) có kiểm tra nhập liệu.", "Ví dụ 4–5, Bài tập Mức 1–2"],
            ["CLO 10.3", "Sử dụng break, continue và vòng lặp lồng nhau để giải bài toán số học và in ma trận/hình.", "Ví dụ 6–7, Bài tập Mức 3–4"],
            ["CLO 10.4", "Thiết kế ứng dụng Console có Menu lặp do...while + switch hoàn chỉnh.", "Ví dụ 8, Mini-Lab & Capstone"],
        ],
        [1.0, 3.8, 1.7],
    )

    add_table_custom(
        doc,
        ["Thời lượng", "Nội dung trọng tâm", "Tài liệu / Công cụ"],
        [
            ["00' – 20'", "Ôn tập lý thuyết: while, do...while, for, break & continue", "Phần 1 + Slide 1–18"],
            ["20' – 55'", "Thực hành 8 ví dụ mẫu trên .NET 8 (đối chiếu Output)", "Phần 2 + Visual Studio / VS Code"],
            ["55' – 105'", "Giải bài tập phân tầng (Mức 1 -> Mức 4) & gỡ lỗi", "Phần 3 + Phần 6 (Tra cứu lỗi)"],
            ["105' – 135'", "Mini-Lab Menu Lặp + Trắc nghiệm nhanh + Chấm Rubric", "Phần 4 + Phần 5"],
        ],
        [1.1, 3.4, 2.0],
    )


def _add_part1_theory(doc):
    """Part 1: Core theory for Loops in C#."""
    add_heading_1(doc, "PHẦN 1: CƠ SỞ LÝ THUYẾT TRỌNG TÂM")

    add_heading_2(doc, "1.1. Vòng lặp while (Kiểm tra điều kiện trước)")
    add_p(
        doc,
        "Vòng lặp while kiểm tra biểu thức điều kiện boolean TRƯỚC khi thực hiện thân vòng lặp. "
        "Nếu điều kiện sai ngay từ đầu, thân vòng lặp sẽ không chạy lần nào (0 lần). "
        "Phù hợp khi chưa biết trước số lần lặp (ví dụ: đọc dữ liệu đến khi gặp giá trị canh sentinel).",
    )
    add_code_block(
        doc,
        "while (dieu_kien)\n{\n    // Khối lệnh lặp (cần có lệnh làm thay đổi điều kiện để tránh lặp vô tận)\n}",
    )

    add_heading_2(doc, "1.2. Vòng lặp do...while (Kiểm tra điều kiện sau)")
    add_p(
        doc,
        "Vòng lặp do...while thực hiện thân vòng lặp ÍT NHẤT 1 LẦN rồi mới kiểm tra điều kiện ở cuối. "
        "Lưu ý bắt buộc phải có dấu chấm phẩy (;) ngay sau while (dieu_kien);. "
        "Rất lý tưởng cho bài toán nhập liệu kiểm tra hợp lệ (validation) hoặc hiển thị Menu chương trình.",
    )
    add_code_block(
        doc,
        "do\n{\n    // Chạy ít nhất 1 lần\n} while (dieu_kien);",
    )

    add_heading_2(doc, "1.3. Vòng lặp for (Lặp xác định theo biến đếm)")
    add_p(
        doc,
        "Vòng lặp for gom 3 thành phần vào cùng một dòng: Khởi tạo (chạy 1 lần đầu); "
        "Điều kiện lặp (kiểm tra trước mỗi lượt); Bước nhảy (chạy sau mỗi lượt). "
        "Phù hợp nhất khi biết trước số lần lặp hoặc duyệt dãy số từ a đến b.",
    )
    add_code_block(
        doc,
        "for (int i = 1; i <= n; i++)\n{\n    // Thực hiện với i = 1, 2, ..., n\n}",
    )

    add_heading_2(doc, "1.4. Lệnh điều khiển luồng: break và continue")
    add_table_custom(
        doc,
        ["Lệnh", "Tác dụng trong vòng lặp", "Tình huống sử dụng điển hình"],
        [
            ["break", "Thoát NGAY LẬP TỨC khỏi vòng lặp chứa nó.", "Tìm thấy phần tử cần tìm, gặp số âm dừng nhập, thoát menu."],
            ["continue", "Bỏ qua phần còn lại của lượt hiện tại, nhảy sang lượt kế tiếp.", "Bỏ qua số chẵn/số 0, lọc dữ liệu không hợp lệ."],
        ],
        [1.1, 2.6, 2.8],
    )


def _add_part2_examples(doc):
    """Part 2: 8 worked examples verified on .NET 8."""
    add_heading_1(doc, "PHẦN 2: 8 VÍ DỤ MINH HỌA THỰC TẾ (.NET 8)")

    examples = [
        (
            "Ví dụ 1: Tính tổng 1 + 2 + ... + n bằng vòng lặp while",
            "Minh họa biến đếm i và biến tích lũy sum trong vòng lặp while.",
            """using System;
class Program
{
    static void Main()
    {
        int n = 10;
        int i = 1, sum = 0;
        while (i <= n)
        {
            sum += i;
            i++;
        }
        Console.WriteLine($"Tong tu 1 den {n} la: {sum}");
    }
}""",
            "Tong tu 1 den 10 la: 55",
        ),
        (
            "Ví dụ 2: Kiểm tra nhập liệu hợp lệ bằng do...while",
            "Ép người dùng nhập điểm hợp lệ trong đoạn [0, 10] (mô phỏng qua mảng dữ liệu).",
            """using System;
class Program
{
    static void Main()
    {
        double[] inputs = { -2.5, 11.0, 8.5 };
        int idx = 0;
        double diem;
        do
        {
            diem = inputs[idx++];
            Console.WriteLine($"Thu nhap diem: {diem}");
            if (diem < 0 || diem > 10)
                Console.WriteLine(" -> Loi! Diem phai nam trong [0, 10].");
        } while (diem < 0 || diem > 10);
        Console.WriteLine($"Diem hop le da nhan: {diem}");
    }
}""",
            "Thu nhap diem: -2.5\n -> Loi! Diem phai nam trong [0, 10].\nThu nhap diem: 11\n -> Loi! Diem phai nam trong [0, 10].\nThu nhap diem: 8.5\nDiem hop le da nhan: 8.5",
        ),
        (
            "Ví dụ 3: Vòng lặp Sentinel (-1 để dừng) tính trung bình cộng",
            "Đọc liên tiếp các số nguyên dương cho đến khi gặp -1.",
            """using System;
class Program
{
    static void Main()
    {
        int[] stream = { 7, 9, 8, -1, 10 };
        int idx = 0, sum = 0, count = 0;
        while (true)
        {
            int x = stream[idx++];
            if (x == -1) break;
            sum += x;
            count++;
        }
        double avg = count > 0 ? (double)sum / count : 0;
        Console.WriteLine($"So luong: {count}, Tong: {sum}, Trung binh: {avg:F2}");
    }
}""",
            "So luong: 3, Tong: 24, Trung binh: 8.00",
        ),
        (
            "Ví dụ 4: Tính giai thừa n! bằng vòng lặp for",
            "Sử dụng kiểu long để tránh tràn số với n nhỏ/vừa (ví dụ n = 6).",
            """using System;
class Program
{
    static void Main()
    {
        int n = 6;
        long gt = 1;
        for (int i = 1; i <= n; i++)
        {
            gt *= i;
        }
        Console.WriteLine($"{n}! = {gt}");
    }
}""",
            "6! = 720",
        ),
        (
            "Ví dụ 5: Dùng continue để tính tổng các số lẻ không chia hết cho 3",
            "Minh họa lệnh continue bỏ qua các số chẵn hoặc chia hết cho 3 trong đoạn [1, 15].",
            """using System;
class Program
{
    static void Main()
    {
        int sum = 0;
        Console.Write("Cac so thoa man: ");
        for (int i = 1; i <= 15; i++)
        {
            if (i % 2 == 0 || i % 3 == 0)
                continue;
            Console.Write(i + " ");
            sum += i;
        }
        Console.WriteLine($"\nTong = {sum}");
    }
}""",
            "Cac so thoa man: 1 5 7 11 13 \nTong = 37",
        ),
        (
            "Ví dụ 6: Kiểm tra số nguyên tố tối ưu với break",
            "Duyệt ước từ 2 đến Math.Sqrt(n); nếu thấy ước thì break ngay.",
            """using System;
class Program
{
    static void Main()
    {
        int n = 29;
        bool isPrime = n >= 2;
        for (int i = 2; i * i <= n; i++)
        {
            if (n % i == 0)
            {
                isPrime = false;
                break;
            }
        }
        Console.WriteLine(isPrime ? $"{n} la so nguyen to" : $"{n} khong phai so nguyen to");
    }
}""",
            "29 la so nguyen to",
        ),
        (
            "Ví dụ 7: Vòng lặp lồng nhau in tam giác vuông sao",
            "Vòng ngoài điều khiển số dòng i (1..5), vòng trong in i dấu sao.",
            """using System;
class Program
{
    static void Main()
    {
        int h = 5;
        for (int i = 1; i <= h; i++)
        {
            for (int j = 1; j <= i; j++)
                Console.Write("* ");
            Console.WriteLine();
        }
    }
}""",
            "* \n* * \n* * * \n* * * * \n* * * * * ",
        ),
        (
            "Ví dụ 8: Mô hình Menu lặp do...while + switch",
            "Khung chuẩn cho Mini-Lab: lặp lại menu đến khi người dùng chọn 0.",
            """using System;
class Program
{
    static void Main()
    {
        int[] choices = { 1, 2, 0 };
        int idx = 0, chon;
        do
        {
            chon = choices[idx++];
            Console.WriteLine($"[Menu] Ban chon: {chon}");
            switch (chon)
            {
                case 1: Console.WriteLine(" -> Thuc hien chuc nang 1: Tinh tong"); break;
                case 2: Console.WriteLine(" -> Thuc hien chuc nang 2: Kiem tra nguyen to"); break;
                case 0: Console.WriteLine(" -> Tam biet!"); break;
                default: Console.WriteLine(" -> Lua chon khong hop le!"); break;
            }
        } while (chon != 0);
    }
}""",
            "[Menu] Ban chon: 1\n -> Thuc hien chuc nang 1: Tinh tong\n[Menu] Ban chon: 2\n -> Thuc hien chuc nang 2: Kiem tra nguyen to\n[Menu] Ban chon: 0\n -> Tam biet!",
        ),
    ]

    for title, desc, code, out in examples:
        add_heading_2(doc, title)
        add_p(doc, desc)
        add_code_block(doc, code)
        add_output_block(doc, out)


def _add_part3_exercises(doc):
    """Part 3: 20 tiered exercises (Levels 1-4)."""
    add_heading_1(doc, "PHẦN 3: BÀI TẬP THỰC HÀNH PHÂN TẦNG (20 BÀI)")

    add_heading_2(doc, "Mức 1 — Cơ bản (Làm quen while, do...while, for)")
    m1 = [
        "Bài 1: Nhập số nguyên dương n. In ra các số từ 1 đến n và từ n về 1.",
        "Bài 2: Nhập số nguyên dương n. Tính tổng S = 1 + 2 + ... + n và tổng bình phương 1^2 + 2^2 + ... + n^2.",
        "Bài 3: Nhập số nguyên dương n. Tính tổng các số chẵn từ 2 đến n.",
        "Bài 4: Nhập số nguyên dương n (1 <= n <= 9). In bảng cửu chương của n.",
        "Bài 5: Dùng do...while ép người dùng nhập mật khẩu 'UDA2026', sai quá 3 lần thì khóa và thoát.",
        "Bài 6: Nhập số nguyên dương n. Tính n! (n giai thừa) bằng vòng lặp for.",
    ]
    for item in m1:
        add_p(doc, item)

    add_heading_2(doc, "Mức 2 — Trung bình (Biến đếm, tích lũy, Sentinel)")
    m2 = [
        "Bài 7: Nhập liên tiếp các số nguyên cho đến khi nhập 0 (Sentinel). In ra tổng, số lượng số dương và số lượng số âm.",
        "Bài 8: Nhập số nguyên dương n. Đếm số lượng chữ số và tính tổng các chữ số của n (ví dụ 2026 -> 4 chữ số, tổng = 10).",
        "Bài 9: Nhập số nguyên dương n. Tìm chữ số đảo ngược của n (ví dụ 1234 -> 4321) và kiểm tra số đối xứng.",
        "Bài 10: Nhập số nguyên dương n. Liệt kê tất cả các ước số dương của n và đếm số ước.",
        "Bài 11: Tính tổng chuỗi S(n) = 1 + 1/2 + 1/3 + ... + 1/n (làm tròn 4 chữ số thập phân).",
        "Bài 12: Nhập 10 số nguyên từ bàn phím, tìm giá trị lớn nhất (max) và nhỏ nhất (min) trong 10 số đó.",
    ]
    for item in m2:
        add_p(doc, item)

    add_heading_2(doc, "Mức 3 — Khá (break, continue, số học)")
    m3 = [
        "Bài 13: Nhập số nguyên dương n. Kiểm tra n có phải là số nguyên tố hay không (tối ưu dùng break).",
        "Bài 14: Nhập số nguyên dương n. In ra n số đầu tiên trong dãy Fibonacci (0, 1, 1, 2, 3, 5, ...).",
        "Bài 15: Nhập hai số nguyên dương a và b. Tìm Ước chung lớn nhất (UCLN) bằng thuật toán Euclid và Bội chung nhỏ nhất (BCNN).",
        "Bài 16: Kiểm tra số hoàn hảo (tổng các ước thực sự bằng chính nó, ví dụ 6 = 1 + 2 + 3, 28).",
        "Bài 17: Tính lãi kép ngân hàng: nhập tiền gửi P, lãi suất năm r%, số năm k. In bảng số dư từng năm.",
    ]
    for item in m3:
        add_p(doc, item)

    add_heading_2(doc, "Mức 4 — Nâng cao / CLO2 (Vòng lặp lồng nhau & tư duy thuật toán)")
    m4 = [
        "Bài 18: Dùng vòng lặp lồng nhau in bảng cửu chương đầy đủ từ 2 đến 9 theo dạng cột đẹp mắt.",
        "Bài 19: Nhập chiều cao h. In hình chữ nhật rỗng và tam giác cân bằng dấu sao (*).",
        "Bài 20: Tìm tất cả các số Armstrong có 3 chữ số (abc = a^3 + b^3 + c^3, ví dụ 153 = 1^3 + 5^3 + 3^3).",
    ]
    for item in m4:
        add_p(doc, item)


def _add_part4_minilab_capstone(doc):
    """Part 4: Mini-Lab + Capstone + Rubric."""
    add_heading_1(doc, "PHẦN 4: MINI-LAB, CAPSTONE & RUBRIC ĐÁNH GIÁ")

    add_heading_2(doc, "4.1. Mini-Lab: Chương trình Menu Lặp Xử Lý Số Học")
    add_p(
        doc,
        "Xây dựng ứng dụng Console sử dụng do...while kết hợp switch-case cho phép người dùng chọn lặp lại các chức năng:\n"
        "  1. Nhập số nguyên dương n (kiểm tra n > 0 bằng do...while).\n"
        "  2. Kiểm tra n có phải số nguyên tố.\n"
        "  3. Tính tổng các chữ số của n.\n"
        "  4. In tam giác sao chiều cao n.\n"
        "  0. Thoát chương trình.",
    )

    add_heading_2(doc, "4.2. Bài tập Capstone: Mô phỏng Máy ATM Rút Tiền Lặp")
    add_p(
        doc,
        "Viết chương trình mô phỏng ATM với số dư ban đầu 5.000.000 VNĐ và mã PIN '1234':\n"
        "- Yêu cầu nhập PIN (tối đa 3 lần bằng vòng lặp). Sai 3 lần -> khóa thẻ.\n"
        "- Sau khi đăng nhập thành công, hiển thị Menu lặp: (1) Xem số dư, (2) Rút tiền (kiểm tra bội số 50.000 và <= số dư), "
        "(3) Nạp tiền, (0) Thoát và in tổng số giao dịch đã thực hiện.",
    )

    add_table_custom(
        doc,
        ["Tiêu chí đánh giá", "Trọng số", "Mô tả đạt chuẩn (10/10)"],
        [
            ["Biên dịch & Chạy đúng", "3.0 đ", "Không lỗi cú pháp, xử lý đúng mọi chức năng menu."],
            ["Kiểm soát vòng lặp", "3.0 đ", "Không lặp vô tận, không sai lệch biên (off-by-one), dùng đúng while/for/do...while."],
            ["Kiểm tra đầu vào", "2.0 đ", "Dùng TryParse hoặc do...while chặn nhập số âm/ngoài miền."],
            ["Trình bày & Code sạch", "2.0 đ", "Thụt lề chuẩn, đặt tên biến rõ nghĩa, thông báo thân thiện."],
        ],
        [2.0, 1.0, 3.5],
    )


def _add_part5_quiz(doc):
    """Part 5: 6 quick MCQs."""
    add_heading_1(doc, "PHẦN 5: 6 CÂU HỎI TRẮC NGHIỆM ÔN TẬP")
    qs = [
        ("Câu 1: Vòng lặp nào đảm bảo thân vòng lặp luôn chạy ít nhất 1 lần?", "A. for   B. while   C. do...while   D. foreach   -> Đáp án: C"),
        ("Câu 2: Vòng lặp `for (int i = 0; i < 5; i++)` thực hiện bao nhiêu lần?", "A. 4   B. 5   C. 6   D. Vô tận   -> Đáp án: B"),
        ("Câu 3: Lệnh nào dùng để bỏ qua phần còn lại của lượt lặp hiện tại và chuyển sang lượt tiếp theo?", "A. break   B. return   C. continue   D. goto   -> Đáp án: C"),
        ("Câu 4: Điều gì xảy ra nếu viết `while (i < 10); { i++; }` (có dấu `;` sau while)?", "A. Chạy bình thường   B. Lỗi biên dịch   C. Lặp vô tận nếu i < 10   D. Chạy 1 lần   -> Đáp án: C"),
        ("Câu 5: Vòng lặp lồng nhau `for(i=1..3)` bên ngoài và `for(j=1..4)` bên trong sẽ thực hiện lệnh bên trong bao nhiêu lần?", "A. 7   B. 12   C. 3   D. 4   -> Đáp án: B"),
        ("Câu 6: Giá trị canh (Sentinel) thường dùng với vòng lặp nào?", "A. while / do...while   B. Chỉ dùng được for   C. switch   D. if   -> Đáp án: A"),
    ]
    for q, a in qs:
        add_p(doc, q, bold=True)
        add_p(doc, a)


def _add_part6_errors(doc):
    """Part 6: Common loop errors lookup."""
    add_heading_1(doc, "PHẦN 6: BẢNG TRA CỨU 6 LỖI PHỔ BIẾN KHI DÙNG VÒNG LẶP")
    add_table_custom(
        doc,
        ["Lỗi thường gặp", "Nguyên nhân", "Cách khắc phục"],
        [
            ["Lặp vô tận (Infinite Loop)", "Quên tăng/giảm biến đếm trong while hoặc điều kiện luôn đúng.", "Kiểm tra kỹ bước cập nhật biến điều khiển bên trong thân lặp."],
            ["Sai lệch biên (Off-by-one)", "Nhầm lẫn giữa `<` và `<=` (lặp thiếu hoặc thừa 1 lần).", "Thử tay với n = 1, n = 2 để kiểm tra số lần lặp chính xác."],
            ["Dấu `;` thừa sau for/while", "Viết `for(i=0; i<5; i++);` làm thân lặp trở thành rỗng.", "Xóa dấu `;` ngay sau ngoặc đơn của for và while (chỉ do...while mới có `;`)."],
            ["Quên khởi tạo biến tích lũy", "Không gán `sum = 0` hoặc `gt = 1` trước vòng lặp.", "Luôn khởi tạo giá trị ban đầu cho biến tổng (= 0) và biến tích (= 1)."],
            ["Dùng `double` làm biến đếm", "Sai số dấu phẩy động làm `x == 1.0` không bao giờ đúng.", "Dùng biến đếm `int` hoặc kiểm tra điều kiện `<=` thay vì `==`."],
            ["Đặt `break` sai vị trí", "Đặt `break` ở ngoài `if` làm vòng lặp dừng ngay ở lượt đầu tiên.", "Đảm bảo `break` nằm trong nhánh `if` kiểm tra điều kiện dừng."],
        ],
        [1.8, 2.3, 2.4],
    )


def main():
    os.makedirs("Lab", exist_ok=True)
    doc = docx.Document()
    configure_header_footer(
        doc.sections[0],
        "Học phần Kỹ thuật lập trình (C# .NET 8) — Buổi 10: Vòng lặp & Menu tương tác",
        "Khoa CNTT — Đại học Đông Á | IT26M",
    )
    _add_cover_and_overview(doc)
    _add_part1_theory(doc)
    _add_part2_examples(doc)
    _add_part3_exercises(doc)
    _add_part4_minilab_capstone(doc)
    _add_part5_quiz(doc)
    _add_part6_errors(doc)

    docx_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-10.docx")
    pdf_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-10.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
