# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 08
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 4 (ĐỀ CƯƠNG): CẤU TRÚC ĐIỀU KHIỂN (PHẦN 1: THUẬT TOÁN & RẼ NHÁNH)
#### LƯU ĐỒ THUẬT TOÁN (FLOWCHART), MÃ GIẢ (PSEUDOCODE), KHỐI LỆNH & CẤU TRÚC `IF–ELSE` CHUYÊN SÂU

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp tư duy giải thuật & thực hành phòng máy)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 7** — Chương 4 (Mục `4.1 Lưu đồ thuật toán/lược đồ xử lý`, `4.2 Mã giả`, `4.3 Câu lệnh và khối lệnh`, `4.4 Cấu trúc rẽ nhánh If - else`) — Đánh giá **CLO2, CLO3, CLO5**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):** **Chapter 5 — Algorithm Development and Control Statements: Part 1** (Mục `5.1–5.7`, tr. 182–197)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_08_LuuDo_MaGia_IfElse_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Điểm nhấn quan trọng từ Ma trận Đề thi Đề cương (Bảng 8.1)
- Theo **Bảng 8.1 của Đề cương**, riêng chuẩn đầu ra **CLO3 (*Sử dụng được sơ đồ khối Flowchart và mã giả Pseudocode để biểu diễn thuật toán*) chiếm hẳn 20% điểm thi Cuối kỳ** (2 câu tự luận).
- **Thực tế sinh viên năm nhất:** Đa số sinh viên có thói quen *lao ngay vào gõ code* khi vừa đọc đề bài, dẫn đến code rối rắm, thiếu trường hợp biên, hoặc sai logic ngay từ đầu. Buổi 08 trang bị cho sinh viên quy trình tư duy chuẩn kỹ sư phần mềm: **Phân tích đề $\to$ Vẽ Flowchart / Viết Mã giả (Top-Down Stepwise Refinement) $\to$ Ánh xạ sang câu lệnh `if–else` C#**.

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 08 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 8.1** | Trình bày được khái niệm Thuật toán (Algorithm) với 5 đặc trưng chuẩn mực; sử dụng chuẩn xác 5 ký hiệu chuẩn của **Lưu đồ thuật toán (Flowchart)** để trực quan hóa luồng xử lý. | Level 2 & 3 (Understand/Apply) | CLO3 |
| **CLO 8.2** | Viết được **Mã giả (Pseudocode)** chuẩn mực và áp dụng kỹ thuật **Làm mịn từng bước từ trên xuống (Top-Down, Stepwise Refinement)** trước khi chuyển sang mã nguồn C#. | Level 3 (Apply) | CLO3 |
| **CLO 8.3** | Phân biệt **Câu lệnh đơn (Simple Statement)** vs **Khối lệnh (Block `{}`)** vs **Câu lệnh rỗng (`;`)** và nắm vững 3 cấu trúc điều khiển cơ bản (Tuần tự, Rẽ nhánh, Lặp - Định lý Bohm–Jacopini). | Level 2 (Understand) | CLO2 |
| **CLO 8.4** | Vận dụng thành thạo cấu trúc **`if` đơn**, **`if...else` đôi**, **`if...else if...else` bậc thang**, **`if` lồng nhau (Nested `if`)** và toán tử điều kiện 3 ngôi **`? :`**; xử lý triệt để bài toán *Dangling-else* và phủ định dấu chấm phẩy `;` thừa. | Level 3 & 4 (Apply/Analyze) | CLO2, CLO5 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): THUẬT TOÁN, LƯU ĐỒ (FLOWCHART) & MÃ GIẢ (PSEUDOCODE) (MỤC 4.1 & 4.2)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Tầm quan trọng của Thiết kế trước khi Code (Bản vẽ kiến trúc vs Xây nhà).
                 Công bố 4 CLOs & nhắc trọng số 20% đề thi cuối kỳ của Flowchart/Pseudocode.
05' - 20' (15p): 4.1 Khái niệm Thuật toán & Bộ 5 ký hiệu chuẩn Lưu đồ Flowchart (Oval/Terminal,
                 Parallelogram/IO, Rectangle/Process, Diamond/Decision, Flowline arrows).
                 Đối chiếu với UML Activity Diagrams trong Textbook (Fig. 5.2, 5.3, 5.4).
20' - 35' (15p): 4.2 Mã giả Pseudocode (Fig. 5.1) & Kỹ thuật Top-Down Stepwise Refinement.
                 Thực hành chuyển đổi bài toán "Tính điểm trung bình & Tìm Max 3 số" -> Flowchart & Mã giả.
35' - 45' (10p): [CHECKPOINT 1] Sinh viên vẽ nhanh Flowchart bằng tay/Draw.io cho bài toán Năm nhuận / Chẵn lẻ.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): CÂU LỆNH, KHỐI LỆNH & CẤU TRÚC RẼ NHÁNH IF–ELSE CHUYÊN SÂU (MỤC 4.3 & 4.4)
--------------------------------------------------------------------------------------------------------
45' - 55' (10p): 4.3 Câu lệnh đơn vs Khối lệnh `{}` (Compound Statement/Block) & Câu lệnh rỗng (`;`).
                 3 khối xây dựng cơ bản của Mọi Chương Trình (Sequence, Selection, Iteration - Fig. 6.21).
55' - 75' (20p): 4.4 Phân tích chi tiết 4 biến thể `if`:
                 (1) `if` đơn (Fig. 5.3); (2) `if...else` đôi (Fig. 5.4);
                 (3) `if...else if...else` đa nhánh xếp loại (Deitel Mục 5.7); (4) Nested `if`.
                 Toán tử 3 ngôi `? :` (Conditional Operator - Mục 5.6.4).
75' - 90' (15p): Mổ xẻ 3 Bẫy tử huyệt: Dangling-else Problem (Mục 5.6.2), Dấu `;` sau `if(cond);`,
                 và Sai thứ tự điều kiện trong thang điểm bậc thang!
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CASE STUDY ÁNH XẠ MÃ GIẢ -> C# & MINI-LAB THỰC CHIẾN
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study: Quy trình chuẩn từ Đề bài -> Flowchart -> Mã giả -> Hàm C#
                  cho bài toán "Hệ thống Tính Thuế Thu Nhập Cá Nhân Lũy Tiến" (hay Kiểm tra Tam giác).
105' - 125' (20p): [MINI-LAB TẠI LỚP] Chuyển Mã giả bài toán Đánh giá Rủi ro Tín dụng / Xếp hạng Thành tích
                   thành chương trình C# có tách hàm mô-đun (`static string ClassifyGrade(double)`).
125' - 135' (10p): Chấm nhanh mẫu bài sinh viên, chốt checklist CLOs & Giao BTVN chuẩn đề thi CLO3.
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig5_01_pseudocode_add.png` | Ch. 5, PDF p.186 | Fig. 5.1: Pseudocode for the addition program of Fig. 3.14 | Ví dụ mở đầu về cách viết Mã giả tiếng Anh/Việt chuẩn mực |
| `fig5_02_sequence_uml.png` | Ch. 5, PDF p.187 | Fig. 5.2: Sequence structure activity diagram | Minh họa cấu trúc tuần tự một lối vào – một lối ra |
| `fig5_03_if_single_uml.png` | Ch. 5, PDF p.189 | Fig. 5.3: `if` single-selection statement UML activity diagram | Sơ đồ luồng nhánh `if` đơn (có nhánh `true` và nhánh bỏ qua `false`) |
| `fig5_04_ifelse_uml.png` | Ch. 5, PDF p.190 | Fig. 5.4: `if...else` double-selection statement UML activity diagram | Sơ đồ rẽ đôi hoàn chỉnh (hội tụ về 1 điểm thoát) |
| *Sơ đồ TikZ 5 Ký hiệu* | Tự thiết kế chuẩn Đề cương | Bảng 5 ký hiệu chuẩn Flowchart (Bắt đầu/Kết thúc, Nhập/Xuất, Xử lý, Điều kiện, Mũi tên) | Phục vụ trực tiếp câu hỏi thi CLO3 trong Ngân hàng Đề cương |
| *Sơ đồ TikZ Dangling-else* | Ch. 5, tr. 191 | Minh họa `else` gắn nhầm với `if` gần nhất khi thiếu `{}` | Chỉ rõ sự khác biệt giữa thụt lề đánh lừa mắt và cặp ngoặc `{}` |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (38 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): THUẬT TOÁN, LƯU ĐỒ (FLOWCHART) & MÃ GIẢ (PSEUDOCODE) (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 08: Chương 4 — Lưu đồ Thuật toán, Mã giả & Cấu trúc Rẽ nhánh `If–Else` (`135 phút`)
- **Slide 02:** [Động lực] Tại sao Lập trình viên cần Sơ đồ khối & Mã giả? (Phân tích đề thi CLO3)
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 8.1 – 8.4) & Tiến trình 3 tiết (135')
- **Slide 04:** [Khái niệm] Thuật toán (Algorithm) là gì? 5 Đặc trưng bắt buộc (Input, Output, Xác định, Hữu hạn, Hiệu quả)
- **Slide 05:** [Flowchart 4.1] Định nghĩa Lưu đồ thuật toán & Bảng 5 ký hiệu chuẩn công nghiệp (Oval, Bình hành, Chữ nhật, Hình thoi, Mũi tên)
- **Slide 06:** [Ví dụ Flowchart 1] Lưu đồ bài toán Kiểm tra Số Chẵn / Lẻ *(Ngân hàng câu hỏi CLO3 #2)*
- **Slide 07:** [Ví dụ Flowchart 2] Lưu đồ bài toán Đánh giá Điểm Trung Bình Đạt / Chưa Đạt *(Ngân hàng CLO3 #4)*
- **Slide 08:** [Mã giả 4.2] Định nghĩa Mã giả (Pseudocode - `Fig. 5.1`) & Quy ước từ khóa tiếng Việt / tiếng Anh chuẩn
- **Slide 09:** [Ví dụ Mã giả] Viết mã giả bài toán Tìm Số Lớn Nhất trong 3 số $a, b, c$ *(Ngân hàng CLO3 #3)*
- **Slide 10:** [Kỹ thuật thiết kế] Tư duy Làm mịn từng bước từ trên xuống (Top-Down Stepwise Refinement)
- **Slide 11:** [So sánh] Bảng so sánh Lưu đồ (Flowchart) vs Mã giả (Pseudocode): Khi nào dùng cái nào?
- **Slide 12:** [Định lý cấu trúc] 3 Khối cấu trúc điều khiển vạn năng: Tuần tự (`Fig. 5.2`), Rẽ nhánh, Lặp
- **Slide 13:** [Phòng tránh lỗi] 3 Lỗi thường gặp khi vẽ Lưu đồ (Thiếu Start/End, Hình thoi không có nhãn Yes/No, Mũi tên cụt)
- **Slide 14:** [CHECKPOINT 1] Vẽ Flowchart & Viết Mã giả nhanh bài toán Kiểm tra Năm Nhuận

### PHẦN 2 (`P2`): CÂU LỆNH, KHỐI LỆNH & CẤU TRÚC RẼ NHÁNH `IF–ELSE` (Slides 15 – 27)
- **Slide 15:** [Mở Tiết 2] Câu lệnh đơn (Simple Statement), Câu lệnh rỗng (`;`) & Khối lệnh `{}` (Compound Block)
- **Slide 16:** [Bẫy câu lệnh] Sự khác biệt chí mạng giữa `if (x > 0)` có `{}` và không có `{}`
- **Slide 17:** [`if` đơn] Cấu trúc lựa chọn đơn `if` (`Fig. 5.3`): Khi chỉ xử lý trường hợp đúng
- **Slide 18:** [`if...else` đôi] Cấu trúc rẽ nhánh đôi `if...else` (`Fig. 5.4`): Chọn đúng 1 trong 2 ngã rẽ
- **Slide 19:** [`if...else if` bậc thang] Rẽ nhiều nhánh loại trừ lẫn nhau (Xếp loại học lực A/B/C/D/F)
- **Slide 20:** [Nested `if`] Câu lệnh `if` lồng nhau & Kỹ thuật Làm phẳng điều kiện (Guard Clauses / Early Return trong Hàm!)
- **Slide 21:** [Toán tử 3 ngôi] Toán tử điều kiện `condition ? expr1 : expr2` (Mục 5.6.4): Viết gọn gàng khi gán/trả về giá trị
- **Slide 22:** [Bẫy lỗi 1] Bẫy "Dangling-else" (`else` thuộc về `if` nào?) & Giải pháp luôn dùng `{}` (`Mục 5.6.2`)
- **Slide 23:** [Bẫy lỗi 2] Bẫy đặt nhầm dấu chấm phẩy `;` ngay sau `if (diem >= 5);`
- **Slide 24:** [Bẫy lỗi 3] Sai thứ tự miền giá trị trong thang `if...else if`: Xét `>= 5` trước `>= 8` sẽ nuốt chửng nhánh Giỏi!
- **Slide 25:** [Bẫy lỗi 4] Lồng điều kiện thừa thãi (`if (flag == true) return true; else return false;` $\to$ rút gọn `return flag;`)
- **Slide 26:** [Ánh xạ chuẩn] Quy trình 1-1 chuyển trực tiếp từ Mã giả / Lưu đồ sang hàm C# *(Ngân hàng CLO3 #5)*
- **Slide 27:** [CHECKPOINT 2] Sửa 3 đoạn code `if–else` bị cài sẵn bẫy Dangling-else, dấu `;` và sai thứ tự

### PHẦN 3 (`P3`): CASE STUDY TỪ MÃ GIẢ ĐẾN C# & MINI-LAB PHÒNG MÁY (Slides 28 – 38)
- **Slide 28:** [Mở Tiết 3] Case Study: Hệ thống Tính Thuế Thu Nhập Cá Nhân / Xếp hạng Tài xế Công nghệ
- **Slide 29:** [Bước 1 - Flowchart] Sơ đồ khối hoàn chỉnh của Case Study Thuế Thu Nhập (hoặc Đóng gói Hàm Phân loại)
- **Slide 30:** [Bước 2 - Mã giả] Viết mã giả chi tiết bằng cấu trúc `NẾU ... THÌ ... NGƯỢC LẠI ... KẾT THÚC NẾU`
- **Slide 31:** [Bước 3 - Code C#] Cài đặt hoàn chỉnh bên trong hàm mô-đun `static decimal CalculateTax(decimal income)`
- **Slide 32:** [Kỹ thuật Kiểm thử] Lập Bảng Kiểm thử Biên (Boundary Value Testing): Kiểm tra tại đúng điểm gãy (`0`, `5M`, `10M`, `18M`)
- **Slide 33:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: Phác thảo Lưu đồ + Mã giả + Code C# cho **Bài toán Kiểm tra Hợp lệ Ngày/Tháng/Năm** hoặc **Xếp loại Tam giác**
- **Slide 34:** [Gợi ý Thiết kế] Khung Flowchart gợi ý & danh sách hàm cần tách (`IsLeapYear`, `GetDaysInMonth`, `IsValidDate`)
- **Slide 35:** [Test Cases] Bảng Test Cases kiểm thử chuẩn cho bài Mini-Lab (bao gồm năm nhuận 2000, 1900, 2024, ngày 29/02)
- **Slide 36:** [Lời giải mẫu] Tham khảo cài đặt chuẩn Guard Clauses (Early Return) sạch đẹp trong C#
- **Slide 37:** [Bài tập về nhà] 3 Bài tập tự luyện chuẩn Đề thi CLO3 + CLO2
- **Slide 38:** [Tổng kết] Checklist 4 CLOs Buổi 08 & Cầu nối sang Buổi 09 (*Cấu trúc lựa chọn `switch–case`*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8)

### Case Study 1: Chuyển hóa Mã giả Tìm Max 3 Số & Guard Clauses Kiểm Tra Ngày Hợp Lệ (`ControlFlowDesign.cs`)
```csharp
using System;

class ControlFlowDesign
{
    /* MÃ GIẢ BÀI TOÁN TÌM MAX 3 SỐ (CLO3):
       BƯỚC 1: Nhập 3 số nguyên a, b, c
       BƯỚC 2: Gán max = a
       BƯỚC 3: NẾU b > max THÌ max = b
       BƯỚC 4: NẾU c > max THÌ max = c
       BƯỚC 5: Trả về max */
    static int FindMaxOfThree(int a, int b, int c)
    {
        int max = a;
        if (b > max)
        {
            max = b;
        }
        if (c > max)
        {
            max = c;
        }
        return max;
    }

    // Áp dụng Guard Clauses (Early Return) giúp triệt tiêu "Tháp nghiêng if-else lồng nhau"
    static bool IsLeapYear(int year)
    {
        return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
    }

    static bool IsValidDate(int day, int month, int year)
    {
        if (year < 1 || month < 1 || month > 12 || day < 1)
        {
            return false; // Thoát sớm (Guard Clause)
        }

        int maxDays = 31;
        if (month == 4 || month == 6 || month == 9 || month == 11)
        {
            maxDays = 30;
        }
        else if (month == 2)
        {
            maxDays = IsLeapYear(year) ? 29 : 28; // Toán tử 3 ngôi gọn gàng
        }

        return day <= maxDays;
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        Console.WriteLine($"Max(12, 45, 29) = {FindMaxOfThree(12, 45, 29)}");
        Console.WriteLine($"29/02/2024 hợp lệ? {IsValidDate(29, 2, 2024)}"); // True
        Console.WriteLine($"29/02/1900 hợp lệ? {IsValidDate(29, 2, 1900)}"); // False
    }
}
```

---

## VII. NGÂN HÀNG CÂU HỎI ĐÁNH GIÁ & BÀI TẬP (3 CẤP ĐỘ)

1. **Câu hỏi Đề cương bắt buộc (CLO3 - Trích nguyên văn Ngân hàng Mục 8.2):**
   - *Câu 1:* Sơ đồ khối (Flowchart) là gì? Vẽ và nêu tên + chức năng của các ký hiệu cơ bản.
   - *Câu 2:* Xây dựng sơ đồ khối kiểm tra số chẵn/lẻ.
   - *Câu 3:* Viết mã giả cho thuật toán tìm số lớn nhất trong 3 số $a, b, c$.
   - *Câu 4:* Nhập điểm TB, cho biết Đạt ($\ge 5$) hay Chưa đạt — vẽ sơ đồ khối VÀ viết mã giả.
   - *Câu 5:* Chuyển đổi mã giả cho trước sang chương trình C#.
2. **Bài thực hành tương tự tại lớp:** Thiết kế Lưu đồ + Mã giả + Hàm C# `CalculateBMIAndStatus(double kg, double m)` phân loại theo chuẩn WHO (Gầy, Bình thường, Thừa cân, Béo phì) và in cảnh báo sức khỏe.
3. **Bài tập về nhà:**
   - Bài 1: Thiết kế Lưu đồ + Mã giả + Code C# cho **Hệ thống Phí Gửi Xe Thông Minh** (Xe máy vs Ô tô; Giờ hành chính vs Qua đêm).
   - Bài 2: Thiết kế Mã giả + Code C# tính **Thuế Thu Nhập Cá Nhân 7 bậc** (kiểm thử đủ 7 miền ranh giới bằng bảng Test Cases).
