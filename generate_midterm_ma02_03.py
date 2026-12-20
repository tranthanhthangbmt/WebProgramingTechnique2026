# -*- coding: utf-8 -*-
"""
Generate Midterm Practical Exams - Code 02 & Code 03 (70 minutes, 2 pages each)
Matched difficulty with Code 01 (50% Basic - 30% Fair - 20% Excellent), no rubric.
"""

import os
import docx
import fitz
from docx.enum.text import WD_ALIGN_PARAGRAPH

from build_lab06_docx import (
    configure_header_footer,
    add_p,
    add_heading_1,
    add_heading_2,
    add_output_block,
    add_callout,
    convert_docx_to_pdf,
)


def build_exam(code_str, questions):
    doc = docx.Document()
    sec = doc.sections[0]
    sec.top_margin = docx.shared.Inches(0.55)
    sec.bottom_margin = docx.shared.Inches(0.55)
    sec.left_margin = docx.shared.Inches(0.7)
    sec.right_margin = docx.shared.Inches(0.7)
    configure_header_footer(
        sec,
        f"Đề Thi Thực Hành Giữa Kỳ — Mã đề {code_str} (70 phút)",
        "Khoa CNTT — Đại học Đông Á | Kỹ thuật Lập trình C# (.NET 8)",
    )

    add_p(doc, "TRƯỜNG ĐẠI HỌC ĐÔNG Á — KHOA CÔNG NGHỆ THÔNG TIN", "Segoe UI", 10.5, bold=True, color_rgb=(30, 58, 138), space_before=2, space_after=2, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, f"ĐỀ KIỂM TRA GIỮA KỲ — MÃ ĐỀ {code_str}", "Segoe UI", 18.0, bold=True, color_rgb=(15, 23, 42), space_before=4, space_after=4, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "Học phần: Kỹ thuật Lập trình C# (.NET 8) | Thời gian làm bài: 70 phút\nHình thức: Thực hành lập trình trên máy tính (Không sử dụng tài liệu / Internet)", "Segoe UI", 10.5, bold=True, color_rgb=(13, 148, 136), space_before=0, space_after=10, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_callout(
        doc,
        "CẤU TRÚC PHÂN TẦNG ĐỀ THI (THANG ĐIỂM 10.0)",
        [
            "Phần 1 — Mức Cơ bản (5.0 điểm = 50%): Câu 1 (2.5đ) + Câu 2 (2.5đ). Dành cho sinh viên nắm kiến thức nền tảng (Console, if-else, vòng lặp cơ bản).",
            "Phần 2 — Mức Trung bình / Khá (3.0 điểm = 30%, tổng 80%): Câu 3 (3.0đ). Sinh viên khá hoàn thành Phần 1 + Phần 2 đạt 8.0/10 điểm.",
            "Phần 3 — Mức Giỏi / Phân loại (2.0 điểm = 20%, tổng 100%): Câu 4 (2.0đ). Phân loại sinh viên giỏi xử lý trường hợp biên và vòng lặp lồng nhau.",
        ],
        "1D4ED8",
    )

    for sec_title, items in questions:
        add_heading_1(doc, sec_title)
        for q_title, q_desc, q_io in items:
            add_heading_2(doc, q_title)
            add_p(doc, q_desc)
            add_output_block(doc, q_io)

    docx_path = os.path.join("Lab", f"De_Thi_Giua_Ky_Ma_{code_str}_KTLT_CSharp.docx")
    pdf_path = os.path.join("Lab", f"De_Thi_Giua_Ky_Ma_{code_str}_KTLT_CSharp.pdf")
    doc.save(docx_path)
    convert_docx_to_pdf(docx_path, pdf_path)
    pages = fitz.open(pdf_path).page_count if os.path.exists(pdf_path) else 0
    print(f"Ma {code_str}: DOCX={os.path.getsize(docx_path):,}B | PDF={os.path.getsize(pdf_path):,}B | Pages={pages}")


def main():
    os.makedirs("Lab", exist_ok=True)

    ma02 = [
        ("PHẦN 1: MỨC CƠ BẢN (5.0 ĐIỂM — 50%)", [
            ("Câu 1 (2.5 điểm — Tham chiếu Bài 5): Kiểm tra hai số thực cùng dấu",
             "Viết chương trình C# (.NET 8) nhập vào 2 số thực a, b từ bàn phím. Kiểm tra và in ra màn hình hai số đó cùng dấu, trái dấu, hay có số bằng 0.",
             "Input:  a = -3.5, b = -7.2\nOutput: Hai so a va b cung dau"),
            ("Câu 2 (2.5 điểm — Tham chiếu Bài 11): Tính tổng các số lẻ <= n",
             "Viết chương trình nhập vào số nguyên dương n (n > 0). Sử dụng vòng lặp for hoặc while để tính và in ra tổng các số nguyên dương lẻ nhỏ hơn hoặc bằng n.",
             "Input:  n = 9\nOutput: Tong cac so le <= 9 la: 25"),
        ]),
        ("PHẦN 2: MỨC KHÁ (3.0 ĐIỂM — TỔNG 80%)", [
            ("Câu 3 (3.0 điểm — Tham chiếu Bài 2 & Bài 3): Hàm Đếm chữ số & Tổng ước số",
             "Viết chương trình tổ chức theo các Hàm static độc lập:\n  a) (1.5 điểm) Viết hàm `static int CountDigits(int n)` đếm số lượng chữ số của số nguyên dương n.\n  b) (1.5 điểm) Viết hàm `static int SumDivisors(int n)` tính tổng tất cả các ước số dương của n.\n  Trong `Main()`, nhập n và gọi 2 hàm trên để in kết quả.",
             "Input:  n = 12\nOutput: So chu so: 2 | Tong cac uoc so: 28"),
        ]),
        ("PHẦN 3: MỨC GIỎI / PHÂN LOẠI (2.0 ĐIỂM — TỔNG 100%)", [
            ("Câu 4A (1.0 điểm — Tham chiếu Bài 6): Giải và biện luận phương trình ax + b = 0",
             "Viết chương trình nhập 2 số thực a, b. Giải và biện luận đầy đủ phương trình bậc nhất ax + b = 0 (xét đủ 3 trường hợp: vô nghiệm, vô số nghiệm, có 1 nghiệm).",
             "Input:  a = 2, b = -5 -> Output: Nghiem x = 2.50"),
            ("Câu 4B (1.0 điểm — Tham chiếu Bài 32): Vẽ tam giác cân đặc bằng dấu sao (*)",
             "Nhập chiều cao h (h > 0). Sử dụng vòng lặp lồng nhau in ra tam giác cân đặc chiều cao h bằng dấu sao (*).",
             "Input:  h = 4 -> Output:\n   *\n  ***\n *****\n*******"),
        ]),
    ]

    ma03 = [
        ("PHẦN 1: MỨC CƠ BẢN (5.0 ĐIỂM — 50%)", [
            ("Câu 1 (2.5 điểm — Tham chiếu Bài 7): Xác định quý của tháng trong năm",
             "Viết chương trình C# (.NET 8) nhập vào một tháng (1..12). Dùng switch-case hoặc if-else cho biết tháng đó thuộc Quý mấy trong năm (Quý 1..4), nếu ngoài 1..12 thì báo lỗi.",
             "Input:  thang = 8\nOutput: Thang 8 thuoc Quy 3"),
            ("Câu 2 (2.5 điểm — Tham chiếu Bài 8): Tính tổng lập phương S(n) = 1³ + 2³ + ... + n³",
             "Viết chương trình nhập vào số nguyên dương n (n > 0). Sử dụng vòng lặp for hoặc while để tính và in ra tổng S(n) = 1^3 + 2^3 + ... + n^3.",
             "Input:  n = 4\nOutput: Tong lap phuong S(4) = 100"),
        ]),
        ("PHẦN 2: MỨC KHÁ (3.0 ĐIỂM — TỔNG 80%)", [
            ("Câu 3 (3.0 điểm — Tham chiếu Bài 29): Hàm Lũy thừa x^y & Số đảo ngược",
             "Viết chương trình tổ chức theo các Hàm static độc lập:\n  a) (1.5 điểm) Viết hàm `static long Power(int x, int y)` tính x mũ y (y >= 0) bằng vòng lặp.\n  b) (1.5 điểm) Viết hàm `static int ReverseNumber(int n)` tìm số đảo ngược của số nguyên dương n.\n  Trong `Main()`, nhập x, y, n và gọi 2 hàm trên để in kết quả.",
             "Input:  x = 2, y = 5, n = 1234\nOutput: 2^5 = 32 | So dao nguoc: 4321"),
        ]),
        ("PHẦN 3: MỨC GIỎI / PHÂN LOẠI (2.0 ĐIỂM — TỔNG 100%)", [
            ("Câu 4A (1.0 điểm — Tham chiếu Bài 22): Giải phương trình bậc hai ax² + bx + c = 0",
             "Viết chương trình nhập 3 số thực a, b, c. Giải và biện luận phương trình ax^2 + bx + c = 0 (xét cả trường hợp a = 0 và delta < 0, delta = 0, delta > 0).",
             "Input:  a = 1, b = -3, c = 2 -> Output: x1 = 2.00, x2 = 1.00"),
            ("Câu 4B (1.0 điểm — Tham chiếu Bài 33): Vẽ hình chữ nhật rỗng kích thước m x n",
             "Nhập 2 số nguyên dương m (số dòng) và n (số cột). Sử dụng vòng lặp lồng nhau in ra hình chữ nhật rỗng viền bằng dấu sao (*).",
             "Input:  m = 3, n = 5 -> Output:\n*****\n*   *\n*****"),
        ]),
    ]

    build_exam("02", ma02)
    build_exam("03", ma03)


if __name__ == "__main__":
    main()
