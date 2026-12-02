# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 10
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 4 (ĐỀ CƯƠNG): CẤU TRÚC ĐIỀU KHIỂN (PHẦN 3: VÒNG LẶP)
#### VÒNG LẶP `FOR`, `WHILE`, `DO...WHILE`, THUẬT TOÁN BIẾN CỜ/ĐẾM & ĐIỀU PHỐI `BREAK` / `CONTINUE`

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp mô hình vòng lặp, trace thuật toán & thực hành)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 9** — Chương 4 (Mục `4.7 Vòng lặp for`, `4.8 Vòng lặp while`, `4.9 Vòng lặp do while`, `4.10 Câu lệnh break`, `4.11 Câu lệnh continue`) — Đánh giá **A3, CLO2, CLO3, CLO5**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 5:** Mục `5.8 while`, `5.9 Counter-Controlled`, `5.10 Sentinel-Controlled`, `5.11 Nested Control Statements` (tr. 196–213)
  - **Chapter 6:** Mục `6.2–6.7 for & do...while`, `6.10 break and continue`, `6.12 Structured-Programming Summary` (tr. 233–266)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_10_VongLap_For_While_DoWhile_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Vai trò then chốt của Buổi 10
- Sau Buổi 08–09, chương trình mới chỉ chạy được 1 lượt từ trên xuống rồi tắt. Vòng lặp (Iteration) chính là bước nhảy vọt giúp máy tính thực hiện hàng triệu phép tính lặp lại trong nháy mắt (lặp Menu, duyệt chuỗi số, xử lý danh sách sinh viên).
- **Trọng tâm Câu hỏi Đề cương (CLO2 Trang 10):**
  - Câu 2: *"Trình bày khi nào nên sử dụng vòng lặp `for`, `while` và `do while`."*
  - Câu 3: *"Phân biệt `break` và `continue` trong vòng lặp."*
  - Câu 5: *"Phân tích lỗi logic có thể xảy ra khi viết vòng lặp không cập nhật biến điều khiển."*

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 10 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 10.1** | Trình bày chính xác cú pháp, sơ đồ khối Flowchart / UML Activity Diagram và luồng thực thi của 3 loại vòng lặp: **`while`**, **`for`** và **`do...while`**. | Level 2 (Understand) | CLO2, CLO3 |
| **CLO 10.2** | Phân biệt và lựa chọn đúng mô hình thiết kế vòng lặp: **Biết trước số lần (Counter-Controlled $\to$ `for`)**, **Chưa biết trước số lần / Giá trị lính canh (Sentinel-Controlled $\to$ `while`)**, và **Chạy ít nhất 1 lần / Validation Input (`do...while`)**. | Level 4 (Analyze) | CLO2 |
| **CLO 10.3** | Phân biệt rạch ròi vai trò và ảnh hưởng của lệnh **`break`** (thoát hẳn vòng lặp) và **`continue`** (bỏ qua phần dư lượt hiện tại để sang lượt kế tiếp); nhận diện các lỗi lặp vô hạn và lỗi lệch 1 đơn vị (*Off-by-One*). | Level 3 & 4 (Apply/Analyze) | CLO2, CLO5 |
| **CLO 10.4** | Cài đặt thành công các thuật toán vòng lặp kết hợp Hàm `static`: Tính tổng/tích tích lũy, Lãi kép nhiều năm (`Fig. 6.6`), Kiểm tra số nguyên tố, Tách chữ số và Vòng lặp lồng nhau (Nested Loops). | Level 3 (Apply) | CLO5, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): BẢN CHẤT VÒNG LẶP, WHILE (COUNTER vs SENTINEL) & DO...WHILE (MỤC 4.8, 4.9)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Bài toán tính tổng 1..1000 và lặp Menu không tắt app -> Sức mạnh Iteration.
05' - 20' (15p): 4.8 Vòng lặp `while` (Fig. 5.7): 4 thành phần sống còn (Khởi tạo, Điều kiện, Thân, Cập nhật).
                 Mô hình Counter-Controlled (biết trước N - Fig. 5.9) vs Sentinel-Controlled (nhập -1 để dừng - Fig. 5.10/5.11).
                 Phân tích lỗi Vòng lặp Vô hạn khi quên cập nhật biến điều khiển! (Ngân hàng CLO2 #5).
20' - 35' (15p): 4.9 Vòng lặp `do...while` (Fig. 6.7, 6.8): Kiểm tra điều kiện SAU -> Luôn chạy tối thiểu 1 lần!
                 Ứng dụng kinh điển: Menu điều khiển lặp lại & Ép nhập dữ liệu hợp lệ (Input Validation).
35' - 45' (10p): [CHECKPOINT 1] Trace tay vòng lặp `while` tính tổng chữ số & so sánh `while` vs `do...while`.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): VÒNG LẶP FOR, BREAK vs CONTINUE & VÒNG LẶP LỒNG NHAU (MỤC 4.7, 4.10, 4.11)
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): 4.7 Giải phẫu vòng lặp `for (init; cond; update)` (Fig. 6.2, 6.3, 6.4).
                 Phạm vi biến đếm `i`, bước nhảy linh hoạt (`i += 2`, `i--`), lỗi Off-by-One (`<` vs `<=`).
                 Ví dụ: Tổng các số chẵn (Fig. 6.5) & Bảng Lãi kép 10 năm với `decimal` (Fig. 6.6).
60' - 75' (15p): 4.10 & 4.11 So sánh `break` (Fig. 6.13) vs `continue` (Fig. 6.14).
                 CẢNH BÁO: Dùng `continue` trong `while` dễ gây lặp vô hạn nếu đặt cập nhật biến ở cuối thân!
75' - 90' (15p): Bảng tổng kết 3 loại vòng lặp (Ngân hàng CLO2 #2) + Giới thiệu Vòng lặp lồng nhau (Nested Loops).
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CASE STUDY TỔNG HỢP & MINI-LAB THỰC HÀNH PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study: Vẽ Flowchart + Mã giả + Code C# cho **Bài toán Phân tích Kết quả Thi (-1 để dừng)**
                  kết hợp Bảng Lãi Kép `for` và In Hình Tam Giác Sao bằng vòng lặp lồng nhau.
105' - 125' (20p): [MINI-LAB TẠI LỚP] Lập trình Menu Lặp `do...while` + `switch` chứa 3 bài toán vòng lặp.
125' - 135' (10p): Điểm mặt 4 bẫy lỗi vòng lặp (dấu `;` sau `for(;;);`, sửa biến đếm trong thân `for`), Chốt CLO & Giao BTVN.
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig5_07_while_uml.png` | Ch. 5, PDF p.198 | Fig. 5.7: `while` iteration statement UML activity diagram | Sơ đồ luồng vòng lặp kiểm tra trước (0 hoặc nhiều lần) |
| `fig5_10_11_sentinel.png` | Ch. 5, PDF p.204–205 | Fig. 5.10 & 5.11: Sentinel-controlled iteration pseudocode & C# | Mẫu bài toán nhập điểm đến khi nhập `-1` + tránh chia cho 0 |
| `fig6_02_03_for_header.png` | Ch. 6, PDF p.236–237 | Fig. 6.2 & 6.3: `for` statement header components | Giải phẫu 4 vùng của vòng lặp `for` |
| `fig6_04_for_uml.png` | Ch. 6, PDF p.239 | Fig. 6.4: UML activity diagram for `for` | Sơ đồ khối vòng lặp `for` cho câu hỏi thi CLO3 |
| `fig6_06_compound_interest.png` | Ch. 6, PDF p.241 | Fig. 6.6: Compound-interest calculations with `for` | Case Study bảng lãi kép căn lề cột `{year,4}{amount,20:C}` |
| `fig6_07_08_dowhile_uml.png` | Ch. 6, PDF p.245–246 | Fig. 6.7 & 6.8: `do...while` statement & UML diagram | Sơ đồ luồng vòng lặp hậu kiểm (ít nhất 1 lần) |
| `fig6_13_14_break_continue.png` | Ch. 6, PDF p.255–256 | Fig. 6.13 (`break`) & Fig. 6.14 (`continue`) | Đối chiếu trực quan ảnh hưởng của `break` và `continue` trên dãy `1..10` |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (40 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): VÒNG LẶP `WHILE` (COUNTER vs SENTINEL) & `DO...WHILE` (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 10: Chương 4 — Cấu trúc Lặp `For`, `While`, `Do...While`, `Break` & `Continue` (`135 phút`)
- **Slide 02:** [Động lực] Nhìn lại bài Menu Buổi 09: Tại sao chương trình vừa chạy 1 lệnh đã tắt? $\to$ Cần Vòng lặp!
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 10.1 – 10.4) & Tiến trình 3 Tiết (135')
- **Slide 04:** [Vòng lặp `while` 4.8] Cú pháp, Sơ đồ Flowchart / UML (`Fig. 5.7`) & 4 mảnh ghép bắt buộc của mọi vòng lặp
- **Slide 05:** [Mô hình 1] Lặp đếm số lần biết trước (Counter-Controlled Iteration - `Fig. 5.9`): In 1..N, Tính tổng
- **Slide 06:** [Mô hình 2] Lặp theo Lính canh (Sentinel-Controlled Iteration - `Fig. 5.10, 5.11`): Nhập điểm đến khi nhập `-1`
- **Slide 07:** [Bẫy tử huyệt #1] Quên cập nhật biến điều khiển $\to$ Vòng lặp vô tận (Infinite Loop) *(Ngân hàng CLO2 #5)*
- **Slide 08:** [Bẫy tử huyệt #2] Vòng lặp Sentinel bị chia cho `0` khi người dùng bấm `-1` ngay lần đầu!
- **Slide 09:** [Vòng lặp `do...while` 4.9] Cú pháp (nhớ dấu `;` cuối `while(...)`!) & Sơ đồ Flowchart (`Fig. 6.8`)
- **Slide 10:** [Đặc trưng `do...while`] Chạy thân trước, kiểm tra điều kiện sau $\to$ Đảm bảo tối thiểu **1 lần thực thi**
- **Slide 11:** [Ứng dụng vàng] Tạo Menu lặp và Ép nhập liệu hợp lệ (`while` vs `do...while`)
- **Slide 12:** [So sánh] Bảng đối chiếu trực diện `while` vs `do...while`
- **Slide 13:** [Trace thuật toán] Đếm số chữ số & Đảo ngược một số nguyên bằng `while (n > 0)`
- **Slide 14:** [CHECKPOINT 1] Theo dõi biến (Trace Table) và phát hiện lỗi vòng lặp vô hạn

### PHẦN 2 (`P2`): VÒNG LẶP `FOR`, `BREAK`, `CONTINUE` & LỒNG NHAU (Slides 15 – 28)
- **Slide 15:** [Mở Tiết 2] Vòng lặp `for` (`4.7`): Gom 3 bước (Khởi tạo; Điều kiện; Cập nhật) vào 1 dòng duy nhất (`Fig. 6.3`)
- **Slide 16:** [Luồng chạy `for`] Sơ đồ UML Activity Diagram (`Fig. 6.4`): Thứ tự 4 bước chạy của `for` (Khởi tạo chỉ chạy 1 lần!)
- **Slide 17:** [Phạm vi biến `i`] Biến cục bộ trong header `for (int i = 0; ...)` & Quy tắc biến đổi bước nhảy (`i += 2`, `i--`)
- **Slide 18:** [Lỗi Off-by-One] Chạy thừa hoặc thiếu 1 vòng do nhầm `< N` với `<= N`
- **Slide 19:** [Case Study 1] Tính Tổng dãy số chẵn `2 + 4 + ... + 20` (`Fig. 6.5`) & Công thức giai thừa tích lũy
- **Slide 20:** [Case Study 2] Tính Bảng Lãi Kép 10 Năm (`Fig. 6.6`): Kết hợp `for`, `decimal` và định dạng bảng căn cột
- **Slide 21:** [Lệnh `break` 4.10] Thoát khẩn cấp khỏi vòng lặp gần nhất (`Fig. 6.13`) — Ứng dụng: Dừng ngay khi tìm thấy!
- **Slide 22:** [Lệnh `continue` 4.11] Bỏ qua phần code bên dưới của lượt hiện tại, nhảy về bước lặp mới (`Fig. 6.14`)
- **Slide 23:** [Cạm bẫy `continue`] Sự khác biệt khi đặt `continue` trong `for` (vẫn chạy bước `update`) vs `while` (có thể bỏ qua `i++` gây treo máy!)
- **Slide 24:** [Chuẩn Đề thi CLO2] **Bảng tổng kết khi nào dùng `for`, `while`, `do...while`** *(Ngân hàng CLO2 #2)*
- **Slide 25:** [Nested Loops] Vòng lặp lồng nhau: Vòng ngoài chạy 1 bước, vòng trong chạy hết một chu kỳ
- **Slide 26:** [Minh họa Nested] Bảng cửu chương & In tam giác sao `*` (Mối liên hệ chỉ số hàng `row` và cột `col`)
- **Slide 27:** [Tối ưu thuật toán] Kiểm tra số nguyên tố chỉ duyệt tới $\sqrt{n}$ + dùng `break` (giảm hàng triệu lần lặp!)
- **Slide 28:** [CHECKPOINT 2] Output của đoạn code có `for` kết hợp `break` và `continue`

### PHẦN 3 (`P3`): LẬP TRÌNH CÓ CẤU TRÚC HOÀN CHỈNH & MINI-LAB TẠI LỚP (Slides 29 – 40)
- **Slide 29:** [Mở Tiết 3] Tóm tắt Lập trình có Cấu trúc (Structured Programming - `Fig. 6.21, 6.22`)
- **Slide 30:** [Case Study Tổng hợp] Phác thảo Flowchart + Mã giả + Hàm C# bài **Thống kê Dãy số Nhập Bất Kỳ (Sentinel `0`)**
- **Slide 31:** [Code Review] Tách hàm `AnalyzeSequence()` tìm Min, Max, Trung bình cộng & Tỷ lệ Chẵn/Lẻ
- **Slide 32:** [4 Bẫy kinh điển] Dấu `;` sau `for (...)`, tràn số tích lũy giai thừa (`int` $\to$ `long`), sửa biến đếm `i` trong thân `for`, lặp vô tận `while(true)` thiếu `break`
- **Slide 33:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: Xây dựng Menu Lặp `do...while` tích hợp 3 chức năng Vòng lặp
- **Slide 34:** [Chi tiết Lab] Chức năng 1: Tính tổng dãy đan dấu $S = 1 - \frac{1}{2} + \frac{1}{3} - ... \pm \frac{1}{n}$
- **Slide 35:** [Chi tiết Lab] Chức năng 2: In hình chữ nhật rỗng và tam giác vuông cân bằng dấu `*`
- **Slide 36:** [Chi tiết Lab] Chức năng 3: Trò chơi Đoán số Bí mật (`Random` 1–100 + Đếm số lượt thử + Gợi ý Lớn/Nhỏ hơn)
- **Slide 37:** [Test Cases] Bảng dữ liệu kiểm thử biên ($n=1$, $n=0$, chuỗi số rỗng)
- **Slide 38:** [Lời giải mẫu] Hiển thị mã nguồn hàm chuẩn cho 3 chức năng Mini-Lab
- **Slide 39:** [Bài tập về nhà] 3 Bài tập tự luyện chuẩn Đề thi + Câu hỏi CLO2/CLO3
- **Slide 40:** [Tổng kết] Checklist 4 CLOs Buổi 10 & Cầu nối sang Buổi 11 (*Thực hành Lab 02 chuyên sâu trước Thi Giữa kỳ*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8)

### Case Study: Menu Vòng lặp Lồng `switch` & Thuật toán Vòng lặp Chuẩn Mực (`LoopMasteryApp.cs`)
```csharp
using System;

class LoopMasteryApp
{
    // 1. Sentinel-controlled while loop: Tính trung bình điểm (nhập -1 để dừng)
    static void RunGradeStatistics()
    {
        double sum = 0;
        int count = 0;

        Console.WriteLine("--- THỐNG KÊ ĐIỂM (Nhập -1 để kết thúc) ---");
        while (true)
        {
            Console.Write($"Nhập điểm sinh viên thứ {count + 1}: ");
            if (!double.TryParse(Console.ReadLine(), out double grade))
            {
                Console.WriteLine("[Cảnh báo] Sai định dạng số! Thử lại.");
                continue; // Bỏ qua phần dưới, quay lên yêu cầu nhập lại
            }

            if (grade == -1) break; // Lính canh Sentinel -> Thoát vòng lặp

            if (grade < 0 || grade > 10)
            {
                Console.WriteLine("[Lỗi] Điểm phải nằm trong đoạn [0..10]!");
                continue;
            }

            sum += grade;
            count++;
        }

        if (count > 0)
            Console.WriteLine($"=> Đã nhập {count} điểm. Trung bình cộng = {(sum / count):F2}");
        else
            Console.WriteLine("=> Chưa có điểm nào được nhập!");
    }

    // 2. Vòng lặp for tính bảng lãi kép 5 năm bằng decimal chuẩn tài chính (Deitel Fig. 6.6)
    static void PrintCompoundInterestTable(decimal principal, decimal rate)
    {
        Console.WriteLine($"{"Năm",4} {"Số dư cuối kỳ",22}");
        for (int year = 1; year <= 5; year++)
        {
            decimal amount = principal * (decimal)Math.Pow((double)(1m + rate), year);
            Console.WriteLine($"{year,4} {amount,22:N0} VNĐ");
        }
    }

    // 3. Vòng lặp lồng nhau in tam giác vuông cân bằng *
    static void PrintStarTriangle(int height)
    {
        for (int row = 1; row <= height; row++)
        {
            for (int col = 1; col <= row; col++)
            {
                Console.Write("* ");
            }
            Console.WriteLine();
        }
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        int choice;
        do
        {
            Console.WriteLine("\n=== MENU THỰC HÀNH VÒNG LẶP BUỔI 10 ===");
            Console.WriteLine("1. Thống kê điểm (Sentinel while + continue/break)");
            Console.WriteLine("2. Bảng Lãi Kép 5 năm (for + decimal)");
            Console.WriteLine("3. In Tam giác sao (Nested for)");
            Console.WriteLine("0. Thoát chương trình");
            Console.Write("Chọn chức năng (0-3): ");

            if (!int.TryParse(Console.ReadLine(), out choice)) choice = -1;

            switch (choice)
            {
                case 1: RunGradeStatistics(); break;
                case 2: PrintCompoundInterestTable(100_000_000m, 0.075m); break;
                case 3: PrintStarTriangle(5); break;
                case 0: Console.WriteLine("Tạm biệt!"); break;
                default: Console.WriteLine("Lựa chọn không hợp lệ!"); break;
            }
        } while (choice != 0);
    }
}
```

---

## VII. CÂU HỎI ĐÁNH GIÁ & BÀI TẬP (3 CẤP ĐỘ)

1. **Câu hỏi Đề cương bắt buộc (CLO2):**
   - Trình bày khi nào nên sử dụng `for`, `while`, và `do...while`.
   - Phân biệt `break` và `continue` trong vòng lặp; phân tích hậu quả của vòng lặp không cập nhật biến điều khiển.
2. **Bài thực hành tương tự tại lớp:** Viết hàm in **Bảng Cửu Chương đầy đủ từ 2 đến 9** trình bày đẹp mắt theo hàng/cột và hàm in **Dãy Fibonacci nhỏ hơn $N$** bằng vòng lặp `while`.
3. **Bài tập về nhà:**
   - Bài 1: Tính gần đúng số $\pi$ theo chuỗi Gregory–Leibniz: $\pi = 4 \times (1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots)$ cho đến khi số hạng cuối nhỏ hơn sai số $\varepsilon = 10^{-5}$.
   - Bài 2: Tìm tất cả các bộ 3 số Pythagoras nguyên $(a, b, c)$ với $1 \le a < b < c \le 50$ sao cho $a^2 + b^2 = c^2$ *(Deitel Exercise 6.21)*.
   - Bài 3: Mô phỏng trò chơi **Đoán số May Mắn (Guess the Number)**: Máy chọn ngẫu nhiên 1 số $[1..1000]$, người chơi đoán với gợi ý "Quá cao / Quá thấp" cho đến khi trúng và đếm số lượt đoán.
