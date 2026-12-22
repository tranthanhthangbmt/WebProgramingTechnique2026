# -*- coding: utf-8 -*-
"""
Word & PDF Lab Manual Generator for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-14.docx & .pdf
Session 14: Strings (string, StringBuilder, char) & Exception Handling (try-catch-finally)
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
    configure_header_footer(doc.sections[0], "Học phần Kỹ thuật lập trình (C# .NET 8) — Buổi 14: Chuỗi & Ngoại lệ", "Khoa CNTT — Đại học Đông Á | IT26M")

    add_p(doc, "KHOA CÔNG NGHỆ THÔNG TIN — ĐẠI HỌC ĐÔNG Á", "Segoe UI", 10.5, bold=True, color_rgb=(30, 58, 138), space_before=4, space_after=4, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "TÀI LIỆU HƯỚNG DẪN THỰC HÀNH\nKỸ THUẬT LẬP TRÌNH C# (.NET 8)", "Segoe UI", 20.0, bold=True, color_rgb=(15, 23, 42), space_before=4, space_after=6, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "BUỔI 14: CHƯƠNG 5 — XỬ LÝ CHUỖI (STRING, STRINGBUILDER, CHAR)\nVÀ XỬ LÝ NGOẠI LỆ (TRY–CATCH–FINALLY)", "Segoe UI", 12.5, bold=True, color_rgb=(13, 148, 136), space_before=0, space_after=10, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_callout(
        doc,
        "MỤC TIÊU BUỔI THỰC HÀNH 14 (135 PHÚT — 3 TIẾT)",
        [
            "CLO 14.1: Hiểu tính bất biến (Immutable) của string và phân biệt với mảng char[].",
            "CLO 14.2: Thành thạo các hàm của char và string (Split, Trim, Replace, Substring, IndexOf).",
            "CLO 14.3: Dùng StringBuilder tối ưu hiệu năng ghép chuỗi lặp nhiều lần.",
            "CLO 14.4: Bắt ngoại lệ bằng try-catch-finally và xử lý null an toàn (IsNullOrWhiteSpace, ?., ??).",
        ],
        "0D9488",
    )

    add_heading_1(doc, "PHẦN 1: CƠ SỞ LÝ THUYẾT TRỌNG TÂM")
    add_table_custom(
        doc,
        ["Khái niệm", "Bản chất kỹ thuật", "Lưu ý thực hành"],
        [
            ["string (Immutable)", "Chuỗi Unicode UTF-16 bất biến trên Heap.", "Mọi thao tác sửa trả về chuỗi MỚI; phải gán lại."],
            ["char[] (Mutable)", "Mảng ký tự có thể sửa trực tiếp tại chỗ.", "Dùng s.ToCharArray() khi cần sửa từng ký tự."],
            ["StringBuilder", "Vùng đệm ký tự thay đổi trực tiếp (Mutable).", "Dùng trong vòng lặp nối chuỗi lớn."],
            ["try-catch-finally", "Cơ chế bắt và xử lý ngoại lệ runtime.", "Đặt catch lớp con cụ thể trước catch (Exception)."],
        ],
        [1.5, 2.4, 2.6],
    )

    add_heading_1(doc, "PHẦN 2: 6 VÍ DỤ MẪU THỰC TẾ (.NET 8)")
    examples = [
        ("Ví dụ 1: Chuẩn hóa Họ Tên bằng Split & char.ToUpper",
         "Loại bỏ khoảng trắng thừa và viết hoa chữ cái đầu mỗi từ.",
         """using System;
class Program {
    static string NormalizeName(string raw) {
        if (string.IsNullOrWhiteSpace(raw)) return "";
        string[] parts = raw.Trim().ToLower().Split(' ', StringSplitOptions.RemoveEmptyEntries);
        for (int i = 0; i < parts.Length; i++)
            parts[i] = char.ToUpper(parts[i][0]) + parts[i].Substring(1);
        return string.Join(" ", parts);
    }
    static void Main() {
        Console.WriteLine(NormalizeName("  nGUYEN   van   AN "));
    }
}""",
         "Nguyen Van An"),
        ("Ví dụ 2: Hiệu năng StringBuilder (System.Text)",
         "Ghép dãy số 1..5000 thành chuỗi bằng StringBuilder.",
         """using System;
using System.Text;
class Program {
    static void Main() {
        var sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) sb.Append(i).Append(i < 5 ? "-" : "");
        Console.WriteLine(sb.ToString());
    }
}""",
         "1-2-3-4-5"),
        ("Ví dụ 3: Kiểm tra Mật khẩu Mạnh (Password Validator)",
         "Kiểm tra độ dài >= 8, có chữ hoa, thường, số và ký tự đặc biệt.",
         """using System;
class Program {
    static bool IsStrongPassword(string p) {
        if (string.IsNullOrEmpty(p) || p.Length < 8) return false;
        bool u = false, l = false, d = false, sp = false;
        foreach (char c in p) {
            if (char.IsUpper(c)) u = true;
            else if (char.IsLower(c)) l = true;
            else if (char.IsDigit(c)) d = true;
            else if (!char.IsWhiteSpace(c)) sp = true;
        }
        return u && l && d && sp;
    }
    static void Main() {
        Console.WriteLine(IsStrongPassword("Uda@2026"));
    }
}""",
         "True"),
        ("Ví dụ 4: Kiểm tra Chuỗi đối xứng (Palindrome)",
         "Dùng 2 con trỏ đầu/cuối kiểm tra chuỗi đối xứng không phân biệt hoa/thường.",
         """using System;
class Program {
    static bool IsPalindrome(string s) {
        s = (s ?? "").Trim().ToLower();
        int l = 0, r = s.Length - 1;
        while (l < r) if (s[l++] != s[r--]) return false;
        return s.Length > 0;
    }
    static void Main() { Console.WriteLine(IsPalindrome("Radar")); }
}""",
         "True"),
        ("Ví dụ 5: Bắt nhiều ngoại lệ với try-catch-finally",
         "Bắt FormatException và DivideByZeroException đúng thứ tự.",
         """using System;
class Program {
    static void SafeDivide(string sA, string sB) {
        try {
            int a = int.Parse(sA), b = int.Parse(sB);
            Console.WriteLine($"Ket qua = {a / b}");
        } catch (FormatException) {
            Console.WriteLine("Loi: Du lieu khong phai so nguyen!");
        } catch (DivideByZeroException) {
            Console.WriteLine("Loi: Khong the chia cho 0!");
        } finally {
            Console.WriteLine("Hoan tat phep tinh.");
        }
    }
    static void Main() { SafeDivide("10", "0"); }
}""",
         "Loi: Khong the chia cho 0!\nHoan tat phep tinh."),
        ("Ví dụ 6: Toán tử chống Null (?., ??) & Tạo Email UDA",
         "Sinh email từ họ tên đã chuẩn hóa an toàn.",
         """using System;
class Program {
    static void Main() {
        string input = null;
        string name = (input ?? "An Nguyen").Trim().ToLower().Replace(" ", ".");
        Console.WriteLine($"{name}@donga.edu.vn");
    }
}""",
         "an.nguyen@donga.edu.vn"),
    ]
    for title, desc, code, out in examples:
        add_heading_2(doc, title)
        add_p(doc, desc)
        add_code_block(doc, code)
        add_output_block(doc, out)

    add_heading_1(doc, "PHẦN 3: BÀI TẬP THỰC HÀNH (12 BÀI)")
    for idx in range(1, 13):
        titles = [
            "Đếm số nguyên âm, phụ âm, chữ số và khoảng trắng trong chuỗi.",
            "Đếm số từ trong câu bằng Split(..., RemoveEmptyEntries).",
            "Chuẩn hóa họ tên Tiếng Việt nhiều khoảng trắng thừa.",
            "Kiểm tra chuỗi đối xứng (Palindrome) bỏ qua khoảng trắng.",
            "Đếm số lần xuất hiện của mỗi ký tự trong chuỗi.",
            "Nén chuỗi cơ bản (ví dụ 'aaabbc' -> 'a3b2c1') bằng StringBuilder.",
            "Kiểm tra tính hợp lệ của địa chỉ Email (@donga.edu.vn).",
            "Trích xuất Tên miền và Tên tập tin từ đường dẫn URL/File.",
            "Bộ kiểm định Mật khẩu mạnh (Password Validator).",
            "Máy tính cầm tay an toàn bắt FormatException & DivideByZeroException.",
            "Truy cập mảng an toàn bắt IndexOutOfRangeException trong try-catch.",
            "Sinh Email & Mật khẩu ngẫu nhiên cho danh sách sinh viên.",
        ]
        add_p(doc, f"Bài {idx}: {titles[idx-1]}")

    docx_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-14.docx")
    pdf_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-14.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
