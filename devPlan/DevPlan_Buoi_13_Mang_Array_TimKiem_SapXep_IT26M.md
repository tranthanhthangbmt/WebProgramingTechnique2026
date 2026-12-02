# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 13
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 5 (ĐỀ CƯƠNG: MỤC 4.1): CẤU TRÚC DỮ LIỆU MẢNG (ARRAY) & THUẬT TOÁN TRÊN MẢNG
#### MẢNG 1 CHIỀU, MẢNG 2 CHIỀU (RECTANGULAR / JAGGED), `FOREACH`, TRUYỀN MẢNG VÀO HÀM & TÌM KIẾM / SẮP XẾP CƠ BẢN

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp mô hình bộ nhớ Heap & thực hành thuật toán mảng)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 11 (Phần 1)** — Mục `4.1 Mảng (Array)` — Đánh giá **CLO4, CLO5, CLO6**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 8 — Arrays:** Mục `8.1–8.4` (1D Arrays, Initializers, `foreach`, Survey Counters), `8.7` (Passing Arrays), `8.9` (Rectangular `[,]` & Jagged `[][]`), `8.11` (`params`), `8.13` (Pass Array by Value vs `ref`), tr. 340–388.
  - **Chapter 18 — Searching and Sorting:** Mục `18.2` (Linear & Binary Search) & `18.3` (Selection/Insertion Sort), tr. 783–800.
  - **Chapter 21.3 — Class `Array` Static Methods** (`Sort`, `Reverse`, `IndexOf`), tr. 887–890.
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_13_Mang_Array_TimKiem_SapXep_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Bước nhảy nhận thức từ Biến đơn sang Cấu trúc Dữ liệu (CLO4)
- Sau nửa đầu học kỳ (Buổi 1–12), sinh viên chỉ lưu trữ được từng biến riêng lẻ (`diem1`, `diem2`, `diem3`). Nếu lớp học có 100 sinh viên cần tìm điểm cao nhất, sắp xếp thứ hạng, hay lưu bảng điểm 100 SV × 5 môn, cách khai báo biến rời rạc là bất khả thi!
- **Chiến lược giải thích Bộ nhớ (Stack vs Heap):** Sinh viên cần hiểu `int[] scores = new int[5];` đặt *biến tham chiếu* `scores` trên Stack, trỏ tới *vùng nhớ liên tiếp 5 ô `int`* trên vùng nhớ Heap đánh chỉ số từ `0` đến `Length - 1`. Khi truyền `scores` vào hàm `static`, hàm con **có thể sửa trực tiếp phần tử mảng gốc** vì đang cầm cùng địa chỉ trỏ tới mảng trên Heap (`Fig. 8.13`)!

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 13 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 13.1** | Trình bày được khái niệm **Mảng (Array)**, đặc điểm vùng nhớ liên tiếp trên Heap, đánh chỉ số `0`-based (`0 .. Length-1`), và ngoại lệ vượt biên `IndexOutOfRangeException`. | Level 2 (Understand) | CLO4 |
| **CLO 13.2** | Viết thành thạo mã khai báo, cấp phát (`new`), khởi tạo mảng 1 chiều (`{...}`), duyệt mảng bằng **`for`** (có sửa phần tử / cần chỉ số) và **`foreach`** (chỉ đọc thanh lịch), phân biệt rõ truyền mảng vs truyền phần tử vào hàm. | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 13.3** | Khai báo và duyệt **Mảng 2 chiều hình chữ nhật (`int[,]`)** bằng `GetLength(0)`/`GetLength(1)` và phân biệt với **Mảng răng cưa (`int[][]` - Jagged Array)**; vận dụng từ khóa `params` cho hàm nhận số lượng đối số tùy biến. | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 13.4** | Cài đặt từ đầu các thuật toán kinh điển trên mảng bằng hàm `static`: **Tìm Min/Max/Tổng/TB**, **Tìm kiếm Tuyến tính (Linear Search)**, **Tìm kiếm Nhị phân (Binary Search)**, **Sắp xếp Chọn / Nổi bọt (Selection / Bubble Sort)** và biết dùng lớp tiện ích `Array.Sort()`, `Array.Reverse()`. | Level 3 & 4 (Apply/Analyze) | CLO4, CLO5, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): MẢNG 1 CHIỀU, BỘ NHỚ HEAP, FOREACH & TRUYỀN MẢNG VÀO HÀM
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Bài toán lưu điểm 60 sinh viên -> Bất lực của biến đơn -> Giới thiệu Mảng!
05' - 20' (15p): Khái niệm Mảng (Fig. 8.1): Cú pháp `int[] a = new int[N];`, Array Initializer (Fig. 8.3),
                 giá trị mặc định (0, false, null) & Sơ đồ Stack trỏ Heap. Bẫy `IndexOutOfRangeException`!
20' - 35' (15p): Duyệt mảng: `for (i = 0; i < a.Length; i++)` vs `foreach (int x in a)` (Fig. 8.6 - Read-only!).
                 Truyền Cả Mảng vs Truyền 1 Phần Tử vào Hàm `static` (Fig. 8.13) & Từ khóa `params` (Fig. 8.23).
35' - 45' (10p): [CHECKPOINT 1] Dự đoán kết quả khi sửa phần tử vs gán mảng trong hàm con + Đếm tần suất (Fig. 8.9).
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): THUẬT TOÁN TÌM KIẾM & SẮP XẾP KINH ĐIỂN TRÊN MẢNG (CH. 18)
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): Nhóm thuật toán Cơ bản: Nhập mảng an toàn, Tìm Min/Max & Vị trí đầu/cuối, Tính tổng/TB, Đảo ngược mảng.
60' - 75' (15p): Thuật toán Tìm kiếm: Tuyến tính Linear Search O(n) (Fig. 18.2) vs Nhị phân Binary Search O(log n)
                 trên mảng đã sắp xếp (Fig. 18.3). Trace tay chia đôi mảng!
75' - 90' (15p): Thuật toán Sắp xếp: Bubble Sort / Selection Sort (Fig. 18.4 - 2 vòng lặp lồng + Swap),
                 phân tích chi phí O(n^2) (Fig. 18.7) & Giới thiệu `Array.Sort()`, `Array.IndexOf()` (Fig. 21.3).
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): MẢNG 2 CHIỀU (MATRIX & JAGGED) & MINI-LAB PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Mảng 2 chiều Rectangular `int[,]` (Fig. 8.17) vs Jagged Array `int[][]` (Fig. 8.18, 8.19).
                  Cách lấy số dòng `a.GetLength(0)`, số cột `a.GetLength(1)` và bài toán Bảng điểm lớp học (Fig. 8.20).
105' - 125' (20p): [MINI-LAB TẠI LỚP] Viết chương trình **Quản lý Bảng Điểm 1D** bằng hàm `static`:
                   Nhập N điểm -> In biểu đồ cột tần suất (`Fig. 8.7`) -> Sắp xếp giảm dần -> Tìm kiếm điểm.
125' - 135' (10p): Tổng kết 4 bẫy lỗi kinh điển về Mảng, chốt 4 CLOs & Giao BTVN chuẩn đề thi CLO4.
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig8_01_array_diagram.png` | Ch. 8, PDF p.342 | Fig. 8.1: A 12-element array (`c[0] .. c[11]`) | Sơ đồ trực quan chỉ số `0..Length-1` và giá trị phần tử |
| `fig8_06_foreach.png` | Ch. 8, PDF p.349 | Fig. 8.6: Using `foreach` statement to total integers | Minh họa cú pháp duyệt không cần biến chỉ số |
| `fig8_07_barchart.png` | Ch. 8, PDF p.350 | Fig. 8.7: Bar chart displaying app | Ví dụ thú vị vẽ biểu đồ phân bố điểm số bằng mảng & vòng lặp |
| `fig8_09_poll_analysis.png` | Ch. 8, PDF p.354 | Fig. 8.9: Poll analysis app (`frequency` array) | Kỹ thuật dùng phần tử mảng làm bộ đếm tần suất (Histogram) |
| `fig8_13_pass_array.png` | Ch. 8, PDF p.363 | Fig. 8.13: Passing arrays & individual array elements to methods | Đối chiếu trực tiếp `ModifyArray(array)` vs `ModifyElement(array[3])` |
| `fig8_17_18_2d_jagged.png` | Ch. 8, PDF p.370–372 | Fig. 8.17 (`Rectangular`) & Fig. 8.18 (`Jagged`) | So sánh cấu trúc ma trận chữ nhật đều vs mảng lởm chởm |
| `fig18_03_binary_search.png` | Ch. 18, PDF p.790 | Fig. 18.3: Binary search algorithm | Minh họa tìm kiếm nhị phân chia đôi phạm vi `low`, `middle`, `high` |
| `fig18_07_bigo.png` | Ch. 18, PDF p.807 | Fig. 18.7: Searching & sorting algorithms with Big O | Bảng trực quan hóa tốc độ $O(\log n)$ vs $O(n)$ vs $O(n^2)$ |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (40 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): MẢNG 1 CHIỀU, `FOREACH` & TRUYỀN MẢNG VÀO HÀM (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 13: Chương 5 — Cấu trúc Dữ liệu Mảng (Array) & Thuật toán trên Mảng (`135 phút`)
- **Slide 02:** [Động lực] Tại sao 50 biến `score1..score50` là thảm họa? $\to$ Cấu trúc Dữ liệu Mảng!
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 13.1 – 13.4) & Lộ trình 3 Tiết (135')
- **Slide 04:** [Bản chất Mảng] Mảng là gì? Vùng nhớ liên tiếp, cùng kiểu, kích thước cố định (`Fig. 8.1`)
- **Slide 05:** [Cú pháp] Khai báo, Cấp phát (`new int[5]`), Khởi tạo nhanh (`{10, 20, 30}`) & Sơ đồ Stack–Heap
- **Slide 06:** [Chỉ số & Biên] Quy tắc chỉ số bắt đầu từ `0` đến `Length - 1` & Lỗi kinh điển `IndexOutOfRangeException`
- **Slide 07:** [Duyệt mảng 1] Vòng lặp `for (int i = 0; i < arr.Length; i++)` *(Đáp án Ngân hàng CLO4 #4)*
- **Slide 08:** [Duyệt mảng 2] Vòng lặp `foreach (var item in arr)` (`Fig. 8.6`): Ưu điểm & Hạn chế (Read-only!)
- **Slide 09:** [Thủ thuật hay] Dùng mảng làm bộ đếm tần suất (`frequency[rating]++` - `Fig. 8.9`) & Vẽ biểu đồ sao (`Fig. 8.7`)
- **Slide 10:** [Truyền mảng 1] Truyền Cả Mảng vào Hàm `static`: Thay đổi phần tử TRỰC TIẾP trên Heap (`Fig. 8.13`)
- **Slide 11:** [Truyền mảng 2] Truyền Một Phần Tử `arr[3]` vào Hàm: Chỉ truyền bản sao (Pass-by-Value)!
- **Slide 12:** [Tham số `params`] Viết hàm nhận số lượng đối số linh hoạt: `static double Average(params double[] numbers)` (`Fig. 8.23`)
- **Slide 13:** [Bẫy `ref` mảng] Khác biệt giữa sửa phần tử bên trong mảng vs `new` lại cả biến mảng (`Fig. 8.25`)
- **Slide 14:** [CHECKPOINT 1] Đoán Output của `ModifyArray` vs `ModifyElement` + Phát hiện lỗi vượt chỉ số `<= Length`

### PHẦN 2 (`P2`): THUẬT TOÁN TÌM KIẾM & SẮP XẾP KINH ĐIỂN TRÊN MẢNG (Slides 15 – 28)
- **Slide 15:** [Mở Tiết 2] Các thao tác chuẩn trên Mảng 1D: Tìm Min/Max, Tính Tổng/TB, Đảo ngược mảng
- **Slide 16:** [Tìm kiếm 1] Tìm kiếm Tuyến tính (Linear Search): Ý tưởng, Mã nguồn hàm `LinearSearch(int[] a, int key)`
- **Slide 17:** [Tìm kiếm 2] Tìm kiếm Nhị phân (Binary Search): Điều kiện tiên quyết (*Mảng phải đã sắp xếp!*)
- **Slide 18:** [Trace Binary] Mô phỏng từng bước con trỏ `low`, `mid`, `high` (`Fig. 18.3`) — Tìm trong 1 triệu phần tử chỉ mất 20 bước!
- **Slide 19:** [Sắp xếp 1] Ý tưởng Hoán vị & Thuật toán **Selection Sort (Sắp xếp Chọn)** (`Fig. 18.4`)
- **Slide 20:** [Trace Selection] Minh họa từng lượt chọn phần tử nhỏ nhất đưa lên đầu mảng
- **Slide 21:** [Sắp xếp 2] Thuật toán **Bubble Sort (Sắp xếp Nổi bọt)** / **Insertion Sort** (`Fig. 18.5`)
- **Slide 22:** [Hiệu năng Big-O] So sánh trực quan $O(1)$, $O(\log n)$, $O(n)$, $O(n^2)$ (`Fig. 18.7, 18.8`)
- **Slide 23:** [Thư viện .NET] Lớp `System.Array`: `Array.Sort()`, `Array.Reverse()`, `Array.BinarySearch()`, `Array.Copy()` (`Fig. 21.3`)
- **Slide 24:** [Kỹ thuật Mở rộng] Tìm phần tử lớn thứ 2, Chèn/Xóa phần tử trong mảng tĩnh (dịch chuyển chỉ số)
- **Slide 25:** [Code Walkthrough] Hàm Generic `static void PrintArray<T>(T[] arr)` kết hợp kiến thức Buổi 07!
- **Slide 26:** [So sánh] Tự viết thuật toán Sắp xếp để hiểu tư duy vs Gọi `Array.Sort()` trong dự án thật
- **Slide 27:** [Bẫy thuật toán] Lỗi tràn chỉ số `j + 1` trong Bubble Sort & quên điều kiện `sorted` trước Binary Search
- **Slide 28:** [CHECKPOINT 2] Trace 2 lượt đầu của Selection Sort & Tìm giá trị `mid` ở bước 2 Binary Search

### PHẦN 3 (`P3`): MẢNG 2 CHIỀU (MA TRẬN & JAGGED) & MINI-LAB PHÒNG MÁY (Slides 29 – 40)
- **Slide 29:** [Mở Tiết 3] Khi dữ liệu có cấu trúc Bảng (Hàng & Cột): Giới thiệu Mảng 2 Chiều
- **Slide 30:** [Mảng Chữ nhật] Khai báo `int[,] matrix = new int[3, 4];` (`Fig. 8.17`): Dấu phẩy `,` phân tách chiều
- **Slide 31:** [Duyệt Ma trận] Lấy kích thước bằng `GetLength(0)` (Số dòng) & `GetLength(1)` (Số cột) — Phân biệt với `.Length`!
- **Slide 32:** [Mảng Răng cưa] Jagged Array `int[][]` (`Fig. 8.18`): Mảng của các mảng, mỗi hàng dài ngắn khác nhau
- **Slide 33:** [So sánh 2D] Bảng đối chiếu Rectangular `[,]` vs Jagged `[][]`
- **Slide 34:** [Case Study 2D] Bài toán **Quản lý Bảng Điểm Môn Học** (Hàng = Sinh viên, Cột = Đầu điểm - phóng tác thủ tục từ `Fig. 8.20`)
- **Slide 35:** [4 Bẫy Mảng] Vượt biên `<= Length`, quên `new` hàng con trong Jagged Array (`NullReferenceException`), sửa biến `foreach`, gán mảng `b = a` trỏ chung vùng nhớ!
- **Slide 36:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: **Hệ thống Phân tích Dãy Điểm & Bảng Ma trận Điểm Sinh viên**
- **Slide 37:** [Test Cases] Bảng dữ liệu kiểm thử cho mảng 1D (Tìm Max, Sort giảm dần, Tìm kiếm) & Ma trận 2D (TB mỗi SV)
- **Slide 38:** [Lời giải mẫu] Hiển thị các hàm `static`: `SelectionSortDesc()`, `BinarySearch()`, `PrintMatrixRowAverages()`
- **Slide 39:** [Bài tập về nhà] 3 Bài tập tự luyện chuẩn Đề thi CLO4 + CLO6
- **Slide 40:** [Tổng kết] Checklist 4 CLOs Buổi 13 & Cầu nối sang Buổi 14 (*Xử lý Chuỗi `string`, `StringBuilder` & Ngoại lệ `try-catch`*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA & CASE STUDIES CHUẨN MỰC (C# .NET 8 PROCEDURAL)

### Case Study: Mảng 1D, Selection Sort, Binary Search & Ma trận 2D Điểm Sinh viên (`ArrayAlgorithmsDemo.cs`)
```csharp
using System;

class ArrayAlgorithmsDemo
{
    // 1. Sắp xếp Chọn tăng dần (Selection Sort - O(n^2))
    static void SelectionSort(int[] arr)
    {
        for (int i = 0; i < arr.Length - 1; i++)
        {
            int minIdx = i;
            for (int j = i + 1; j < arr.Length; j++)
            {
                if (arr[j] < arr[minIdx]) minIdx = j;
            }
            if (minIdx != i)
            {
                int temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
            }
        }
    }

    // 2. Tìm kiếm Nhị phân trên mảng ĐÃ SẮP XẾP TĂNG DẦN (Binary Search - O(log n))
    static int BinarySearch(int[] sortedArr, int key)
    {
        int low = 0, high = sortedArr.Length - 1;
        while (low <= high)
        {
            int mid = low + (high - low) / 2; // Tránh tràn số so với (low + high) / 2!
            if (sortedArr[mid] == key) return mid;
            if (key < sortedArr[mid]) high = mid - 1;
            else low = mid + 1;
        }
        return -1; // Không tìm thấy
    }

    // 3. Mảng 2 chiều Rectangular: Tính điểm TB từng sinh viên
    static void AnalyzeGradeMatrix(double[,] grades)
    {
        int students = grades.GetLength(0);
        int exams = grades.GetLength(1);

        Console.WriteLine("\n--- BẢNG ĐIỂM MA TRẬN SINH VIÊN ---");
        for (int r = 0; r < students; r++)
        {
            double rowSum = 0;
            Console.Write($"SV #{r + 1}: ");
            for (int c = 0; c < exams; c++)
            {
                Console.Write($"{grades[r, c],6:F1}");
                rowSum += grades[r, c];
            }
            Console.WriteLine($"  |  TB = {(rowSum / exams):F2}");
        }
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        int[] scores = { 75, 92, 48, 85, 64, 92, 55 };
        SelectionSort(scores);
        Console.WriteLine("Mảng sau SelectionSort: " + string.Join(", ", scores));

        int foundIdx = BinarySearch(scores, 85);
        Console.WriteLine($"Tìm 85 bằng BinarySearch -> Vị trí index = {foundIdx}");

        double[,] classGrades = {
            { 8.5, 9.0, 7.5 },
            { 6.0, 7.0, 6.5 },
            { 9.5, 9.0, 10.0 }
        };
        AnalyzeGradeMatrix(classGrades);
    }
}
```

---

## VII. CÂU HỎI ĐÁNH GIÁ & BÀI TẬP (3 CẤP ĐỘ)

1. **Câu hỏi Đề cương (CLO4 #4):** Trình bày cách khai báo, khởi tạo và duyệt toàn bộ phần tử của mảng một chiều bằng `for` và `foreach`; phân biệt khi nào không thể dùng `foreach`.
2. **Bài thực hành tương tự tại lớp:** Nhập mảng $N$ số nguyên $\to$ Viết các hàm: `CountOccurrences(int[] a, int x)`, `ReverseInPlace(int[] a)`, và hàm tính tổng đường chéo chính/phụ cho ma trận vuông $n \times n$.
3. **Bài tập về nhà:**
   - Bài 1: Loại bỏ các phần tử trùng lặp trong mảng 1 chiều (`RemoveDuplicates`) và trả về mảng mới có độ dài chuẩn.
   - Bài 2: Cộng và Nhân 2 ma trận số nguyên $A$ và $B$ (kiểm tra điều kiện kích thước hợp lệ).
   - Bài 3 *(Deitel 8.17 - Rolling Two Dice)*: Mô phỏng tung 2 xúc xắc 36,000 lần, lưu tần suất tổng $2..12$ vào mảng `int[] freq = new int[13]` và in bảng so sánh tỷ lệ thực nghiệm vs lý thuyết!
