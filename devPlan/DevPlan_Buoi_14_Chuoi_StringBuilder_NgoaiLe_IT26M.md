# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 14
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 5 (ĐỀ CƯƠNG: MỤC 4.2 + CLO5): XỬ LÝ CHUỖI (`STRING`, `STRINGBUILDER`, `CHAR`) & NGOẠI LỆ CƠ BẢN
#### BẢN CHẤT BẤT BIẾN CỦA `STRING`, CÁC PHƯƠNG THỨC XỬ LÝ CHUỖI, TỐI ƯU VỚI `STRINGBUILDER` & BẮT LỖI `TRY–CATCH–FINALLY`

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp mô hình Heap của `string` & thực hành xử lý chuỗi + ngoại lệ)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 11 (Phần 2)** — Mục `4.2 Chuỗi (String)` + **CLO5** (*Phân tích, kiểm thử và sửa lỗi chương trình / xử lý ngoại lệ*)
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 16 — Strings and Characters: A Deeper Look:** Mục `16.1–16.14` (`char`, `string` Immutability, Indexer, `Compare`/`Equals`, `IndexOf`/`Substring`/`Split`/`Trim`/`Replace`, `StringBuilder`, tr. 708–732)
  - **Chapter 8.5 & Chapter 13 — Exception Handling:** Mục `13.1–13.5`, `13.9` (`try–catch–finally`, `.NET Exception Hierarchy`, `?.` & `??`, tr. 548–565, 575–577)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_14_Chuoi_StringBuilder_NgoaiLe_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Hai khái niệm kỹ thuật cốt lõi sinh viên năm nhất hay hiểu sai
1. **Tính bất biến (Immutability) của `string`:** Sinh viên thường nghĩ `s = s + "a";` là nối tiếp vào cuối chuỗi cũ. Thực tế trong C#, `string` KHÔNG THỂ sửa đổi trên Heap; phép `+` tạo ra một vùng nhớ chuỗi HOÀN TOÀN MỚI! Nếu nối 50,000 lần trong vòng lặp `for`, chương trình sẽ ngốn hàng trăm MB rác bộ nhớ $\to$ Đây là lý do sống còn để dạy **`StringBuilder`** (Mục `16.10`)!
2. **Mảng ký tự vs Chuỗi (`char[]` vs `string`):** Trực tiếp phục vụ **Câu hỏi Ngân hàng Đề cương (CLO4 #2): *"Phân biệt mảng một chiều và chuỗi trong C#"*** (Mảng `char[]` có thể thay đổi phần tử tại chỗ `arr[0] = 'X'`, còn `string` chỉ đọc `s[0]` nhưng không thể gán `s[0] = 'X'`).
3. **Phòng vệ ứng dụng với `try–catch` (CLO5):** Kết nối trực tiếp bài học Mảng (`IndexOutOfRangeException`), Ép kiểu (`FormatException`), Chia cho 0 (`DivideByZeroException`) để học cơ chế **bắt và xử lý ngoại lệ** bài bản thay vì để ứng dụng văng màn hình đỏ!

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 14 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 14.1** | Giải thích bản chất kiểu **`string`** (chuỗi ký tự Unicode UTF-16, Reference Type, **Bất biến - Immutable**) và phân biệt chính xác với **Mảng một chiều `char[]`** *(Chuẩn Ngân hàng CLO4 #2)*. | Level 2 & 4 (Understand/Analyze) | CLO4 |
| **CLO 14.2** | Vận dụng thành thạo bộ phương thức thao tác **`char`** (`IsLetter`, `IsDigit`, `IsWhiteSpace`, `ToUpper`) và **`string`** (`Length`, Indexer `s[i]`, `Equals`/`Compare`, `IndexOf`, `Substring`, `Split`, `Join`, `Trim`, `Replace`, `Contains`). | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 14.3** | Giải thích lý do hiệu năng và sử dụng lớp **`StringBuilder`** (`Append`, `Insert`, `Remove`, `Replace`) trong các thao tác ghép/chỉnh sửa chuỗi lặp lại nhiều lần. | Level 3 & 4 (Apply/Analyze) | CLO4, CLO6 |
| **CLO 14.4** | Vận dụng cấu trúc **`try – catch – finally`** để xử lý ngoại lệ runtime (`FormatException`, `DivideByZeroException`, `IndexOutOfRangeException`, `ArgumentNullException`) và kiểm tra `null` an toàn (`string.IsNullOrWhiteSpace`, toán tử `?.` và `??`). | Level 3 (Apply) | CLO5 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): BẢN CHẤT CHUỖI STRING, SO SÁNH VỚI MẢNG & BỘ PHƯƠNG THỨC CỐT LÕI (MỤC 16.1 - 16.9)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Ký tự char (Unicode 16-bit) & Chuỗi string; Đặt câu hỏi Ngân hàng CLO4 #2:
                 "Phân biệt Mảng một chiều char[] và Chuỗi string trong C#?".
05' - 20' (15p): Bản chất Bất biến (Immutability) trên Heap & Bộ nhớ String Intern Pool.
                 Truy cập chỉ số Read-only `s[i]`, `.Length` (Fig. 16.2) & các hàm kiểm tra lớp `Char` (Fig. 16.15).
20' - 35' (15p): Bộ công cụ Xử lý Chuỗi Thiết yếu:
                 - So sánh: `==`, `Equals(..., StringComparison.OrdinalIgnoreCase)`, `Compare`, `StartsWith/EndsWith` (Fig. 16.3, 16.4).
                 - Tìm & Cắt ghép: `IndexOf`, `Contains`, `Substring` (Fig. 16.6), `Trim`, `Replace` (Fig. 16.8), `Split`, `string.Join`.
35' - 45' (10p): [CHECKPOINT 1] Giải bài tập Đếm nguyên âm/phụ âm & Tách từ bằng `Split` loại bỏ khoảng trắng thừa.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): HIỆU NĂNG STRINGBUILDER & XỬ LÝ NGOẠI LỆ CƠ BẢN TRY-CATCH-FINALLY
--------------------------------------------------------------------------------------------------------
45' - 65' (20p): Thí nghiệm Đo tốc độ (Stopwatch): Nối chuỗi 100,000 lần bằng `+` (tốn nhiều giây) vs `StringBuilder` (< 5ms)!
                 Bộ phương thức `StringBuilder`: `Capacity` vs `Length`, `Append`, `Insert`, `Remove`, `Replace` (Fig. 16.9–16.14).
65' - 85' (20p): Xử lý Ngoại lệ (Exception Handling - Ch. 13):
                 - 3 loại lỗi trong Đề cương CLO5 #2: Cú pháp (Syntax), Runtime (Exception), Logic!
                 - Cấu trúc `try { ... } catch (SpecificException ex) { ... } finally { ... }` (Fig. 13.2, 13.4).
                 - Thứ tự bắt Exception từ Cụ thể (con) đến Tổng quát (`Exception` cha); Toán tử `?.` và `??`.
85' - 90' (05p): [CHECKPOINT 2] Sắp xếp thứ tự `catch` đúng & Viết `string.IsNullOrWhiteSpace()`.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CASE STUDY CHUẨN HÓA DỮ LIỆU DOANH NGHIỆP & MINI-LAB PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study Tổng hợp: Hàm **Chuẩn hóa Họ Tên Tiếng Việt** (`"  nGUYỄN   văn   AN "` -> `"Nguyễn Văn An"`)
                  & Tạo **Mã Sinh viên / Email Đại học Đông Á** tự động bằng `Split`, `Char.ToUpper` và `StringBuilder`.
105' - 125' (20p): [MINI-LAB TẠI LỚP] Viết **Bộ Kiểm Định Mật Khẩu Mạnh (Password Validator)** & **Đảo Chuỗi / Palindrome**
                   kết hợp khối `try-catch` chống `IndexOutOfRangeException` / `NullReferenceException`.
125' - 135' (10p): Chốt 4 bẫy lỗi Chuỗi & Ngoại lệ, Review 4 CLOs & Cầu nối sang Lab 03 (Buổi 15).
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig16_02_string_indexer.png` | Ch. 16, PDF p.712 | Fig. 16.2: `string` indexer, `Length` property & `CopyTo` | Minh họa duyệt ký tự chuỗi như mảng chỉ đọc |
| `fig16_03_04_compare.png` | Ch. 16, PDF p.714–716 | Fig. 16.3 & 16.4: `Equals`, `CompareTo`, `StartsWith`, `EndsWith` | Cách so sánh chuỗi chuẩn mực (phân biệt chữ hoa/thường) |
| `fig16_05_06_search_sub.png` | Ch. 16, PDF p.717–720 | Fig. 16.5 (`IndexOf`) & Fig. 16.6 (`Substring`) | Rút trích chuỗi con & tìm vị trí xuất hiện |
| `fig16_08_misc_string.png` | Ch. 16, PDF p.721 | Fig. 16.8: `Replace`, `ToLower`, `ToUpper`, `Trim` | Nhấn mạnh các hàm trả về chuỗi MỚI, không đổi chuỗi gốc! |
| `fig16_11_14_stringbuilder.png` | Ch. 16, PDF p.726–730 | Fig. 16.11–16.14: `StringBuilder` `Append`, `Insert`, `Remove`, `Replace` | Khả năng chỉnh sửa tại chỗ (Mutable buffer) |
| `fig16_15_char_methods.png` | Ch. 16, PDF p.731 | Fig. 16.15: Static character-testing methods of `Char` | Kiểm tra ký tự chữ, số, khoảng trắng, viết hoa/thường |
| `fig13_02_04_trycatch.png` | Ch. 13, PDF p.553, 561 | Fig. 13.2 (`FormatException`/`DivideByZero`) & Fig. 13.4 (`finally`) | Luồng nhảy khi ném ngoại lệ & khối `finally` luôn chạy |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (38 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): BẢN CHẤT `STRING`, SO SÁNH VỚI MẢNG & THAO TÁC CHUỖI (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 14: Chương 5 — Xử lý Chuỗi (`string`, `StringBuilder`) & Ngoại lệ (`try–catch`) (`135 phút`)
- **Slide 02:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 14.1 – 14.4) & Tiến trình 3 Tiết (135')
- **Slide 03:** [Nền tảng Ký tự] Kiểu `char` (16-bit Unicode) & Lớp tiện ích `Char.IsDigit`, `Char.IsLetter`, `Char.ToUpper` (`Fig. 16.15`)
- **Slide 04:** [Chuỗi `string`] Chuỗi là gì? Reference Type đặc biệt có hành vi giống Value khi so sánh `==`
- **Slide 05:** [Chuẩn Đề thi CLO4 #2] **Bảng Phân biệt Mảng Một Chiều (`char[]` / `int[]`) vs Chuỗi (`string`)**
- **Slide 06:** [Bất biến - Immutability] Sơ đồ Heap: Tại sao `s.ToUpper();` đứng một mình KHÔNG làm thay đổi `s`?
- **Slide 07:** [Indexer & Escape] Đọc ký tự `s[i]`, kiểm tra chuỗi rỗng `string.IsNullOrWhiteSpace(s)` & Chuỗi nguyên văn `@"C:\Path"`
- **Slide 08:** [So sánh Chuỗi] `==` vs `.Equals(..., StringComparison.OrdinalIgnoreCase)` vs `.Compare()` (`Fig. 16.3`)
- **Slide 09:** [Tìm kiếm trong Chuỗi] `Contains()`, `StartsWith()`, `EndsWith()`, `IndexOf()`, `LastIndexOf()` (`Fig. 16.4, 16.5`)
- **Slide 10:** [Cắt & Biến đổi] `Substring(start, len)` (`Fig. 16.6`), `Trim()`, `Replace()`, `Remove()`, `PadLeft()` (`Fig. 16.8`)
- **Slide 11:** [Tách & Ghép Chuỗi] Vũ khí hạng nặng: `s.Split(' ', StringSplitOptions.RemoveEmptyEntries)` & `string.Join(", ", arr)`
- **Slide 12:** [Định dạng Chuỗi] String Interpolation `$"{val, -15:N0}"` & `string.Format`
- **Slide 13:** [Bẫy chuỗi] Quên gán lại kết quả (`name.Trim();`), so sánh `null` và `""`, chia cắt ngoài độ dài `Substring`
- **Slide 14:** [CHECKPOINT 1] Dự đoán giá trị sau `Split` & `Trim` và sửa lỗi Immutability

### PHẦN 2 (`P2`): TỐI ƯU VỚI `STRINGBUILDER` & XỬ LÝ NGOẠI LỆ `TRY–CATCH–FINALLY` (Slides 15 – 27)
- **Slide 15:** [Mở Tiết 2] Bài toán hiệu năng: Nối chuỗi 50,000 dòng log/HTML bằng `+=` gây treo máy như thế nào?
- **Slide 16:** [`StringBuilder`] Vùng đệm khả biến (Mutable Buffer): `Length` vs `Capacity` (`Fig. 16.9, 16.10`)
- **Slide 17:** [Các hàm `StringBuilder`] `Append()`, `AppendLine()`, `Insert()`, `Remove()`, `Replace()`, `.ToString()` (`Fig. 16.11–16.14`)
- **Slide 18:** [So sánh Hiệu năng] Bảng đối chiếu `string` vs `StringBuilder` (Khi nào dùng cái nào?)
- **Slide 19:** [Mở Ngoại lệ] 3 loại lỗi lập trình *(Ngân hàng CLO5 #2)*: Lỗi Cú pháp, Lỗi Runtime (Ngoại lệ), Lỗi Logic
- **Slide 20:** [Ngoại lệ là gì?] Khi chương trình sập màn hình đỏ (`FormatException`, `DivideByZeroException` - `Fig. 13.1`)
- **Slide 21:** [Cấu trúc `try–catch`] Cú pháp bẫy lỗi (`Fig. 13.2`): Khoanh vùng mã nguy hiểm & Bắt lỗi có chủ đích
- **Slide 22:** [Phân cấp Exception] Cây kế thừa `.NET Exception` & Quy tắc bắt **Cụ thể trước, Tổng quát sau**
- **Slide 23:** [Khối `finally`] Lệnh bắt buộc luôn thực thi dù có lỗi hay không (`Fig. 13.4`) — Dọn dẹp tài nguyên
- **Slide 24:** [Lệnh `throw` & Phòng `null`] Tự ném lỗi `throw new ArgumentException(...)` & Toán tử `?.`, `??` (`Mục 13.9`)
- **Slide 25:** [Lệ phí Ngoại lệ] Quy tắc kỹ sư: Không dùng `try-catch` thay cho `if`/`TryParse` để điều khiển luồng thường!
- **Slide 26:** [Bẫy Ngoại lệ] Khối `catch (Exception) { }` nuốt lỗi im lặng (Swallowing Exceptions) — Sai lầm chết người khi Debug
- **Slide 27:** [CHECKPOINT 2] Sắp xếp thứ tự `catch` & Dự đoán luồng chạy qua `try–catch–finally`

### PHẦN 3 (`P3`): CASE STUDY CHUẨN HÓA DỮ LIỆU & MINI-LAB PHÒNG MÁY (Slides 28 – 38)
- **Slide 28:** [Mở Tiết 3] Case Study Doanh nghiệp: Hệ thống Chuẩn hóa Dữ liệu Tuyển sinh Tự động
- **Slide 29:** [Code Chuẩn hóa] Hàm `NormalizeFullName(string raw)` biến `"  tRầN  thỊ   bÍCH "` $\to$ `"Trần Thị Bích"`
- **Slide 30:** [Sinh Email SV] Hàm tạo Email Đại học Đông Á tự động từ Họ Tên + MSSV (`binh.tt.26104@donga.edu.vn`)
- **Slide 31:** [Xử lý CSV thô] Dùng `Split(',')` + `try-catch` phân tích dòng dữ liệu bẩn `"101, An, abc, 9.5"`
- **Slide 32:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: **Kiểm Định Mật Khẩu Mạnh (Password Policy Checker) & Chuỗi Đối xứng**
- **Slide 33:** [Tiêu chí Password] Dài $\ge 8$, có chữ Hoa, chữ Thường, Chữ số, Ký tự đặc biệt, Không chứa khoảng trắng
- **Slide 34:** [Gợi ý hàm] Dùng `foreach (char c in pass)` kết hợp `Char.IsUpper`, `Char.IsDigit`, `Char.IsWhiteSpace`
- **Slide 35:** [Test Cases] 5 Bộ Test Cases mật khẩu hợp lệ / thiếu điều kiện / null
- **Slide 36:** [Lời giải mẫu] Mã nguồn sạch hàm `CheckPasswordStrength` & `ReverseWithStringBuilder`
- **Slide 37:** [Bài tập về nhà] 3 Bài tập tự luyện chuẩn CLO4 + CLO5
- **Slide 38:** [Tổng kết] Checklist 4 CLOs Buổi 14 & Cầu nối sang Buổi 15 (*Thực hành Lab 03 Mảng & Chuỗi*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8)

```csharp
using System;
using System.Text;

class StringAndExceptionDemo
{
    // 1. Chuẩn hóa Họ Tên bằng Split + Char + StringBuilder (CLO4)
    static string NormalizeFullName(string rawName)
    {
        if (string.IsNullOrWhiteSpace(rawName)) return string.Empty;

        string[] words = rawName.Split(new[] { ' ', '\t' }, StringSplitOptions.RemoveEmptyEntries);
        StringBuilder sb = new StringBuilder();

        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i].ToLower();
            sb.Append(char.ToUpper(w[0]));
            if (w.Length > 1) sb.Append(w.Substring(1));
            if (i < words.Length - 1) sb.Append(' ');
        }
        return sb.ToString();
    }

    // 2. Minh họa try - catch nhiều tầng & finally (CLO5)
    static double SafeDivideFromInput(string numStr, string denStr)
    {
        try
        {
            int a = int.Parse(numStr);
            int b = int.Parse(denStr);
            return (double)a / b; // Chú ý: chia nguyên a / b mới ném DivideByZeroException!
        }
        catch (FormatException)
        {
            Console.WriteLine("[Lỗi Format] Chuỗi nhập không phải số nguyên!");
            return 0;
        }
        catch (DivideByZeroException)
        {
            Console.WriteLine("[Lỗi Chia 0] Mẫu số không được bằng 0!");
            return 0;
        }
        finally
        {
            Console.WriteLine("   -> [finally] Luôn ghi log hoàn tất phiên tính toán.");
        }
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        string messy = "   nGUYỄN    hOàNg   mINH  ";
        Console.WriteLine($"Chuẩn hóa: '{messy}' -> '{NormalizeFullName(messy)}'");

        SafeDivideFromInput("10", "abc");
    }
}
```

---

## VII. CÂU HỎI ĐÁNH GIÁ & BÀI TẬP (3 CẤP ĐỘ)

1. **Câu hỏi Đề cương bắt buộc:**
   - *(CLO4 #2):* Phân biệt Mảng một chiều (`char[]` / `int[]`) và Chuỗi (`string`) trong C#.
   - *(CLO5 #2):* Phân biệt Lỗi Cú pháp, Lỗi Runtime và Lỗi Logic; cho ví dụ minh họa cách xử lý ngoại lệ chia cho 0 *(CLO5 #4)*.
2. **Bài thực hành tương tự tại lớp:** Viết hàm `MaskSensitiveInfo(string emailOrPhone)` che giấu một phần thông tin cá nhân (`"nguyenan@donga.edu.vn"` $\to$ `"ng***@donga.edu.vn"` hoặc `"0905123456"` $\to$ `"090***3456"`) có bảo vệ đầu vào rỗng.
3. **Bài tập về nhà:**
   - Bài 1: Viết hàm giải nén/nén chuỗi đơn giản (*Run-Length Encoding*): `"AAABBBCCD"` $\leftrightarrow$ `"A3B3C2D1"` bằng `StringBuilder`.
   - Bài 2: Viết hàm tách chuỗi phương trình đơn giản dạng `"125 + 375"` hoặc `"10 / 0"` dùng `Split` + `switch` + `try–catch` để tính kết quả an toàn.
