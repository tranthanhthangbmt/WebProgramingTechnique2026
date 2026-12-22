# -*- coding: utf-8 -*-
"""
Word & PDF Lab Manual Generator for:
Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-13.docx & .pdf

Session 13: Chapter 5 — Arrays (1D, 2D Rectangular [,], Jagged [][]),
foreach, Passing Arrays to Methods, Linear/Binary Search & Selection/Bubble Sort (.NET 8)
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
    add_p(doc, "BUỔI 13: CHƯƠNG 5 — MẢNG (ARRAY) 1 CHIỀU, 2 CHIỀU\nVÀ THUẬT TOÁN TÌM KIẾM, SẮP XẾP CƠ BẢN", "Segoe UI", 12.5, bold=True, color_rgb=(13, 148, 136), space_before=0, space_after=10, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_callout(
        doc,
        "MỤC TIÊU BUỔI THỰC HÀNH 13 (135 PHÚT — 3 TIẾT)",
        [
            "CLO 13.1: Hiểu bản chất vùng nhớ liên tiếp trên Heap, chỉ số 0..Length-1 và ngoại lệ IndexOutOfRangeException.",
            "CLO 13.2: Khai báo, khởi tạo mảng 1D; phân biệt for (có sửa) và foreach (chỉ đọc); truyền mảng vào hàm static.",
            "CLO 13.3: Sử dụng mảng 2 chiều Rectangular (int[,]), Jagged Array (int[][]) và từ khóa params.",
            "CLO 13.4: Cài đặt Linear Search, Binary Search, Selection Sort, Bubble Sort và dùng Array.Sort(), Array.Reverse().",
        ],
        "0D9488",
    )

    add_table_custom(
        doc,
        ["Thời lượng", "Nội dung trọng tâm", "Tài liệu / Công cụ"],
        [
            ["00' – 45'", "Tiết 1: Mảng 1D, Stack vs Heap, foreach, Truyền mảng & params", "Phần 1–2 + Slide 1–15"],
            ["45' – 90'", "Tiết 2: Tìm kiếm (Linear/Binary), Sắp xếp (Selection/Bubble) & Big-O", "Phần 2–3 + Slide 16–28"],
            ["90' – 135'", "Tiết 3: Mảng 2D ([,], [][]), Mini-Lab Bảng điểm & Rubric 10đ", "Phần 3–6 + Slide 29–45"],
        ],
        [1.1, 3.4, 2.0],
    )


def _add_part1_theory(doc):
    add_heading_1(doc, "PHẦN 1: CƠ SỞ LÝ THUYẾT TRỌNG TÂM")
    add_heading_2(doc, "1.1. Mảng 1 chiều & Mô hình Stack – Heap")
    add_p(
        doc,
        "Mảng là tập hợp các phần tử cùng kiểu dữ liệu nằm liên tiếp nhau trên bộ nhớ Heap, đánh chỉ số từ 0 đến Length - 1. "
        "Biến mảng trên Stack giữ địa chỉ tham chiếu tới vùng nhớ trên Heap, do đó khi truyền mảng vào hàm static, "
        "mọi thao tác sửa phần tử bên trong hàm sẽ làm thay đổi mảng gốc.",
    )
    add_heading_2(doc, "1.2. So sánh for vs foreach và Rectangular [,] vs Jagged [][]")
    add_table_custom(
        doc,
        ["Cấu trúc", "Đặc điểm chính", "Khi nào sử dụng"],
        [
            ["for (i=0; i<a.Length; i++)", "Có chỉ số i, đọc và GÁN sửa được a[i].", "Cần sửa phần tử, duyệt ngược, tìm vị trí index."],
            ["foreach (var x in a)", "Chỉ đọc (Read-only), không lỗi vượt biên.", "Chỉ cần đọc tính tổng, đếm, in danh sách."],
            ["int[,] (Rectangular)", "Ma trận chữ nhật đều, dùng GetLength(0/1).", "Bảng điểm SV x Môn học, ma trận toán học."],
            ["int[][] (Jagged)", "Mảng của các mảng, mỗi hàng dài ngắn khác nhau.", "Dữ liệu thưa, số phần tử mỗi nhóm không đều."],
        ],
        [1.8, 2.3, 2.4],
    )


def _add_part2_examples(doc):
    add_heading_1(doc, "PHẦN 2: 6 VÍ DỤ MINH HỌA THỰC TẾ (.NET 8)")
    examples = [
        ("Ví dụ 1: Duyệt mảng bằng for & foreach, tìm Min/Max/TB",
         "Minh họa khởi tạo mảng và tính các giá trị thống kê cơ bản.",
         """using System;
class Program {
    static void Main() {
        int[] a = { 75, 92, 48, 85, 64 };
        int sum = 0, max = a[0], min = a[0];
        foreach (int x in a) {
            sum += x;
            if (x > max) max = x;
            if (x < min) min = x;
        }
        Console.WriteLine($"Max={max}, Min={min}, TB={(double)sum / a.Length:F2}");
    }
}""",
         "Max=92, Min=48, TB=72.80"),
        ("Ví dụ 2: Truyền mảng vs Truyền phần tử vào hàm (Fig. 8.13)",
         "Minh họa truyền cả mảng làm đổi mảng gốc, truyền 1 phần tử không đổi.",
         """using System;
class Program {
    static void ModifyArray(int[] b) { for (int i = 0; i < b.Length; i++) b[i] *= 2; }
    static void ModifyElement(int e) { e *= 2; }
    static void Main() {
        int[] a = { 1, 2, 3 };
        ModifyElement(a[1]);
        Console.WriteLine($"Sau ModifyElement(a[1]): a[1] = {a[1]}");
        ModifyArray(a);
        Console.WriteLine("Sau ModifyArray: " + string.Join(", ", a));
    }
}""",
         "Sau ModifyElement(a[1]): a[1] = 2\nSau ModifyArray: 2, 4, 6"),
        ("Ví dụ 3: Hàm sử dụng từ khóa params",
         "Tính trung bình cộng với số lượng đối số truyền vào tùy ý.",
         """using System;
class Program {
    static double Average(params double[] nums) {
        if (nums.Length == 0) return 0;
        double s = 0;
        foreach (double x in nums) s += x;
        return s / nums.Length;
    }
    static void Main() {
        Console.WriteLine($"TB(7,8,9) = {Average(7, 8, 9):F2}");
        Console.WriteLine($"TB(10,8.5,9,7.5) = {Average(10, 8.5, 9, 7.5):F2}");
    }
}""",
         "TB(7,8,9) = 8.00\nTB(10,8.5,9,7.5) = 8.75"),
        ("Ví dụ 4: Selection Sort & Binary Search",
         "Sắp xếp mảng tăng dần rồi tìm kiếm nhị phân O(log n).",
         """using System;
class Program {
    static void SelectionSort(int[] arr) {
        for (int i = 0; i < arr.Length - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < arr.Length; j++)
                if (arr[j] < arr[minIdx]) minIdx = j;
            (arr[i], arr[minIdx]) = (arr[minIdx], arr[i]);
        }
    }
    static int BinarySearch(int[] a, int key) {
        int low = 0, high = a.Length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (a[mid] == key) return mid;
            if (key < a[mid]) high = mid - 1; else low = mid + 1;
        }
        return -1;
    }
    static void Main() {
        int[] scores = { 75, 92, 48, 85, 64 };
        SelectionSort(scores);
        Console.WriteLine("Sorted: " + string.Join(", ", scores));
        Console.WriteLine("Index of 85: " + BinarySearch(scores, 85));
    }
}""",
         "Sorted: 48, 64, 75, 85, 92\nIndex of 85: 3"),
        ("Ví dụ 5: Bộ đếm tần suất Histogram (Fig. 8.9)",
         "Đếm số lần xuất hiện từng mức điểm đánh giá 1..5.",
         """using System;
class Program {
    static void Main() {
        int[] responses = { 1, 2, 5, 4, 3, 5, 2, 1, 3, 3, 1, 4, 3, 3, 5 };
        int[] freq = new int[6];
        foreach (int r in responses) freq[r]++;
        for (int i = 1; i <= 5; i++)
            Console.WriteLine($"Muc {i}: {freq[i]} luot ({new string('*', freq[i])})");
    }
}""",
         "Muc 1: 3 luot (***)\nMuc 2: 2 luot (**)\nMuc 3: 5 luot (*****)\nMuc 4: 2 luot (**)\nMuc 5: 3 luot (***)"),
        ("Ví dụ 6: Mảng 2 chiều Rectangular Bảng điểm (Fig. 8.20)",
         "Dùng GetLength(0) và GetLength(1) để tính trung bình từng sinh viên.",
         """using System;
class Program {
    static void Main() {
        double[,] g = { { 8.5, 9.0, 7.5 }, { 6.0, 7.0, 6.5 }, { 9.5, 9.0, 10.0 } };
        for (int r = 0; r < g.GetLength(0); r++) {
            double s = 0;
            for (int c = 0; c < g.GetLength(1); c++) s += g[r, c];
            Console.WriteLine($"SV #{r + 1}: TB = {s / g.GetLength(1):F2}");
        }
    }
}""",
         "SV #1: TB = 8.33\nSV #2: TB = 6.50\nSV #3: TB = 9.50"),
    ]
    for title, desc, code, out in examples:
        add_heading_2(doc, title)
        add_p(doc, desc)
        add_code_block(doc, code)
        add_output_block(doc, out)


def _add_part3_exercises(doc):
    add_heading_1(doc, "PHẦN 3: BÀI TẬP THỰC HÀNH PHÂN TẦNG (16 BÀI)")
    items = [
        "Bài 1 (Cơ bản): Nhập mảng N số nguyên, in mảng xuôi và in mảng theo thứ tự ngược lại.",
        "Bài 2 (Cơ bản): Tìm giá trị lớn nhất (Max), nhỏ nhất (Min) và vị trí đầu tiên của chúng.",
        "Bài 3 (Cơ bản): Đếm số lượng phần tử chẵn, lẻ, số dương, số âm trong mảng.",
        "Bài 4 (Cơ bản): Tính trung bình cộng các số nguyên tố có trong mảng.",
        "Bài 5 (Trung bình): Viết hàm CountOccurrences(int[] a, int x) và LinearSearch(int[] a, int key).",
        "Bài 6 (Trung bình): Viết hàm ReverseInPlace(int[] a) đảo ngược mảng không dùng mảng phụ.",
        "Bài 7 (Trung bình): Tìm phần tử lớn thứ 2 trong mảng chỉ bằng 1 vòng lặp duy nhất.",
        "Bài 8 (Trung bình): Viết hàm SelectionSort(int[] a) và BubbleSort(int[] a) có tối ưu dừng sớm.",
        "Bài 9 (Trung bình): Cài đặt hàm BinarySearch(int[] sorted, int key) tìm vị trí phần tử.",
        "Bài 10 (Khá): Viết hàm Chèn phần tử x vào vị trí k và Xóa phần tử tại vị trí k trong mảng tĩnh.",
        "Bài 11 (Khá): Loại bỏ các phần tử trùng lặp trong mảng 1D và trả về mảng mới (RemoveDuplicates).",
        "Bài 12 (Khá): Mô phỏng tung 2 xúc xắc 36.000 lần (Deitel 8.17), lưu tần suất tổng 2..12 vào mảng.",
        "Bài 13 (Nâng cao): Nhập ma trận M x N, tính tổng từng dòng, tổng từng cột và tìm phần tử Max.",
        "Bài 14 (Nâng cao): Nhập ma trận vuông N x N, tính tổng đường chéo chính và đường chéo phụ.",
        "Bài 15 (Nâng cao): Viết hàm Cộng và Nhân 2 ma trận số nguyên A và B (kiểm tra kích thước hợp lệ).",
        "Bài 16 (Nâng cao): Dùng Jagged Array (int[][]) lưu điểm các lớp có sĩ số khác nhau, tìm lớp có TB cao nhất.",
    ]
    for it in items:
        add_p(doc, it)


def _add_part4_minilab(doc):
    add_heading_1(doc, "PHẦN 4: MINI-LAB, RUBRIC & 4 LỖI MẢNG KINH ĐIỂN")
    add_p(
        doc,
        "Mini-Lab (20 phút): Xây dựng chương trình Phân tích Bảng điểm 1D & Ma trận 2D bằng các hàm static: "
        "Nhập N điểm an toàn (TryParse) -> In biểu đồ tần suất -> Sắp xếp giảm dần -> Tìm kiếm nhị phân -> Thống kê ma trận 2D.",
    )
    add_table_custom(
        doc,
        ["Tiêu chí", "Điểm", "Mô tả đạt chuẩn"],
        [
            ["Mảng 1D & Thống kê", "3.0 đ", "Nhập an toàn, tính đúng Max/Min/TB & biểu đồ tần suất."],
            ["Thuật toán Sort & Search", "3.0 đ", "SelectionSort & BinarySearch chạy chính xác, không tràn chỉ số."],
            ["Ma trận 2D & Hàm static", "2.0 đ", "Dùng GetLength(0/1) chuẩn, tách hàm rõ ràng."],
            ["Code sạch & Biên", "2.0 đ", "Không lỗi IndexOutOfRangeException, định dạng bảng đẹp."],
        ],
        [2.0, 1.0, 3.5],
    )


def main():
    os.makedirs("Lab", exist_ok=True)
    doc = docx.Document()
    configure_header_footer(doc.sections[0], "Học phần Kỹ thuật lập trình (C# .NET 8) — Buổi 13: Mảng & Thuật toán", "Khoa CNTT — Đại học Đông Á | IT26M")
    _add_cover_and_overview(doc)
    _add_part1_theory(doc)
    _add_part2_examples(doc)
    _add_part3_exercises(doc)
    _add_part4_minilab(doc)

    docx_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-13.docx")
    pdf_path = os.path.join("Lab", "Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Buoi-13.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
