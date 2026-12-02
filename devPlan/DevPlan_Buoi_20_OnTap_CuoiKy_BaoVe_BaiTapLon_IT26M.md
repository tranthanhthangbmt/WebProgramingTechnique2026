# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 20 (BUỔI CUỐI)
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### BÀI 15 (ĐỀ CƯƠNG): ÔN TẬP TỔNG HỢP CUỐI KỲ, BẢO VỆ BÀI TẬP LỚN & LUYỆN GIẢI ĐỀ THI CHUẨN BẢNG 8.1

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút: Tổng hợp toàn học phần + Vấn đáp Bài tập lớn + Giải đề thi chuẩn)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 15** — `ÔN TẬP` (`0/3`, Đánh giá **CLO2, CLO3, CLO4, CLO5, CLO6**) & **Mục 8.1 / Bảng 8.1** (*Cấu trúc Đề thi Cuối kỳ*) & **Mục 2.2.2** (*14 Câu hỏi Vấn đề & 01 Bài tập lớn*)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_20_OnTap_CuoiKy_BaoVe_BaiTapLon_IT26M.md`

---

## I. ĐẶC TẢ MA TRẬN ĐỀ THI CUỐI KỲ CHUẨN ĐỀ CƯƠNG (BẢNG 8.1)

Theo **Mục 8.1 (Trang 8 PDF Đề cương)**, đề thi kết thúc học phần Kỹ thuật Lập trình (hình thức Tự luận) phân bổ trọng số chính xác trên 4 Chuẩn đầu ra cấp độ Vận dụng/Phân tích/Thiết kế như sau *(CLO1 mức Nhớ/Hiểu đã đánh giá trong quá trình và tự học)*:

| Ký hiệu CLO | Nội dung Chuẩn đầu ra được đo lường | Trọng số Đề thi | Số câu thi | Dạng bài & Trọng tâm Ôn tập |
| :---: | :--- | :---: | :---: | :--- |
| **CLO2** | Vận dụng Cấu trúc Điều khiển (`if-else`, `switch`, `for`, `while`, `do-while`, `break`/`continue`) | **20%** | **2 câu** | So sánh điều khiển, trace biến vòng lặp, xử lý bẫy logic. |
| **CLO3** | Sử dụng **Sơ đồ khối (Flowchart)** & **Mã giả (Pseudocode)** biểu diễn thuật toán | **20%** | **2 câu** | Vẽ Flowchart đầy đủ 5 ký hiệu chuẩn & Viết Mã giả cho bài toán thực tế. |
| **CLO4** | Sử dụng Cấu trúc Dữ liệu cơ bản (**`Array`**, **`String`**, **`Collections`**, xử lý **`File`**) | **20%** | **2 câu** | Phân biệt `Array`/`String`, thao tác mảng, chuỗi, `StreamReader`/`StreamWriter`, `List`/`Stack`/`Queue`. |
| **CLO6** | Thiết kế & Cài đặt **Hàm**, chương trình hoàn chỉnh có cấu trúc rõ ràng, tối ưu giải thuật | **40%** | **4 câu** | Thiết kế các hàm `static` (`ref`/`out`, tìm kiếm/sắp xếp, đọc ghi file) ghép thành chương trình hoàn chỉnh. |

---

## II. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH BUỔI 20 (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): BẢN ĐỒ TƯ DUY TOÀN HỌC PHẦN & HỆ THỐNG HÓA 14 CÂU HỎI VẤN ĐỀ
--------------------------------------------------------------------------------------------------------
00' - 15' (15p): Tổng quan Toàn bộ 20 Buổi học (Mindmap 4 Trụ cột: Nền tảng & Bitwise -> Hàm Mô-đun ->
                 Thuật toán & Điều khiển -> Cấu trúc Dữ liệu Array/String/File/Collection).
15' - 45' (30p): Review nhanh Ngân hàng Câu hỏi Vấn đề & Câu hỏi Tự luận theo từng nhóm CLO1 -> CLO6
                 (Chốt từ khóa chấm điểm Bảng 8.2 Đề cương: Ý 1 Đúng khái niệm 1.0đ + Ý 2 Ví dụ C# 1.0đ!).
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): LUYỆN GIẢI ĐỀ THI THỬ CUỐI KỲ CHUẨN MA TRẬN BẢNG 8.1
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): Thực hành giải trực tiếp nhóm câu **CLO3 (20%) & CLO2 (20%)**:
                 Vẽ Flowchart & Mã giả bài toán kiểm tra mảng/số hoàn hảo + Trace vòng lặp lồng nhau.
60' - 90' (30p): Thực hành giải trực tiếp nhóm câu **CLO4 (20%) & CLO6 (40%)**:
                 Viết code chuẩn sạch cho Bài toán Xử lý Mảng/Chuỗi + Đọc ghi `StreamReader`/`StreamWriter`
                 + Tái sử dụng Hàm tối ưu thuật toán & Chấm mẫu Rubric từng phần.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): BÁO CÁO & VẤN ĐÁP BÀI TẬP LỚN (01 BTL) + CHỐT THI CỬ
--------------------------------------------------------------------------------------------------------
90' - 125' (35p): Chấm nhanh / Demo 3–4 sản phẩm Bài tập lớn tiêu biểu (Lab 04 Quản lý Sinh viên / Kho / Thư viện)
                  + Vấn đáp 3 câu hỏi phòng thủ kiểm tra hiểu code thật (Giải thích `using`, `TryParse`, `Dictionary`/`Stack`).
125' - 135' (10p): Dặn dò chiến lược phòng thi cuối kỳ (tránh mất điểm oan khi viết code trên giấy),
                   công bố link Kho tài liệu Ôn tập trên Web Portal & Tổng kết Khóa học IT26M!
========================================================================================================
```

---

## III. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (34 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): BẢN ĐỒ TƯ DUY 20 BUỔI & NGÂN HÀNG CÂU HỎI ĐỀ CƯƠNG (Slides 01 – 12)
- **Slide 01:** [Bìa] Buổi 20 (Tổng kết): Ôn tập Toàn Học Phần, Bảo vệ BTL & Luyện Giải Đề Thi Cuối Kỳ (`135 phút`)
- **Slide 02:** [Mục tiêu] Nắm vững Ma trận Đề thi Bảng 8.1 & Hoàn tất đánh giá 01 Bài tập lớn
- **Slide 03:** [Toàn cảnh 20 Buổi] Bản đồ tư duy 4 Trụ cột Kỹ thuật Lập trình (Buổi 01 $\to$ Buổi 20)
- **Slide 04:** [Ma trận Đề thi] Bảng 8.1 Đề cương: **20% CLO2 + 20% CLO3 + 20% CLO4 + 40% CLO6** (Quy tắc chấm 2 ý!)
- **Slide 05:** [Chủ đề CLO1 & CLO2] Tổng hợp câu hỏi lý thuyết hay thi: Biến/Hằng, Bitwise, `if-else` vs `switch`, `for`/`while`/`do-while`, `break`/`continue`
- **Slide 06:** [Chủ đề CLO3] Bộ mẫu 5 ký hiệu Flowchart & Chuẩn Mã giả Pseudocode đạt điểm tối đa 20%
- **Slide 07:** [Chủ đề CLO4 - Phần 1] Phân biệt `Array` vs `String` vs `List<T>` vs `Hashtable`/`Dictionary` vs `Stack`/`Queue`
- **Slide 08:** [Chủ đề CLO4 - Phần 2] Khuôn mẫu Đọc/Ghi File `StreamReader` / `StreamWriter` + `using` không bao giờ mất điểm
- **Slide 09:** [Chủ đề CLO5] Quy trình Debug 3 bước & Bắt ngoại lệ `try-catch`, `TryParse`, `checked`
- **Slide 10:** [Chủ đề CLO6] Tiêu chí Code Sạch (Clean Code) khi viết Hàm giải thuật tối ưu (40% điểm thi!)
- **Slide 11:** [14 Câu hỏi Vấn đề] Danh mục 14 câu hỏi tư duy giải quyết vấn đề cốt lõi ôn tập ở nhà
- **Slide 12:** [Chốt Phần 1] 5 Quy tắc trình bày bài thi Tự luận viết tay rõ ràng, không bị trừ điểm cú pháp

### PHẦN 2 (`P2`): GIẢI ĐỀ THI THỬ CUỐI KỲ CHUẨN MA TRẬN BẢNG 8.1 (Slides 13 – 24)
- **Slide 13:** [Giới thiệu Đề thi thử] Đề thi mẫu 90 phút gồm đủ 4 phần theo đúng tỷ trọng Bảng 8.1
- **Slide 14:** [Đề - Câu 1 & 2 (CLO3 - 20%)] Vẽ Flowchart kiểm tra Mảng đối xứng + Viết Mã giả Tìm Số Lớn Thứ Hai (Second Max)
- **Slide 15:** [Đáp án CLO3] Trình chiếu Sơ đồ khối hoàn chỉnh & Mã giả từng bước kèm thang điểm 2.0đ
- **Slide 16:** [Đề - Câu 3 & 4 (CLO2 - 20%)] So sánh `break`/`continue` & Trace đoạn mã có vòng lặp lồng nhau + `switch`
- **Slide 17:** [Đáp án CLO2] Bảng Trace chi tiết từng lượt lặp & Giải thích nguyên nhân bẫy lặp vô hạn
- **Slide 18:** [Đề - Câu 5 & 6 (CLO4 - 20%)] Phân biệt `Stack` vs `Queue` + Viết đoạn code đếm số dòng & số từ từ file `input.txt`
- **Slide 19:** [Đáp án CLO4] Mã nguồn `StreamReader` chuẩn + `Split` lọc từ + Phân tích LIFO/FIFO kèm ví dụ
- **Slide 20:** [Đề - Câu 7 & 8 (CLO6 - 40% P1)] Viết bộ hàm `static`: `IsPrime(int n)`, `FilterPrimes(int[] a, out int count)` & Sắp xếp giảm dần
- **Slide 21:** [Đáp án CLO6 P1] Mã nguồn sạch tối ưu $\sqrt{n}$ + Kỹ thuật trả mảng mới hoặc đếm phần tử hợp lệ
- **Slide 22:** [Đề - Câu 9 & 10 (CLO6 - 40% P2)] Bài toán Tổng hợp Thực tế: Đọc danh sách Điểm từ `scores.csv` vào `List<double>`, chuẩn hóa chuỗi tên SV, lọc SV đạt Học bổng và ghi ra `scholarships.txt`
- **Slide 23:** [Đáp án CLO6 P2] Lời giải mẫu toàn vẹn chia thành 4 hàm phối hợp + Bảng chấm điểm chi tiết từng ý
- **Slide 24:** [Điểm mấu chốt] 6 Lỗi mất điểm đáng tiếc nhất khi làm bài thi viết tay (quên `;`, sai `Length` vs `Count`, quên `using System.IO;`)

### PHẦN 3 (`P3`): BẢO VỆ BÀI TẬP LỚN (01 BTL) & TỔNG KẾT KHÓA HỌC (Slides 25 – 34)
- **Slide 25:** [Mở Tiết 3] Phiên Báo cáo & Vấn đáp **01 Bài tập lớn (Capstone Project)**
- **Slide 26:** [Quy trình Vấn đáp] 3 Phút Demo chạy App + 2 Phút trả lời câu hỏi thay đổi/mở rộng code tại chỗ!
- **Slide 27:** [Bộ Câu hỏi Vấn đáp] 6 Câu hỏi kiểm tra hiểu code thật (Dùng `StreamWriter` ở đâu? Xử lý nếu file trống? Tại sao chọn `Dictionary`?)
- **Slide 28:** [Rubric Tổng kết BTL] Chấm điểm Công khai trên 5 tiêu chí: Đúng nghiệp vụ, Hàm sạch, Collection hợp lý, Xử lý File an toàn, Chống crash
- **Slide 29:** [Trao đổi & Phản hồi] Nhận xét ưu điểm & điểm cần cải thiện từ các đồ án của Lớp IT26M
- **Slide 30:** [Hướng dẫn Tự học Tiếp theo] Tự luyện nốt bộ Quiz (`150 TAKC + 75 TACN + 75 TV`) trên Web Portal của môn học
- **Slide 31:** [Hành trang Kỳ tới] Cầu nối vững chắc sang học phần **Lập trình Hướng đối tượng (OOP - Ch. 4, 10, 11, 12)** & **Cấu trúc Dữ liệu & Giải thuật**
- **Slide 32:** [Lời khuyên Nghề nghiệp] Tư duy Kỹ sư Phần mềm: Vững Nền tảng $\to$ Code An toàn $\to$ Đọc Tài liệu Tiếng Anh
- **Slide 33:** [Q&A Tự do] Giải đáp thắc mắc cuối khóa về thi cử, điểm quá trình `A1/A2/A3` và lộ trình học tập
- **Slide 34:** [Bế giảng] Chúc mừng Lớp IT26M Khóa 2026 hoàn thành xuất sắc Học phần *Kỹ thuật Lập trình C#*!

---

## IV. DANH MỤC 14 CÂU HỎI VẤN ĐỀ ÔN TẬP TRỌNG TÂM (CHUẨN MỤC 2.2.2 ĐỀ CƯƠNG)

1. **Vấn đề 1 (CLO1/CLO5):** Giải thích cơ chế hoạt động của RAM với toán tử tiền tố `++x` vs hậu tố `x++` và bẫy phép chia số nguyên (`5 / 2` vs `5.0 / 2`).
2. **Vấn đề 2 (CLO1):** Ứng dụng phép toán Bitwise (`&`, `|`, `^`, `<<`, `>>`) vào kiểm tra chẵn lẻ, hoán đổi không biến phụ và mặt nạ bit phân quyền.
3. **Vấn đề 3 (CLO5):** Tại sao cần ép kiểu phòng thủ bằng `TryParse()` và bảo vệ tràn số tài chính bằng khối `checked { ... }`?
4. **Vấn đề 4 (CLO6):** Nguyên lý Chia để trị bằng Hàm `static`, phân biệt rạch ròi `Pass-by-Value`, `ref`, `out` và lợi ích của Hàm Generic `<T>`.
5. **Vấn đề 5 (CLO3/CLO6):** Tư duy Đệ quy (Base Case vs Recursive Step) và phân tích nguy cơ `StackOverflowException` trên Call Stack.
6. **Vấn đề 6 (CLO3):** Quy chuẩn vẽ Lưu đồ (Flowchart 5 ký hiệu) và viết Mã giả (Top-Down Stepwise Refinement) cho bài toán có rẽ nhánh và vòng lặp.
7. **Vấn đề 7 (CLO2):** Tiêu chí lựa chọn kiến trúc rẽ nhánh `if...else if` vs `switch–case` và vòng lặp `for` vs `while` vs `do...while`.
8. **Vấn đề 8 (CLO2/CLO5):** Phân tích cơ chế nhảy luồng của `break` vs `continue` và lỗi logic vòng lặp vô tận khi quên cập nhật biến điều khiển.
9. **Vấn đề 9 (CLO4/CLO6):** Mô hình bộ nhớ Stack–Heap của Mảng 1D/2D (`[,]` vs `[][]`), cơ chế truyền mảng vào hàm và tối ưu tìm kiếm nhị phân `BinarySearch`.
10. **Vấn đề 10 (CLO4):** Phân biệt Mảng ký tự `char[]` và Chuỗi `string`; giải thích tính bất biến (Immutability) và lý do hiệu năng của `StringBuilder`.
11. **Vấn đề 11 (CLO5):** Kiến trúc `try–catch–finally`, thứ tự đặt `catch` từ chuyên biệt đến tổng quát và quy tắc không nuốt ngoại lệ im lặng.
12. **Vấn đề 12 (CLO4):** Quy trình đọc/ghi tệp văn bản tuần tự với `StreamReader`, `StreamWriter`, `Encoding.UTF8` và câu lệnh giải phóng tài nguyên `using`.
13. **Vấn đề 13 (CLO4):** Tại sao `List<T>` và `Dictionary<K,V>` thay thế `ArrayList` và `Hashtable` trong lập trình .NET hiện đại (Boxing/Unboxing & Type Safety)?
14. **Vấn đề 14 (CLO4/CLO6):** Phân biệt kỷ luật truy cập LIFO (`Stack<T>`) vs FIFO (`Queue<T>`) và lý giải tại sao cần gom nhóm dữ liệu sang `class` (Cầu nối OOP).

---

## V. ĐỀ THI THỬ TỔNG HỢP MINH HỌA & ĐÁP ÁN MẪU PHẦN CÂU 9–10 (`CLO6 - 40%`)

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using System.Text;

class FinalExamPracticeSolution
{
    // Câu 7-8 (CLO6): Lọc số nguyên tố tối ưu từ mảng & Sắp xếp giảm dần
    static bool IsPrime(int n)
    {
        if (n < 2) return false;
        if (n == 2) return true;
        if ((n & 1) == 0) return false;
        int limit = (int)Math.Sqrt(n);
        for (int i = 3; i <= limit; i += 2)
            if (n % i == 0) return false;
        return true;
    }

    static List<int> FilterAndSortPrimesDesc(int[] arr)
    {
        List<int> primes = new List<int>();
        foreach (int x in arr)
        {
            if (IsPrime(x)) primes.Add(x);
        }
        primes.Sort();
        primes.Reverse();
        return primes;
    }

    // Câu 9-10 (CLO4 + CLO6): Đọc File CSV -> Chuẩn hóa -> Lọc GPA >= 8.5 -> Xuất File mới
    static void ExportScholarships(string inputPath, string outputPath)
    {
        if (!File.Exists(inputPath))
        {
            Console.WriteLine("Không tìm thấy tệp đầu vào!");
            return;
        }

        List<string> winners = new List<string>();
        using (StreamReader sr = new StreamReader(inputPath, Encoding.UTF8))
        {
            string line;
            while ((line = sr.ReadLine()) != null)
            {
                string[] parts = line.Split(',');
                if (parts.Length == 3 && double.TryParse(parts[2].Trim(), out double gpa) && gpa >= 8.5)
                {
                    string name = parts[1].Trim().ToUpper();
                    winners.Add($"{parts[0].Trim()} | {name} | GPA: {gpa:F2}");
                }
            }
        }

        using (StreamWriter sw = new StreamWriter(outputPath, append: false, Encoding.UTF8))
        {
            sw.WriteLine($"=== DANH SÁCH HỌC BỔNG ({winners.Count} SINH VIÊN) ===");
            foreach (string w in winners) sw.WriteLine(w);
        }
    }

    static void Main()
    {
        Console.OutputEncoding = Encoding.UTF8;
        int[] sample = { 10, 17, 4, 29, 2, 15, 7, 13 };
        Console.WriteLine("Số nguyên tố giảm dần: " + string.Join(", ", FilterAndSortPrimesDesc(sample)));
    }
}
```
