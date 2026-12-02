# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 06
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 3 (ĐỀ CƯƠNG): HÀM VÀ CẤU TRÚC CHƯƠNG TRÌNH (PHẦN 1)
#### TỔ CHỨC CHƯƠNG TRÌNH THÀNH CÁC HÀM, KHAI BÁO, GỌI HÀM `static`, PHẠM VI BIẾN & NGĂN XẾP LỜI GỌI

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp lý thuyết bản chất & thực hành tại chỗ)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 5** — Chương 3 (Mục `3.1 Tổ chức chương trình thành các hàm`, `3.2 Xây dựng hàm và sử dụng hàm`)
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):** **Chapter 7 — Methods: A Deeper Look** (Mục `7.1–7.11`, tr. 277–309)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_06_Ham_CoBan_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Điểm xuất phát của sinh viên sau Buổi 1–5
- Sinh viên đã làm chủ cách viết lệnh tuần tự trong `static void Main()`, hiểu biến, kiểu dữ liệu, biểu thức, toán tử (kể cả bitwise), `TryParse()` và câu lệnh rẽ nhánh `if` cơ bản.
- **Vấn đề thực tế nảy sinh ở Lab 01 & Buổi 05:** Khi giải bài toán có nhiều bước (như Hóa đơn tiền điện, Tính nhiều tam giác), toàn bộ 100–200 dòng code bị nhồi nhét vào một hàm `Main()` duy nhất ("Spaghetti Main"). Nếu cần tính lại một công thức ở 3 nơi khác nhau, sinh viên phải copy-paste code, gây phình to mã nguồn và cực kỳ khó sửa lỗi.

### 2. Triết lý Sư phạm Buổi 06 ("Divide and Conquer — Procedural First")
- **Tại sao dùng `static` Method thay vì dạy OOP?** Theo lộ trình Đề cương, sinh viên cần nắm chắc tư duy **Lập trình Mô-đun (Modular Programming)** trước. Toàn bộ hàm được viết dạng `static` bên trong `class Program` (như cách Deitel giải thích ở Mục `7.3: static Methods and Class Math`), giúp sinh viên tập trung 100% vào *đầu vào (Parameters) $\to$ xử lý (Body) $\to$ đầu ra (`return`)* mà không bị rối bởi từ khóa `new` hay quản lý đối tượng.
- **Trực quan hóa Stack Frame:** Sử dụng ẩn dụ "Ngăn xếp đĩa thức ăn" (Method-Call Stack & Activation Records) để giải thích tại sao biến cục bộ tự động được tạo khi gọi hàm và tự hủy khi hàm `return`.

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 06 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 6.1** | Giải thích được nguyên lý **Chia để trị (Divide and Conquer)**, mục đích tổ chức chương trình thành các hàm (tránh lặp code DRY, dễ bảo trì, tái sử dụng) và phân biệt quan hệ **Boss Method – Worker Method**. | Level 2 (Understand) | CLO6 |
| **CLO 6.2** | Trình bày chính xác giải phẫu khai báo một hàm C# (`static`, kiểu trả về `returnType` / `void`, tên hàm `PascalCase`, danh sách tham số hình thức `Parameters`, thân hàm `{}` và lệnh `return`). | Level 2 (Understand) | CLO1, CLO6 |
| **CLO 6.3** | Phân biệt rạch ròi giữa **Tham số hình thức (Parameters)** và **Đối số thực (Arguments)**; áp dụng quy tắc nâng cấp đối số ngầm định (Argument Promotion) và giải thích vì sao `Main` phải là `static`. | Level 3 (Apply) | CLO1, CLO5 |
| **CLO 6.4** | Vận dụng các hàm chuẩn có sẵn trong thư viện lớp .NET (`Math.Sqrt`, `Math.Pow`, `Math.Abs`, `Math.Round`, `Random`) và `enum` để xây dựng chương trình mô phỏng. | Level 3 (Apply) | CLO6 |
| **CLO 6.5** | Phân tích được **Phạm vi biến (Scope: Local vs Class-level Static Field)**, cơ chế che khuất biến (Variable Shadowing) và mô phỏng hoạt động của **Ngăn xếp lời gọi hàm (Method-Call Stack / Stack Frame)**. | Level 4 (Analyze) | CLO5, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): TƯ DUY MÔ-ĐUN HÓA, GIẢI PHẪU HÀM & THƯ VIỆN LỚP .NET MATH
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Nhìn lại đoạn code "Spaghetti Main" 120 dòng -> Bài toán Chia để trị.
05' - 20' (15p): Mục 3.1: Tại sao tổ chức chương trình thành hàm? Mô hình Boss - Worker (Fig. 7.1).
                 Giải phẫu cú pháp khai báo hàm C#: static <ReturnType> <MethodName>(<Params>).
20' - 35' (15p): Phân biệt hàm void vs hàm có return; Tham số (Parameters) vs Đối số (Arguments).
                 Quy tắc Argument Promotion (Fig. 7.4) & Khám phá lớp Math (Fig. 7.2).
35' - 45' (10p): [DEMO & CHECKPOINT 1] Viết hàm Maximum(a, b, c) (Fig. 7.3) & 3 câu hỏi nhanh.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): PHẠM VI BIẾN (SCOPE), NGĂN XẾP LỜI GỌI (CALL STACK) & RANDOM / ENUM
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): Phạm vi khai báo (Scope - Fig. 7.9): Biến cục bộ vs Biến static cấp lớp; Bẫy Shadowing.
60' - 75' (15p): Giải phẫu RAM: Method-Call Stack & Activation Records (Fig. 7.10 - 7.13) -> LIFO Stack!
                 Lý giải lỗi StackOverflowException & Chuỗi thực thi khi hàm gọi hàm.
75' - 90' (15p): [THỰC HÀNH NHANH] Sử dụng lớp Random (Shift & Scale: min + rnd.Next(max - min + 1))
                 kết hợp kiểu liệt kê enum (Fig. 7.6, 7.7).
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CASE STUDY TỔNG HỢP, BẪY LỖI & MINI-LAB PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study Tổng hợp: Tái cấu trúc bài toán "Tính tiền điện / Kiểm tra Số nguyên tố"
                  từ Main() dài thành bộ 4 hàm mô-đun sạch sẽ (ReadIntSafe, IsPrime, CalculateBill, Print).
105' - 125' (20p): [MINI-LAB TẠI LỚP] Sinh viên code bài toán Chuỗi Tiện ích Toán học gồm 3 hàm độc lập.
125' - 135' (10p): Điểm mặt 4 lỗi biên dịch kinh điển khi viết hàm (CS0161, CS1501...), chốt CLO & Giao BTVN.
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK (*VISUAL C# HOW TO PROGRAM*)

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig7_01_boss_worker.png` | Ch. 7, PDF p.281 | Fig. 7.1: Hierarchical boss-method/worker-method relationship | Minh họa kiến trúc phân cấp gọi hàm Boss (`Main`) $\to$ Workers (`A`, `B`, `C`) |
| `fig7_02_math_methods.png` | Ch. 7, PDF p.282 | Fig. 7.2: `Math` class methods (`Abs`, `Ceiling`, `Floor`, `Pow`, `Sqrt`, `Max`, `Min`) | Bảng tra cứu nhanh các hàm toán học tĩnh phổ biến |
| `fig7_03_maximum_method.png` | Ch. 7, PDF p.284 | Fig. 7.3: Method `Maximum` with three parameters | Ví dụ chuẩn đầu tiên về hàm nhiều tham số và trả về kết quả |
| `fig7_04_arg_promotion.png` | Ch. 7, PDF p.290 | Fig. 7.4: Implicit conversions between simple types (Promotion rules) | Quy tắc tự động nâng kiểu khi truyền đối số (`int` $\to$ `double`) |
| `fig7_06_shift_scale_random.png` | Ch. 7, PDF p.295 | Fig. 7.6: Shifted and scaled random integers | Mô phỏng tung xúc xắc 6 mặt với `Random.Next(1, 7)` |
| `fig7_09_scope_demo.png` | Ch. 7, PDF p.304 | Fig. 7.9: `Scope` class demonstrates static- and local-variable scopes | Minh họa biến cục bộ che khuất biến static cùng tên |
| `fig7_10_13_call_stack.png` | Ch. 7, PDF p.307–309 | Fig. 7.10–7.13: Method-call stack & activation records (`Main` $\to$ `Square`) | Chuỗi 3 trạng thái Stack Frame đẩy vào (Push) và lấy ra (Pop) |
| *Sơ đồ TikZ vẽ mới* | — | Giải phẫu câu lệnh khai báo hàm 6 thành phần | Chỉ mũi tên trực quan từng từ khóa trong `public static int Add(int a, int b)` |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (38 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): NGUYÊN LÝ MÔ-ĐUN HÓA & GIẢI PHẪU HÀM C# (Slides 01 – 13)
- **Slide 01:** [Bìa] Buổi 06: Chương 3 — Hàm và Cấu trúc Chương trình (Phần 1) (`135 phút`)
- **Slide 02:** [Kết nối] Nhìn lại nhược điểm của "100 dòng code nhồi nhét trong `Main()`" $\to$ Nhu cầu tách Hàm
- **Slide 03:** [Mục tiêu] 5 Chuẩn đầu ra (CLO 6.1 – 6.5) & Lộ trình 3 tiết (135')
- **Slide 04:** [Khái niệm 3.1] Nguyên lý Chia để trị (Divide & Conquer) & Quan hệ Boss–Worker (`Fig. 7.1`)
- **Slide 05:** [Lợi ích] 4 Lợi ích vàng của Hàm: Tái sử dụng (DRY), Dễ đọc, Dễ kiểm thử độc lập, Làm việc nhóm
- **Slide 06:** [Cú pháp 3.2] Giải phẫu 6 thành phần của một Hàm trong C# (`static`, `ReturnType`, `Name`, `Parameters`, `Body`, `return`)
- **Slide 07:** [Phân loại] So sánh Hàm có giá trị trả về (`return expr;`) vs Hàm thủ tục không trả về (`void`)
- **Slide 08:** [Cơ chế gọi] Quy trình nhảy luồng thực thi (Control Transfer) khi gọi hàm & Quay về điểm gọi
- **Slide 09:** [Phân biệt] Tham số hình thức (Parameters) vs Đối số thực truyền vào (Arguments)
- **Slide 10:** [Thư viện chuẩn] Thư viện .NET `Math` & Tại sao các hàm tiện ích dùng từ khóa `static`? (`Fig. 7.2`)
- **Slide 11:** [Ví dụ chuẩn] Hàm `Maximum(double x, double y, double z)` & Tái sử dụng `Math.Max` (`Fig. 7.3`)
- **Slide 12:** [Chuyển kiểu] Quy tắc Nâng cấp Đối số (Argument Promotion Rules - `Fig. 7.4`) vs Bắt buộc ép kiểu
- **Slide 13:** [CHECKPOINT 1] 3 Câu trắc nghiệm nhanh & Bài tập viết chữ ký hàm (Method Signature)

### PHẦN 2 (`P2`): PHẠM VI BIẾN, NGĂN XẾP LỜI GỌI & THƯ VIỆN `Random` / `enum` (Slides 14 – 26)
- **Slide 14:** [Mở Tiết 2] Vòng đời của dữ liệu bên trong hàm: "Biến sinh ra khi nào và chết đi ở đâu?"
- **Slide 15:** [Phạm vi biến] Biến cục bộ (Local Variable) trong hàm & Tham số hình thức
- **Slide 16:** [Phạm vi lớp] Biến tĩnh cấp lớp (`static` Field) & Hằng toàn cục (`const`) trong `class Program`
- **Slide 17:** [Hiệu ứng che khuất] Phân tích `Scope.cs` (`Fig. 7.9`): Biến cục bộ `x` che khuất (Shadowing) biến static `x`
- **Slide 18:** [Kiến trúc RAM] Bộ nhớ Ngăn xếp (Method-Call Stack) & Bản ghi kích hoạt (Activation Record / Stack Frame)
- **Slide 19:** [Trace 3 bước] Mô phỏng từng bước `Main()` gọi `Square(10)` (`Fig. 7.11` $\to$ `7.12` $\to$ `7.13`)
- **Slide 20:** [Hệ quả] Chuyện gì xảy ra khi hàm gọi lồng nhau quá sâu? (`StackOverflowException`)
- **Slide 21:** [Công cụ .NET] Giới thiệu các Namespace thiết yếu trong FCL (`Fig. 7.5`: `System`, `System.IO`, `System.Text`)
- **Slide 22:** [Sinh số ngẫu nhiên] Lớp `Random`: Công thức Dịch & Co giãn dải giá trị `rnd.Next(min, max + 1)` (`Fig. 7.6`)
- **Slide 23:** [Khảo sát xác suất] Mô phỏng tung xúc xắc 600,000 lần với `Random` (`Fig. 7.7`)
- **Slide 24:** [Hằng liệt kê] Giới thiệu kiểu `enum` giúp mã nguồn tự giải thích (Readable Code thay cho Magic Numbers)
- **Slide 25:** [Minh họa `enum`] Kết hợp `enum GameStatus { Continue, Won, Lost }` trong điều phối luồng
- **Slide 26:** [CHECKPOINT 2] Trace Stack Frame & Dự đoán giá trị in ra của chương trình `Scope`

### PHẦN 3 (`P3`): TÁI CẤU TRÚC MÃ NGUỒN, BẪY LỖI & MINI-LAB THỰC CHIẾN (Slides 27 – 38)
- **Slide 27:** [Mở Tiết 3] Quy trình Tái cấu trúc (Refactoring): Biến chương trình Lab 01 dài 80 dòng thành các hàm nhỏ
- **Slide 28:** [Case Study] Giải phẫu ứng dụng "Phân tích Số học" gồm `ReadPositiveInt()`, `IsPrime()`, `SumDigits()`, `DisplayMenu()`
- **Slide 29:** [Thiết kế sạch] Quy tắc Đơn nhiệm (Single Responsibility) cho Hàm: Hàm tính toán KHÔNG nên tự `Console.WriteLine` nếu muốn tái sử dụng
- **Slide 30:** [Bẫy lỗi 1] Lỗi CS0161: Thiếu lệnh `return` ở một nhánh điều kiện `if` trong hàm khác `void`!
- **Slide 31:** [Bẫy lỗi 2] Truyền sai thứ tự / sai kiểu / sai số lượng đối số (CS1501, CS1503)
- **Slide 32:** [Bẫy lỗi 3] Quên từ khóa `static` khi gọi hàm trực tiếp từ `static void Main()` (CS0120)
- **Slide 33:** [Bẫy lỗi 4] Đặt dấu chấm phẩy `;` thừa ở dòng khai báo đầu hàm hoặc lạm dụng biến toàn cục
- **Slide 34:** [MINI-LAB TẠI LỚP] Đề bài Thực hành 20 phút: Xây dựng Bộ Công cụ Chuyển đổi & Kiểm tra Hình học 3 Hàm
- **Slide 35:** [Gợi ý & Test Cases] Khung hàm gợi ý + Bảng 4 Test Cases chuẩn để sinh viên tự kiểm chứng
- **Slide 36:** [Lời giải mẫu] Đoạn mã chuẩn cho Mini-Lab để giảng viên đối chiếu nhanh trên máy chiếu
- **Slide 37:** [Bài tập về nhà] Hệ thống 3 bài tập tự luyện & Câu hỏi Vấn đề Ngân hàng Đề cương
- **Slide 38:** [Tổng kết] Checklist 5 CLOs Buổi 06 & Cầu nối sang Buổi 07 (*Truyền tham số `ref`/`out`, Nạp chồng & Generic Hàm*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8 PROCEDURAL)

### Case Study 1: Mô hình Boss–Worker & Tái sử dụng Hàm Tính Toán (`ModularPrimeAnalyzer.cs`)
```csharp
using System;

class ModularPrimeAnalyzer
{
    // Hàm Worker 1: Nhập số nguyên dương an toàn (có vòng lặp bảo vệ)
    static int ReadPositiveInt(string prompt)
    {
        int value;
        while (true)
        {
            Console.Write(prompt);
            if (int.TryParse(Console.ReadLine(), out value) && value > 0)
            {
                return value; // Thoát hàm và trả về giá trị hợp lệ
            }
            Console.WriteLine("[Lỗi] Vui lòng nhập một số nguyên dương (> 0)!");
        }
    }

    // Hàm Worker 2: Kiểm tra số nguyên tố (Hàm thuần túy chỉ trả về bool, không tự in ra Console)
    static bool IsPrime(int n)
    {
        if (n < 2) return false;
        if (n == 2) return true;
        if ((n & 1) == 0) return false; // Tận dụng Bitwise Buổi 5 kiểm tra số chẵn!

        int limit = (int)Math.Sqrt(n);
        for (int i = 3; i <= limit; i += 2)
        {
            if (n % i == 0) return false;
        }
        return true;
    }

    // Hàm Worker 3: Tính tổng các chữ số của n
    static int SumDigits(int n)
    {
        int sum = 0;
        while (n > 0)
        {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }

    // Hàm Boss: Điều phối luồng chạy chính
    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        Console.WriteLine("=== PHÂN TÍCH SỐ NGUYÊN BẰNG HÀM MÔ-ĐUN ===");

        int number = ReadPositiveInt("Nhập số nguyên dương cần phân tích: ");
        bool primeFlag = IsPrime(number);
        int digitTotal = SumDigits(number);

        Console.WriteLine($"-> Số {number}: {(primeFlag ? "LÀ số nguyên tố" : "KHÔNG phải số nguyên tố")}");
        Console.WriteLine($"-> Tổng các chữ số của {number} = {digitTotal}");
    }
}
```

### Case Study 2: Minh họa Phạm vi Biến & Hiệu ứng Che khuất (`ScopeAndStackDemo.cs` — Phỏng theo Deitel Fig. 7.9)
```csharp
using System;

class ScopeAndStackDemo
{
    // Biến tĩnh cấp lớp (Static field): Tồn tại suốt vòng đời chương trình
    private static int x = 1;

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        int x = 5; // Biến cục bộ của Main che khuất (shadows) biến static x ở trên!
        Console.WriteLine($"[Trong Main] Biến cục bộ x = {x}");

        UseLocalVariable();   // Tạo mới x = 25, tăng lên 26, rồi tự hủy khi hàm kết thúc
        UseStaticVariable();  // Dùng trực tiếp biến static x (1 -> nhân 10 -> thành 10)
        UseLocalVariable();   // Tạo mới lại từ đầu x = 25 (không nhớ lần trước!)
        UseStaticVariable();  // Tiếp tục dùng biến static x (10 -> nhân 10 -> thành 100)

        Console.WriteLine($"[Kết thúc Main] Biến cục bộ x vẫn là {x}");
    }

    static void UseLocalVariable()
    {
        int x = 25; // Khởi tạo lại mỗi lần hàm được gọi trên Stack Frame mới
        Console.WriteLine($"  -> Vào UseLocalVariable: x cục bộ = {x}");
        x++;
        Console.WriteLine($"  <- Rời UseLocalVariable: x cục bộ = {x} (sẽ bị hủy)");
    }

    static void UseStaticVariable()
    {
        Console.WriteLine($"  -> Vào UseStaticVariable: static x = {x}");
        x *= 10;
        Console.WriteLine($"  <- Rời UseStaticVariable: static x = {x} (còn lưu giữ)");
    }
}
```

---

## VII. BẢNG TỔNG HỢP BẪY LỖI NHẬN THỨC & GIẢI PHÁP SƯ PHẠM

| STT | Bẫy lỗi sinh viên thường mắc | Hậu quả / Mã lỗi C# | Giải pháp sư phạm trên lớp |
| :---: | :--- | :--- | :--- |
| **1** | Quên từ khóa `static` khi viết hàm mới trong `class Program`. | Lỗi biên dịch **CS0120**: *"An object reference is required for the non-static field, method..."*. | Giải thích quy luật: *"Hàm `static Main` chỉ có thể gọi trực tiếp các hàm cùng thuộc tính `static` (giống các hàm thuộc lớp `Math`)"*. |
| **2** | Viết hàm trả về `int`/`bool` nhưng chỉ `return` bên trong `if`, quên nhánh `else`. | Lỗi **CS0161**: *"not all code paths return a value"*. | Minh họa luồng đi: Compiler kiểm tra *mọi con đường rẽ nhánh khả dĩ* đều phải dẫn tới một câu lệnh `return`. |
| **3** | Khai báo biến cùng tên trong hàm con và tưởng rằng sửa nó sẽ thay đổi biến trong `Main`. | Biến ở `Main` giữ nguyên giá trị cũ; gây nhầm lẫn luồng dữ liệu. | Vẽ 2 hộp chữ nhật tách biệt đại diện 2 Stack Frame (`Main` Frame và `Worker` Frame) để thấy tham số truyền trị chỉ là "bản photo". |
| **4** | Nhét toàn bộ lệnh `Console.ReadLine()` và `Console.WriteLine()` vào trong hàm tính toán. | Hàm mất tính tái sử dụng (không thể gọi hàm đó để tính ngầm trong mảng hay đồ án GUI sau này). | Dạy quy tắc tách bạch **Input/Output (UI)** khỏi **Business Logic (Hàm tính toán)**. |

---

## VIII. NGÂN HÀNG CÂU HỎI & BÀI TẬP THỰC HÀNH (CHUẨN ĐỀ CƯƠNG)

### 1. Câu hỏi Ngân hàng Đánh giá (Theo Mục 2.2.2 & 8.2 Đề cương)
- **TAKC / Quiz (Trắc nghiệm kiểm tra nhanh tại lớp):**
  1. Giá trị trả về của lời gọi `Math.Floor(-4.2)` là bao nhiêu? (`-5.0`, phân biệt với cắt cụt `(int)-4.2 = -4`).
  2. Vì sao cấu trúc dữ liệu điều phối các lời gọi hàm trong CPU lại hoạt động theo nguyên tắc **LIFO (Last-In, First-Out)**?
- **Câu hỏi Vấn đề (Ngân hàng CLO4 & CLO6 trong Đề cương):**
  - *Vấn đề 1 (Đề cương Trang 9):* "Vì sao chương trình nên được tổ chức thành nhiều hàm nhỏ thay vì viết tất cả trong `Main()`?"
  - *Vấn đề 2 (Đề cương Trang 8):* "Nêu các thành phần cơ bản của một khai báo hàm trong C# và phân biệt tham số hình thức vs tham số thực khi gọi hàm."

### 2. Hệ thống Bài tập Thực hành 3 Cấp độ
1. **Bài thực hành có hướng dẫn (Mini-Lab tại lớp - 20 phút):** Viết 3 hàm `static`: `TinhChuViHinhThang(a, b, c, d)`, `TinhDienTichHinhThang(dayLon, dayBe, chieuCao)`, và `KiemTraTamGiacVuong(a, b, c)` trả về `bool`.
2. **Bài thực hành tương tự:** Mô phỏng **Máy tung 2 viên xúc xắc** với hàm `RollTwoDice(Random rnd)` chạy 1,000 lần và đếm tần suất xuất hiện tổng bằng 7 (kiểm nghiệm xác suất lý thuyết $6/36 = 16.67\%$).
3. **Bài tập về nhà (Homework):** Xây dựng bộ thư viện tiện ích số học `MathHelper` gồm 5 hàm `static`: `IsPerfectNumber(int n)` (Số hoàn hảo), `GCD(int a, int b)` (Ước chung lớn nhất bằng thuật toán Euclid), `LCM(int a, int b)` (Bội chung nhỏ nhất), `ReverseNumber(int n)`, và `IsPalindrome(int n)` (Số đối xứng). Kèm menu điều khiển hoàn chỉnh trong `Main()`.

---

## IX. KẾ HOẠCH XUẤT BẢN TÀI NGUYÊN SLIDE
- **Mã nguồn XeLaTeX:** `Slides_CShape/Buoi_06_Ham_va_CauTruc_ChuongTrinh_P1_IT26M.tex`
- **Bản PDF đầy đủ & Chia 3 phần Mobile:** `Buoi_06_...pdf`, `P1_Buoi_06_...pdf` (13s), `P2_Buoi_06_...pdf` (13s), `P3_Buoi_06_...pdf` (12s)
- **Tài liệu Lab Word/PDF & Kịch bản Audio:** `Lab/Huong-Dan-Thuc-Hanh-CSharp-Buoi-06.docx`, `VideoCShape/Buổi 6/script.txt`
