# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 15
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### THỰC HÀNH LAB 03 (GIỜ THỰC HÀNH CHUYÊN SÂU 3/5): MẢNG 1D/2D, SẮP XẾP, CHUỖI & XỬ LÝ NGOẠI LỆ

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút — 100% Thực hành Phòng máy & Kiểm thử Test Cases)
- **Vị trí Chương trình 4 Tín chỉ:** **Giờ Thực hành Lab / Doanh nghiệp (3/5)** — Củng cố chuyên sâu Buổi 13 & 14 (Đề cương Bài 11: Mảng, Chuỗi & CLO5 Bắt lỗi)
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):** **Ch. 8, Ch. 13, Ch. 16, Ch. 18** (Case Studies Thống kê Khảo sát, Ma trận Bảng điểm, Tách từ/Đếm tần suất, Tìm kiếm & Sắp xếp)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_15_ThucHanh_Lab03_Mang_Chuoi_IT26M.md`

---

## I. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 15 (Phòng Lab 03) | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 15.1** | Vận dụng thành thạo Mảng 1 chiều & 2 chiều đồng bộ (Parallel Arrays / Matrix) cùng thuật toán Sắp xếp và Tìm kiếm để quản lý tập dữ liệu thực tế. | Level 3 & 4 (Apply/Analyze) | CLO4, CLO6 |
| **CLO 15.2** | Phối hợp `string`, `Char` và `StringBuilder` để làm sạch dữ liệu bẩn (Data Cleaning), chuẩn hóa văn bản, đếm tần suất từ và kiểm tra quy chuẩn chuỗi. | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 15.3** | Xây dựng lớp phòng thủ `try–catch–finally` + `TryParse` ngăn ứng dụng bị sập khi đọc chỉ số mảng sai, chuỗi rỗng hoặc nhập dữ liệu không hợp lệ. | Level 3 (Apply) | CLO5 |

---

## II. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH THỰC HÀNH (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): LAB 1 & 2 — THAO TÁC MẢNG 1D NÂNG CAO & MA TRẬN 2D (PARALLEL ARRAYS)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Mở đầu: Giới thiệu kỹ thuật Parallel Arrays (2 mảng song song: `string[] names` & `double[] scores`)
                 để quản lý danh sách Sinh viên khi CHƯA dùng Class/OOP!
05' - 25' (20p): [BÀI 1 - CÓ HƯỚNG DẪN] Viết bộ hàm quản lý Điểm Lớp IT26M bằng Mảng song song:
                 - Nhập N sinh viên (bắt lỗi số lượng bằng `try-catch` / `TryParse`).
                 - Sắp xếp giảm dần theo Điểm (khi Swap điểm phải Swap ĐỒNG THỜI Tên tương ứng!).
                 - In Top 3 sinh viên điểm cao nhất & Tìm kiếm sinh viên theo tên (`Contains`, không phân biệt hoa/thường).
25' - 45' (20p): [BÀI 2 - TỰ CODE] Bài toán **Ma trận Ghế Rạp Chiếu Phim (2D Array 5x8)**:
                 Hiển thị sơ đồ ghế `[O]` trống / `[X]` đã đặt, cho phép chọn Hàng & Cột để đặt vé
                 có `try-catch (IndexOutOfRangeException)` bảo vệ khi nhập tọa độ ngoài rạp!
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): LAB 3 & 4 — XỬ LÝ CHUỖI DOANH NGHIỆP & ĐẾM TẦN SUẤT VĂN BẢN
--------------------------------------------------------------------------------------------------------
45' - 65' (20p): [BÀI 3 - CÓ HƯỚNG DẪN] **Máy Phân tích Văn bản (Text Analytics)**:
                 Nhập 1 đoạn văn tiếng Việt -> Đếm số câu, số từ, từ dài nhất, và thống kê số lần xuất hiện từng từ
                 bằng mảng từ duy nhất + mảng bộ đếm song song (chuẩn bị tư duy cho Dictionary ở Buổi 17!).
65' - 90' (25p): [BÀI 4 - TỰ CODE] **Hệ thống Chuẩn hóa Danh sách & Sinh Email/Password Tạm**:
                 Cho mảng `string[] rawNames` chứa 5 tên lộn xộn -> Chuẩn hóa viết hoa chữ cái đầu ->
                 Sinh Email `@donga.edu.vn` loại bỏ dấu tiếng Việt -> Tạo Password ngẫu nhiên an toàn bằng `StringBuilder`.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): THỬ THÁCH ĐÁNH GIÁ LAB 03 — BÀI TOÁN PHÂN TÍCH CHUỖI CSV BẨN & CHẤM ĐIỂM
--------------------------------------------------------------------------------------------------------
90' - 120' (30p): [THỬ THÁCH LAB 03 - CHẤM ĐIỂM TẠI CHỖ]
                  Cho sẵn mảng `string[] rawOrders` chứa các bản ghi đơn hàng dạng `"SP01 | Ban phim co | 1500000 | 2"`
                  xen lẫn 2 dòng bị lỗi format hoặc số lượng âm -> Viết chương trình tách trường bằng `Split('|')`,
                  bắt ngoại lệ từng dòng bằng `try-catch`, tính tổng doanh thu hợp lệ & sắp xếp mặt hàng bán chạy!
120' - 135' (15p): Chấm nhanh Rubric 10đ trên máy sinh viên, tổng kết lỗi hay gặp & Cầu nối sang Buổi 16 (*Xử lý File*).
========================================================================================================
```

---

## III. BẢN ĐỒ SLIDE HƯỚNG DẪN LAB 03 (30 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): MẢNG SONG SONG (PARALLEL ARRAYS) & MA TRẬN 2 CHIỀU (Slides 01 – 11)
- **Slide 01:** [Bìa] Buổi 15: Thực hành Lab 03 — Mảng 1D/2D, Chuỗi & Phòng thủ Ngoại lệ (`135 phút`)
- **Slide 02:** [Kỹ thuật hay] **Mảng Song Song (Parallel Arrays)**: Quản lý cặp *(Tên, Điểm)* mà không cần dùng OOP `Class`!
- **Slide 03:** [Sơ đồ minh họa] Quy tắc "Hoán đổi đồng bộ" khi sắp xếp mảng song song (`names[i] <-> names[j]` kèm `scores[i] <-> scores[j]`)
- **Slide 04:** [Lab Bài 1 - Mẫu] Quản lý Bảng điểm IT26M: Nhập, Sắp xếp Top 3 & Tìm theo tên con
- **Slide 05:** [Code Walkthrough] Hàm `SortDescending(string[] names, double[] scores)`
- **Slide 06:** [Lab Bài 2 - Tự code] **Rạp Chiếu Phim Mini (Mảng 2D `char[5, 8]`)**
- **Slide 07:** [Minh họa Giao diện] Cách vẽ lưới ghế Console có đánh số hàng `0..4` và cột `0..7`
- **Slide 08:** [Bảo vệ Ngoại lệ] Bắt `IndexOutOfRangeException` & `FormatException` khi người dùng đặt sai tọa độ ghế
- **Slide 09:** [Test Cases Bài 2] Đặt ghế `(2, 5)`, Đặt lại ghế đã có `[X]`, Nhập tọa độ âm/quá giới hạn `(9, 9)`
- **Slide 10:** [Bẫy Lab Mảng] Lỗi gán sai mảng `string[] copy = orig;` làm thay đổi cả mảng gốc
- **Slide 11:** [Chốt Tiết 1] Kiểm tra tiến độ Lab 1 & Lab 2

### PHẦN 2 (`P2`): XỬ LÝ VĂN BẢN, CHUẨN HÓA HỒ SƠ & BỘ ĐẾM TỪ (Slides 12 – 21)
- **Slide 12:** [Lab Bài 3 - Mẫu] Máy Phân tích Đoạn văn (`Split` dấu câu `' ', ',', '.', '!'`)
- **Slide 13:** [Thuật toán Đếm từ] Dùng 2 mảng `uniqueWords[]` & `counts[]` (Nút thắt mở đường cho `Dictionary` Buổi 17!)
- **Slide 14:** [Code Walkthrough] Hàm `CountWordFrequencies(string paragraph)`
- **Slide 15:** [Lab Bài 4 - Tự code] Hệ thống **Chuẩn hóa Họ Tên & Sinh Email Trường ĐH Đông Á**
- **Slide 16:** [Mẹo kỹ thuật] Bảng ánh xạ loại bỏ dấu tiếng Việt cơ bản (`"áàảãạ..."` $\to$ `'a'`)
- **Slide 17:** [Tạo Password] Kết hợp `Random` + `StringBuilder` sinh mật khẩu ngẫu nhiên dài 10 ký tự đạt chuẩn bảo mật
- **Slide 18:** [Test Cases Bài 4] Kiểm thử `"  Lê   Văn   Đức "` $\to$ `"Lê Văn Đức"` & `"duc.lv@donga.edu.vn"`
- **Slide 19:** [Cảnh báo Hiệu năng] Nhắc lại không dùng `+=` nối chuỗi trong vòng lặp phân tích hàng nghìn từ
- **Slide 20:** [Bẫy chuỗi] So sánh chuỗi quên `.Trim()` hoặc khác biệt `"a".CompareTo("A")`
- **Slide 21:** [Chuyển tiếp Tiết 3] Kết nối bài toán CSV thực tế làm tiền đề cho Đọc/Ghi File Buổi 16

### PHẦN 3 (`P3`): THỬ THÁCH LAB 03 (XỬ LÝ DỮ LIỆU ĐƠN HÀNG CSV BẨN) (Slides 22 – 30)
- **Slide 22:** [Đề Thử thách 30'] **Bộ Lọc & Thống kê Đơn hàng Chuỗi CSV Bẩn**
- **Slide 23:** [Dữ liệu mẫu] Mảng 7 dòng dữ liệu thật xen lẫn lỗi thiếu cột, sai kiểu giá tiền, số lượng $\le 0$
- **Slide 24:** [Yêu cầu 1] Tách dữ liệu bằng `.Split('|')` và kiểm tra đủ `4` cột
- **Slide 25:** [Yêu cầu 2] Bọc quá trình parse giá & số lượng trong `try-catch`, ghi nhận dòng lỗi vào `StringBuilder errorLog`
- **Slide 26:** [Yêu cầu 3] Lưu các đơn hợp lệ vào mảng song song -> Sắp xếp giảm dần theo Thành tiền & In báo cáo đẹp
- **Slide 27:** [Rubric Chấm điểm 10đ] Tách cột chuẩn (2đ), Bắt lỗi dòng bẩn không sập app (3đ), Tính & Sort đúng (3đ), Log & Format đẹp (2đ)
- **Slide 28:** [Lời giải mẫu] Hiển thị khung vòng lặp duyệt mảng `rawOrders` + `try-catch` từng dòng
- **Slide 29:** [Bài tập về nhà] Viết lại Thử thách sử dụng dữ liệu nhập động & Mở rộng tính VAT + Mã giảm giá
- **Slide 30:** [Tổng kết] Checklist Lab 03 & Cầu nối sang Buổi 16 (*Đưa toàn bộ dữ liệu mảng CSV này ra thành tệp tin `.txt`/`.csv` trên ổ cứng!*)

---

## IV. MÃ NGUỒN MẪU THỬ THÁCH LAB 03 (`Lab03_DirtyCsvParser.cs`)

```csharp
using System;
using System.Text;

class Lab03_DirtyCsvParser
{
    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        string[] rawOrders = {
            "SP01 | Bàn phím cơ | 1200000 | 2",
            "SP02 | Chuột không dây | abc | 5",          // Lỗi Format giá!
            "SP03 | Màn hình 24 inch | 3500000",          // Lỗi thiếu cột!
            "SP04 | Tai nghe Gaming | 850000 | -1",       // Lỗi số lượng âm!
            "SP05 | Lót chuột XL | 150000 | 10"
        };

        string[] validNames = new string[rawOrders.Length];
        decimal[] validTotals = new decimal[rawOrders.Length];
        int validCount = 0;
        StringBuilder errorLog = new StringBuilder();

        for (int i = 0; i < rawOrders.Length; i++)
        {
            try
            {
                string[] parts = rawOrders[i].Split('|');
                if (parts.Length != 4)
                    throw new FormatException("Thiếu hoặc thừa dấu phân cách '|'.");

                string name = parts[1].Trim();
                decimal price = decimal.Parse(parts[2].Trim());
                int qty = int.Parse(parts[3].Trim());

                if (price < 0 || qty <= 0)
                    throw new ArgumentOutOfRangeException("Đơn giá hoặc số lượng phải dương.");

                validNames[validCount] = name;
                validTotals[validCount] = price * qty;
                validCount++;
            }
            catch (Exception ex)
            {
                errorLog.AppendLine($"- Dòng {i + 1} lỗi: [{rawOrders[i]}] -> Lý do: {ex.Message}");
            }
        }

        Console.WriteLine($"=== KẾT QUẢ XỬ LÝ ({validCount}/{rawOrders.Length} ĐƠN HỢP LỆ) ===");
        for (int i = 0; i < validCount; i++)
            Console.WriteLine($" + {validNames[i],-22}: {validTotals[i],12:N0} VNĐ");

        Console.WriteLine("\n=== NHẬT KÝ DÒNG LỖI ===");
        Console.WriteLine(errorLog.ToString());
    }
}
```
