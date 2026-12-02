# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 17
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### CHƯƠNG 7 (ĐỀ CƯƠNG — BÀI 13): CẤU TRÚC DỮ LIỆU COLLECTION (PHẦN 1)
#### TỔNG QUAN COLLECTION, `ARRAYLIST`, `HASHTABLE` (THEO ĐỀ CƯƠNG) & NÂNG CẤP GENERIC `LIST<T>`, `DICTIONARY<K, V>`

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút, tích hợp lý thuyết cấu trúc dữ liệu, thí nghiệm Boxing/Unboxing & thực hành)
- **Căn cứ Đề cương (`CNTT.2026.27`):** **Bài 13** — Chương 7 (*Một số cấu trúc dữ liệu cơ bản - Collection*: `7.1 Tổng quan về Collection`, `7.2 ArrayList`, `7.3 HashTable`) — Đánh giá **CLO4, CLO5**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):**
  - **Chapter 9 — Introduction to LINQ and the List Collection:** Mục `9.4 Introduction to Collections & List<T>` (`Fig. 9.5, 9.6`, tr. 421–426)
  - **Chapter 21 — Generic Collections:** Mục `21.1–21.2 Collections Overview` (`System.Collections` legacy `ArrayList`, `Hashtable` vs `System.Collections.Generic` `List<T>`, `Dictionary<K, V>`, `Fig. 21.1, 21.2`, tr. 883–887) & `21.4 Dictionary & Word Counter` (`Fig. 21.4`, tr. 890–896)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_17_Collection_ArrayList_Hashtable_List_Dict_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG KỸ THUẬT HIỆN ĐẠI

### 1. Giải quyết khéo léo sự giao thoa giữa Đề cương Truyền thống và Chuẩn Công nghiệp .NET 8
- **Đề cương UDA (Mục 7.2 & 7.3)** ghi rõ sinh viên phải hiểu và vận dụng được **`ArrayList`** và **`Hashtable`**.
- **Textbook Deitel (Ch. 21, trang 883–886)** cảnh báo rất rõ: `ArrayList` và `Hashtable` thuộc namespace `System.Collections` (di sản từ C# 1.0 trước năm 2005) lưu mọi phần tử dưới dạng `object`, gây ra **2 điểm yếu chí mạng**: (1) Tốn chi phí **Boxing/Unboxing** cho kiểu giá trị (`int`, `double`) và (2) Mất an toàn kiểu lúc biên dịch (có thể văng `InvalidCastException` lúc chạy!). Giải pháp hiện đại thay thế trực tiếp là **`List<T>`** và **`Dictionary<TKey, TValue>`** trong `System.Collections.Generic`.
- **Chiến lược giảng dạy 2 tầng ("Hiểu Di sản — Làm chủ Hiện đại"):** Dạy đầy đủ cơ chế và cách dùng `ArrayList` + `Hashtable` (đạt 100% chuẩn kiểm tra/thi của Đề cương), đồng thời cho sinh viên tự chạy demo lỗi `InvalidCastException` của `ArrayList` để chuyển giao sang **`List<T>`** & **`Dictionary<K, V>`** một cách đầy thuyết phục!

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 17 | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 17.1** | Giải thích được khái niệm **Collection**, sự hạn chế của Mảng tĩnh (`Array`) và phân biệt 2 nhóm namespace: **`System.Collections`** (Non-Generic Legacy) vs **`System.Collections.Generic`** (Type-safe Modern - `Fig. 21.2`). | Level 2 (Understand) | CLO4 |
| **CLO 17.2** | Vận dụng thành thạo danh sách co giãn động **`ArrayList`** và nâng cấp lên **`List<T>`** (`Add`, `Insert`, `Remove`, `RemoveAt`, `Contains`, `Count`, `Capacity`, `Sort`) để giải quyết bài toán danh sách không biết trước số phần tử. | Level 3 (Apply) | CLO4, CLO6 |
| **CLO 17.3** | Hiểu cơ chế bảng băm **Key–Value ($O(1)$ lookup)**; sử dụng chuẩn xác **`Hashtable`** (`DictionaryEntry`) và phiên bản hiện đại **`Dictionary<TKey, TValue>`** (`Add`, `ContainsKey`, `TryGetValue`, `KeyValuePair`) cho bài toán tra cứu, đếm tần suất. | Level 3 & 4 (Apply/Analyze) | CLO4, CLO6 |
| **CLO 17.4** | Phân tích được rủi ro **Boxing/Unboxing** & lỗi ép kiểu **`InvalidCastException`** trên `ArrayList`/`Hashtable`; tránh lỗi sửa đổi Collection khi đang duyệt bằng `foreach` (`InvalidOperationException`). | Level 4 (Analyze) | CLO5 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH DẠY HỌC (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): TỔNG QUAN COLLECTION & DANH SÁCH ĐỘNG (ARRAYLIST -> LIST<T>) (MỤC 7.1 & 7.2)
--------------------------------------------------------------------------------------------------------
00' - 05' (05p): Khởi động: Nỗi đau của Mảng cố định kích thước (nhập điểm SV khi chưa biết lớp bao nhiêu người!).
05' - 15' (10p): 7.1 Tổng quan Collection (.NET Framework / .NET 8 - Fig. 21.1, 21.2): Co giãn tự động,
                 phân hệ Non-Generic (`System.Collections`) vs Generic (`System.Collections.Generic`).
15' - 30' (15p): 7.2 Thực hành `ArrayList`: `Add()`, `Insert()`, `Remove()`, `Count` vs `Capacity` (nhân đôi!).
                 Thí nghiệm lỗi `InvalidCastException` khi trộn `int` và `"abc"` vào chung 1 `ArrayList`.
30' - 45' (15p): Nâng cấp chuẩn vàng: **`List<T>`** (Ch. 9.4 - Fig. 9.5, 9.6): An toàn kiểu lúc biên dịch,
                 không Boxing/Unboxing & các hàm `AddRange`, `RemoveAll`, `Sort`, `Find`.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): BẢNG BĂM KEY-VALUE (HASHTABLE -> DICTIONARY<K, V>) (MỤC 7.3)
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): Tư duy Ánh xạ Khóa–Giá trị (Key–Value Mapping) & Bảng băm Hashing: Tại sao tra cứu mất O(1)
                 thay vì phải quét vòng lặp O(n) như Array/List?
60' - 75' (15p): 7.3 Cấu trúc **`Hashtable`**: `Add(key, value)`, `ContainsKey()`, duyệt bằng `DictionaryEntry`.
                 Cạm bẫy thêm trùng Key (`ArgumentException`) & truy xuất Key không tồn tại trả về `null`.
75' - 90' (15p): Nâng cấp **`Dictionary<TKey, TValue>`** (Ch. 21.4): Duyệt với `KeyValuePair<K, V>`,
                 phương thức vàng **`TryGetValue(key, out val)`** & Demo Word Counter (Fig. 21.4).
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): CASE STUDY TỪ ĐIỂN / ĐẾM TẦN SUẤT & MINI-LAB PHÒNG MÁY
--------------------------------------------------------------------------------------------------------
90' - 105' (15p): Case Study Tổng hợp: **Ứng dụng Từ điển Anh–Việt & Thống kê Tần suất Từ trong Văn bản**
                  (Giải quyết triệt để nút thắt mảng song song từ Lab 03 chỉ bằng 10 dòng `Dictionary<string, int>`!).
105' - 125' (20p): [MINI-LAB TẠI LỚP] Xây dựng chương trình **Quản lý Kho Mã Sản Phẩm (`Dictionary`) & Giỏ Hàng (`List`)**:
                   Đọc từ mảng/nhập vào, tra cứu theo mã O(1), xóa các sản phẩm hết hàng an toàn!
125' - 135' (10p): Chốt Bẫy lỗi kinh điển (*Sửa Collection khi đang chạy `foreach`!*), Review 4 CLOs & Giao BTVN.
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig9_05_06_list_t.png` | Ch. 9, PDF p.423 | Fig. 9.5 & 9.6: Methods of `List<T>` & `ListCollection` demo | Danh sách phương thức `List<T>` & minh họa tăng gấp đôi `Capacity` |
| `fig21_01_interfaces.png` | Ch. 21, PDF p.885 | Fig. 21.1: Common generic collection interfaces (`IEnumerable`, `ICollection`, `IDictionary`) | Hiểu vì sao hầu hết Collection đều dùng được vòng lặp `foreach` |
| `fig21_02_collections_table.png` | Ch. 21, PDF p.886–887 | Fig. 21.2: `.NET Framework collection classes` (Generic vs Legacy `ArrayList`/`Hashtable`) | Bảng so sánh đối chiếu trực tiếp giữa Đề cương và .NET hiện đại |
| `fig21_04_word_counter.png` | Ch. 21, PDF p.893 | Fig. 21.4: Counting word occurrences using `SortedDictionary<string, int>` | Case Study kinh điển ứng dụng cấu trúc Key–Value |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (38 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): TỔNG QUAN COLLECTION, `ARRAYLIST` & `LIST<T>` (Slides 01 – 14)
- **Slide 01:** [Bìa] Buổi 17: Chương 7 — Collection Phần 1: `ArrayList`, `Hashtable`, `List<T>` & `Dictionary` (`135 phút`)
- **Slide 02:** [Động lực] 3 Giới hạn của Mảng tĩnh (`Array`): Kích thước cố định, chèn/xóa phức tạp, thiếu công cụ tra cứu
- **Slide 03:** [Mục tiêu] 4 Chuẩn đầu ra (CLO 17.1 – 17.4) & Tiến trình 3 Tiết (135')
- **Slide 04:** [Tổng quan 7.1] Kiến trúc Collection trong .NET (`Fig. 21.1, 21.2`): `System.Collections` vs `System.Collections.Generic`
- **Slide 05:** [`ArrayList` 7.2] Khai báo, khởi tạo & các thao tác cơ bản: `Add()`, `Insert()`, `Remove()`, `RemoveAt()`, `Clear()`
- **Slide 06:** [Bên trong mảng động] Cơ chế tự nới rộng **`Count` vs `Capacity`** (`0 -> 4 -> 8 -> 16`)
- **Slide 07:** [Bẫy của `ArrayList`] Vấn đề chứa tạp nham kiểu dữ liệu (`list.Add(10); list.Add("Hi");`) $\to$ **Boxing/Unboxing** & `InvalidCastException`!
- **Slide 08:** [Giải pháp `List<T>`] Tại sao cả thế giới chuyển sang `List<T>`? (`Fig. 9.5, 9.6`): An toàn kiểu (Type-Safe), hiệu năng cao
- **Slide 09:** [Thao tác `List<T>`] `AddRange`, `IndexOf`, `Contains`, `Sort()`, `Reverse()`, `ToArray()` & Collection Initializer `{ 1, 2, 3 }`
- **Slide 10:** [So sánh] Bảng đối chiếu trực diện: `Array` vs `ArrayList` vs `List<T>`
- **Slide 11:** [Ví dụ Thực tế] Quản lý Danh sách Điểm Sinh viên bằng `List<double>` (nhập linh hoạt không giới hạn N)
- **Slide 12:** [Bẫy Collection 1] **Xóa phần tử khi đang duyệt `foreach`** $\to$ Văng `InvalidOperationException: Collection was modified!`
- **Slide 13:** [Cách xóa đúng] Duyệt ngược bằng `for (int i = list.Count - 1; i >= 0; i--)` hoặc `list.RemoveAll(...)`
- **Slide 14:** [CHECKPOINT 1] Dự đoán `Count` và `Capacity` + Sửa lỗi `InvalidCastException` & xóa trong `foreach`

### PHẦN 2 (`P2`): BẢNG BĂM `HASHTABLE` & `DICTIONARY<TKEY, TVALUE>` (Slides 15 – 27)
- **Slide 15:** [Mở Tiết 2] Bài toán Tra cứu Nhanh: Tìm Mã Sinh viên trong 1,000,000 bản ghi bằng `List` mất 1 triệu bước vs Bảng băm mất **1 bước**!
- **Slide 16:** [Bản chất Key–Value] Hàm băm (Hash Function) biến Key thành địa chỉ ô chứa (Bucket); Quy tắc **Key phải Duy nhất (Unique)**
- **Slide 17:** [`Hashtable` 7.3] Khai báo `Hashtable ht = new Hashtable();`, `Add(k, v)`, `ht[key]` & Kiểm tra `ContainsKey()`
- **Slide 18:** [Duyệt `Hashtable`] Sử dụng `foreach (DictionaryEntry entry in ht)` lấy `entry.Key` và `entry.Value`
- **Slide 19:** [Cạm bẫy `Hashtable`] Thêm trùng Key $\to$ `ArgumentException`; Đọc Key vắng mặt $\to$ Trả về `null` (chết nếu ép `(int)ht["X"]`!)
- **Slide 20:** [Nâng cấp `Dictionary<K,V>`] Khai báo chuẩn `.NET 8`: `Dictionary<string, string>` / `Dictionary<string, decimal>`
- **Slide 21:** [Thao tác `Dictionary`] `dict.Add(k, v)` vs gán an toàn `dict[k] = v;` (Cập nhật nếu đã có, Thêm nếu chưa có!)
- **Slide 22:** [Phương thức Vàng] **`dict.TryGetValue(key, out value)`** — Tra cứu nhanh 1 lần vừa an toàn không ngoại lệ!
- **Slide 23:** [Duyệt `Dictionary`] Sử dụng `foreach (KeyValuePair<K, V> kv in dict)` hoặc `dict.Keys`, `dict.Values`
- **Slide 24:** [`SortedDictionary`] Khi cần bảng băm luôn tự sắp xếp theo thứ tự khóa (`Fig. 21.4`)
- **Slide 25:** [Case Study SGK] **Đếm tần suất xuất hiện của từng từ trong câu** (`Fig. 21.4`) — Chỉ 8 dòng code!
- **Slide 26:** [Bảng đối chiếu] `Hashtable` vs `Dictionary<TKey, TValue>` vs `List<T>` (Chọn cấu trúc nào cho bài toán nào?)
- **Slide 27:** [CHECKPOINT 2] Viết câu lệnh `TryGetValue` & Phân biệt `dict.Add(k, v)` vs `dict[k] = v`

### PHẦN 3 (`P3`): CASE STUDY TỔNG HỢP & MINI-LAB PHÒNG MÁY (Slides 28 – 38)
- **Slide 28:** [Mở Tiết 3] Case Study: **Từ điển Tra cứu Thuật ngữ Tin học & Thống kê Kho hàng**
- **Slide 29:** [Code Từ điển] Khởi tạo `Dictionary<string, string>` (không phân biệt hoa/thường với `StringComparer.OrdinalIgnoreCase`)
- **Slide 30:** [Tương tác Người dùng] Menu `do...while` + `switch`: Tra từ, Thêm từ mới, Cập nhật nghĩa, Xóa từ
- **Slide 31:** [Kết hợp File + Dict] Đọc dữ liệu cặp `Key=Value` từ File text (Buổi 16) nạp lên `Dictionary` lúc khởi động!
- **Slide 32:** [MINI-LAB TẠI LỚP] Đề bài 20 phút: **Hệ thống Kho Bán Lẻ (Bảng giá `Dictionary<string, decimal>` + Giỏ hàng `List<string>`)**
- **Slide 33:** [Chức năng Lab] Thêm mã hàng vào Giỏ, Tính tổng tiền Giỏ bằng tra cứu bảng giá O(1), Xóa sản phẩm khỏi Giỏ an toàn
- **Slide 34:** [Test Cases] Bảng kiểm thử tra mã không tồn tại (`TryGetValue`), giỏ hàng trống, xóa hàng bằng vòng lặp ngược
- **Slide 35:** [Lời giải mẫu] Hiển thị mã nguồn chuẩn phần Tính hóa đơn từ `List<string> cart` & `Dictionary<string, decimal> priceMap`
- **Slide 36:** [Mở rộng Tư duy] Bài toán đặt vé xem phim / Hoàn tác Ctrl+Z cần thứ tự Vào–Ra chặt chẽ $\to$ Dẫn sang `Stack` & `Queue`!
- **Slide 37:** [Bài tập về nhà] 3 Bài tập tự luyện Collection + File & Câu hỏi CLO4
- **Slide 38:** [Tổng kết] Checklist 4 CLOs Buổi 17 & Cầu nối sang Buổi 18 (*Ngăn xếp `Stack` & Hàng đợi `Queue`*)

---

## VI. HỆ THỐNG MÃ NGUỒN MINH HỌA CHUẨN MỰC (`CollectionsPart1Demo.cs`)

```csharp
using System;
using System.Collections;
using System.Collections.Generic;

class CollectionsPart1Demo
{
    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;

        // --- 1. ARRAYLIST & HASHTABLE (THEO ĐỀ CƯƠNG MỤC 7.2, 7.3) ---
        ArrayList legacyList = new ArrayList();
        legacyList.Add("IT26M");
        legacyList.Add(2026);
        legacyList.Add(9.5);
        Console.WriteLine($"ArrayList chứa {legacyList.Count} phần tử đa kiểu (Capacity={legacyList.Capacity}).");

        Hashtable legacyTable = new Hashtable();
        legacyTable.Add("C#", "Ngôn ngữ lập trình hiện đại của Microsoft");
        legacyTable["NET"] = ".NET 8 Platform"; // Gán an toàn không ném ArgumentException nếu trùng key
        Console.WriteLine("Duyệt Hashtable:");
        foreach (DictionaryEntry entry in legacyTable)
            Console.WriteLine($"  {entry.Key}: {entry.Value}");

        // --- 2. NÂNG CẤP CHUẨN HIỆN ĐẠI: LIST<T> & DICTIONARY<K, V> ---
        List<int> scores = new List<int> { 85, 92, 45, 78, 99, 60 };
        // Xóa an toàn toàn bộ điểm < 70 bằng vòng lặp duyệt ngược
        for (int i = scores.Count - 1; i >= 0; i--)
        {
            if (scores[i] < 70) scores.RemoveAt(i);
        }
        scores.Sort();
        Console.WriteLine("\nList<int> sau khi lọc (>= 70) và sắp xếp: " + string.Join(", ", scores));

        // Đếm tần suất từ cực gọn bằng Dictionary (Deitel Fig. 21.4)
        string text = "C# la ngon ngu tuyet voi va C# rat manh me";
        var wordCounts = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
        foreach (string w in text.Split(' ', StringSplitOptions.RemoveEmptyEntries))
        {
            if (wordCounts.TryGetValue(w, out int currentCount))
                wordCounts[w] = currentCount + 1;
            else
                wordCounts[w] = 1;
        }

        Console.WriteLine("\nThống kê tần suất từ bằng Dictionary:");
        foreach (KeyValuePair<string, int> kv in wordCounts)
            Console.WriteLine($"  '{kv.Key}': {kv.Value} lần");
    }
}
```
