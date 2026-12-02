# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 16
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 6 (ĐỀ CƯƠNG CHƯƠNG 5 — BÀI 12): XỬ LÝ TỆP TIN (FILE & STREAMS)
#### LUỒNG ĐỌC/GHI TUẦN TỰ, `STREAMWRITER`, `STREAMREADER`, `FILESTREAM`, LỚP `FILE`/`DIRECTORY` & LỆNH `USING`

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp kiến thức I/O hệ điều hành & thực hành ghi/đọc File CSV)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 12** — Chương 5 Đề cương (*Xử lý File*: `5.1 Thao tác và xử lý File`, `5.2 Các phương thức trên StreamReader`, `5.3 Các phương thức trên StreamWriter`) — Đánh giá **CLO4, CLO5**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 17 — Files and Streams:** Mục `17.1–17.5` (Files & Streams `Fig. 17.1`, Creating/Reading Sequential Text Files, Credit-Inquiry `Fig. 17.7`), `17.9` (Classes `File` & `Directory` `Fig. 17.11–17.13`), tr. 739–771.
  - **Chapter 13.6 — The `using` Statement:** Đóng luồng tài nguyên tự động (`IDisposable`), tr. 566.
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_16_XuLy_File_Streams_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Từ Bộ nhớ Khả biến (RAM) sang Lưu trữ Bền vững (Secondary Storage)
- Cho tới Buổi 15, mọi biến và mảng đều sống trên RAM (tắt chương trình là toàn bộ bảng điểm hay đơn hàng biến mất sạch!). Buổi 16 giải quyết bài toán **Tính bền vững dữ liệu (Data Persistence)** bằng tệp tin văn bản `.txt` và `.csv`.
- **2 Rào cản hay gặp ở sinh viên:**
  1. Quên đóng tệp (`Close()`) dẫn đến file bị khóa (*IOException: The process cannot access the file because it is being used by another process*) hoặc mất bộ đệm chưa xả (*Flush*) xuống đĩa. $\to$ Dạy ngay câu lệnh **`using (...) { ... }`** (`Mục 13.6` Deitel) làm chuẩn mực bắt buộc!
  2. Không biết đường dẫn tương đối (*Relative Path* trong `bin\Debug\net8.0`) khác đường dẫn tuyệt đối (*Absolute Path* `@"D:\data.txt"`).

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 16 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 16.1** | Trình bày được khái niệm **Tệp tin (File)** như một dãy $n$ byte tuần tự (`Fig. 17.1`), **Luồng dữ liệu (Stream)** và phân biệt tệp văn bản (Text File `.txt`/`.csv`) với tệp nhị phân (Binary File). | Level 2 (Understand) | CLO4 |
| **CLO 16.2** | Vận dụng các lớp tĩnh **`System.IO.File`**, **`Directory`**, **`Path`** (`Fig. 17.11, 17.12`) để kiểm tra tồn tại, tạo thư mục, đọc/ghi nhanh và quản lý đường dẫn an toàn đa nền tảng (`Path.Combine`). | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 16.3** | Sử dụng thành thạo **`StreamWriter`** (`Write`, `WriteLine`, `append: true`, UTF-8) và **`StreamReader`** (`ReadLine`, `ReadToEnd`, `EndOfStream`) kết hợp **`FileStream`** và từ khóa **`using`** để đọc/ghi tệp kích thước lớn. | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 16.4** | Xây dựng chương trình đọc/ghi và cập nhật dữ liệu có cấu trúc CSV/Text từ tệp, kết hợp `try–catch (IOException / FileNotFoundException)` để xử lý an toàn mọi sự cố I/O. | Level 3 & 4 (Apply/Analyze) | CLO4, CLO5, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): KHÁI NIỆM FILE/STREAM, PATH & CÁC LỚP TĨNH FILE / DIRECTORY (MỤC 5.1)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Tắt cửa sổ Console -> Mất sạch dữ liệu! Nhu cầu lưu ra ổ cứng SSD/HDD.
05' - 20' (15p): Kiến trúc Dữ liệu Tệp trong .NET: N-byte sequential view (Fig. 17.1), Text vs Binary.
                 3 Khái niệm Luồng chuẩn (Console.In, Console.Out, FileStream) & Không gian tên `System.IO`.
20' - 35' (15p): Đường dẫn Tuyệt đối vs Tương đối (`Path.Combine`), Lớp `File` (`Exists`, `ReadAllLines`,
                 `WriteAllLines`, `Copy`, `Delete` - Fig. 17.11) & Lớp `Directory` (Fig. 17.12, 17.13).
35' - 45' (10p): [CHECKPOINT 1] So sánh `WriteAllText` (ghi đè) vs `AppendAllText` (nối thêm) & Bài tập liệt kê file.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): STREAMWRITER, STREAMREADER, FILESTREAM & LỆNH USING (MỤC 5.2 & 5.3)
--------------------------------------------------------------------------------------------------------
45' - 65' (20p): [MỤC 5.3] Lớp `StreamWriter`: Cơ chế bộ đệm (Buffer), chế độ Ghi đè (`append: false`) vs
                 Ghi nối tiếp (`append: true`), bảng mã `Encoding.UTF8` hỗ trợ tiếng Việt có dấu!
                 Tại sao `using (StreamWriter sw = new ...)` tốt hơn gọi `.Close()` thủ công? (Mục 13.6).
65' - 85' (20p): [MỤC 5.2] Lớp `StreamReader`: Vòng lặp kinh điển đọc từng dòng đến cuối tệp:
                 `while ((line = sr.ReadLine()) != null)` vs `!sr.EndOfStream` & `ReadToEnd()`.
                 Kết hợp `FileStream` với `FileMode` (`Create`, `Open`, `Append`) & `FileAccess`.
85' - 90' (05p): [CHECKPOINT 2] Sửa lỗi quên `using` gây kẹt file & Phân tích khác biệt `ReadLine` vs `ReadToEnd`.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CASE STUDY CREDIT-INQUIRY (CSV) & MINI-LAB PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study phỏng tác từ Textbook Ch. 17 (`Fig. 17.4–17.7`): Chương trình **Tra cứu Công nợ /
                  Bảng điểm từ File `students.csv`**, lọc theo điều kiện & xuất báo cáo ra `report.txt`.
105' - 125' (20p): [MINI-LAB TẠI LỚP] Viết ứng dụng **Nhật ký Chi tiêu / Hệ thống Ghi Log Lỗi** đọc-ghi File thật
                   kèm khối `try–catch (FileNotFoundException / IOException)` bảo vệ an toàn.
125' - 135' (10p): Chốt 4 Bẫy lỗi I/O kinh điển, Review 4 CLOs & Cầu nối sang Buổi 17 (*Collections: ArrayList/List<T>*).
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig17_01_nbyte_file.png` | Ch. 17, PDF p.741 | Fig. 17.1: C#'s view of an *n*-byte file (`0 .. n-1`, EOF marker) | Trực quan hóa mô hình dãy byte và dấu hiệu kết thúc tệp EOF |
| `fig17_05_sample_data.png` | Ch. 17, PDF p.751 | Fig. 17.5: Sample data for sequential-access file | Mẫu cấu trúc file văn bản phân tách trường dữ liệu theo dòng |
| `fig17_11_file_methods.png` | Ch. 17, PDF p.768 | Fig. 17.11: `File` class static methods (`Exists`, `Delete`, `Copy`, `GetLastWriteTime`) | Bảng tra cứu các hàm thao tác nhanh lớp `File` |
| `fig17_12_directory_methods.png` | Ch. 17, PDF p.769 | Fig. 17.12: `Directory` class static methods (`CreateDirectory`, `GetFiles`) | Bảng tra cứu các hàm quản lý thư mục |
| *Sơ đồ TikZ Pipeline* | Tự thiết kế | `Program RAM <-> Stream Buffer <-> FileStream <-> SSD/HDD` | Giải thích cơ chế đệm (Buffering) & lý do cần `Flush()`/`using` |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (36 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): NỀN TẢNG FILE & STREAMS, `PATH`, `FILE` & `DIRECTORY` (Slides 01 – 12)
- **Slide 01:** [Bìa] Buổi 16: Chương 6 — Thao tác & Xử lý Tệp Tin (`StreamReader`, `StreamWriter`) (`135 phút`)
- **Slide 02:** [Động lực] RAM (Volatile) vs File trên Đĩa cứng (Persistent) — Cầu nối lưu trữ dữ liệu
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 16.1 – 16.4) & Tiến trình 3 Tiết (135')
- **Slide 04:** [Kiến trúc 5.1] Khái niệm Tệp tin (`Fig. 17.1`: mảng byte `0..n-1` kết thúc bằng EOF) & Luồng (Stream)
- **Slide 05:** [Phân loại] Tệp Văn bản (Text File: `.txt`, `.csv`, `.json`) vs Tệp Nhị phân (Binary File)
- **Slide 06:** [Đường dẫn] Absolute Path (`@"C:\Data\sv.txt"`) vs Relative Path & Tiện ích `Path.Combine()`
- **Slide 07:** [Lớp `File`] Bộ công cụ một dòng của `System.IO.File` (`Exists`, `ReadAllLines`, `WriteAllText`, `AppendAllText` - `Fig. 17.11`)
- **Slide 08:** [Lớp `Directory`] Tạo, kiểm tra & quét danh sách tệp trong thư mục (`GetFiles`, `CreateDirectory` - `Fig. 17.12`)
- **Slide 09:** [Ưu/Nhược] Khi nào dùng `File.ReadAllLines()` vs Khi nào BẮT BUỘC phải dùng `StreamReader`? (File 10GB!)
- **Slide 10:** [Lớp `FileStream`] Tầng thấp kiểm soát luồng byte: `FileMode` (`Create`, `Open`, `OpenOrCreate`, `Append`) & `FileAccess`
- **Slide 11:** [Thử nghiệm nhanh] Code demo quét toàn bộ file `.cs` và báo dung lượng theo KB/bytes (`FileInfo`)
- **Slide 12:** [CHECKPOINT 1] Phân biệt `FileMode.Create` vs `FileMode.Append` & Đường dẫn an toàn

### PHẦN 2 (`P2`): LÀM CHỦ `STREAMWRITER`, `STREAMREADER` & TỪ KHÓA `USING` (Slides 13 – 25)
- **Slide 13:** [Mở Tiết 2] Sơ đồ Bộ đệm Stream (Stream Buffer Pipeline) & Rủi ro khi quên đóng luồng
- **Slide 14:** [Cứu tinh `using`] Cú pháp `using (StreamWriter sw = ...)` & `using var` (C# 8+) tự gọi `Dispose()` kể cả khi có lỗi! (`Mục 13.6`)
- **Slide 15:** [`StreamWriter` 5.3] Khởi tạo `new StreamWriter(path, append: false, Encoding.UTF8)` (Giữ nguyên dấu tiếng Việt!)
- **Slide 16:** [Phương thức Ghi] `Write()`, `WriteLine()`, `Flush()` & Minh họa nối thêm dòng mới không làm mất dữ liệu cũ
- **Slide 17:** [`StreamReader` 5.2] Khởi tạo & Bộ 3 phương thức đọc: `Read()`, `ReadLine()`, `ReadToEnd()`
- **Slide 18:** [Vòng lặp Đọc Chuẩn] Mẫu chuẩn công nghiệp: `while ((line = sr.ReadLine()) != null)` vs `while (!sr.EndOfStream)`
- **Slide 19:** [Kết hợp `FileStream`] Lồng ghép `FileStream` $\to$ `StreamReader`/`StreamWriter` khi cần kiểm soát quyền khóa `FileShare`
- **Slide 20:** [Xử lý Ngoại lệ File] Các ngoại lệ đặc thù: `FileNotFoundException`, `DirectoryNotFoundException`, `UnauthorizedAccessException`, `IOException`
- **Slide 21:** [Ví dụ Hoàn chỉnh] Hàm `AppendStudentRecord()` và Hàm `ReadAndDisplayCsv()` bọc trong `try–catch`
- **Slide 22:** [Cập nhật / Xóa dòng File] Chiến lược an toàn: Đọc vào mảng/tệp tạm $\to$ Chỉnh sửa trên RAM $\to$ Ghi đè file đích
- **Slide 23:** [Bẫy 1 & 2] Quên `File.Exists()` trước khi đọc & Đọc-Ghi trùng đường dẫn đang mở cùng lúc (`IOException`)
- **Slide 24:** [Bẫy 3 & 4] Lỗi font chữ tiếng Việt khi mở bằng Excel (UTF-8 BOM) & Quên kiểm tra dòng trống khi `Split(',')`
- **Slide 25:** [CHECKPOINT 2] Sửa đoạn code mở `StreamReader` quên `using` và bị lệch vòng lặp đọc thừa `null`

### PHẦN 3 (`P3`): CASE STUDY TRA CỨU FILE CSV & MINI-LAB PHÒNG MÁY (Slides 26 – 36)
- **Slide 26:** [Mở Tiết 3] Case Study phỏng tác Deitel `Credit-Inquiry` (`Fig. 17.7`): Ứng dụng Tra cứu Dữ liệu Tệp
- **Slide 27:** [Định dạng CSV] Cấu trúc file `accounts.csv`: `MaSV,HoTen,DiemTB` phân tách dấu phẩy `,`
- **Slide 28:** [Code Mẫu 1] Menu 3 tùy chọn lọc trực tiếp từ File: `1. SV Học bổng (>= 8.5)`, `2. SV Cảnh báo (< 5.0)`, `3. Thêm mới`
- **Slide 29:** [Code Mẫu 2] Xuất kết quả thống kê tổng hợp ra tệp báo cáo riêng `summary_report.txt`
- **Slide 30:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: **Sổ Tay Quản Lý Chi Tiêu Cá Nhân Lưu Trữ File Text/CSV**
- **Slide 31:** [Chức năng Lab] `1. Thêm khoản chi (append: true)`, `2. Xem toàn bộ & Tổng chi`, `3. Tìm theo từ khóa`, `4. Sao lưu File`
- **Slide 32:** [Test Cases] Kiểm thử lần chạy đầu khi File chưa tồn tại (`!File.Exists`) & Dòng dữ liệu tiếng Việt có dấu
- **Slide 33:** [Lời giải mẫu] Hiển thị code chuẩn cho hàm `AddExpense()` và `CalculateTotalExpense()`
- **Slide 34:** [Nhìn về Tương lai] Tại sao đọc cả file CSV rồi tìm kiếm mỗi lần rất chậm? $\to$ Cần nạp vào **Collection trên RAM**!
- **Slide 35:** [Bài tập về nhà] 3 Bài tập tự luyện File Text/CSV & Câu hỏi CLO4
- **Slide 36:** [Tổng kết] Checklist 4 CLOs Buổi 16 & Cầu nối sang Buổi 17 (*Cấu trúc Dữ liệu Collection: `ArrayList`, `Hashtable`, `List<T>`, `Dictionary`*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA CHUẨN MỰC (`FileStreamDemo.cs`)

```csharp
using System;
using System.IO;
using System.Text;

class FileStreamDemo
{
    static readonly string FilePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "students_it26m.csv");

    // 1. Ghi nối tiếp sinh viên vào file CSV bằng StreamWriter & using (Mục 5.3)
    static void AppendStudent(string id, string name, double gpa)
    {
        try
        {
            // append: true để ghi thêm vào cuối file; Encoding.UTF8 để lưu chuẩn tiếng Việt
            using (StreamWriter sw = new StreamWriter(FilePath, append: true, encoding: Encoding.UTF8))
            {
                sw.WriteLine($"{id},{name},{gpa:F2}");
            } // Tại đây sw tự động Flush và Close!
            Console.WriteLine($"[OK] Đã lưu {name} vào tệp.");
        }
        catch (IOException ex)
        {
            Console.WriteLine($"[Lỗi Ghi File] {ex.Message}");
        }
    }

    // 2. Đọc và lọc dữ liệu tuần tự bằng StreamReader & using (Mục 5.2)
    static void PrintHonorStudents(double minGpa)
    {
        if (!File.Exists(FilePath))
        {
            Console.WriteLine("[Thông báo] Tệp dữ liệu chưa được tạo!");
            return;
        }

        Console.WriteLine($"\n=== DANH SÁCH SINH VIÊN ĐẠT GPA >= {minGpa:F1} (ĐỌC TỪ FILE) ===");
        try
        {
            using (StreamReader sr = new StreamReader(FilePath, Encoding.UTF8))
            {
                string line;
                int lineNo = 0;
                while ((line = sr.ReadLine()) != null)
                {
                    lineNo++;
                    if (string.IsNullOrWhiteSpace(line)) continue;

                    string[] cols = line.Split(',');
                    if (cols.Length == 3 && double.TryParse(cols[2], out double gpa) && gpa >= minGpa)
                    {
                        Console.WriteLine($" - {cols[0]} | {cols[1],-20} | GPA: {gpa:F2}");
                    }
                }
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"[Lỗi Đọc File] {ex.Message}");
        }
    }

    static void Main()
    {
        Console.OutputEncoding = Encoding.UTF8;
        AppendStudent("IT2601", "Nguyễn Văn An", 8.85);
        AppendStudent("IT2602", "Trần Thị Bình", 7.40);
        AppendStudent("IT2603", "Lê Hoàng Cường", 9.10);

        PrintHonorStudents(8.5);
    }
}
```

---

## VII. BÀI TẬP THỰC HÀNH & VỀ NHÀ
1. **Bài tương tự tại lớp:** Xây dựng **Hệ thống Ghi Nhật ký Hoạt động (`app_log.txt`)** với hàm `WriteLog(string level, string message)` tự động gắn thời gian `DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss")` và hàm `FilterLogsByLevel(string level)`.
2. **Bài về nhà 1:** Viết chương trình đọc 1 tệp số nguyên `numbers.txt` (mỗi dòng chứa nhiều số cách nhau bởi dấu cách), tính Tổng, Trung bình, Số lớn nhất, và ghi danh sách các số nguyên tố tìm được sang tệp mới `primes.txt`.
3. **Bài về nhà 2:** Viết chương trình **Sao chép Tệp Thông minh** đọc từ `source.txt` sang `dest.txt`, tự động đánh số thứ tự dòng (`001: ...`) ở đầu mỗi dòng trong tệp đích và chuyển toàn bộ chữ thường sang chữ HOA.
