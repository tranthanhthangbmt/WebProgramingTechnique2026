# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 07
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 3 (ĐỀ CƯƠNG): HÀM VÀ CẤU TRÚC CHƯƠNG TRÌNH (PHẦN 2)
#### CƠ CHẾ TRUYỀN THAM SỐ (`value`, `ref`, `out`), NẠP CHỒNG HÀM, ĐỆ QUY & HÀM GENERIC `<T>`

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp lý thuyết bản chất & thực hành phòng máy)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 6** — Chương 3 (Mục `3.3 Truyền tham số cho hàm`, `3.4 Generic cho hàm`)
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 7 — Methods: A Deeper Look** (Mục `7.12–7.18`: Method Overloading, Optional/Named Parameters, `=>`, Recursion, Value vs Reference, `ref` & `out`, tr. 309–323)
  - **Chapter 20 — Generics** (Mục `20.1–20.5`: Motivation, Generic Methods `<T>`, Type Constraints `where T : IComparable<T>`, tr. 856–865)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_07_ThamSo_Generic_DeQuy_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Điểm xuất phát & Bài toán kích thích tư duy
- Ở Buổi 06, sinh viên đã biết truyền tham số mặc định theo giá trị (Pass-by-Value) và nhận MỘT giá trị qua `return`.
- **Hai bài toán làm sinh viên bế tắc nếu chỉ dùng kiến thức Buổi 06:**
  1. *Bài toán Swap & Multi-return:* Làm thế nào viết một hàm `HoanDoi(a, b)` thực sự đổi được giá trị của 2 biến ngoài `Main()`, hoặc viết hàm giải phương trình trả về đồng thời nhiều giá trị?
  2. *Bài toán Trùng lặp hàm nhiều kiểu dữ liệu:* Tại sao khi muốn tìm `Max` của hai số `int`, hai số `double` và hai chuỗi `string`, ta lại phải viết đi viết lại 3 hàm giống hệt phần thân xử lý? $\to$ Dẫn nhập tự nhiên sang **Method Overloading** và đỉnh cao là **Generic Methods (`<T>`)** (Mục `3.4` Đề cương)!

### 2. Lưu ý Sư phạm Quan trọng
- **Cẩn thận khi dạy Generic (Mục 3.4 Đề cương) cho sinh viên năm nhất:** Đề cương yêu cầu dạy "Generic cho hàm". Vì sinh viên CHƯA học OOP/Interface sâu, giảng viên hướng dẫn Generic Method theo công thức **Khuôn mẫu Kiểu (Type Placeholder `<T>`)** (`static void Swap<T>(ref T a, ref T b)`) kết hợp giới thiệu nhẹ ràng buộc `where T : IComparable<T>` đúng chuẩn Deitel Fig. 20.4 (`Maximum<T>`), giúp sinh viên dùng được ngay mà không bị ngợp bởi lý thuyết kiến trúc OOP.

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 07 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 7.1** | Phân tích và phân biệt cơ chế truyền **Tham trị (Pass-by-Value)** vs **Tham chiếu (Pass-by-Reference)** trên bộ nhớ Stack thông qua hai từ khóa **`ref`** và **`out`** (kể cả cú pháp hiện đại C# `out int x` inline). | Level 4 (Analyze) | CLO5, CLO6 |
| **CLO 7.2** | Vận dụng kỹ thuật **Nạp chồng hàm (Method Overloading)**, **Tham số tùy chọn (Optional Parameters)**, **Tham số đặt tên (Named Parameters)** và hàm biểu thức gọn (`=>` Expression-Bodied Methods). | Level 3 (Apply) | CLO6 |
| **CLO 7.3** | Thiết kế được **Hàm Generic (`<T>`)** kèm ràng buộc kiểu cơ bản (`where T : IComparable<T>`) nhằm loại bỏ trùng lặp mã nguồn và tăng khả năng tái sử dụng giữa nhiều kiểu dữ liệu. | Level 3 & 4 (Apply/Analyze) | CLO6 |
| **CLO 7.4** | Giải thích bản chất **Đệ quy (Recursion)**: Phân biệt Điểm neo dừng (Base Case) và Bước đệ quy (Recursive Step); viết được hàm đệ quy cho bài toán Giai thừa, Fibonacci, ƯCLN và phân tích đánh đổi hiệu năng với Vòng lặp. | Level 3 (Apply) | CLO3, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): TRUYỀN THAM SỐ VÀO HÀM: VALUE vs REF vs OUT (MỤC 3.3 ĐỀ CƯƠNG)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Thí nghiệm gây sốc (Shock Pedagogy): Viết hàm Swap(int a, int b) chạy sai -> Tại sao?
05' - 20' (15p): Cơ chế Truyền Tham trị (Pass-by-Value - Fig. 7.18) vs Truyền Tham chiếu (Fig. 7.19).
                 Giải phẫu từ khóa `ref`: Bắt buộc khởi tạo biến trước khi truyền, chia sẻ chung ô nhớ.
20' - 35' (15p): Từ khóa `out` (Fig. 7.20): Chuyên dụng trả về nhiều giá trị (giải thích lại int.TryParse!).
                 So sánh bảng đối chiếu Pass-by-Value vs `ref` vs `out` + Giới thiệu `in` (readonly ref).
35' - 45' (10p): [CHECKPOINT 1 & MINI-CODE] Viết hàm DivisionWithRemainder(a, b, out q, out r) & Swap(ref x, ref y).
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): TÍNH LINH HOẠT CỦA HÀM & GENERIC CHO HÀM <T> (MỤC 3.4 ĐỀ CƯƠNG)
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): Method Overloading (Fig. 7.14): Signature gồm Tên + Số lượng/Kiểu tham số (Không tính ReturnType!).
                 Optional Parameters (Fig. 7.15), Named Arguments & Expression-Bodied (`=>`).
60' - 80' (20p): [MỤC 3.4] Hàm Generic `<T>`: Động lực từ Overloading dư thừa (Fig. 20.1 -> Fig. 20.3).
                 Cài đặt `Swap<T>(ref T a, ref T b)` và `Maximum<T>(T x, T y, T z) where T : IComparable<T>` (Fig. 20.4).
80' - 90' (10p): [THỰC HÀNH NHANH] Sinh viên nâng cấp hàm `Swap` thường thành `Swap<T>` chạy cho `int`, `double`, `string`.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): TƯ DUY ĐỆ QUY (RECURSION) & MINI-LAB TỔNG HỢP
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Đệ quy (Mục 7.16): Base Case vs Recursive Step; Trace cây lời gọi Factorial(5) (Fig. 7.16, 7.17).
                  Tháp Hà Nội (Fig. 7.24) & Cảnh báo tràn Stack khi thiếu Base Case.
105' - 125' (20p): [MINI-LAB TẠI LỚP] Bài toán Giải Phương trình Bậc 2 dùng `out` & Hàm Generic `Clamp<T>` / Đệ quy ƯCLN.
125' - 135' (10p): Tổng kết Bẫy lỗi Buổi 07, Chốt 4 CLOs & Giao BTVN; Cầu nối sang Buổi 08 (*Lưu đồ & Cấu trúc rẽ nhánh*).
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig7_14_overload.png` | Ch. 7, PDF p.310 | Fig. 7.14: Overloaded method declarations (`Square(int)` & `Square(double)`) | Minh họa hai hàm cùng tên nhưng khác kiểu tham số |
| `fig7_15_optional_params.png` | Ch. 7, PDF p.313 | Fig. 7.15: Optional parameter demonstration with method `Power` | Tham số mặc định và gọi hàm theo tên (Named arguments) |
| `fig7_16_recursive_5_fact.png` | Ch. 7, PDF p.316 | Fig. 7.16: Recursive evaluation of `5!` | Sơ đồ chiều đi xuống (Calls) và chiều trả về (Returns) của đệ quy |
| `fig7_17_recursive_factorial.png` | Ch. 7, PDF p.317 | Fig. 7.17: Recursive `Factorial` method | Mã nguồn chuẩn đệ quy tính giai thừa |
| `fig7_18_value_var.png` | Ch. 7, PDF p.318 | Fig. 7.18: Value-type variable vs Fig. 7.19: Reference-type variable | So sánh trực quan ô nhớ biến giá trị và biến tham chiếu |
| `fig7_20_ref_out_val.png` | Ch. 7, PDF p.321 | Fig. 7.20: Reference, output and value parameters | Thí nghiệm so sánh trực tiếp `SquareRef`, `SquareOut`, `SquareValue` |
| `fig7_24_hanoi_towers.png` | Ch. 7, PDF p.337 | Fig. 7.24: The Towers of Hanoi for four disks | Giới thiệu bài toán kinh điển ứng dụng sức mạnh đệ quy |
| `fig20_01_03_generic_method.png` | Ch. 20, PDF p.858–860 | Fig. 20.1 & 20.3: Overloaded vs Generic `DisplayArray<T>` | Cho thấy sự đột phá khi gom 3 hàm nạp chồng thành 1 hàm Generic `<T>` |
| `fig20_04_generic_max.png` | Ch. 20, PDF p.864 | Fig. 20.4: Generic method `Maximum<T> where T : IComparable<T>` | Cách viết hàm Generic so sánh trên mọi kiểu dữ liệu chuẩn hóa |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (38 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): CƠ CHẾ TRUYỀN THAM SỐ (`Value`, `ref`, `out`) (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 07: Chương 3 — Truyền Tham số, Nạp chồng, Đệ quy & Hàm Generic (`135 phút`)
- **Slide 02:** [Vấn đề mở] Thí nghiệm `SwapFail(a, b)` không đổi được giá trị ngoài `Main()` $\to$ Nút thắt Stack Frame
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 7.1 – 7.4) & Lộ trình 3 Tiết (135')
- **Slide 04:** [Tham trị] Pass-by-Value: Cơ chế nhân bản (Copy) giá trị vào ô nhớ mới (`Fig. 7.18`)
- **Slide 05:** [Tham chiếu] Pass-by-Reference: Truyền địa chỉ bí danh (Alias) trỏ chung ô nhớ gốc (`Fig. 7.19`)
- **Slide 06:** [Từ khóa `ref`] Cú pháp `ref` ở cả nơi khai báo VÀ nơi gọi; Luật bắt buộc khởi tạo trước
- **Slide 07:** [Từ khóa `out`] Cú pháp `out` (Output Parameters): Hàm có thể "trả về nhiều kết quả" cùng lúc
- **Slide 08:** [Liên hệ thực tế] Giải mã câu lệnh quen thuộc: `bool ok = int.TryParse(s, out int x);`
- **Slide 09:** [Code chuẩn] Khảo sát `ReferenceAndOutputParameters.cs` (`Fig. 7.20`: `val` vs `ref` vs `out`)
- **Slide 10:** [Bảng so sánh] Bảng đối chiếu 4 tiêu chí giữa `Value`, `ref`, `out` và `in` (C# 7.2 readonly ref)
- **Slide 11:** [Ví dụ đa trị] Viết hàm `PhanTichChia(int a, int b, out int thuong, out int du)`
- **Slide 12:** [Lưu ý C# hiện đại] Khai báo biến inline `out int ketQua` và biến hủy `out _` (Discard)
- **Slide 13:** [Cảnh báo lỗi] Quên gán giá trị cho tham số `out` trước khi thoát hàm (CS0177)
- **Slide 14:** [CHECKPOINT 1] Dự đoán kết quả đoạn mã có trộn lẫn `val`, `ref` và `out`

### PHẦN 2 (`P2`): NẠP CHỒNG HÀM & HÀM GENERIC `<T>` (Slides 15 – 27)
- **Slide 15:** [Mở Tiết 2] Bài toán thiết kế: Làm sao một tên hàm xử lý được nhiều kiểu/số lượng đầu vào?
- **Slide 16:** [Method Overloading] Khái niệm Nạp chồng hàm & Ví dụ `Square(int)` vs `Square(double)` (`Fig. 7.14`)
- **Slide 17:** [Quy tắc Signature] Trình biên dịch phân biệt Overloading dựa trên điều gì? (Tên + Tham số, KHÔNG tính Return Type!)
- **Slide 18:** [Optional Params] Tham số mặc định (`double TinhThue(double tien, double rate = 0.08)`) (`Fig. 7.15`)
- **Slide 19:** [Named & Arrow] Truyền đối số theo tên (`rate: 0.1`) & Cú pháp gọn `static int Add(int a, int b) => a + b;`
- **Slide 20:** [Động lực Generic] Nhược điểm của Overloading khi 3 hàm có logic giống hệt nhau (`Fig. 20.1`)
- **Slide 21:** [Hàm Generic 3.4] Khái niệm Lập trình Tổng quát (Generics): Biến tham số kiểu `<T>` (`Type Parameter`)
- **Slide 22:** [Giải phẫu `<T>`] Cú pháp `static void Swap<T>(ref T a, ref T b)` & Cơ chế suy diễn kiểu (Type Inference)
- **Slide 23:** [Ví dụ `Display`] Hàm Generic in thông tin tổng quát & Nâng cấp `Fig. 20.3`
- **Slide 24:** [Ràng buộc kiểu] Tại sao `<T>` không thể tự viết `a > b`? Giải pháp `where T : IComparable<T>` (`Fig. 20.4`)
- **Slide 25:** [Code Walkthrough] Hàm `Maximum<T>(T x, T y, T z)` dùng `CompareTo() > 0`
- **Slide 26:** [So sánh] Khi nào dùng Method Overloading vs Khi nào dùng Generic Method `<T>`?
- **Slide 27:** [CHECKPOINT 2 & LAB NHANH] Viết hàm Generic `MinMax<T>(T a, T b, out T min, out T max)`

### PHẦN 3 (`P3`): HÀM ĐỆ QUY (RECURSION) & MINI-LAB TỔNG HỢP (Slides 28 – 38)
- **Slide 28:** [Mở Tiết 3] Khái niệm Đệ quy: Hàm tự gọi lại chính nó trên bài toán con nhỏ hơn
- **Slide 29:** [2 Điều kiện vàng] Điểm neo dừng (Base Case) & Bước thu nhỏ đệ quy (Recursive Step)
- **Slide 30:** [Giải phẫu 5!] Cây thực thi `Factorial(5)` trên Method-Call Stack (`Fig. 7.16`, `7.17`)
- **Slide 31:** [Các bài toán chuẩn] Đệ quy tính `Fibonacci(n)` & `ƯCLN Euclid(a, b)`
- **Slide 32:** [Bài toán kinh điển] Trực quan hóa Tháp Hà Nội `Hanoi(n, A, B, C)` (`Fig. 7.24`)
- **Slide 33:** [Đánh đổi kỹ thuật] Đệ quy vs Vòng lặp (Recursion vs Iteration): Thanh lịch ngắn gọn vs Chi phí RAM/Stack Overflow
- **Slide 34:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: Giải PT Bậc 2 dùng `out` + Hàm Generic Hoán đổi + Đệ quy Lũy thừa
- **Slide 35:** [Test Cases] Bảng Test Cases chuẩn kiểm thử phương trình bậc 2 ($\Delta > 0$, $\Delta = 0$, $\Delta < 0$, $a = 0$)
- **Slide 36:** [Lời giải mẫu] Hiển thị mã nguồn chuẩn cho Mini-Lab giải PT Bậc 2 dùng `out`
- **Slide 37:** [Bài tập về nhà] 3 Bài tập tự luyện & Câu hỏi Vấn đề Ngân hàng Đề cương
- **Slide 38:** [Tổng kết] Checklist 4 CLOs Buổi 07 & Cầu nối sang Buổi 08 (*Lưu đồ Thuật toán & Cấu trúc Điều khiển*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8 PROCEDURAL)

### Case Study 1: Đối chiếu `Value`, `ref`, `out` & Hàm Giải PT Bậc 2 Trả Về Đa Trị (`RefOutQuadratic.cs`)
```csharp
using System;

class RefOutQuadratic
{
    // Trả về số nghiệm (-1: vô số, 0: vô nghiệm, 1: kép, 2: phân biệt),
    // đồng thời trả về giá trị x1, x2 qua tham số out!
    static int SolveQuadratic(double a, double b, double c, out double x1, out double x2)
    {
        x1 = 0; // Tham số out BẮT BUỘC phải được gán trước khi rời hàm
        x2 = 0;

        if (Math.Abs(a) < 1e-9) // Phương trình suy biến bậc nhất: bx + c = 0
        {
            if (Math.Abs(b) < 1e-9) return Math.Abs(c) < 1e-9 ? -1 : 0;
            x1 = x2 = -c / b;
            return 1;
        }

        double delta = b * b - 4 * a * c;
        if (delta < 0) return 0;
        if (Math.Abs(delta) < 1e-9)
        {
            x1 = x2 = -b / (2 * a);
            return 1;
        }

        double sqrtDelta = Math.Sqrt(delta);
        x1 = (-b - sqrtDelta) / (2 * a);
        x2 = (-b + sqrtDelta) / (2 * a);
        return 2;
    }

    // Hàm Generic hoán đổi mọi kiểu dữ liệu bằng ref
    static void Swap<T>(ref T a, ref T b)
    {
        T temp = a;
        a = b;
        b = temp;
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        Console.WriteLine("=== GIẢI PHƯƠNG TRÌNH BẬC 2 DÙNG OUT & GENERIC SWAP<T> ===");

        // Gọi hàm với out inline C# hiện đại
        int status = SolveQuadratic(1, -5, 6, out double nghiem1, out double nghiem2);
        if (status == 2)
        {
            Console.WriteLine($"PT x^2 - 5x + 6 = 0 có 2 nghiệm: x1 = {nghiem1}, x2 = {nghiem2}");
        }

        // Thử nghiệm Generic Swap<T> trên nhiều kiểu dữ liệu
        int i1 = 10, i2 = 99;
        Swap(ref i1, ref i2); // Compiler tự suy diễn T là int
        Console.WriteLine($"Sau Swap<int>: i1 = {i1}, i2 = {i2}");

        string s1 = "C#", s2 = ".NET 8";
        Swap(ref s1, ref s2); // Compiler tự suy diễn T là string
        Console.WriteLine($"Sau Swap<string>: s1 = {s1}, s2 = {s2}");
    }
}
```

### Case Study 2: Hàm Generic Ràng Buộc Kiểu & Đệ Quy (`GenericAndRecursionDemo.cs`)
```csharp
using System;

class GenericAndRecursionDemo
{
    // Hàm Generic tìm phần tử lớn nhất trong 3 giá trị bất kỳ có thể so sánh được (Deitel Fig. 20.4)
    static T Maximum<T>(T x, T y, T z) where T : IComparable<T>
    {
        T max = x;
        if (y.CompareTo(max) > 0) max = y;
        if (z.CompareTo(max) > 0) max = z;
        return max;
    }

    // Đệ quy tính Ước chung lớn nhất bằng thuật toán Euclid
    static int GCD(int a, int b)
    {
        a = Math.Abs(a);
        b = Math.Abs(b);
        if (b == 0) return a;          // Base Case: Điểm dừng
        return GCD(b, a % b);          // Recursive Step: Thu nhỏ bài toán
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        Console.WriteLine($"Max int:    {Maximum(3, 15, 9)}");
        Console.WriteLine($"Max double: {Maximum(3.14, 9.81, 2.71)}");
        Console.WriteLine($"Max string: {Maximum("An", "Linh", "Bình")}");
        Console.WriteLine($"UCLN(48, 18) theo Euclid đệ quy = {GCD(48, 18)}");
    }
}
```

---

## VII. BẢNG TỔNG HỢP BẪY LỖI NHẬN THỨC & GIẢI PHÁP SƯ PHẠM

| STT | Bẫy lỗi sinh viên thường mắc | Hậu quả / Mã lỗi C# | Giải pháp sư phạm trên lớp |
| :---: | :--- | :--- | :--- |
| **1** | Truyền biến vào hàm `ref` nhưng quên gán giá trị khởi tạo trước khi gọi. | Lỗi **CS0165**: *"Use of unassigned local variable"*. | So sánh hợp đồng: **`ref` = Hai chiều** (phải có sẵn vốn mới mang đi sửa), **`out` = Một chiều ra** (không cần khởi tạo trước, nhưng hàm nhận bắt buộc phải gán). |
| **2** | Quên viết từ khóa `ref` hoặc `out` ngay tại chỗ GỌI HÀM (`Swap(a, b)` thay vì `Swap(ref a, ref b)`). | Lỗi **CS1620**. | Giải thích lý do thiết kế tuyệt vời của C#: Người đọc code tại lời gọi phải nhìn thấy ngay chữ `ref`/`out` để cảnh giác biến của mình sắp bị hàm sửa đổi! |
| **3** | Nạp chồng 2 hàm chỉ khác nhau kiểu trả về (`int Calc(int x)` và `double Calc(int x)`). | Lỗi **CS0111**: *"already defines a member called 'Calc' with the same parameter types"*. | Chốt quy tắc: Compiler nhìn vào **tên + danh sách tham số** để chọn hàm trước khi quan tâm kết quả gán cho ai. |
| **4** | Quên điều kiện dừng (`Base Case`) trong hàm đệ quy hoặc viết bước tiến không hội tụ về Base Case. | Chương trình treo vài giây rồi sập với `StackOverflowException`. | Chạy debug Step-Into (`F11`) cửa sổ Call Stack cho sinh viên nhìn thấy Stack Frame tăng vùn vụt tới khi cạn bộ nhớ. |

---

## VIII. CÂU HỎI ĐÁNH GIÁ & BÀI TẬP THỰC HÀNH (3 CẤP ĐỘ)

1. **Bài thực hành có hướng dẫn (Mini-Lab tại lớp - 20 phút):** Giải phương trình bậc 2 `SolveQuadratic(..., out x1, out x2)` + Nâng cấp hàm `Swap<T>` + Viết hàm đệ quy `Power(int baseVal, int exp)`.
2. **Bài thực hành tương tự:** Viết hàm Generic `Clamp<T>(T value, T min, T max) where T : IComparable<T>` (ép giá trị vào trong đoạn `[min, max]`) và hàm `AnalyzeNumbers(int a, int b, int c, out int sum, out double avg, out int max)` tính đồng thời 3 chỉ số thống kê.
3. **Bài tập về nhà (Homework):**
   - Cài đặt thuật toán **Tháp Hà Nội** đệ quy (`Hanoi(int n, char source, char aux, char dest)`) và đếm tổng số bước di chuyển bằng tham số `ref int stepCount` ($2^n - 1$ bước).
   - Viết chương trình đệ quy chuyển đổi một số nguyên dương hệ thập phân $N$ sang hệ nhị phân (`PrintBinary(int n)`).
   - *Câu hỏi Vấn đề (CLO6):* Phân biệt sự khác nhau giữa tham số `ref` và `out`; giải thích tại sao hàm Generic `<T>` giúp giảm thiểu chi phí bảo trì phần mềm so với nạp chồng hàm.
