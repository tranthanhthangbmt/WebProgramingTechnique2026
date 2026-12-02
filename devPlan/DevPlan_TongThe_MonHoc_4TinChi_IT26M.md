# KẾ HOẠCH TỔNG THỂ HỌC PHẦN KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
## MAPPING ĐỀ CƯƠNG CHI TIẾT (CNTT.2026.27) & TEXTBOOK *VISUAL C# HOW TO PROGRAM (6TH ED.)*

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Mã học phần:** `INFO3008` — *Kỹ thuật Lập trình (Programming Techniques)*
- **Khối lượng chuẩn 4 Tín chỉ (Theo Đề cương Page 2):** `165 giờ`
  - **Lý thuyết:** `30 giờ` (tiết)
  - **Bài tập / Thảo luận / Thực hành tại lớp:** `15 giờ` (tiết)
  - **Thực hành tại Lab / Doanh nghiệp:** `15 giờ` (tiết)
  - **Tổng giờ lên lớp trực tiếp:** `60 tiết` $\div$ `3 tiết/buổi` = **20 Buổi học**
  - **Thời lượng chuẩn mỗi buổi:** **135 phút** (`3 tiết × 45 phút/tiết`)
  - **Tự học & Bài tập lớn ngoài giờ:** `105 giờ` (tích hợp hệ thống Homework & 01 Bài tập lớn cuối kỳ)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Tài liệu chuẩn hóa:**
  1. Đề cương chi tiết: `DeCuongMonHoc/CNTT.2026.27. Kỹ thuật lâp trình_C#_SV.pdf`
  2. Giáo trình quốc tế: *Visual C# How to Program (6th Edition)* — Harvey Deitel & Paul Deitel (`textbook_CShape/Visual C# How to Program.pdf`)
- **Môi trường kỹ thuật:** Visual Studio 2022 Community, .NET 8.0 SDK, C# 12 (Console Application làm chủ đạo cho Buổi 6–18; cầu nối nhẹ sang Windows Forms/OOP ở Buổi 19).

---

## I. TRIẾT LÝ SƯ PHẠM & KIẾN TRÚC LỘ TRÌNH 20 BUỔI

### 1. Nguyên tắc thiết kế "Procedural Mastery Before OOP"
1. **Tuân thủ tuyệt đối Đề cương UDA (`CNTT.2026.27`)**: Học phần *Kỹ thuật Lập trình* đóng vai trò đặt nền móng vững chắc về **tư duy thuật toán, lập trình có cấu trúc, hàm mô-đun, cấu trúc dữ liệu mảng/chuỗi/tệp/collection** cho sinh viên chưa từng viết code.
2. **Không ép học OOP quá sớm:** Toàn bộ nội dung **Buổi 6 đến Buổi 18** được triển khai theo phong cách **Lập trình Thủ tục / Cấu trúc (Procedural & Modular C#)** bên trong `class Program` với các hàm `static`. Điều này tránh quá tải nhận thức (Cognitive Overload) về trừu tượng hóa `class`/`object`/đa hình khi sinh viên chưa làm chủ được luồng điều khiển và dữ liệu.
3. **Nâng cấp hiện đại từ Textbook Deitel:** Vừa đảm bảo 100% các nội dung bắt buộc trong Đề cương (kể cả các lớp cổ điển như `ArrayList`, `Hashtable` ở Bài 13 Đề cương để sinh viên nắm chắc thi cử), vừa song song phân tích nhược điểm Boxing/Unboxing và nâng cấp sang chuẩn `.NET 8 Generic Collections` (`List<T>`, `Dictionary<K,V>`, `Stack<T>`, `Queue<T>`) theo Textbook *Visual C# How to Program* (Chương 9, 19, 20, 21).
4. **Thực hành Lab đan xen đúng nhịp (5 buổi Lab / 20 buổi):** 4 tín chỉ cung cấp đủ **5 buổi thực hành chuyên sâu (15 tiết Thực hành Lab / Doanh nghiệp)** xen kẽ đúng sau các cụm kiến thức lớn:
   - **Lab 01 (Buổi 4):** Nền tảng Console, Số học & `if` cơ bản *(Đã hoàn thành)*
   - **Lab 02 (Buổi 11):** Hàm mô-đun (`ref`/`out`, Generic), Lưu đồ/Mã giả & Vòng lặp lồng nhau *(Tiền đề Giữa kỳ)*
   - **Lab 03 (Buổi 15):** Mảng 1D/2D, Tìm kiếm/Sắp xếp, Chuỗi & `StringBuilder`, Bắt lỗi `try-catch`
   - **Lab 04 (Buổi 19):** Đồ án tích hợp File (`StreamReader`/`StreamWriter`) + Collections + Cầu nối Thực tế Doanh nghiệp & Bước chuyển tiếp sang OOP (Deitel Ch. 4)
   - **Tổng kết & Bảo vệ (Buổi 20):** Ôn tập Tổng hợp, Chấm/Bảo vệ Bài tập lớn & Luyện giải Đề thi chuẩn Ma trận Bảng 8.1.

### 2. Đối chiếu Mục tiêu Đánh giá (Đề cương Mục 2.2.2 & Bảng 8.1)
- **Chỉ tiêu ngân hàng & đánh giá toàn khóa:** `150` câu hỏi TAKC + `75` câu TACN + `75` câu Tiếng Việt (Quiz), `75` câu hỏi ngắn, `15` câu Case Study, `14` câu hỏi Vấn đề và `01` Bài tập lớn.
- **Ma trận Đề thi Cuối kỳ (Bảng 8.1 Đề cương):**
  - `CLO2` (Cấu trúc điều khiển: `if-else`, `switch`, vòng lặp): **20%** (2 câu tự luận)
  - `CLO3` (Lưu đồ thuật toán Flowchart & Mã giả Pseudocode): **20%** (2 câu tự luận)
  - `CLO4` (Cấu trúc dữ liệu: `Array`, `String`, `Collections`, xử lý `File`): **20%** (2 câu tự luận)
  - `CLO6` (Thiết kế Hàm & Chương trình hoàn chỉnh tối ưu giải thuật): **40%** (4 câu tự luận)
  *(Ghi chú: `CLO1` và `CLO5` được đánh giá liên tục qua Quá trình `A1`, Bài kiểm tra/Thực hành `A2` và Kiểm tra Giữa kỳ `A3`.)*

---

## II. MA TRẬN TỔNG THỂ 20 BUỔI HỌC (MỖI BUỔI 135 PHÚT = 3 TIẾT × 45 PHÚT)

### A. GIAI ĐOẠN ĐÃ HOÀN THÀNH (BUỔI 1 – BUỔI 5)

| Buổi | Tên Buổi Học (135') | Đề cương (Bảng 6.1) | Textbook (Deitel 6th) | Trạng thái & Tệp DevPlan |
| :---: | :--- | :--- | :--- | :--- |
| **01** | Tổng quan KTLT, Kiến trúc Máy tính, .NET & Visual C# | Bài 1 (Giới thiệu & Ch 1: 1.1–1.6) | Chapter 1 (tr. 41–72) | ✅ Đã xong (`DevPlan_Chapter_1_CSharp_IT26M.md`) |
| **02** | Visual Studio IDE & Lập trình Trực quan (RAD) | Bổ trợ thực hành IDE (Bài 1.5) | Chapter 2 (tr. 73–104) | ✅ Đã xong (`DevPlan_Chapter_2_CSharp_IT26M.md`) |
| **03** | Console App, Kiểu dữ liệu, Biến, Hằng, I/O & `if` sơ khai | Bài 2 (2.1–2.4) & Bài 3 (2.5–2.8) | Chapter 3 (tr. 105–145) | ✅ Đã xong (`DevPlan_Chapter_3_CSharp_IT26M.md`) |
| **04** | **Thực hành Lab 01:** Lập trình Thủ tục & Tư duy Thuật toán | Giờ TH Lab / Doanh nghiệp (1/5) | Tổng hợp Ch 1–3 | ✅ Đã xong (`Lab/Huong-Dan-Thuc-Hanh-...-v2.docx`) |
| **05** | Biểu thức, Toán tử (`++`/`--`, Đoản mạch), Bitwise & Ép kiểu | Bài 4 (2.9–2.13) | Ch 3, 5.12–5.14, 6.11, App A | ✅ Đã xong (`DevPlan_Buoi_04_CSharp_IT26M.md` + Word Lab 05) |

---

### B. GIAI ĐOẠN THIẾT KẾ MỚI TỪ BUỔI 6 ĐẾN HẾT (BUỔI 6 – BUỔI 20 = 15 BUỔI × 135 PHÚT)

| Buổi | Tên Buổi Học (135 Phút = 3 Tiết × 45') | Đề cương (Bảng 6.1) | Textbook (Deitel 6th Ed.) | CĐR (CLOs) | Tệp Kế Hoạch Slide Chi Tiết |
| :---: | :--- | :--- | :--- | :---: | :--- |
| **06** | **Hàm & Cấu trúc Chương trình (Phần 1):** Tổ chức Module, Khai báo, Gọi Hàm `static`, Phạm vi biến & Call Stack | **Bài 5** — Ch 3 Đề cương (3.1, 3.2) | **Ch. 7** (7.1–7.11: Packaging, `static`, `Math`, `Random`, `enum`, Scope, Call Stack) | CLO1, CLO5, CLO6 | `DevPlan_Buoi_06_Ham_CoBan_IT26M.md` |
| **07** | **Hàm & Cấu trúc Chương trình (Phần 2):** Cơ chế Truyền Tham số (`val`, `ref`, `out`), Nạp chồng, Đệ quy & Hàm Generic `<T>` | **Bài 6** — Ch 3 Đề cương (3.3, 3.4) | **Ch. 7** (7.12–7.18: Overloading, Optional/Named, `=>`, Recursion, `ref`/`out`) & **Ch. 20** (20.1–20.5) | CLO5, CLO6 | `DevPlan_Buoi_07_ThamSo_Generic_DeQuy_IT26M.md` |
| **08** | **Cấu trúc Điều khiển (Phần 1):** Lưu đồ Thuật toán (Flowchart), Mã giả (Pseudocode), Khối lệnh & Rẽ nhánh `If–Else` nâng cao | **Bài 7** — Ch 4 Đề cương (4.1–4.4) | **Ch. 5** (5.1–5.7: Algorithms, Pseudocode, Activity Diagrams, `if...else`, Dangling-else, `?:`) | CLO2, CLO3, CLO5 | `DevPlan_Buoi_08_LuuDo_MaGia_IfElse_IT26M.md` |
| **09** | **Cấu trúc Điều khiển (Phần 2):** Cấu trúc Lựa chọn Đa nhánh `Switch–Case`, So sánh `If–Else` vs `Switch` & Pattern Matching | **Bài 8** — Ch 4 Đề cương (4.5, 4.6) | **Ch. 6** (6.8–6.9: `switch` Statement, UML Diagram, `string` in `switch`) + C# Switch Expression | CLO2, CLO3, CLO5 | `DevPlan_Buoi_09_CauTruc_Switch_Case_IT26M.md` |
| **10** | **Cấu trúc Điều khiển (Phần 3):** Vòng lặp (`for`, `while`, `do...while`), Sentinel/Counter Loops & Điều phối (`break`, `continue`) | **Bài 9** — Ch 4 Đề cương (4.7–4.11) | **Ch. 5** (5.8–5.11) & **Ch. 6** (6.2–6.7, 6.10, 6.12: `for`, `do...while`, Structured Summary) | CLO2, CLO3, CLO5 | `DevPlan_Buoi_10_VongLap_For_While_DoWhile_IT26M.md` |
| **11** | **Thực hành Lab 02:** Lưu đồ/Mã giả $\to$ Hàm Mô-đun & Vòng lặp Lồng nhau Giải Quyết Bài Toán Thực Tế | **Giờ TH Lab (2/5)** — Củng cố Bài 5–9 | **Ch. 5, 6, 7** Case Studies (Lãi kép, Hình học, Trò chơi Craps / Quay số, Giải thuật số học) | CLO2, CLO3, CLO5, CLO6 | `DevPlan_Buoi_11_ThucHanh_Lab02_Ham_DieuKhien_IT26M.md` |
| **12** | **Ôn tập Chuyên đề & Kiểm tra Đánh giá Giữa kỳ (Midterm):** Hệ thống hóa Hàm + Thuật toán + Điều khiển & Thi 90–120' | **Bài 10** — Kiểm tra Giữa kỳ (0/3) | Tổng hợp **Ch. 3, 5, 6, 7, 20** (Ngân hàng câu hỏi CLO2, CLO3, CLO5, CLO6) | CLO2, CLO3, CLO5, CLO6 | `DevPlan_Buoi_12_KiemTra_GiuaKy_IT26M.md` |
| **13** | **Cấu trúc Dữ liệu Mảng (Array):** Mảng 1 Chiều, Mảng 2 Chiều (Rectangular/Jagged), `foreach` & Thuật toán Tìm kiếm/Sắp xếp | **Bài 11 (Phần 1)** — Mục 4.1 Đề cương | **Ch. 8** (8.1–8.11, 8.13) & **Ch. 18** (18.2–18.3: Linear/Binary Search, Selection/Insertion Sort) | CLO4, CLO5, CLO6 | `DevPlan_Buoi_13_Mang_Array_TimKiem_SapXep_IT26M.md` |
| **14** | **Xử lý Chuỗi (`string`, `StringBuilder`, `Char`) & Xử lý Ngoại lệ Cơ bản (`try-catch-finally`)** | **Bài 11 (Phần 2)** — Mục 4.2 Đề cương + CLO5 | **Ch. 16** (16.1–16.14: Immutability, Indexer, Compare, `Split`, `StringBuilder`, `Char`) & **Ch. 13** (13.1–13.5) | CLO4, CLO5 | `DevPlan_Buoi_14_Chuoi_StringBuilder_NgoaiLe_IT26M.md` |
| **15** | **Thực hành Lab 03:** Mảng 1D/2D Thống kê & Sắp xếp, Chuẩn hóa Chuỗi Doanh nghiệp & Phòng thủ `try-catch` | **Giờ TH Lab (3/5)** — Củng cố Bài 11 | **Ch. 8, 13, 16, 18** Case Studies (GradeBook Matrix, Chuẩn hóa Hồ sơ, Bảo mật Mật khẩu) | CLO4, CLO5, CLO6 | `DevPlan_Buoi_15_ThucHanh_Lab03_Mang_Chuoi_IT26M.md` |
| **16** | **Thao tác & Xử lý Tệp Tin (File & Streams):** Luồng tuần tự, `StreamWriter`, `StreamReader`, `File`, `Directory` & Định dạng CSV | **Bài 12** — Ch 5 Đề cương (5.1–5.3) | **Ch. 17** (17.1–17.5, 17.9: Files/Streams, `StreamWriter`/`Reader`, `File`/`Directory`) & **Ch. 13.6** (`using`) | CLO4, CLO5, CLO6 | `DevPlan_Buoi_16_XuLy_File_Streams_IT26M.md` |
| **17** | **Cấu trúc Dữ liệu Collection (Phần 1):** Tổng quan, `ArrayList`, `Hashtable` (Di sản) & Nâng cấp Generic `List<T>`, `Dictionary<K,V>` | **Bài 13** — Ch 7 Đề cương (7.1–7.3) | **Ch. 9** (9.4–9.5: `List<T>`) & **Ch. 21** (21.1–21.4, 21.7: Collection Hierarchy, `ArrayList`, `Hashtable`, `Dictionary`) | CLO4, CLO5, CLO6 | `DevPlan_Buoi_17_Collection_ArrayList_Hashtable_List_Dict_IT26M.md` |
| **18** | **Cấu trúc Dữ liệu Collection (Phần 2):** Ngăn xếp `Stack`/`Stack<T>` (LIFO) & Hàng đợi `Queue`/`Queue<T>` (FIFO) + Thuật toán Ứng dụng | **Bài 14** — Ch 7 Đề cương (7.4, 7.5) | **Ch. 19** (19.5–19.6: Stack & Queue concepts) & **Ch. 21.2** (`System.Collections` vs `.Generic`) | CLO4, CLO5, CLO6 | `DevPlan_Buoi_18_Collection_Stack_Queue_IT26M.md` |
| **19** | **Thực hành Lab 04 & Thực tế Doanh nghiệp:** Hệ thống Quản lý Dữ liệu File CSV + Collections & **Cầu nối Chuyển tiếp sang OOP** | **Giờ TH Lab / Doanh nghiệp (4/5)** | Tổng hợp **Ch. 16, 17, 21** & **Cầu nối Ch. 4** (*Classes, Objects, Properties — Tài nguyên đã có*) | CLO4, CLO5, CLO6 | `DevPlan_Buoi_19_ThucHanh_Lab04_DoAn_File_Collection_OOPBridge_IT26M.md` |
| **20** | **Ôn tập Tổng hợp Toàn Học Phần, Bảo vệ Bài tập Lớn (Capstone) & Luyện Giải Đề Thi Chuẩn Ma Trận Bảng 8.1** | **Bài 15** — Ôn tập + **Giờ TH (5/5)** | Tổng hợp toàn giáo trình & Ngân hàng đề 14 Câu hỏi Vấn đề + 01 Bài tập lớn | CLO2–CLO6 | `DevPlan_Buoi_20_OnTap_CuoiKy_BaoVe_BaiTapLon_IT26M.md` |

---

## III. CHUẨN ĐỒNG BỘ HỆ THỐNG SLIDE & CỔNG HỌC TẬP (KHI TRIỂN KHAI TỪNG BUỔI)

Mỗi kế hoạch chi tiết từ Buổi 06 đến Buổi 20 tuân thủ một **Chuẩn Kiến trúc Đồng nhất** với các buổi trước:
1. **Nhịp điệu giảng dạy 135 phút (3 Tiết × 45 Phút):**
   - **Tiết 1 (00'–45'):** Kết nối kiến thức cũ (5') $\to$ Lý thuyết nền tảng & Cơ chế bộ nhớ (25') $\to$ Demo & Mini-Checkpoint (15').
   - **Tiết 2 (45'–90'):** Lý thuyết mở rộng / Kỹ thuật chuyên sâu (25') $\to$ Giải phẫu Bẫy lỗi & Thực hành tại chỗ / Pair Coding (20').
   - **Tiết 3 (90'–135'):** Case Study tổng hợp theo Textbook/Thực tế doanh nghiệp (20') $\to$ Hands-on Mini-Challenge (15') $\to$ Chốt CLO & Giao bài tập về nhà (10').
2. **Quy chuẩn chia Slide tối ưu Mobile & Desktop:**
   - Tổng số lượng slide mỗi buổi lý thuyết: **36–42 slides** (buổi Lab/Thực hành: **30–36 slides**; buổi Thi GK / Ôn tập tổng hợp: **28–34 slides**).
   - Mọi bộ slide đều được quy hoạch sẵn phân đoạn **3 phần (`P1`, `P2`, `P3`) mỗi phần ≤ 15 slide**, tương thích trực tiếp với Chế độ Đọc Cuộn Dọc Mobile trên Web Portal.
3. **Ngân hàng Đánh giá & Tự luyện chuẩn Đề cương:**
   - Mỗi buổi lập sẵn ma trận câu hỏi theo đúng tỷ lệ mục tiêu Đề cương (`TAKC`, `TACN`, `T.Việt`, `Câu hỏi ngắn`, `Case study`, `Câu hỏi Vấn đề`) và 3 bài thực hành phân bậc (*Có lời giải $\to$ Tương tự kèm Test Cases $\to$ Về nhà*).
