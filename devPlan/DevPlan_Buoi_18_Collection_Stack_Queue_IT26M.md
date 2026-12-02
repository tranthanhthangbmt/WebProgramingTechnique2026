# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 18
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 7 (ĐỀ CƯƠNG — BÀI 14): CẤU TRÚC DỮ LIỆU COLLECTION (PHẦN 2)
#### NGĂN XẾP (`STACK` / `STACK<T>` — LIFO) VÀ HÀNG ĐỢI (`QUEUE` / `QUEUE<T>` — FIFO) + THUẬT TOÁN ỨNG DỤNG

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp mô phỏng trực quan cấu trúc LIFO/FIFO & thực hành giải thuật)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 14** — Chương 7 (*Một số cấu trúc dữ liệu cơ bản - Collection*: `7.4 Stack`, `7.5 Queue`) — Đánh giá **CLO4, CLO5**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 19 — Custom Linked Data Structures:** Mục `19.5 Stacks` & `19.6 Queues` (khái niệm LIFO, FIFO và ứng dụng trong trình biên dịch/CPU/hệ điều hành, tr. 828–835)
  - **Chapter 21.2 — `System.Collections` & `System.Collections.Generic`:** `Fig. 21.2` (`Stack`/`Stack<T>`, `Queue`/`Queue<T>`, tr. 885–887)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_18_Collection_Stack_Queue_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG TIẾP CẬN

### 1. Tại sao cần `Stack` và `Queue` khi đã có `List<T>`?
- Với `List<T>`, lập trình viên có thể chèn/xóa bừa bãi tại mọi vị trí bất kỳ `Insert(3, x)`. Trong nhiều bài toán thực tế (nút Back trên trình duyệt, Undo trong Word, kiểm tra dấu ngoặc code, hàng chờ in ấn, hàng chờ bệnh viện), ta cần **CẤU TRÚC DỮ LIỆU CÓ KỶ LUẬT (Restricted Access Collections)** để ngăn sai sót logic!
- Kết nối trực tiếp lại kiến thức **Method-Call Stack (Ngăn xếp lời gọi hàm)** đã học ở **Buổi 06** để sinh viên thấy ngay: hóa ra chính RAM của C# đang dùng `Stack` để gọi hàm!

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 18 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 18.1** | Giải thích nguyên lý **LIFO (Last-In, First-Out)** của Ngăn xếp **`Stack` / `Stack<T>`** và vận dụng thành thạo 4 thao tác cốt lõi: `Push()`, `Pop()`, `Peek()`, `Count`/`TryPop()`. | Level 2 & 3 (Understand/Apply) | CLO4 |
| **CLO 18.2** | Giải thích nguyên lý **FIFO (First-In, First-Out)** của Hàng đợi **`Queue` / `Queue<T>`** và vận dụng thành thạo 4 thao tác cốt lõi: `Enqueue()`, `Dequeue()`, `Peek()`, `Count`/`TryDequeue()`. | Level 2 & 3 (Understand/Apply) | CLO4 |
| **CLO 18.3** | Phân tích, so sánh và lựa chọn chuẩn xác giữa `List<T>`, `Dictionary<K,V>`, `Stack<T>` và `Queue<T>` phù hợp với từng bài toán hệ thống thực tế. | Level 4 (Analyze) | CLO4, CLO6 |
| **CLO 18.4** | Cài đặt thành công các thuật toán kinh điển ứng dụng Stack & Queue: **Kiểm tra cặp dấu ngoặc hợp lệ**, **Đảo ngược chuỗi / Chuyển hệ nhị phân**, **Mô phỏng Undo/Redo**, và **Hàng đợi Phục vụ Khách hàng**. | Level 3 & 4 (Apply/Analyze) | CLO4, CLO5, CLO6 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): NGĂN XẾP STACK / STACK<T> (LIFO) & CÁC THUẬT TOÁN ỨNG DỤNG (MỤC 7.4)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Chồng đĩa nhà hàng, nút Back trình duyệt, phím Ctrl+Z (Undo) -> Nguyên lý LIFO!
05' - 20' (15p): 7.4 Khái niệm `Stack` (System.Collections) & `Stack<T>` (Generic - Fig. 21.2).
                 Phân tích chi tiết: `Push(item)`, `Pop()` (Lấy VÀ Xóa), `Peek()` (Chỉ nhìn không xóa), `Clear()`.
                 Bẫy `InvalidOperationException: Stack empty` & Phương thức an toàn `TryPop(out T)` / `TryPeek`.
20' - 35' (15p): Case Study kinh điển: **Thuật toán Kiểm tra Dấu Ngoặc Hợp Lệ** trong trình biên dịch Visual Studio
                 (`"((a+b)*[c-d])"` -> Hợp lệ vs `"([)]"` -> Sai!) bằng `Stack<char>`.
35' - 45' (10p): [CHECKPOINT 1] Mô phỏng Stack đổi số thập phân 25 sang nhị phân & Trace trạng thái `Push`/`Pop`.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): HÀNG ĐỢI QUEUE / QUEUE<T> (FIFO) & BÀI TOÁN MÔ PHỎNG (MỤC 7.5)
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): 7.5 Khái niệm `Queue` & `Queue<T>` (FIFO - First-In, First-Out - Mục 19.6 & Fig. 21.2).
                 Phân tích chi tiết: `Enqueue(item)` (Vào cuối hàng), `Dequeue()` (Lấy đầu hàng & Xóa),
                 `Peek()` & Kiểm tra `Count > 0` / `TryDequeue(out T)` chống lỗi rỗng.
60' - 75' (15p): Case Study Thực tế: **Hệ thống Bốc số Thứ tự Quầy Giao dịch Ngân hàng / Hàng đợi Máy in**
                 (Có hỗ trợ 2 hàng: `vipQueue` ưu tiên trước `normalQueue`!).
75' - 90' (15p): [BẢNG ĐỐI CHIẾU TỔNG HỢP CHƯƠNG 7] Ma trận chọn nhanh giữa `Array`, `List<T>`,
                 `Dictionary<K,V>`, `Stack<T>`, `Queue<T>` cho bài thi CLO4.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): MINI-LAB PHÒNG MÁY — XÂY DỰNG TÍNH NĂNG UNDO/REDO & CALL CENTER QUEUE
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study Tích hợp: Thiết kế bộ soạn thảo văn bản mini hỗ trợ **Gõ dòng mới (`Push`),
                  Hoàn tác Ctrl+Z (`undoStack.Pop() -> redoStack.Push()`) & Làm lại Ctrl+Y**!
105' - 125' (20p): [MINI-LAB TẠI LỚP] Lập trình Menu điều phối:
                   - Chế độ 1: Kiểm tra biểu thức ngoặc & Chuỗi đối xứng Palindrome (kết hợp Stack + Queue!).
                   - Chế độ 2: Quầy Tiếp nhận Yêu cầu Hỗ trợ Kỹ thuật IT (`Queue<string>`).
125' - 135' (10p): Chấm nhanh bài lab, Chốt 4 CLOs & Dặn dò Buổi 19 (*Thực hành Lab 04 Đồ án File + Collection*).
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig21_02_stack_queue.png` | Ch. 21, PDF p.886–887 | Fig. 21.2: `Stack<T>`, `Queue<T>` vs `Stack`, `Queue` | Đối chiếu vị trí của Stack và Queue trong cây Collection .NET |
| *Sơ đồ TikZ Stack LIFO* | Phỏng theo Ch. 19.5 | Hình trụ đứng mô tả các phần tử đẩy lên (`Push`) và bật ra từ đỉnh (`Pop`/`Peek`) | Trực quan hóa nguyên lý Vào sau – Ra trước (LIFO) |
| *Sơ đồ TikZ Queue FIFO* | Phỏng theo Ch. 19.6 | Đường ống ngang mô tả lối vào `Rear` (`Enqueue`) và lối ra `Front` (`Dequeue`) | Trực quan hóa nguyên lý Vào trước – Ra trước (FIFO) |
| *Sơ đồ Trace Dấu ngoặc* | Tự thiết kế | Trace từng bước đẩy `(`, `[` vào Stack và đối chiếu khi gặp `]`, `)` | Giúp 100% sinh viên hiểu thuật toán phỏng vấn kinh điển này |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (36 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): NGĂN XẾP `STACK` / `STACK<T>` (LIFO) & THUẬT TOÁN KINH ĐIỂN (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 18: Chương 7 — Collection Phần 2: Ngăn xếp (`Stack`) & Hàng đợi (`Queue`) (`135 phút`)
- **Slide 02:** [Động lực] Tại sao `List<T>` quá tự do đôi khi lại nguy hiểm? $\to$ Cấu trúc có kỷ luật truy cập!
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 18.1 – 18.4) & Tiến trình 3 Tiết (135')
- **Slide 04:** [Ngăn xếp 7.4] Định nghĩa `Stack` (LIFO — Last-In, First-Out) & Liên hệ với Method-Call Stack (Buổi 06)
- **Slide 05:** [Cú pháp] `Stack` (Non-Generic) vs `Stack<T>` (Generic) & 4 lệnh chính: `Push`, `Pop`, `Peek`, `Count`
- **Slide 06:** [Phân biệt] Sự khác nhau sống còn giữa **`Pop()`** (lấy và rút khỏi đỉnh) vs **`Peek()`** (chỉ ngó xem đỉnh)
- **Slide 07:** [An toàn ngoại lệ] Lỗi `InvalidOperationException` khi `Pop()` trên Stack rỗng & Giải pháp `TryPop(out T)` (.NET Core/.NET 8)
- **Slide 08:** [Ứng dụng 1] Đảo ngược chuỗi & Chuyển đổi số Thập phân sang Nhị phân bằng `Stack<int>`
- **Slide 09:** [Ứng dụng 2 - Kinh điển] **Kiểm tra Dấu ngoặc Hợp lệ `()`, `[]`, `{}`** trong mã nguồn C#
- **Slide 10:** [Trace Thuật toán] Mô phỏng từng bước ký tự trên chuỗi `"{[()]}"` và chuỗi lỗi `"([)]"`
- **Slide 11:** [Code Thuật toán] Mã nguồn hàm `static bool IsValidBrackets(string expr)` (15 dòng chuẩn mực)
- **Slide 12:** [Ứng dụng 3] Thiết kế bộ **Undo / Redo** bằng 2 ngăn xếp `undoStack` & `redoStack`
- **Slide 13:** [Lưu ý Duyệt Stack] Dùng `foreach` trên `Stack` duyệt theo thứ tự từ ĐỈNH xuống ĐÁY (không làm mất phần tử!)
- **Slide 14:** [CHECKPOINT 1] Thực hiện chuỗi lệnh `Push(10), Push(20), Peek(), Pop(), Push(30)` $\to$ Đỉnh là gì?

### PHẦN 2 (`P2`): HÀNG ĐỢI `QUEUE` / `QUEUE<T>` (FIFO) & SO SÁNH BỘ 5 COLLECTION (Slides 15 – 26)
- **Slide 15:** [Mở Tiết 2] Xếp hàng mua vé, hàng đợi máy in, hàng đợi tác vụ $\to$ Nguyên lý **FIFO (First-In, First-Out)**
- **Slide 16:** [Hàng đợi 7.5] Sơ đồ đường ống Front $\leftarrow$ `[ ... ]` $\leftarrow$ Rear: `Enqueue()` vào đuôi, `Dequeue()` lấy ở đầu
- **Slide 17:** [Cú pháp `Queue<T>`] `Enqueue`, `Dequeue`, `Peek`, `Contains`, `TryDequeue(out T)`, `Clear`
- **Slide 18:** [Trace Hàng đợi] Thực hiện chuỗi lệnh `Enqueue`, `Dequeue`, `Peek` & Tránh lỗi rỗng khi `Count == 0`
- **Slide 19:** [Case Study 1] **Quầy Giao dịch Khách hàng Có Hàng Ưu tiên (VIP Queue + Normal Queue)**
- **Slide 20:** [Case Study 2] Kiểm tra **Chuỗi Đối xứng (Palindrome)** bằng cách phối hợp `Stack` (LIFO) + `Queue` (FIFO)!
- **Slide 21:** [Thú vị C#] Vì sao đặt cùng chuỗi vào cả `Stack` và `Queue` rồi rút ra từng cặp bằng nhau $\Rightarrow$ Chuỗi đối xứng?
- **Slide 22:** [Mở rộng .NET 6–8] Giới thiệu nhanh `PriorityQueue<TElement, TPriority>` (Hàng đợi ưu tiên) trong .NET hiện đại
- **Slide 23:** [CHỐT CHƯƠNG 7 - CLO4] **Bảng So Sánh Toàn Diện 5 Cấu Trúc Dữ Liệu:** `Array` vs `List<T>` vs `Dictionary<K,V>` vs `Stack<T>` vs `Queue<T>`
- **Slide 24:** [Bài tập Chọn cấu trúc] 6 tình huống thực tế $\to$ Sinh viên chọn đúng Collection tối ưu nhất
- **Slide 25:** [Bẫy Stack & Queue] Quên kiểm tra `Count > 0` trước khi `Pop`/`Dequeue`; Dùng chỉ số `stack[0]` (Stack/Queue KHÔNG có Indexer!)
- **Slide 26:** [CHECKPOINT 2] Trace Queue kết hợp Stack & So sánh sự khác biệt giữa `Pop()` và `Dequeue()`

### PHẦN 3 (`P3`): MINI-LAB PHÒNG MÁY & THỰC HÀNH TỔNG HỢP (Slides 27 – 36)
- **Slide 27:** [Mở Tiết 3] Demo trực tiếp **Trình Soạn Thảo Mini Có Undo/Redo** (25 dòng C# cực gọn)
- **Slide 28:** [MINI-LAB TẠI LỚP] Đề bài 25 phút: **Trung tâm Điều phối Cấp cứu / Hỗ trợ Kỹ thuật & Kiểm tra Biểu thức**
- **Slide 29:** [Nhiệm vụ Lab 1] Viết hàm `IsValidBrackets(string code)` hỗ trợ 3 cặp ngoặc `()`, `[]`, `{}`
- **Slide 30:** [Nhiệm vụ Lab 2] Viết hệ thống **Bốc số Quầy Bệnh Viện** có 2 hàng đợi `vipQueue` và `regularQueue`: Luôn gọi VIP hết mới gọi Thường!
- **Slide 31:** [Test Cases] Kiểm thử biểu thức `""`, `"((("`, `"{a+[b*(c-d)]}"` và thứ tự gọi bệnh nhân
- **Slide 32:** [Lời giải mẫu 1] Mã nguồn chuẩn `IsValidBrackets` & `IsPalindromeWithStackQueue`
- **Slide 33:** [Lời giải mẫu 2] Mã nguồn chuẩn vòng lặp Menu Điều phối Bệnh nhân `Queue<string>`
- **Slide 34:** [Gợi ý Mở rộng] Làm sao lưu lại lịch sử Bệnh nhân đã khám xong ra file `.txt`? (Kết nối Buổi 16 + Buổi 19!)
- **Slide 35:** [Bài tập về nhà] 3 Bài tập tự luyện chuẩn Đề thi CLO4 (Bao gồm Đánh giá biểu thức Hậu tố RPN bằng Stack!)
- **Slide 36:** [Tổng kết] Checklist 4 CLOs Buổi 18 & Cầu nối sang Buổi 19 (*Lab 04 Tổng hợp Đồ án Doanh nghiệp & Bước chuyển tiếp OOP*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA CHUẨN MỰC (`StackQueueMastery.cs`)

```csharp
using System;
using System.Collections.Generic;

class StackQueueMastery
{
    // 1. Ứng dụng Stack<T>: Kiểm tra cặp dấu ngoặc hợp lệ trong biểu thức code
    static bool IsValidBrackets(string expr)
    {
        Stack<char> stack = new Stack<char>();
        foreach (char ch in expr)
        {
            if (ch == '(' || ch == '[' || ch == '{')
            {
                stack.Push(ch);
            }
            else if (ch == ')' || ch == ']' || ch == '}')
            {
                if (stack.Count == 0) return false; // Thừa dấu đóng!
                char top = stack.Pop();
                if ((ch == ')' && top != '(') ||
                    (ch == ']' && top != '[') ||
                    (ch == '}' && top != '{'))
                {
                    return false; // Đóng mở không khớp loại!
                }
            }
        }
        return stack.Count == 0; // Hợp lệ khi không còn dấu mở nào bị bỏ quên
    }

    // 2. Kết hợp Stack + Queue kiểm tra Chuỗi đối xứng (Palindrome)
    static bool IsPalindrome(string text)
    {
        Stack<char> lifo = new Stack<char>();
        Queue<char> fifo = new Queue<char>();

        foreach (char c in text.ToLower())
        {
            if (char.IsLetterOrDigit(c))
            {
                lifo.Push(c);
                fifo.Enqueue(c);
            }
        }

        while (lifo.Count > 0)
        {
            if (lifo.Pop() != fifo.Dequeue()) return false;
        }
        return true;
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        Console.WriteLine($"'([{{}}])' hợp lệ? {IsValidBrackets("([{}])")}"); // True
        Console.WriteLine($"'([)]' hợp lệ?   {IsValidBrackets("([)]")}");   // False
        Console.WriteLine($"'Madam' đối xứng? {IsPalindrome("Madam")}");     // True
    }
}
```

---

## VII. BÀI TẬP VỀ NHÀ (HOMEWORK PROJECTS)
1. **Bài tập 1 (Undo/Redo):** Xây dựng trình quản lý Lịch sử Trình duyệt Web (`VisitUrl(url)`, `Back()`, `Forward()`, `PrintCurrent()`) dùng 2 `Stack<string>`.
2. **Bài tập 2 (Tính biểu thức Hậu tố RPN):** Dùng `Stack<double>` tính giá trị biểu thức Ký pháp Ba Lan Ngược như `"3 4 + 2 *"` ($\to (3+4) \times 2 = 14$).
3. **Bài tập 3 (Quầy Vé Hàng Đợi):** Mô phỏng hệ thống **Quầy Vé Sân Vận Động** bằng `Queue<string>`, bổ sung chức năng xem trước 3 người sắp được phục vụ mà không xóa khỏi hàng (`foreach` trên Queue).
