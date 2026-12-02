# KẾ HOẠCH BÀI GIẢNG VÀ TỔ CHỨC ĐÁNH GIÁ — BUỔI 12
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### BÀI 10 (ĐỀ CƯƠNG): ÔN TẬP CHUYÊN ĐỀ & KIỂM TRA ĐÁNH GIÁ GIỮA KỲ (MIDTERM ASSESSMENT)

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút: `15p` Hệ thống hóa + Quy chế & `120p` Làm bài Thi Giữa kỳ chuẩn Đề cương)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 10** — `KIỂM TRA GIỮA KỲ` (`0/3` — *"Phương pháp tự luận (120 phút)"*, Đánh giá **CLO2, CLO3, CLO5, CLO6**, Điểm thành phần **A1 / A2 / A3**)
- **Phạm vi kiến thức:** Nền tảng C#, Biểu thức & Bitwise/Ép kiểu, Hàm (`static`, `ref`/`out`, Generic, Đệ quy), Lưu đồ Flowchart & Mã giả Pseudocode, Cấu trúc điều khiển (`if-else`, `switch`, `for`, `while`, `do-while`, `break`/`continue`)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_12_KiemTra_GiuaKy_IT26M.md`

---

## I. ĐẶC TẢ CẤU TRÚC ĐỀ THI & CHUẨN ĐÁNH GIÁ GIỮA KỲ

Theo Đề cương `CNTT.2026.27` (Trang 6 & Trang 5 Mục 8.1), bài kiểm tra Giữa kỳ đóng vai trò đánh giá giữa chặng (Midterm Milestone) cho 4 chuẩn đầu ra cốt lõi của nửa đầu học phần:

| Phần thi | Chuẩn đầu ra (CLO) | Nội dung đánh giá trọng tâm | Tỷ trọng điểm | Thời gian khuyến nghị |
| :---: | :---: | :--- | :---: | :---: |
| **Câu 1** | **CLO3** | Phác họa **Sơ đồ khối (Flowchart)** và/hoặc **Mã giả (Pseudocode)** biểu diễn thuật toán cho một bài toán rẽ nhánh / vòng lặp thực tế. | **2.5 điểm (25%)** | 25 phút |
| **Câu 2** | **CLO2 & CLO5** | Phân tích, truy vết ô nhớ (**Trace Code**) đoạn mã C# có `++`/`--`, `switch`, `for`/`while`, `break`/`continue`; phát hiện & sửa lỗi cú pháp/logic/ép kiểu. | **2.5 điểm (25%)** | 25 phút |
| **Câu 3** | **CLO2 & CLO6** | So sánh lý thuyết ứng dụng (ví dụ `if-else` vs `switch` hoặc `ref` vs `out`) và cài đặt các **Hàm `static` độc lập** giải quyết bài toán con. | **2.0 điểm (20%)** | 25 phút |
| **Câu 4** | **CLO6** | Thiết kế và viết chương trình C# hoàn chỉnh (gồm nhiều hàm phối hợp, nhập liệu an toàn `TryParse`, vòng lặp & cấu trúc điều khiển) cho bài toán tổng hợp. | **3.0 điểm (30%)** | 45 phút |

---

## II. PHÂN BỔ THỜI GIAN BUỔI 12 (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
PHẦN A (00' - 15'): HỆ THỐNG HÓA TỔNG QUAN & PHỔ BIẾN QUY CHẾ KIỂM TRA (15 PHÚT)
--------------------------------------------------------------------------------------------------------
00' - 10' (10p): Ôn chốt 4 Tờ Sơ đồ Tư duy 1-phút:
                 (1) 5 Ký hiệu Flowchart & Mẫu Mã giả chuẩn; (2) Luật Break/Continue & For/While/Do-While;
                 (3) Hợp đồng `Value` vs `ref` vs `out` & Generic `<T>`; (4) Bẫy chia nguyên, `TryParse`, `checked`.
10' - 15' (05p): Công bố Quy chế phòng thi (Không tài liệu / Mở mã đề A-B), phát giấy thi / mở đề & đồng hồ.
--------------------------------------------------------------------------------------------------------
PHẦN B (15' - 135'): LÀM BÀI KIỂM TRA ĐÁNH GIÁ GIỮA KỲ CHÍNH THỨC (120 PHÚT — ĐÚNG CHUẨN ĐỀ CƯƠNG)
--------------------------------------------------------------------------------------------------------
15' - 135' (120p): Sinh viên làm bài tự luận trên giấy (hoặc kết hợp viết giấy Phần 1-2 + máy Phần 3-4 tùy chọn).
                   Slide hiển thị đồng hồ đếm ngược 120 phút + nhắc mốc thời gian còn 60p / 30p / 10p cuối.
                   (Sau khi thu bài, giảng viên mở khóa Slide Đáp án & Thang điểm Rubric trên Web Portal để SV đối chiếu).
========================================================================================================
```

---

## III. CẤU TRÚC BỘ SLIDE BUỔI 12 (28 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

*(Lưu ý thiết kế: Phần `P1` dùng trình chiếu 15 phút đầu giờ trước khi thi; Phần `P2` dùng trình chiếu Đề thi & Quy chế trong 120 phút làm bài; Phần `P3` ẩn/mở khóa sau giờ thu bài để chữa đề và công bố đáp án chuẩn trên cổng học tập!)*

### PHẦN 1 (`P1`): ÔN TẬP TỔNG QUÁT TRƯỚC GIỜ G (Slides 01 – 10)
- **Slide 01:** [Bìa] Buổi 12: Ôn tập Chuyên đề & Kiểm tra Đánh giá Giữa kỳ (120 Phút)
- **Slide 02:** [Cấu trúc Đề thi] Phân bổ 4 Câu hỏi $\leftrightarrow$ 4 Chuẩn đầu ra (CLO2, CLO3, CLO5, CLO6)
- **Slide 03:** [Ôn nhanh CLO3] Checklist 5 ký hiệu chuẩn Lưu đồ (Flowchart) & Từ khóa Mã giả (Pseudocode)
- **Slide 04:** [Ôn nhanh CLO1/5] Điểm nóng: Chia nguyên vs Chia thực, Bitwise `& 1`, `<<`/`>>`, `TryParse` & `checked`
- **Slide 05:** [Ôn nhanh CLO2] Ma trận chọn lựa `if-else` vs `switch`, `for` vs `while` vs `do...while`, `break` vs `continue`
- **Slide 06:** [Ôn nhanh CLO6] Cấu trúc Hàm `static`, `ref` vs `out`, Generic `<T>` & Điều kiện dừng Đệ quy
- **Slide 07:** [Chiến lược làm bài] Kỹ thuật phân bổ thời gian 120 phút & Tránh mất điểm oan (quên `;`, thiếu `{}`)
- **Slide 08:** [Quy chế phòng thi] Quy định nộp bài, trình bày code sạch khi viết giấy tự luận
- **Slide 09:** [Phát đề] Chia mã đề Chẵn (Đề A) — Lẻ (Đề B) chống sao chép
- **Slide 10:** [BẮT ĐẦU TÍNH GIỜ] Đồng hồ đếm ngược 120 phút chính thức!

### PHẦN 2 (`P2`): NGÂN HÀNG 2 ĐỀ THI MẪU CHUẨN HÓA (ĐỀ A & ĐỀ B) (Slides 11 – 18)
- **Slide 11:** [ĐỀ A - Câu 1 & Câu 2] Lưu đồ + Mã giả bài *Tính Tiền Nước Lũy Tiến* & Trace Output vòng lặp
- **Slide 12:** [ĐỀ A - Câu 3] Sửa 3 lỗi biên dịch/logic trong đoạn code Hàm + So sánh `while` và `do...while`
- **Slide 13:** [ĐỀ A - Câu 4] Bài toán Tổng hợp: *Thống kê Dãy Số Đặc Biệt (Hàm `IsArmstrong`, `out count`, `checked`)*
- **Slide 14:** [ĐỀ B - Câu 1 & Câu 2] Lưu đồ + Mã giả bài *Xếp Loại Học Bổng Đa Điều Kiện* & Trace `ref`/`out` + `continue`
- **Slide 15:** [ĐỀ B - Câu 3] Sửa 3 lỗi cú pháp/tràn số & So sánh `if...else if` vs `switch`
- **Slide 16:** [ĐỀ B - Câu 4] Bài toán Tổng hợp: *Hệ thống Tính Điểm Tích Lũy GPA & Thống kê Môn Học (Menu lặp + Hàm)*
- **Slide 17:** [Nhắc mốc 30p cuối] Kiểm tra lại dấu `;`, ngoặc `{}` và trường hợp biên (nhập số 0, số âm)
- **Slide 18:** [HẾT GIỜ] Thu bài & Chuyển sang Phần Giải Đáp Án

### PHẦN 3 (`P3`): ĐÁP ÁN CHI TIẾT & RUBRIC CHẤM ĐIỂM CHUẨN CLO (Slides 19 – 28)
- **Slide 19:** [Đáp án Đề A - Câu 1] Sơ đồ khối & Mã giả chuẩn bài Tiền Nước Lũy Tiến + Phân rã thang điểm 2.5đ
- **Slide 20:** [Đáp án Đề A - Câu 2] Bảng Trace từng bước biến đếm & Giá trị in ra chuẩn xác (2.5đ)
- **Slide 21:** [Đáp án Đề A - Câu 3] Giải thích 3 lỗi (`CS0161`, chia nguyên, `continue` trong `while`) (2.0đ)
- **Slide 22:** [Đáp án Đề A - Câu 4] Mã nguồn C# hoàn chỉnh `ArmstrongAnalyzer` tách 3 hàm + Rubric 3.0đ
- **Slide 23:** [Đáp án Đề B - Câu 1] Sơ đồ khối & Mã giả chuẩn bài Xếp Loại Học Bổng (2.5đ)
- **Slide 24:** [Đáp án Đề B - Câu 2] Bảng Trace biến `ref`/`out` và vòng lặp `for` + `switch` (2.5đ)
- **Slide 25:** [Đáp án Đề B - Câu 3] Chỉ ra và sửa 3 lỗi + Bảng so sánh `if-else` vs `switch` (2.0đ)
- **Slide 26:** [Đáp án Đề B - Câu 4] Mã nguồn C# hoàn chỉnh `GpaCalculatorApp` + Rubric 3.0đ
- **Slide 27:** [Tổng hợp lỗi phổ biến] Phản hồi chung những lỗi sinh viên hay mắc trong bài thi giữa kỳ
- **Slide 28:** [Cầu nối Nửa sau Học kỳ] Giới thiệu lộ trình **Mảng, Chuỗi, File & Collections** từ Buổi 13!

---

## IV. NỘI DUNG CHI TIẾT ĐỀ THI MẪU & ĐÁP ÁN CHUẨN (ĐỀ A — SẴN SÀNG IN ẤN / TRÌNH CHIẾU)

### Đề Kiểm tra Giữa kỳ Mẫu (Đề A — Thời gian: 120 phút — Tự luận viết giấy / Thực hành)

- **Câu 1 (2.5 điểm — CLO3):**
  Nhập vào số mét khối nước sinh hoạt tiêu thụ `m3` ($m^3 \ge 0$). Giá tính theo bậc: $0–10\ m^3$ giá `6,000 đ/m3`; từ $11–20\ m^3$ giá `7,500 đ/m3`; trên $20\ m^3$ giá `10,000 đ/m3`. Nếu là hộ nghèo (`isPoor = true`) được giảm `20%` tổng tiền.
  1. *(1.25đ)* Vẽ **Sơ đồ khối (Flowchart)** hoàn chỉnh biểu diễn thuật toán tính tiền nước (có kiểm tra `m3 < 0` báo lỗi).
  2. *(1.25đ)* Viết **Mã giả (Pseudocode)** tương ứng.

- **Câu 2 (2.5 điểm — CLO2, CLO5):**
  Cho đoạn mã C# sau. Không dùng máy tính, hãy lập bảng theo dõi biến và ghi chính xác kết quả in ra màn hình:
  ```csharp
  static void Mystery(int x, ref int y, out int z)
  {
      x += 3;
      y *= 2;
      z = x + y;
  }
  static void Main()
  {
      int a = 4, b = 5, c = 100;
      Mystery(a, ref b, out c);
      Console.WriteLine($"A={a}, B={b}, C={c}");

      int sum = 0;
      for (int i = 1; i <= 7; i++)
      {
          if (i % 3 == 0) continue;
          if (i == 6) break;
          sum += (i & 1) == 1 ? i : 0;
      }
      Console.WriteLine($"SUM={sum}");
  }
  ```
  *(Đáp án chuẩn: `A=4, B=10, C=17`; vòng lặp `i=1 (lẻ->sum=1)`, `i=2 (chẵn->0)`, `i=3 (continue)`, `i=4 (chẵn->0)`, `i=5 (lẻ->sum=6)`, `i=6 (continue bỏ qua 6 trước hay kiểm tra break? 6 % 3 == 0 đúng trước! Nên i=6 nhảy qua continue luôn, KHÔNG chạm break! Sau đó i=7 (lẻ->sum=13)!` $\to$ Cực kỳ tinh tế để kiểm tra tư duy trace từng dòng của sinh viên!)*

- **Câu 3 (2.0 điểm — CLO2, CLO5):**
  1. *(1.0đ)* Nêu 3 điểm khác biệt chính giữa `while` và `do...while`. Khi nào bắt buộc dùng `do...while`?
  2. *(1.0đ)* Tìm và sửa **2 lỗi nghiêm trọng** (1 lỗi biên dịch, 1 lỗi logic chia nguyên/lặp vô hạn) trong hàm tính trung bình các số từ $1$ đến $N$ sau:
     ```csharp
     static double AvgToN(int n)
     {
         if (n <= 0) Console.WriteLine("Khong hop le");
         else
         {
             int sum = 0, i = 1;
             while (i <= n);
             {
                 sum += i;
                 i++;
             }
             return sum / n;
         }
     }
     ```

- **Câu 4 (3.0 điểm — CLO6):**
  Viết một chương trình Console C# hoàn chỉnh sử dụng lập trình mô-đun gồm các hàm `static` sau:
  1. Hàm `static bool IsArmstrong(int n)` kiểm tra số nguyên dương $n$ có 3 chữ số có phải là số Armstrong hay không (ví dụ $153 = 1^3 + 5^3 + 3^3$).
  2. Hàm `static void AnalyzeRange(int left, int right, out int count, out long sum)` tìm tất cả các số Armstrong trong đoạn `[left, right]` (nếu `left > right` thì dùng hàm Generic `Swap<T>` hoán đổi), dùng `checked` khi cộng dồn `sum`.
  3. Hàm `Main()` nhập `left`, `right` an toàn bằng `int.TryParse()`, gọi hàm trên và in danh sách + tổng kết.
