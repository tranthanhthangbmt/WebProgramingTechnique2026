# -*- coding: utf-8 -*-
"""
Word & PDF Lab Manual Generator for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-15.docx & .pdf
Session 15: Lab 03 — Parallel Arrays, 2D Cinema Matrix, Text Analytics & Dirty CSV Cleaner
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
    configure_header_footer(doc.sections[0], "Học phần Kỹ thuật lập trình (C# .NET 8) — Buổi 15: Lab 03", "Khoa CNTT — Đại học Đông Á | IT26M")

    add_p(doc, "KHOA CÔNG NGHỆ THÔNG TIN — ĐẠI HỌC ĐÔNG Á", "Segoe UI", 10.5, bold=True, color_rgb=(30, 58, 138), space_before=4, space_after=4, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "TÀI LIỆU HƯỚNG DẪN THỰC HÀNH\nKỸ THUẬT LẬP TRÌNH C# (.NET 8)", "Segoe UI", 20.0, bold=True, color_rgb=(15, 23, 42), space_before=4, space_after=6, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "BUỔI 15: THỰC HÀNH LAB 03 — MẢNG SONG SONG, MA TRẬN 2D,\nXỬ LÝ CHUỖI DOANH NGHIỆP & PHÒNG THỦ NGOẠI LỆ", "Segoe UI", 12.5, bold=True, color_rgb=(13, 148, 136), space_before=0, space_after=10, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_callout(
        doc,
        "MỤC TIÊU BUỔI THỰC HÀNH 15 (LAB 03 — 135 PHÚT)",
        [
            "CLO 15.1: Phối hợp Mảng song song (Parallel Arrays) & Ma trận 2D (char[5,8]) quản lý dữ liệu thực tế.",
            "CLO 15.2: Làm sạch dữ liệu bẩn, đếm tần suất từ và chuẩn hóa văn bản bằng string/StringBuilder.",
            "CLO 15.3: Xây dựng lớp phòng thủ try-catch-finally + TryParse cho từng bản ghi dữ liệu.",
        ],
        "0D9488",
    )

    add_heading_1(doc, "PHẦN 1: 4 BÀI LAB THỰC HÀNH TRỌNG TÂM (.NET 8)")
    examples = [
        ("Lab 1: Mảng Song Song — Quản lý Bảng điểm IT26M & Top 3",
         "Hoán đổi đồng bộ cả tên và điểm khi sắp xếp giảm dần.",
         """using System;
class Program {
    static void SortDesc(string[] names, double[] scores) {
        for (int i = 0; i < scores.Length - 1; i++)
            for (int j = i + 1; j < scores.Length; j++)
                if (scores[j] > scores[i]) {
                    (scores[i], scores[j]) = (scores[j], scores[i]);
                    (names[i], names[j]) = (names[j], names[i]);
                }
    }
    static void Main() {
        string[] names = { "An", "Binh", "Chi", "Dung" };
        double[] scores = { 7.5, 9.2, 8.8, 6.5 };
        SortDesc(names, scores);
        for (int i = 0; i < 3; i++) Console.WriteLine($"Top {i+1}: {names[i]} - {scores[i]}");
    }
}""",
         "Top 1: Binh - 9.2\nTop 2: Chi - 8.8\nTop 3: An - 7.5"),
        ("Lab 2: Ma trận Ghế Rạp Chiếu Phim (char[5, 8]) & try-catch",
         "Bảo vệ tọa độ đặt ghế bằng IndexOutOfRangeException.",
         """using System;
class Program {
    static void BookSeat(char[,] seats, int r, int c) {
        try {
            if (seats[r, c] == 'X') Console.WriteLine("Ghe da co nguoi dat!");
            else { seats[r, c] = 'X'; Console.WriteLine($"Dat ghe ({r},{c}) thanh cong!"); }
        } catch (IndexOutOfRangeException) {
            Console.WriteLine($"Loi: Toa do ({r},{c}) nam ngoai so do rap!");
        }
    }
    static void Main() {
        char[,] seats = new char[5, 8];
        BookSeat(seats, 2, 5);
        BookSeat(seats, 9, 9);
    }
}""",
         "Dat ghe (2,5) thanh cong!\nLoi: Toa do (9,9) nam ngoai so do rap!"),
        ("Lab 3: Phân tích Văn bản & Đếm tần suất từ",
         "Tách từ bằng Split và đếm bằng 2 mảng song song.",
         """using System;
class Program {
    static void Main() {
        string text = "Hoc C# that thu vi, hoc lap trinh C#";
        string[] words = text.ToLower().Split(new[] {' ', ',', '.'}, StringSplitOptions.RemoveEmptyEntries);
        Console.WriteLine($"Tong so tu: {words.Length}");
    }
}""",
         "Tong so tu: 9"),
        ("Lab 4 (Thử thách Lab 03): Phân tích Chuỗi Đơn hàng CSV bẩn",
         "Tách trường Split('|'), bắt lỗi từng dòng bằng try-catch và tính tổng doanh thu.",
         """using System;
class Program {
    static void Main() {
        string[] rawOrders = {
            "SP01 | Ban phim co | 1500000 | 2",
            "SP02 | Chuot gaming | abc | 1",
            "SP03 | Man hinh 24 | 3200000 | 1"
        };
        decimal total = 0;
        foreach (string line in rawOrders) {
            try {
                string[] f = line.Split('|');
                if (f.Length != 4) throw new FormatException("Thieu cot");
                decimal price = decimal.Parse(f[2].Trim());
                int qty = int.Parse(f[3].Trim());
                if (price <= 0 || qty <= 0) throw new ArgumentException("Gia/SL <= 0");
                total += price * qty;
            } catch (Exception ex) {
                Console.WriteLine($"Bo qua dong loi [{line}]: {ex.Message}");
            }
        }
        Console.WriteLine($"Tong doanh thu hop le: {total:N0} VND");
    }
}""",
         "Bo qua dong loi [SP02 | Chuot gaming | abc | 1]: The input string 'abc' was not in a correct format.\nTong doanh thu hop le: 6,200,000 VND"),
    ]
    for title, desc, code, out in examples:
        add_heading_2(doc, title)
        add_p(doc, desc)
        add_code_block(doc, code)
        add_output_block(doc, out)

    add_heading_1(doc, "PHẦN 2: RUBRIC CHẤM ĐIỂM LAB 03 (THANG 10)")
    add_table_custom(
        doc,
        ["Tiêu chí", "Điểm", "Mô tả đạt chuẩn"],
        [
            ["Tách trường Split('|') & Trim()", "2.5 đ", "Tách đúng 4 trường, làm sạch khoảng trắng."],
            ["Phòng thủ try-catch từng dòng", "2.5 đ", "Bắt lỗi dòng bẩn và tiếp tục xử lý các dòng hợp lệ."],
            ["Tính doanh thu & Sắp xếp", "3.0 đ", "Dùng decimal chính xác, sắp xếp mặt hàng bán chạy."],
            ["Tổ chức hàm static & Code sạch", "2.0 đ", "Code rõ ràng, hiển thị bảng kết quả thẳng hàng."],
        ],
        [2.0, 1.0, 3.5],
    )

    docx_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-15.docx")
    pdf_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-15.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
