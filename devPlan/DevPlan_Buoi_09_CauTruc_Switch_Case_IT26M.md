# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 09
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 4 (ĐỀ CƯƠNG): CẤU TRÚC ĐIỀU KHIỂN (PHẦN 2: RẼ NHÁNH TÙY CHỌN)
#### CẤU TRÚC LỰA CHỌN ĐA NHÁNH `SWITCH–CASE`, SO SÁNH `IF–ELSE` VS `SWITCH` & PATTERN MATCHING C# HIỆN ĐẠI

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp lý thuyết, phân tích đề thi CLO2 & thực hành)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 8** — Chương 4 (Mục `4.5 Cấu trúc Switch`, `4.6 Phân biệt và vận dụng cấu trúc rẽ nhánh If-else, if-else if và Switch`)
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):** **Chapter 6 — Control Statements: Part 2** (Mục `6.8 switch Multiple-Selection Statement`, `6.9 strings in switch Statements`, tr. 245–253)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_09_CauTruc_Switch_Case_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Điểm nhấn Đề cương & Thực trạng người học
- Trong Ngân hàng Đề thi CLO2 (Đề cương Trang 9), Câu số 1 là: **"So sánh cấu trúc `if else` và `switch`"**.
- Sinh viên từ C/C++ hoặc tự học thường mắc 2 hiểu lầm lớn khi học `switch` trong C#:
  1. Tưởng rằng trong C# có thể quên `break;` để "rơi xuyên case" (Fall-through có mã lệnh) như C/C++. Thực tế C# **cấm hoàn toàn rơi xuyên case nếu `case` có thân lệnh** (báo lỗi biên dịch CS0163 — trừ trường hợp gộp nhiều `case` rỗng xếp chồng lên nhau!).
  2. Nghĩ rằng `switch` chỉ nhận số nguyên `int`/`char`. Thực tế C# cho phép dùng **`string`** (như `AutoPolicy.cs` Deitel Fig. 6.12), **`enum`** và trong C# 8–12 còn có **`switch` Expression & Relational Pattern (`>= 8.0 and <= 10.0`)** rất thanh lịch!

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 09 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 9.1** | Trình bày cú pháp, sơ đồ hoạt động UML (`Fig. 6.10`) và nguyên lý thực thi của cấu trúc **`switch–case–break–default`** trong C#. | Level 2 (Understand) | CLO2, CLO3 |
| **CLO 9.2** | Vận dụng thành thạo `switch` trên nhiều kiểu dữ liệu hợp lệ (`int`, `char`, `string`, `enum`), kỹ thuật gom nhiều nhánh `case` cùng xử lý (Case Stacking) và luật an toàn **No Implicit Fall-Through** của C#. | Level 3 (Apply) | CLO2, CLO5 |
| **CLO 9.3** | Phân tích, so sánh ưu/nhược điểm và lựa chọn chính xác khi nào nên dùng **`if–else` / `if–else if`** và khi nào nên dùng **`switch`** (Tiêu chí: điều kiện khoảng liên tục vs giá trị rời rạc, số biến tham gia, hiệu năng Jump Table). | Level 4 (Analyze) | CLO2 |
| **CLO 9.4** | Cài đặt được ứng dụng điều hướng Menu thực tế, máy tính bỏ túi hoặc xử lý mã trạng thái kết hợp cùng các hàm mô-đun (`static`) và biểu thức `switch` C# hiện đại. | Level 3 (Apply) | CLO2, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): BẢN CHẤT & CÚ PHÁP CẤU TRÚC SWITCH–CASE TRONG C# (MỤC 4.5)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Bài toán in tên Tháng / Menu 10 chức năng viết bằng `if...else if` quá rườm rà!
05' - 20' (15p): Giải phẫu cú pháp `switch (selector)` -> `case label:`, `break;`, `default:`.
                 Sơ đồ khối UML Activity Diagram của `switch` (Fig. 6.10).
20' - 35' (15p): Quy tắc sắt của C# về `break`: No Implicit Fall-through (CS0163) & Kỹ thuật Stacking Cases
                 (nhiều `case` rỗng dùng chung 1 khối xử lý, vd nhóm tháng 31 ngày!).
                 Phân tích bài mẫu Đếm điểm chữ A, B, C, D, F (Deitel Fig. 6.9).
35' - 45' (10p): [CHECKPOINT 1] Đoán lỗi biên dịch & viết đoạn `switch` xác định số ngày trong tháng.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): SWITCH VỚI STRING/ENUM, PATTERN MATCHING & SO SÁNH IF–ELSE VS SWITCH (MỤC 4.6)
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): Dùng `string` và `enum` làm biểu thức `switch` (Case Study `AutoPolicy` - Fig. 6.11 & 6.12).
                 Giới thiệu mở rộng hiện đại (C# 8–12): `switch` Expression (`=>`) & Relational Pattern (`>= 90`).
60' - 80' (20p): [TRỌNG TÂM ĐỀ THI CLO2] Bảng đối chiếu 6 tiêu chí: `if...else if` vs `switch`:
                 (Biểu thức logic/khoảng vs Hằng rời rạc; Kiểu dữ liệu; Độ dễ đọc Menu; Jump Table O(1)).
80' - 90' (10p): [THẢO LUẬN NHÓM] Đưa 5 tình huống nghiệp vụ -> Sinh viên quyết định dùng `if` hay `switch` & giải thích.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): XÂY DỰNG HỆ THỐNG MENU TƯƠNG TÁC & MINI-LAB PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study chuẩn kỹ sư: Kết hợp `switch` với Hàm `static` xây dựng Máy Tính Đa Năng / Đổi Đơn Vị.
                  Vẽ Flowchart chuẩn cho `switch` Menu.
105' - 125' (20p): [MINI-LAB TẠI LỚP] Lập trình **Hệ thống Đặt Món & Tính Hóa Đơn Quán Trà Sữa / Cà Phê IT26M**.
125' - 135' (10p): Sửa lỗi phổ biến (quên `break`, trùng nhãn `case`, kiểu số thực `double` trong `switch` cổ điển),
                   Chốt CLOs & Cầu nối sang Buổi 10 (*Vòng lặp `for`, `while`, `do-while`*).
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig6_09_switch_grades.png` | Ch. 6, PDF p.246–248 | Fig. 6.9: Using a `switch` statement to count letter grades | Case Study đếm điểm chữ A–F và phân tích Case Stacking (`case 10: case 9:`) |
| `fig6_10_switch_uml.png` | Ch. 6, PDF p.251 | Fig. 6.10: `switch` multiple-selection UML activity diagram with `break` | Chuẩn sơ đồ khối rẽ đa nhánh cho bài thi Flowchart CLO3 |
| `fig6_11_12_autopolicy.png` | Ch. 6, PDF p.252–253 | Fig. 6.11 & 6.12: `AutoPolicy` strings in `switch` statements | Minh họa `switch (stateCode)` dùng chuỗi `"MA"`, `"NJ"`, `"NY"` |
| *Bảng TikZ Đối chiếu* | Đề cương Mục 4.6 | Bảng so sánh toàn diện `if-else if` vs `switch` (6 tiêu chí) | Phục vụ trực tiếp Câu 1 Ngân hàng Đề thi CLO2 |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (36 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): CÚ PHÁP, SƠ ĐỒ & QUY TẮC HOẠT ĐỘNG CỦA `SWITCH` (Slides 01 – 12)
- **Slide 01:** [Bìa] Buổi 09: Chương 4 — Cấu trúc Lựa chọn Đa nhánh `Switch–Case` (`135 phút`)
- **Slide 02:** [Động lực] Khi chuỗi `if...else if...else` dài 10 nhánh: Bài toán Menu & Phân loại Mã
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 9.1 – 9.4) & Tiến trình 3 Tiết (135')
- **Slide 04:** [Cú pháp 4.5] Giải phẫu `switch (biểuThức)` $\to$ `case hằngSố:` $\to$ `break;` $\to$ `default:`
- **Slide 05:** [Sơ đồ khối] UML Activity Diagram của `switch–case` (`Fig. 6.10`) & Flowchart tương đương
- **Slide 06:** [Luật C#] Quy tắc "No Implicit Fall-Through" (Không rơi tự do): C# an toàn hơn C/C++ thế nào?
- **Slide 07:** [Kỹ thuật hay] Xếp chồng nhiều nhãn `case` rỗng (Case Stacking): Ví dụ gộp tháng 31 ngày, 30 ngày
- **Slide 08:** [Case Study SGK] Phân tích `LetterGrades.cs` (`Fig. 6.9`): Mẹo chia nguyên `grade / 10` để dùng `switch`!
- **Slide 09:** [Vai trò `default`] Tại sao luôn nên có nhánh `default:`? (Lập trình phòng thủ)
- **Slide 10:** [Hằng số `case`] Nhãn `case` bắt buộc phải là Hằng biên dịch (`const`) hay biến có được không?
- **Slide 11:** [Thay đổi luồng] Tác dụng của `return` bên trong `case` của một Hàm (có thể thay thế `break;`)
- **Slide 12:** [CHECKPOINT 1] Viết nhanh hàm `GetDaysOfMonth(int month, int year)` bằng `switch`

### PHẦN 2 (`P2`): `SWITCH` VỚI `string`/`enum`, PATTERN MATCHING & SO SÁNH `IF–ELSE` VS `SWITCH` (Slides 13 – 25)
- **Slide 13:** [Mở Tiết 2] `switch` không chỉ dành cho số nguyên `int`!
- **Slide 14:** [`switch` với `string`] Phân tích `AutoPolicy` (`Fig. 6.12`): So sánh chuỗi phân biệt hoa thường (`"VN"` vs `"vn"`) & mẹo `.ToUpper()`
- **Slide 15:** [`switch` với `enum`] Kết hợp `enum OrderStatus` + `switch` tạo Menu quản lý chuyên nghiệp & an toàn kiểu
- **Slide 16:** [C# 8–12 Hiện đại] `switch` Expression (`=>`, `_`) — Rút gọn 20 dòng thành 6 dòng cực đẹp!
- **Slide 17:** [C# 9+ Relational Pattern] Phá bỏ giới hạn cũ: `case >= 8.5:` trong `switch` C# hiện đại
- **Slide 18:** [TRỌNG TÂM 4.6] So sánh `if–else if` vs `switch`: Tiêu chí 1 — Miền giá trị liên tục vs Rời rạc
- **Slide 19:** [So sánh Tiếp] Tiêu chí 2 — Số lượng biến tham gia & Điều kiện kết hợp phức tạp (`&&`, `||`)
- **Slide 20:** [So sánh Tiếp] Tiêu chí 3 — Kiểu dữ liệu hỗ trợ & Khả năng bảo trì (Readability)
- **Slide 21:** [Hiệu năng ngầm] Bộ biên dịch biến `switch` lớn thành Bảng nhảy (Jump Table / Hash Table) $O(1)$
- **Slide 22:** [Bảng Tổng kết] Ma trận Quyết định 6 dòng (Chuẩn đáp án Câu 1 Ngân hàng CLO2!)
- **Slide 23:** [Thực hành Thảo luận] 5 Tình huống thực tế $\to$ Chọn `if-else` hay `switch`?
- **Slide 24:** [Bẫy lỗi] 4 Lỗi kinh điển với `switch` (CS0163 thiếu `break`, CS0152 trùng nhãn `case`, quên `.Trim().ToUpper()`)
- **Slide 25:** [CHECKPOINT 2] Chuyển đổi đoạn code `if–else if` sang `switch` Statement & `switch` Expression

### PHẦN 3 (`P3`): CASE STUDY TỔNG HỢP & MINI-LAB MENU PHÒNG MÁY (Slides 26 – 36)
- **Slide 26:** [Mở Tiết 3] Kiến trúc Menu Điều Hướng Kết hợp Hàm (Menu-Driven Console Application)
- **Slide 27:** [Case Study] Chương trình **Máy Tính Khoa Học & Quy Đổi Tiền Tệ Đa Năng** (Tách hàm + `switch`)
- **Slide 28:** [Code Phần 1] Viết hàm `ShowMenu()` & Hàm nhập lựa chọn an toàn `ReadChoice()`
- **Slide 29:** [Code Phần 2] Xử lý `switch (choice)` gọi tới từng Worker Method sạch sẽ
- **Slide 30:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: **Quầy Order Đồ Uống IT26M (Switch + Hàm + TryParse + Giảm giá)**
- **Slide 31:** [Đặc tả nghiệp vụ] Bảng giá 5 mã món (`TS01`..`CF02`), phụ thu size (`S`/`M`/`L`), giảm giá thẻ thành viên
- **Slide 32:** [Bảng Test Cases] 4 Bộ Test Cases kiểm thử Menu & nhánh `default` chống nhập sai mã
- **Slide 33:** [Lời giải mẫu] Hiển thị khung xử lý `switch` lồng hợp lý hoặc kết hợp 2 hàm riêng biệt
- **Slide 34:** [Mở rộng Tư duy] Làm sao để Menu chạy lại nhiều lần không phải tắt mở app? (Đặt câu hỏi dẫn sang Vòng lặp!)
- **Slide 35:** [Bài tập về nhà] 3 Bài tập tự luyện & Câu hỏi Tự luận CLO2 Đề cương
- **Slide 36:** [Tổng kết] Checklist 4 CLOs Buổi 09 & Cầu nối sang Buổi 10 (*Vòng lặp `for`, `while`, `do-while`*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8)

### Case Study: Kết hợp `switch` Đa kiểu (`enum`, `int`, `string`) & `switch` Expression (`SwitchMastery.cs`)
```csharp
using System;

class SwitchMastery
{
    enum VehicleType { Motorbike = 1, Car = 2, Truck = 3 }

    // 1. Dùng switch chuẩn để tính số ngày trong tháng (Case Stacking + return)
    static int GetDaysInMonth(int month, int year)
    {
        switch (month)
        {
            case 1: case 3: case 5: case 7: case 8: case 10: case 12:
                return 31;
            case 4: case 6: case 9: case 11:
                return 30;
            case 2:
                bool isLeap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
                return isLeap ? 29 : 28;
            default:
                return -1; // Báo tháng không hợp lệ
        }
    }

    // 2. Dùng switch với string (chuẩn hóa ToUpper) kết hợp switch Expression C# 8+
    static decimal GetShippingFee(string regionCode, double weightKg)
    {
        decimal baseFee = regionCode.Trim().ToUpper() switch
        {
            "DN" or "HUE" => 15000m,
            "HCM" or "HN" => 30000m,
            "ISLAND"      => 55000m,
            _             => 25000m  // Nhánh mặc định (discard _)
        };

        // Nếu trên 5kg phụ thu thêm 5000đ/kg vượt ngưỡng
        return (weightKg > 5) ? baseFee + (decimal)(weightKg - 5) * 5000m : baseFee;
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        Console.WriteLine($"Tháng 2/2024 có {GetDaysInMonth(2, 2024)} ngày.");
        Console.WriteLine($"Tháng 4/2026 có {GetDaysInMonth(4, 2026)} ngày.");
        Console.WriteLine($"Phí ship khu vực HCM (7kg): {GetShippingFee("hcm", 7):N0} VNĐ");
    }
}
```

---

## VII. CÂU HỎI ĐÁNH GIÁ & BÀI TẬP (3 CẤP ĐỘ)

1. **Câu hỏi Tự luận Đề cương (CLO2 #1):** So sánh chi tiết cấu trúc `if–else if` và `switch–case` trong C#. Cho một ví dụ nên dùng `switch` và một ví dụ bắt buộc phải dùng `if–else`.
2. **Bài thực hành tương tự tại lớp:** Viết hàm `GetTollFee(string vehicleType, bool isPeakHour)` dùng `switch` tính phí trạm thu phí BOT theo loại xe (`"XEMAY"`, `"OTO4"`, `"OTOTAI"`, `"CONTAINER"`) + phụ phí giờ cao điểm 15%.
3. **Bài tập về nhà:**
   - Bài 1: Viết ứng dụng **Tra cứu Cung Hoàng Đạo** nhập vào Ngày và Tháng sinh, kiểm tra tính hợp lệ của ngày sinh, dùng `switch` trả về tên Cung Hoàng Đạo và thông điệp tích cực.
   - Bài 2: Viết ứng dụng **Máy Tính Tài Chính Menu** cho phép chọn chức năng 1–4 (`1. Tính lãi đơn`, `2. Tính lãi kép`, `3. Quy đổi USD/VNĐ`, `4. Đánh giá điểm tín dụng bằng Pattern Matching switch`).
