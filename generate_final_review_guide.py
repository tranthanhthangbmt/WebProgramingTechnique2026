# -*- coding: utf-8 -*-
"""
Tài liệu Ôn tập Cuối kỳ Chi tiết (Dành cho sinh viên từ Yếu đến Trung bình)
Học phần: Kỹ thuật Lập trình C# (.NET 8) — Lớp IT26M
Bám sát 100% Ngân hàng Đề thi Cuối kỳ (Đề 01, 02, 03, 04)
Outputs:
  - Lab/Tai_Lieu_On_Tap_Cuoi_Ky_KTLT_CSharp_IT26M.docx
  - Lab/Tai_Lieu_On_Tap_Cuoi_Ky_KTLT_CSharp_IT26M.pdf
"""

import os
import docx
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


def _add_cover_and_strategy(doc):
    add_p(doc, "TRƯỜNG ĐẠI HỌC ĐÔNG Á — KHOA CÔNG NGHỆ THÔNG TIN", "Segoe UI", 10.5, bold=True, color_rgb=(30, 58, 138), space_before=4, space_after=4, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "TÀI LIỆU ÔN TẬP THI KẾT THÚC HỌC PHẦN\nKỸ THUẬT LẬP TRÌNH C# (.NET 8)", "Segoe UI", 20.0, bold=True, color_rgb=(15, 23, 42), space_before=4, space_after=6, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_p(doc, "HỆ THỐNG HÓA LÝ THUYẾT, BÀI TẬP MẪU TINH CHỈNH TỪNG BƯỚC & BỘ ĐỀ LUYỆN TẬP\n(Bám sát 100% Ngân hàng Đề thi Tự luận 75 phút — Dành cho Sinh viên Yếu đến Trung bình)", "Segoe UI", 11.5, bold=True, color_rgb=(13, 148, 136), space_before=0, space_after=10, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_callout(
        doc,
        "CHIẾN LƯỢC ÔN TẬP & LÀM BÀI THI TỰ LUẬN 75 PHÚT (ĐƯỢC SỬ DỤNG TÀI LIỆU)",
        [
            "Hình thức thi: Tự luận viết/lập trình C#, thời gian 75 phút, ĐƯỢC sử dụng tài liệu giấy.",
            "Cấu trúc cố định gồm 4 Câu (10.0 điểm): Câu 1 (2.0đ — Lưu đồ & Mã giả), Câu 2 (2.0đ — Điều khiển & Vòng lặp), Câu 3 (2.0đ — Mảng / ArrayList / Stack), Câu 4 (4.0đ — Thiết kế Hàm static & Main).",
            "Bí quyết lấy trọn từng 0.25đ cho sinh viên yếu/trung bình: (1) Không bỏ trống bất kỳ ý nhỏ a, b, c, d nào; (2) Luôn viết đủ khung hàm, khai báo biến, vòng lặp, lệnh return; (3) Ghi nhớ đúng tên thư viện `using System.Collections;` khi dùng ArrayList và Stack.",
        ],
        "1D4ED8",
    )

    add_table_custom(
        doc,
        ["Câu", "Nội dung trọng tâm (theo Chuẩn đầu ra)", "Điểm", "Thời gian gợi ý"],
        [
            ["Câu 1", "Biểu diễn thuật toán: Input/Output (0.5đ), Lưu đồ (0.75đ), Mã giả (0.75đ)", "2.0 đ", "12 phút"],
            ["Câu 2", "Cấu trúc điều khiển & Vòng lặp: do-while + if-else + for HOẶC Menu switch", "2.0 đ", "15 phút"],
            ["Câu 3", "Cấu trúc dữ liệu: Mảng 1D (min/max/sum) HOẶC ArrayList HOẶC Stack", "2.0 đ", "15 phút"],
            ["Câu 4", "Thiết kế 3 Hàm static + Main (Quản lý Điểm / Doanh thu / Tên sách)", "4.0 đ", "28 phút (+5' rà soát)"],
        ],
        [0.7, 3.6, 0.8, 1.4],
    )


def _add_part1_flowchart_pseudocode(doc):
    add_heading_1(doc, "PHẦN 1 — CÂU 1 (2.0 ĐIỂM): BIỂU DIỄN THUẬT TOÁN (INPUT/OUTPUT, LƯU ĐỒ, MÃ GIẢ)")

    add_heading_2(doc, "1.1. Lý thuyết cốt lõi cần nhớ để ăn trọn 2.0 điểm")
    add_table_custom(
        doc,
        ["Thành phần", "Quy ước chuẩn khi làm bài", "Lỗi mất điểm cần tránh"],
        [
            ["Input / Output (0.5đ)", "Ghi rõ tên biến và kiểu dữ liệu (VD: Input: điểm TB `diem` (số thực); Output: Xếp loại).", "Chỉ ghi chung chung không nêu rõ đại lượng nhập/xuất."],
            ["Lưu đồ Flowchart (0.75đ)", "Hình Oval: Bắt đầu/Kết thúc; Hình bình hành: Nhập/Xuất; Hình chữ nhật: Xử lý/Gán; Hình thoi: Điều kiện (có nhánh Đúng/Sai); Mũi tên nối luồng.", "Quên ghi chữ Đúng (True) / Sai (False) trên 2 nhánh ra của Hình thoi."],
            ["Mã giả Pseudocode (0.75đ)", "Viết theo cấu trúc: BẮT ĐẦU -> NHẬP -> NẾU...THÌ...NGƯỢC LẠI -> XUẤT -> KẾT THÚC.", "Viết code C# đầy đủ dấu ; thay vì viết mã giả dễ đọc."],
        ],
        [1.5, 3.0, 2.0],
    )

    add_heading_2(doc, "1.2. Ví dụ 1A: Thuật toán chia 2 số nguyên a / b (kiểm tra b = 0)")
    add_p(doc, "Đề bài: Viết thuật toán tính thương của hai số nguyên a và b (a chia b). Nếu b = 0, thông báo không thể thực hiện phép chia.")
    add_p(doc, "Quá trình tinh chỉnh qua 3 bước:", bold=True)
    add_p(doc, "• Bước 1 (Xác định Input/Output — 0.5đ): Input: 2 số nguyên a, b. Output: Thương (a / b) hoặc thông báo \"Không thể thực hiện phép chia\".")
    add_p(doc, "• Bước 2 (Phác thảo ý tưởng thô): Nhập a, b -> tính thuong = a / b -> in thuong. (NHƯỢC ĐIỂM: Nếu b = 0 chương trình sẽ bị lỗi chia cho 0!).")
    add_p(doc, "• Bước 3 (Tinh chỉnh thêm rẽ nhánh kiểm tra b == 0 & hoàn thiện Mã giả + Lưu đồ):")
    add_code_block(
        doc,
        """[MÃ GIẢ CHUẨN - 0.75đ]
BẮT ĐẦU
  NHẬP a, b
  NẾU b = 0 THÌ
    XUẤT "Không thể thực hiện phép chia"
  NGƯỢC LẠI
    thuong <- (số thực) a / b
    XUẤT thuong
  KẾT THÚC NẾU
KẾT THÚC

[SƠ ĐỒ KHỐI (FLOWCHART) MÔ TẢ LUỒNG - 0.75đ]
(Oval: Bắt đầu) -> [Bình hành: Nhập a, b] -> <Hình thoi: b == 0 ?>
   |-- Đúng --> [Bình hành: Xuất "Không thể chia"] --> (Oval: Kết thúc)
   |-- Sai  --> [Chữ nhật: thuong = a / b] -> [Bình hành: Xuất thuong] --> (Oval: Kết thúc)""",
    )

    add_heading_2(doc, "1.3. Ví dụ 1B: Tính tiền phạt / Thành tiền có kiểm tra đầu vào")
    add_p(doc, "Đề bài: Thư viện phạt trả sách trễ hạn 2.000 đồng/ngày. Nhập số ngày trễ không âm, tính TienPhat = SoNgayTre * 2000.")
    add_p(doc, "• Bước 1 (Input/Output): Input: SoNgayTre (số nguyên >= 0). Output: TienPhat (số nguyên, đồng).")
    add_p(doc, "• Bước 2 (Tinh chỉnh kiểm tra điều kiện SoNgayTre < 0): Nếu nhập số âm thì báo không hợp lệ; nếu >= 0 thì tính công thức.")
    add_code_block(
        doc,
        """BẮT ĐẦU
  NHẬP SoNgayTre
  NẾU SoNgayTre < 0 THÌ
    XUẤT "Số ngày trễ không hợp lệ"
  NGƯỢC LẠI
    TienPhat <- SoNgayTre * 2000
    XUẤT TienPhat
  KẾT THÚC NẾU
KẾT THÚC""",
    )

    add_heading_2(doc, "1.4. Ví dụ 1C: Xếp loại học lực theo điểm trung bình (nhiều nhánh)")
    add_p(doc, "Đề bài: Nhập điểm TB (thang 10). >= 8.0: Giỏi; 6.5 đến < 8.0: Khá; 5.0 đến < 6.5: Trung bình; < 5.0: Yếu.")
    add_p(doc, "• Tinh chỉnh: Kiểm tra từ mức cao xuống thấp (8.0 -> 6.5 -> 5.0) giúp điều kiện cực kỳ gọn, không cần viết `diem >= 6.5 && diem < 8.0`.")
    add_code_block(
        doc,
        """BẮT ĐẦU
  NHẬP diem
  NẾU diem >= 8.0 THÌ
    XUẤT "Giỏi"
  NGƯỢC LẠI NẾU diem >= 6.5 THÌ
    XUẤT "Khá"
  NGƯỢC LẠI NẾU diem >= 5.0 THÌ
    XUẤT "Trung bình"
  NGƯỢC LẠI
    XUẤT "Yếu"
  KẾT THÚC NẾU
KẾT THÚC""",
    )

    add_heading_2(doc, "1.5. Bài tập tương tự & Tự luyện Phần 1")
    add_p(doc, "Bài 1.1: Viết Input/Output, Lưu đồ và Mã giả tính tiền điện: <= 50 kWh giá 1.800đ/kWh; > 50 kWh phần vượt giá 2.500đ/kWh.")
    add_p(doc, "Bài 1.2: Viết Input/Output, Lưu đồ và Mã giả kiểm tra năm nhuận (chia hết 400 hoặc chia hết 4 nhưng không chia hết 100).")
    add_p(doc, "Bài 1.3: Viết Input/Output, Lưu đồ và Mã giả tính thành tiền mua hàng ThanhTien = SoLuong * DonGia (giảm 10% nếu SoLuong >= 10).")


def _add_part2_control_loops(doc):
    add_heading_1(doc, "PHẦN 2 — CÂU 2 (2.0 ĐIỂM): CẤU TRÚC ĐIỀU KHIỂN & VÒNG LẶP")

    add_heading_2(doc, "2.1. Lý thuyết mẫu cốt lõi (Công thức viết là có điểm)")
    add_p(doc, "• Mẫu 1 — Ép nhập số nguyên dương n > 0 bằng do...while:")
    add_code_block(
        doc,
        """int n;
do {
    Console.Write("Nhap n (> 0): ");
    n = int.Parse(Console.ReadLine());
    if (n <= 0) Console.WriteLine("Khong hop le! Vui long nhap lai.");
} while (n <= 0);""",
    )
    add_p(doc, "• Mẫu 2 — Menu lặp do...while kết hợp switch:")
    add_code_block(
        doc,
        """int chon;
do {
    Console.WriteLine("1. Chuc nang 1  2. Chuc nang 2  3. Thoat");
    chon = int.Parse(Console.ReadLine());
    switch (chon) {
        case 1: /* ... */ break;
        case 2: /* ... */ break;
        case 3: Console.WriteLine("Thoat chuong trinh"); break;
        default: Console.WriteLine("Lua chon khong hop le"); break;
    }
} while (chon != 3);""",
    )

    add_heading_2(doc, "2.2. Ví dụ 2A: Kiểm tra n > 0, Chẵn/Lẻ, Chia hết 2 & 3, Tính tổng 1..n")
    add_p(doc, "Quá trình tinh chỉnh 3 bước:", bold=True)
    add_p(doc, "• Bước 1 (Bản thô): Chỉ viết `int n = int.Parse(...)` và `for (int i=1; i<=n; i++) sum += i;` -> Dễ mất 0.75đ nếu quên kiểm tra `n <= 0`.")
    add_p(doc, "• Bước 2 (Bổ sung `do...while` kiểm tra `n <= 0` và `if-else` kiểm tra chẵn/lẻ).")
    add_p(doc, "• Bước 3 (Code C# .NET 8 hoàn chỉnh — kiểm tra cả chia hết đồng thời cho 2 và 3):")
    add_code_block(
        doc,
        """using System;
class Program {
    static void Main() {
        int n;
        do {
            Console.Write("Nhap so nguyen duong n: ");
            n = int.Parse(Console.ReadLine() ?? "0");
            if (n <= 0) Console.WriteLine("Khong hop le! Nhap lai n > 0.");
        } while (n <= 0);

        if (n % 2 == 0) Console.WriteLine($"{n} la so chan");
        else Console.WriteLine($"{n} la so le");

        int sum = 0;
        for (int i = 1; i <= n; i++) sum += i;
        Console.WriteLine($"Tong tu 1 den {n} = {sum}");

        if (sum % 2 == 0 && sum % 3 == 0)
            Console.WriteLine("Tong chia het dong thoi cho 2 va 3");
        else
            Console.WriteLine("Tong KHONG chia het dong thoi cho 2 va 3");
    }
}""",
    )
    add_output_block(doc, "Nhap so nguyen duong n: 3\n3 la so le\nTong tu 1 den 3 = 6\nTong chia het dong thoi cho 2 va 3")

    add_heading_2(doc, "2.3. Ví dụ 2B: Chương trình Menu 3 lựa chọn (do...while + switch)")
    add_code_block(
        doc,
        """using System;
class Program {
    static void Main() {
        int chon;
        do {
            Console.WriteLine("\n--- MENU ---");
            Console.WriteLine("1. Hien thi thong bao \"Xin chao sinh vien\"");
            Console.WriteLine("2. Hien thi thong bao \"Chuc ban hoc tot\"");
            Console.WriteLine("3. Thoat chuong trinh");
            Console.Write("Chon (1-3): ");
            chon = int.Parse(Console.ReadLine() ?? "0");
            switch (chon) {
                case 1: Console.WriteLine("Xin chao sinh vien"); break;
                case 2: Console.WriteLine("Chuc ban hoc tot"); break;
                case 3: Console.WriteLine("Tam biet!"); break;
                default: Console.WriteLine("Lua chon khong hop le"); break;
            }
        } while (chon != 3);
    }
}""",
    )

    add_heading_2(doc, "2.4. Ví dụ 2C: Nhập 5 số nguyên vào mảng, tính tổng & kiểm tra chẵn/lẻ")
    add_code_block(
        doc,
        """using System;
class Program {
    static void Main() {
        int[] a = new int[5];
        int sum = 0;
        for (int i = 0; i < 5; i++) {
            Console.Write($"Nhap so thu {i + 1}: ");
            a[i] = int.Parse(Console.ReadLine() ?? "0");
            sum += a[i];
        }
        Console.WriteLine($"Tong 5 so = {sum}");
        if (sum % 2 == 0) Console.WriteLine("Tong la so chan");
        else Console.WriteLine("Tong la so le");
    }
}""",
    )

    add_heading_2(doc, "2.5. Bài tập tương tự & Tự luyện Phần 2")
    add_p(doc, "Bài 2.1: Dùng do-while nhập số nguyên dương n > 0; tính tổng các số chẵn từ 2 đến n và kiểm tra tổng có > 50 không.")
    add_p(doc, "Bài 2.2: Viết Menu 4 lựa chọn (1. Tính chu vi HCN, 2. Tính diện tích HCN, 3. In bảng cửu chương 5, 4. Thoát) bằng do-while + switch.")
    add_p(doc, "Bài 2.3: Nhập 6 số nguyên bằng vòng lặp for, đếm có bao nhiêu số dương và kiểm tra số lượng đó là chẵn hay lẻ.")


def _add_part3_arrays_collections(doc):
    add_heading_1(doc, "PHẦN 3 — CÂU 3 (2.0 ĐIỂM): MẢNG 1D, ARRAYLIST VÀ STACK")

    add_heading_2(doc, "3.1. Bảng nhớ nhanh 3 cấu trúc dữ liệu thường ra thi")
    add_table_custom(
        doc,
        ["Cấu trúc", "Thư viện cần using", "Thao tác quan trọng nhất"],
        [
            ["Mảng 1D (int[])", "using System;", "Khởi tạo `{5,8,3}`, độ dài `a.Length`, duyệt `for (i=0; i<a.Length; i++)`."],
            ["ArrayList", "using System.Collections;", "`Add(x)`, `Count`, duyệt `foreach`, tìm vị trí `IndexOf(x)` (trả về -1 nếu không thấy)."],
            ["Stack", "using System.Collections;", "`Push(x)` (thêm đỉnh), `Contains(x)` (kiểm tra trùng), `Pop()` (lấy & xóa đỉnh)."],
        ],
        [1.3, 1.8, 3.4],
    )

    add_heading_2(doc, "3.2. Ví dụ 3A: Mảng 1 chiều — Độ dài, Min, Max, Sum")
    add_p(doc, "Tinh chỉnh 2 bước: Bước 1 khởi tạo `min = a[0]`, `max = a[0]`, `sum = 0` (TUYỆT ĐỐI KHÔNG gán `min = 0` vì nếu mảng toàn số dương thì `min` sẽ sai thành 0!). Bước 2 dùng 1 vòng lặp `for` cập nhật cả 3 giá trị.")
    add_code_block(
        doc,
        """using System;
class Program {
    static void Main() {
        int[] a = { 5, 8, 3, 9, 6 };
        Console.WriteLine($"So phan tu (Length): {a.Length}");
        int min = a[0], max = a[0], sum = 0;
        for (int i = 0; i < a.Length; i++) {
            if (a[i] < min) min = a[i];
            if (a[i] > max) max = a[i];
            sum += a[i];
        }
        Console.WriteLine($"Min = {min}, Max = {max}, Sum = {sum}");
    }
}""",
    )
    add_output_block(doc, "So phan tu (Length): 5\nMin = 3, Max = 9, Sum = 31")

    add_heading_2(doc, "3.3. Ví dụ 3B: ArrayList — Thêm, Hiển thị & Tìm vị trí sinh viên")
    add_code_block(
        doc,
        """using System;
using System.Collections;
class Program {
    static void Main() {
        ArrayList ds = new ArrayList();
        ds.Add("An"); ds.Add("Binh"); ds.Add("Cuong");
        Console.WriteLine("Danh sach sinh vien:");
        foreach (string ten in ds) Console.WriteLine("- " + ten);

        Console.Write("Nhap ten can tim: ");
        string key = Console.ReadLine() ?? "";
        int pos = ds.IndexOf(key);
        if (pos >= 0) Console.WriteLine($"Tim thay tai vi tri: {pos}");
        else Console.WriteLine("Khong tim thay sinh vien!");
    }
}""",
    )

    add_heading_2(doc, "3.4. Ví dụ 3C: Stack — Push, Kiểm tra Contains & Pop")
    add_p(doc, "Lưu ý ăn điểm tối đa: Nhớ `using System.Collections;`, kiểm tra `!st.Contains(item)` trước khi `st.Push(item)` và kiểm tra `st.Count > 0` trước khi `st.Pop()`.")
    add_code_block(
        doc,
        """using System;
using System.Collections;
class Program {
    static void Main() {
        Stack st = new Stack();
        st.Push("Laptop");
        st.Push("Mouse");
        st.Push("Keyboard");

        Console.Write("Nhap ten san pham can them: ");
        string sp = Console.ReadLine() ?? "";
        if (st.Contains(sp)) {
            Console.WriteLine("Da ton tai");
        } else {
            st.Push(sp);
            Console.WriteLine($"Da them: {sp}");
        }

        if (st.Count > 0) {
            object top = st.Pop();
            Console.WriteLine($"San pham lay ra bang Pop(): {top}");
        }
    }
}""",
    )

    add_heading_2(doc, "3.5. Bài tập tương tự & Tự luyện Phần 3")
    add_p(doc, "Bài 3.1: Cho mảng `double[] b = {4.5, 7.0, 9.5, 3.0, 8.0}`. In độ dài mảng, tìm điểm cao nhất, thấp nhất và đếm số phần tử >= 5.0.")
    add_p(doc, "Bài 3.2: Tạo `ArrayList` chứa 4 môn học (`Toán`, `Lý`, `Hóa`, `Tin`). Hiển thị danh sách, nhập tên 1 môn để tìm vị trí (0-based) hoặc báo không thấy.")
    add_p(doc, "Bài 3.3: Tạo `Stack` lưu 3 mã sinh viên (`SV01`, `SV02`, `SV03`). Nhập thêm 1 mã mới (nếu trùng báo `Đã tồn tại`, chưa có thì `Push`), sau đó `Pop()` và in ra.")


def _add_part4_functions_program(doc):
    add_heading_1(doc, "PHẦN 4 — CÂU 4 (4.0 ĐIỂM): THIẾT KẾ HÀM STATIC & CHƯƠNG TRÌNH HOÀN CHỈNH")

    add_heading_2(doc, "4.1. Công thức 4 hàm chuẩn ăn trọn 4.0 điểm (Bắt buộc thuộc lòng)")
    add_p(
        doc,
        "Cấu trúc Câu 4 luôn chia đều thành 4 ý (mỗi ý 1.0 điểm):\n"
        "  • Ý (a) Hàm Nhập mảng n phần tử: `static Kieu[] NhapMang(int n)` -> tạo `Kieu[] a = new Kieu[n]`, dùng `for` nhập từng phần tử, `return a;`.\n"
        "  • Ý (b) Hàm Tổng / Trung bình / Hiển thị: nhận tham số `Kieu[] a`, duyệt `for` tính `sum` (hoặc in `a[i]`), `return` kết quả.\n"
        "  • Ý (c) Hàm Đếm / Tìm Max / Tìm kiếm: nhận `Kieu[] a` (và giá trị cần tìm nếu có), trả về `int` (số lượng, chỉ số `maxIdx`, hoặc `-1` nếu không thấy).\n"
        "  • Ý (d) Hàm `Main()`: nhập `n`, gọi hàm (a) hứng vào biến mảng `a`, gọi hàm (b) & (c), rồi in kết quả rõ ràng.",
    )

    add_heading_2(doc, "4.2. Ví dụ 4A: Chương trình Quản lý Điểm Sinh viên (4.0đ)")
    add_p(doc, "Tinh chỉnh 3 bước: (1) Viết đúng chữ ký 3 hàm static; (2) Trong hàm Đếm khởi tạo `count = 0`; (3) Trong `Main()` ép nhập `n > 0` và gọi đủ 3 hàm.")
    add_code_block(
        doc,
        """using System;
class Program {
    // a. Ham nhap diem n sinh vien (1.0d)
    static double[] NhapDiem(int n) {
        double[] diem = new double[n];
        for (int i = 0; i < n; i++) {
            Console.Write($"Nhap diem SV thu {i + 1}: ");
            diem[i] = double.Parse(Console.ReadLine() ?? "0");
        }
        return diem;
    }

    // b. Ham tinh diem trung binh (1.0d)
    static double TinhTrungBinh(double[] diem) {
        double sum = 0;
        for (int i = 0; i < diem.Length; i++) sum += diem[i];
        return diem.Length > 0 ? sum / diem.Length : 0;
    }

    // c. Ham dem so sinh vien dat >= 5.0 (1.0d)
    static int DemDat(double[] diem) {
        int count = 0;
        for (int i = 0; i < diem.Length; i++)
            if (diem[i] >= 5.0) count++;
        return count;
    }

    // d. Ham Main goi cac ham va hien thi (1.0d)
    static void Main() {
        Console.Write("Nhap so luong sinh vien n: ");
        int n = int.Parse(Console.ReadLine() ?? "1");
        double[] dsDiem = NhapDiem(n);
        Console.WriteLine($"Diem trung binh lop: {TinhTrungBinh(dsDiem):F2}");
        Console.WriteLine($"So sinh vien dat >= 5.0: {DemDat(dsDiem)}");
    }
}""",
    )

    add_heading_2(doc, "4.3. Ví dụ 4B: Quản lý Doanh thu Cửa hàng trong n ngày (4.0đ)")
    add_p(doc, "Chú ý chi tiết tinh chỉnh: Đề yêu cầu 'nếu có nhiều ngày cùng doanh thu cao nhất, lấy ngày đầu tiên' -> khi tìm `maxIdx`, ta dùng dấu `>` (KHÔNG dùng `>=`) để giữ lại chỉ số đầu tiên! Và nhớ ngày bán hàng = `maxIdx + 1`.")
    add_code_block(
        doc,
        """using System;
class Program {
    // a. Nhap doanh thu n ngay (1 <= n <= 31)
    static int[] NhapDoanhThu(int n) {
        int[] dt = new int[n];
        for (int i = 0; i < n; i++) {
            Console.Write($"Doanh thu ngay {i + 1}: ");
            dt[i] = int.Parse(Console.ReadLine() ?? "0");
        }
        return dt;
    }

    // b. Tinh tong doanh thu
    static long TinhTongDoanhThu(int[] dt) {
        long sum = 0;
        for (int i = 0; i < dt.Length; i++) sum += dt[i];
        return sum;
    }

    // c. Tim chi so ngay doanh thu cao nhat (lay ngay dau tien neu trung)
    static int TimNgayCaoNhat(int[] dt) {
        int maxIdx = 0;
        for (int i = 1; i < dt.Length; i++)
            if (dt[i] > dt[maxIdx]) maxIdx = i;
        return maxIdx;
    }

    // d. Main
    static void Main() {
        Console.Write("Nhap so ngay n (1..31): ");
        int n = int.Parse(Console.ReadLine() ?? "1");
        int[] dt = NhapDoanhThu(n);
        int idx = TimNgayCaoNhat(dt);
        Console.WriteLine($"Tong doanh thu: {TinhTongDoanhThu(dt):N0}");
        Console.WriteLine($"Ngay cao nhat: Ngay {idx + 1} (Doanh thu: {dt[idx]:N0})");
    }
}""",
    )

    add_heading_2(doc, "4.4. Ví dụ 4C: Quản lý Danh sách Tên sách Thư viện (4.0đ)")
    add_code_block(
        doc,
        """using System;
class Program {
    // a. Nhap n ten sach vao mang string[]
    static string[] NhapSach(int n) {
        string[] books = new string[n];
        for (int i = 0; i < n; i++) {
            Console.Write($"Nhap ten sach thu {i + 1}: ");
            books[i] = Console.ReadLine() ?? "";
        }
        return books;
    }

    // b. Hien thi danh sach ten sach
    static void HienThiSach(string[] books) {
        Console.WriteLine("Danh sach ten sach:");
        for (int i = 0; i < books.Length; i++)
            Console.WriteLine($"[{i}] {books[i]}");
    }

    // c. Tim kiem ten sach -> tra ve chi so hoac -1
    static int TimSach(string[] books, string tenCanTim) {
        for (int i = 0; i < books.Length; i++)
            if (books[i].Equals(tenCanTim, StringComparison.OrdinalIgnoreCase))
                return i;
        return -1;
    }

    // d. Main
    static void Main() {
        Console.Write("Nhap so luong sach n: ");
        int n = int.Parse(Console.ReadLine() ?? "1");
        string[] books = NhapSach(n);
        HienThiSach(books);
        Console.Write("Nhap ten sach can tim: ");
        string key = Console.ReadLine() ?? "";
        int pos = TimSach(books, key);
        if (pos >= 0) Console.WriteLine($"Tim thay tai chi so: {pos}");
        else Console.WriteLine("Khong tim thay");
    }
}""",
    )

    add_heading_2(doc, "4.5. Bài tập tương tự & Tự luyện Phần 4")
    add_p(doc, "Bài 4.1: Xây dựng chương trình quản lý lương n nhân viên (double[]): (a) Nhập lương, (b) Tính tổng quỹ lương, (c) Đếm số người có lương >= 10.000.000, (d) Main().")
    add_p(doc, "Bài 4.2: Xây dựng chương trình quản lý nhiệt độ n ngày (double[]): (a) Nhập nhiệt độ, (b) Tính nhiệt độ trung bình, (c) Tìm ngày nóng nhất (lấy ngày đầu tiên nếu trùng), (d) Main().")
    add_p(doc, "Bài 4.3: Xây dựng chương trình quản lý danh sách n tên sinh viên (string[]): (a) Nhập danh sách, (b) Hiển thị danh sách, (c) Tìm tên sinh viên trả về chỉ số hoặc -1, (d) Main().")


def _add_part5_mock_exam(doc):
    add_heading_1(doc, "PHẦN 5 — ĐỀ THI THỬ TỔNG HỢP (75 PHÚT) & CHECKLIST TRƯỚC KHI NỘP BÀI")
    add_p(
        doc,
        "Câu 1 (2.0đ): Nhập chỉ số BMI (cân nặng / chiều cao^2). Phân loại: < 18.5 (Gầy), 18.5–24.9 (Bình thường), >= 25.0 (Thừa cân). Xác định Input/Output, vẽ Lưu đồ, viết Mã giả.\n"
        "Câu 2 (2.0đ): Dùng do-while nhập n > 0; kiểm tra n có chia hết cho 5 không; dùng for tính tổng các số chẵn từ 2 đến n.\n"
        "Câu 3 (2.0đ): Tạo Stack gồm 3 thành phố: \"Da Nang\", \"Ha Noi\", \"TP HCM\". Nhập 1 thành phố (chưa có thì Push, có rồi báo \"Đã tồn tại\"), sau đó Pop() và in ra.\n"
        "Câu 4 (4.0đ): Quản lý chiều cao n học sinh (double[]): (a) Hàm nhập mảng, (b) Hàm tính chiều cao TB, (c) Hàm đếm số học sinh cao >= 1.65m, (d) Main() gọi các hàm và in kết quả.",
    )
    add_callout(
        doc,
        "CHECKLIST 5 ĐIỂM RÀ SOÁT TRƯỚC KHI NỘP BÀI THI",
        [
            "1. Lưu đồ Câu 1 đã có đủ Hình thoi (Đúng/Sai), Hình chữ nhật, Hình bình hành và mũi tên khép kín chưa?",
            "2. Câu 2 & Câu 4 đã kiểm tra điều kiện đầu vào (n <= 0 hoặc chia cho 0) chưa?",
            "3. Câu 3 khi dùng ArrayList / Stack đã viết `using System.Collections;` ở đầu bài chưa?",
            "4. Câu 4 các hàm đã có từ khóa `static`, đúng kiểu trả về (`double[]`, `double`, `int`, `void`) và lệnh `return` chưa?",
            "5. Toàn bộ tên biến, ngoặc nhọn `{ }`, dấu `;` trong code C# đã khớp nhau hoàn chỉnh chưa?",
        ],
        "0D9488",
    )


def main():
    os.makedirs("Lab", exist_ok=True)
    doc = docx.Document()
    configure_header_footer(
        doc.sections[0],
        "Tài liệu Ôn tập Cuối kỳ KTLT C# (.NET 8) — IT26M",
        "Khoa CNTT — Đại học Đông Á | Tài liệu Ôn tập Cuối kỳ IT26M",
    )
    _add_cover_and_strategy(doc)
    _add_part1_flowchart_pseudocode(doc)
    _add_part2_control_loops(doc)
    _add_part3_arrays_collections(doc)
    _add_part4_functions_program(doc)
    _add_part5_mock_exam(doc)

    docx_path = os.path.join("Lab", "Tai_Lieu_On_Tap_Cuoi_Ky_KTLT_CSharp_IT26M.docx")
    pdf_path = os.path.join("Lab", "Tai_Lieu_On_Tap_Cuoi_Ky_KTLT_CSharp_IT26M.pdf")
    doc.save(docx_path)
    print(f"Saved: {docx_path} ({os.path.getsize(docx_path):,} bytes)")
    convert_docx_to_pdf(docx_path, pdf_path)
    if os.path.exists(pdf_path):
        print(f"Saved: {pdf_path} ({os.path.getsize(pdf_path):,} bytes)")


if __name__ == "__main__":
    main()
