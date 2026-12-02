# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 19
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### THỰC HÀNH LAB 04 & THỰC TẾ DOANH NGHIỆP (GIỜ THỰC HÀNH 4/5)
#### ĐỒ ÁN TÍCH HỢP FILE + COLLECTIONS (`LIST<T>`, `DICTIONARY`, `QUEUE`) & CẦU NỐI CHUYỂN TIẾP SANG HƯỚNG ĐỐI TƯỢNG (OOP)

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút — Thực hành Dự án Doanh nghiệp & Hướng dẫn Bài tập lớn)
- **Vị trí Chương trình 4 Tín chỉ:** **Giờ Thực hành Lab / Thực tế Doanh nghiệp (4/5)** — Kết hợp hoàn chỉnh Buổi 13–18 (Mảng, Chuỗi, File, Collection, Ngoại lệ) + **Giới thiệu Bước chuyển tiếp OOP** chuẩn bị cho học phần kỳ sau
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - Tổng hợp **Ch. 16, 17, 21** (Thực chiến CRUD File CSV + Collections)
  - Cầu nối **Chapter 4 — Introduction to Classes, Objects, Methods and strings** (tr. 146–174 — *Kết nối tài nguyên `Slides_CShape/Chapter_4_...pdf` đã biên soạn sẵn!*)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_19_ThucHanh_Lab04_DoAn_File_Collection_OOPBridge_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Tổng hợp Toàn lực Lập trình Cấu trúc & Giải quyết Nút thắt Quy mô Lớn
- Suốt từ Buổi 1 đến Buổi 18, sinh viên đã đi từ zero đến việc làm chủ toàn bộ **Hàm mô-đun, Điều khiển, Mảng, Chuỗi, File và Collection**.
- Trong Buổi 19 (mang tính chất thực tế doanh nghiệp & hướng dẫn Bài tập lớn `01 BTL` của Đề cương), sinh viên sẽ trải qua 2 giai đoạn nhận thức đỉnh cao:
  1. **Tiết 1 & Tiết 2 (90 phút): Xây dựng Hệ thống Quản lý Kho / Sinh viên Mini hoàn chỉnh** đọc từ tệp `data.csv` vào `List<string>` song song / `Dictionary<string, decimal>`, cho phép Thêm/Sửa/Xóa/Tìm kiếm/Thống kê/Xuất báo cáo và tự động lưu xuống file `.csv` (`StreamReader` + `StreamWriter` + `try-catch`).
  2. **Tiết 3 (45 phút): BƯỚC CHUYỂN TIẾP TỰ NHIÊN SANG OOP (Deitel Ch. 4 Bridge)!** Khi ứng dụng quản lý sinh viên phát triển từ 3 trường (`ID, Name, GPA`) lên 10 trường (`Email, Phone, Major, Status...`), việc truyền 10 danh sách `List<...>` song song vào các hàm trở nên vô cùng cồng kềnh! Lúc này sinh viên **tự khao khát** một cách gom nhóm 10 thuộc tính đó vào một gói duy nhất (`struct` / `class Student`) $\to$ Giới thiệu tự nhiên khái niệm **Lớp (Class), Thuộc tính (`{ get; set; }`) và Đối tượng (`Object`)** theo đúng chuẩn *Chapter 4 Deitel*, tạo cầu nối hoàn mỹ sang môn *Lập trình Hướng đối tượng* tiếp theo!

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 19 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 19.1** | Tích hợp hoàn chỉnh kỹ thuật **File I/O (`StreamReader`/`StreamWriter`)**, **Collections (`List<T>`, `Dictionary<K,V>`, `Queue<T>`)**, **Hàm mô-đun** và **Xử lý Ngoại lệ** để xây dựng phần mềm Console CRUD hoàn chỉnh. | Level 4 & 5 (Analyze/Create) | CLO4, CLO5, CLO6 |
| **CLO 19.2** | Vận dụng cấu trúc dữ liệu có cấu trúc đơn giản (**`struct` / Data Class**) để thay thế các mảng/list song song rườm rà khi lưu trữ hồ sơ thực thể nhiều trường dữ liệu. | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 19.3** | Hiểu được động lực ra đời của **Lập trình Hướng đối tượng (OOP - Textbook Ch. 4)**: phân biệt `Class` (Bản thiết kế) vs `Object` (Thể hiện), Properties `{ get; set; }` và tính đóng gói dữ liệu trong dự án phần mềm doanh nghiệp. | Level 2 (Understand) | CLO1, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): KIẾN TRÚC PHẦN MỀM CONSOLE CRUD & ĐỒNG BỘ FILE CSV <-> COLLECTION
--------------------------------------------------------------------------------------------------------
00' - 10' (10p): Bài toán Doanh nghiệp: Yêu cầu của "01 Bài tập lớn" theo Đề cương & Kiến trúc 3 tầng đơn giản
                 (Data File `.csv` <-> RAM Collections <-> Menu UI & Logic Functions).
10' - 25' (15p): [BƯỚC 1] Hàm `LoadDataFromFile()` đọc `inventory.csv` vào `Dictionary<string, int> stockMap`
                 & `Dictionary<string, decimal> priceMap` + Hàm `SaveDataToFile()` xả ngược ra đĩa.
25' - 45' (20p): [BƯỚC 2 - THỰC HÀNH TẠI CHỖ] Cài đặt chức năng Thêm/Cập nhật sản phẩm, Tìm kiếm gần đúng
                 (Case-insensitive) & Kiểm tra ràng buộc toàn vẹn (Không trùng mã, Giá >= 0).
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): HÀNG ĐỢI ĐƠN HÀNG & BÁO CÁO DOANH THU DOANH NGHIỆP
--------------------------------------------------------------------------------------------------------
45' - 70' (25p): [BƯỚC 3 - THỰC HÀNH TẠI CHỖ] Thêm **`Queue<string> pendingOrders`** tiếp nhận đơn đặt hàng mới,
                 duyệt đơn theo đúng thứ tự FIFO: Trừ tồn kho trong `Dictionary`, ghi hóa đơn ra `orders_history.txt`!
70' - 90' (20p): Thống kê Doanh thu, Cảnh báo Mặt hàng sắp hết tồn kho (`stock < 5`) & Bắt lỗi I/O toàn diện.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CẦU NỐI CHUYỂN TIẾP SANG OOP (TEXTBOOK CH. 4 BRIDGE) & ĐỊNH HƯỚNG BTL
--------------------------------------------------------------------------------------------------------
90' - 110' (20p): "Nỗi đau của 4 Dictionary song song" -> Gom nhóm bằng `class Product { public string Id {get;set;} ... }`!
                  Demo trực tiếp tái cấu trúc từ 4 Dictionary sang **1 `List<Product>`** (Kết nối Deitel Chapter 4!).
110' - 125' (15p): Giới thiệu các đề tài **Bài tập lớn (Capstone Projects)** & Tiêu chí Rubric chấm điểm.
125' - 135' (10p): Review Checklist toàn học phần, hướng dẫn chuẩn bị bảo vệ & ôn tập tổng hợp ở Buổi 20.
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| *Sơ đồ Kiến trúc 3 Lớp* | Tự thiết kế (TikZ) | `CSV File <-> Dictionary / List<Product> <-> Menu Console` | Trực quan hóa vòng đời nạp (Load) và lưu (Save) dữ liệu |
| `fig4_03_uml_account.png` | Ch. 4, PDF p.155 | Fig. 4.3: UML class diagram (`Account`) | Giới thiệu sơ đồ lớp 3 ngăn làm cầu nối sang OOP |
| `fig4_06_account_properties.png` | Ch. 4, PDF p.160 | Fig. 4.6: Auto-Implemented Properties `{ get; set; }` | Cho thấy cách khai báo gói dữ liệu siêu gọn trong C# hiện đại |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (32 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): KIẾN TRÚC PHẦN MỀM CRUD FILE + COLLECTION (Slides 01 – 11)
- **Slide 01:** [Bìa] Buổi 19: Thực hành Lab 04 — Dự án Tích hợp File + Collections & Cầu nối OOP (`135 phút`)
- **Slide 02:** [Mục tiêu] 3 Chuẩn đầu ra (CLO 19.1 – 19.3) & Mục tiêu 01 Bài tập lớn của Đề cương
- **Slide 03:** [Bài toán Thực tế] Đặc tả **Hệ thống Quản lý Kho & Xử lý Đơn hàng Cửa hàng Công nghệ IT26M**
- **Slide 04:** [Kiến trúc Dữ liệu] Sơ đồ đồng bộ: Tệp `products.csv` $\leftrightarrow$ `Dictionary` (Tra cứu O(1)) + `Queue` (Đơn chờ)
- **Slide 05:** [Giai đoạn 1 - Load CSV] Viết `LoadInventory()` dùng `StreamReader` + `Split(',')` + `TryParse` an toàn
- **Slide 06:** [Giai đoạn 2 - Save CSV] Viết `SaveInventory()` dùng `StreamWriter` ghi đè cập nhật chuẩn UTF-8
- **Slide 07:** [Nghiệp vụ 1] Hiển thị Bảng Kho Hàng căn cột chuẩn (`{id,-8} | {name,-22} | {price,12:N0} | {qty,5}`)
- **Slide 08:** [Nghiệp vụ 2] Thêm Mới / Nhập Kho Sản phẩm (kiểm tra trùng khóa `ContainsKey`)
- **Slide 09:** [Nghiệp vụ 3] Tìm kiếm Sản phẩm theo Tên gần đúng (duyệt Dictionary + `.Contains(..., OrdinalIgnoreCase)`)
- **Slide 10:** [Phòng thủ Lỗi] Xử lý khi lần đầu chạy chưa có file CSV (tự tạo file rỗng hoặc seed dữ liệu mẫu)
- **Slide 11:** [Checkpoint Nhanh] Sinh viên kiểm tra chạy thông suốt chức năng Đọc/Ghi File & Hiển thị Kho

### PHẦN 2 (`P2`): XỬ LÝ ĐƠN HÀNG `QUEUE` & BÁO CÁO DOANH THU (Slides 12 – 21)
- **Slide 12:** [Mở Tiết 2] Quy trình tiếp nhận & xử lý đơn hàng thực tế tại doanh nghiệp (FIFO Queue)
- **Slide 13:** [Nghiệp vụ 4] Chức năng **Đặt hàng**: Đẩy chuỗi đơn `"SP01|3"` vào `Queue<string> orderQueue`
- **Slide 14:** [Nghiệp vụ 5] Chức năng **Xử lý Đơn kế tiếp (`Dequeue`)**: Kiểm tra tồn kho trong `Dictionary` $\to$ Trừ kho $\to$ Lưu File!
- **Slide 15:** [Ghi Hóa đơn Log] Nối thêm hóa đơn đã chốt vào tệp `sales_history.txt` kèm `DateTime.Now`
- **Slide 16:** [Nghiệp vụ 6] Báo cáo Thống kê: Tổng giá trị hàng tồn, Mặt hàng sắp hết (`qty < 5`), Doanh thu trong phiên
- **Slide 17:** [Code Walkthrough] Hoàn chỉnh luồng hàm `ProcessNextOrder()` an toàn không văng ngoại lệ
- **Slide 18:** [Test Cases Doanh nghiệp] 5 Ca kiểm thử: Đặt vượt tồn kho, Đặt mã không có, Xử lý khi hàng đợi rỗng, Lưu lại sau thoát app
- **Slide 19:** [Thực hành Tại lớp] Sinh viên hoàn thiện toàn bộ Menu 7 chức năng và chạy kiểm chứng File CSV cập nhật
- **Slide 20:** [Kinh nghiệm Dự án] Quy chuẩn đặt tên hàm, tách Region/File và Commit/Backup dữ liệu
- **Slide 21:** [Chuyển tiếp Tiết 3] "Nếu kho hàng cần lưu thêm *Nhà sản xuất, Hạn bảo hành, Danh mục, Mô tả* thì sao?"

### PHẦN 3 (`P3`): CẦU NỐI TỰ NHIÊN SANG OOP (DEITEL CH. 4) & ĐỊNH HƯỚNG BTL (Slides 22 – 32)
- **Slide 22:** [Mở Tiết 3] Giới hạn của Mảng/Dictionary song song khi hệ thống mở rộng lên 10+ thuộc tính
- **Slide 23:** [Giải pháp Gom Gói] Giới thiệu **`class Product`** — Biến 3 `Dictionary` rời rạc thành 1 **`List<Product>`** hoặc `Dictionary<string, Product>`!
- **Slide 24:** [Khái niệm OOP Cốt lõi] Lớp (Class = Bản thiết kế) vs Đối tượng (Object = Sản phẩm thật tạo bởi `new`)
- **Slide 25:** [Thuộc tính C#] Cú pháp Property `{ get; set; }` siêu gọn (Kết nối Deitel Ch. 4 `Fig. 4.6`)
- **Slide 26:** [So sánh Trước–Sau] Code trước khi có `class` (rời rạc 3 biến) vs Code sau khi dùng `class Product` (trong sáng gấp 10 lần!)
- **Slide 27:** [Lộ trình Tiếp theo] Học xong *Kỹ thuật Lập trình (Kỳ 1)* $\to$ Kỳ sau chinh phục *Lập trình Hướng đối tượng* (Đã có sẵn Bộ Slide Ch. 4!)
- **Slide 28:** [Danh mục 5 Đề tài BTL] Lựa chọn Bài tập lớn nhóm/cá nhân: *(1) Quản lý Sinh viên CSV, (2) Quản lý Thư viện Mượn-Trả, (3) Quản lý Cửa hàng Tiện lợi, (4) Quản lý Chi tiêu Cá nhân, (5) Đặt Vé Xem Phim*
- **Slide 29:** [Rubric Đánh giá BTL] Thang điểm 10đ: Cấu trúc Hàm & File (3đ), Collection (3đ), Phòng thủ Lỗi (2đ), Giao diện/Sạch sẽ (2đ)
- **Slide 30:** [Hướng dẫn Báo cáo] Cách trình bày báo cáo BTL gồm Lưu đồ + Code + Ảnh chụp màn hình Test Cases
- **Slide 31:** [Dặn dò Buổi 20] Chuẩn bị Demo BTL + Hệ thống 14 Câu hỏi Vấn đề cho buổi Ôn tập Cuối kỳ
- **Slide 32:** [Tổng kết] Checklist 3 CLOs Buổi 19 — Sinh viên chính thức hoàn thiện tư duy Kỹ thuật Lập trình!

---

## VI. MÃ NGUỒN MINH HỌA CẦU NỐI TỪ DICTIONARY SONG SONG SANG `CLASS` + `LIST<T>`

```csharp
using System;
using System.Collections.Generic;

// Bước chuyển tiếp nhẹ sang OOP (Cầu nối Deitel Chapter 4)
class Product
{
    public string Id { get; set; }
    public string Name { get; set; }
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}

class OopBridgeDemo
{
    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;

        // Thay vì phải tạo 3 Dictionary rời rạc (nameMap, priceMap, qtyMap),
        // nay chỉ cần MỘT danh sách List<Product> duy nhất!
        List<Product> inventory = new List<Product>
        {
            new Product { Id = "SP01", Name = "Bàn phím cơ AKKO", Price = 1250000m, Quantity = 12 },
            new Product { Id = "SP02", Name = "Chuột Logitech G304", Price = 790000m, Quantity = 3 }
        };

        Console.WriteLine("=== DANH SÁCH KHO HÀNG (SAU KHI GOM GÓI BẰNG CLASS) ===");
        foreach (Product p in inventory)
        {
            string warn = p.Quantity < 5 ? " [SẮP HẾT HÀNG!]" : "";
            Console.WriteLine($" - {p.Id} | {p.Name,-22} | {p.Price,10:N0} đ | SL: {p.Quantity}{warn}");
        }
    }
}
```
