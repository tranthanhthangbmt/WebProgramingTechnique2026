# -*- coding: utf-8 -*-
"""
Generate Midterm Practical Exam - Code 01 (70 minutes)
From the 63 C# (.NET 8) Exercises Bank
Tiered difficulty:
  - Weak students: 40% (4.0/10 pts) - Câu 1 & Câu 2
  - Fair students: >= 65% (7.0/10 pts) - Câu 1, 2 & Câu 3
  - Excellent students: 100% (10.0/10 pts) - Câu 1, 2, 3 & Câu 4
Outputs:
  - Lab/De_Thi_Giua_Ky_Ma_01_KTLT_CSharp.docx
  - Lab/De_Thi_Giua_Ky_Ma_01_KTLT_CSharp.pdf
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


def main():
    os.makedirs("Lab", exist_ok=True)
    doc = docx.Document()
    # Compact margins to fit cleanly within 2 pages
    sec = doc.sections[0]
    sec.top_margin = docx.shared.Inches(0.55)
    sec.bottom_margin = docx.shared.Inches(0.55)
    sec.left_margin = docx.shared.Inches(0.7)
    sec.right_margin = docx.shared.Inches(0.7)
    configure_header_footer(
        sec,
        "Đề Thi Thực Hành Giữa Kỳ — Mã đề 01 (70 phút)",
        "Khoa CNTT — Đại học Đông Á | Kỹ thuật Lập trình C# (.NET 8)",
    )

    # Header
    add_p(
        doc,
        "TRƯỜNG ĐẠI HỌC ĐÔNG Á — KHOA CÔNG NGHỆ THÔNG TIN",
        "Segoe UI",
        10.5,
        bold=True,
        color_rgb=(30, 58, 138),
        space_before=2,
        space_after=2,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    add_p(
        doc,
        "ĐỀ KIỂM TRA GIỮA KỲ — MÃ ĐỀ 01",
        "Segoe UI",
        18.0,
        bold=True,
        color_rgb=(15, 23, 42),
        space_before=4,
        space_after=4,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    add_p(
        doc,
        "Học phần: Kỹ thuật Lập trình C# (.NET 8) | Thời gian làm bài: 70 phút\nHình thức: Thực hành lập trình trên máy tính (Không sử dụng tài liệu / Internet)",
        "Segoe UI",
        10.5,
        bold=True,
        color_rgb=(13, 148, 136),
        space_before=0,
        space_after=10,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )

    add_callout(
        doc,
        "CẤU TRÚC PHÂN TẦNG ĐỀ THI (THANG ĐIỂM 10.0)",
        [
            "Phần 1 — Mức Cơ bản (5.0 điểm = 50%): Câu 1 (2.5đ) + Câu 2 (2.5đ). Dành cho sinh viên nắm kiến thức nền tảng (Console, if-else, vòng lặp cơ bản).",
            "Phần 2 — Mức Trung bình / Khá (3.0 điểm = 30%, tổng 80%): Câu 3 (3.0đ). Sinh viên khá hoàn thành Phần 1 + Phần 2 đạt 8.0/10 điểm.",
            "Phần 3 — Mức Giỏi / Phân loại (2.0 điểm = 20%, tổng 100%): Câu 4 (2.0đ). Phân loại sinh viên giỏi xử lý năm nhuận và vòng lặp lồng nhau.",
        ],
        "1D4ED8",
    )

    # Câu 1
    add_heading_1(doc, "PHẦN 1: MỨC CƠ BẢN (5.0 ĐIỂM — 50%)")
    add_heading_2(doc, "Câu 1 (2.5 điểm — Tham chiếu Bài 4): Tìm số lớn nhất trong 3 số thực")
    add_p(
        doc,
        "Viết chương trình C# (.NET 8) cho phép người dùng nhập vào 3 số thực a, b, c từ bàn phím. "
        "Tìm và in ra màn hình giá trị lớn nhất (max) trong 3 số đó (làm tròn 2 chữ số thập phân).",
    )
    add_output_block(doc, "Input:  a = 4.5, b = 9.2, c = 7.8\nOutput: So lon nhat trong 3 so la: 9.20")

    # Câu 2
    add_heading_2(doc, "Câu 2 (2.5 điểm — Tham chiếu Bài 1): Tính tổng dãy số S(n) = 1 + 2 + ... + n")
    add_p(
        doc,
        "Viết chương trình nhập vào số nguyên dương n (n > 0). "
        "Sử dụng vòng lặp for hoặc while để tính và in ra tổng S(n) = 1 + 2 + 3 + ... + n.",
    )
    add_output_block(doc, "Input:  n = 10\nOutput: Tong S(10) = 55")

    # Câu 3
    add_heading_1(doc, "PHẦN 2: MỨC KHÁ (3.0 ĐIỂM — TỔNG 80%)")
    add_heading_2(doc, "Câu 3 (3.0 điểm — Tham chiếu Bài 14 & Bài 15): Hàm Số nguyên tố & Ước chung lớn nhất")
    add_p(
        doc,
        "Viết chương trình tổ chức theo các Hàm static độc lập như sau:\n"
        "  a) (1.5 điểm) Viết hàm `static bool IsPrime(int n)` kiểm tra số nguyên n có phải là số nguyên tố hay không.\n"
        "  b) (1.5 điểm) Viết hàm `static int Gcd(int a, int b)` tìm Ước chung lớn nhất (UCLN) của 2 số nguyên dương a, b.\n"
        "  Trong hàm `Main()`, nhập 2 số nguyên dương a, b và gọi 2 hàm trên để in kết quả kiểm tra nguyên tố của a, b và giá trị UCLN(a, b).",
    )
    add_output_block(doc, "Input:  a = 17, b = 24\nOutput: 17 la so nguyen to | 24 khong phai so nguyen to | UCLN(17, 24) = 1")

    # Câu 4
    add_heading_1(doc, "PHẦN 3: MỨC GIỎI / PHÂN LOẠI (2.0 ĐIỂM — TỔNG 100%)")
    add_heading_2(doc, "Câu 4A (1.0 điểm — Tham chiếu Bài 23): Tìm số ngày của tháng trong năm")
    add_p(
        doc,
        "Viết chương trình nhập vào tháng (1..12) và năm. In ra số ngày của tháng đó "
        "(có kiểm tra năm nhuận cho tháng 2: chia hết cho 400 hoặc chia hết cho 4 nhưng không chia hết cho 100).",
    )
    add_output_block(doc, "Input:  thang = 2, nam = 2024 -> Output: Thang 2 nam 2024 co 29 ngay")

    add_heading_2(doc, "Câu 4B (1.0 điểm — Tham chiếu Bài 31): Đổi tiền 200.000 VNĐ")
    add_p(
        doc,
        "Tìm và đếm tất cả các phương án có thể để có tổng đúng 200.000 đồng từ các loại giấy bạc 1.000 đồng, 2.000 đồng và 5.000 đồng "
        "(số lượng mỗi loại >= 0). In ra tổng số phương án tìm được và liệt kê 5 phương án đầu tiên để minh họa.",
    )
    add_output_block(doc, "Output: Tong so phuong an: 1081\n(In kem 5 phuong an dau tien theo dinh dang: x to 1k + y to 2k + z to 5k)")

    docx_path = os.path.join("Lab", "De_Thi_Giua_Ky_Ma_01_KTLT_CSharp.docx")
    pdf_path = os.path.join("Lab", "De_Thi_Giua_Ky_Ma_01_KTLT_CSharp.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
