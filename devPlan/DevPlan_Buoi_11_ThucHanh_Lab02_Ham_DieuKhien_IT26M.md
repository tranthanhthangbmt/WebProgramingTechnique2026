# KẾ HOẠCH BÀI GIẢNG VÀ THIẾT KẾ SLIDE ĐẠI HỌC — BUỔI 11
## HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (C# / .NET 8) — 4 TÍN CHỈ
### THỰC HÀNH LAB 02 (GIỜ THỰC HÀNH CHUYÊN SÂU 2/5): THUẬT TOÁN, HÀM MÔ-ĐUN & VÒNG LẶP LỒNG NHAU

- **Đơn vị đào tạo:** Khoa Công nghệ Thông tin — Trường Đại học Đông Á (UDA)
- **Đối tượng:** Sinh viên năm nhất — Lớp IT26M (Khóa 2026)
- **Thời lượng:** `135 phút` (03 tiết × 45 phút — 100% Thực hành Phòng máy & Gỡ lỗi Debug)
- **Vị trí Chương trình 4 Tín chỉ:** **Giờ Thực hành Lab / Doanh nghiệp (2/5)** — Tổng hợp củng cố Buổi 05–10 (Hàm, Tham số `ref`/`out`, Generic `<T>`, Flowchart, `switch`, Loops) làm bước đệm trực tiếp cho **Kiểm tra Giữa kỳ (Buổi 12)**
- **Tham chiếu Textbook (*Visual C# How to Program, 6th Ed.*):** **Chapters 5, 6 & 7** Case Studies & Exercises (`Fig. 5.13`, `Fig. 6.6`, `Fig. 7.8`, `Exercises 5.32, 6.21, 7.22`)
- **Tệp lưu trữ:** `devPlan/DevPlan_Buoi_11_ThucHanh_Lab02_Ham_DieuKhien_IT26M.md`

---

## I. BỐI CẢNH SƯ PHẠM VÀ ĐỊNH HƯỚNG PHÒNG LAB

### 1. Rào cản sau chuỗi lý thuyết Buổi 06–10 cần tháo gỡ trước Giữa kỳ
- Sinh viên thường hiểu từng khái niệm đơn lẻ (*biết viết `for`, biết viết `switch`, biết `out`*) nhưng khi gặp **bài toán tổng hợp dài hơn 1 trang giấy**, sinh viên lúng túng:
  1. Không biết phân rã bài toán thành các Hàm `static` độc lập trước khi code.
  2. Hay nhầm chỉ số hàng/cột và điều kiện biên trong vòng lặp lồng nhau (in hình, kiểm tra số đặc biệt trong đoạn $[A, B]$).
  3. Chưa sử dụng công cụ **Debugger (Breakpoint `F9`, Step Over `F10`, Step Into `F11`, Watch Window)** của Visual Studio mà chỉ dò lỗi bằng mắt hoặc in `Console.WriteLine` tràn lan!

### 2. Nguyên tắc Vận hành Lab 02 ("Design -> Debug -> Verify")
- Mọi bài thực hành đều trải qua 3 pha chuẩn kỹ sư: **(1) Phác thảo Lưu đồ / Mã giả $\to$ (2) Cài đặt Hàm mô-đun & Đặt Breakpoint kiểm tra $\to$ (3) Chạy đủ Test Cases biên**.
- Rèn luyện song song kỹ năng chuẩn bị thi Giữa kỳ ở Buổi 12.

---

## II. MỤC TIÊU BÀI HỌC (LESSON CLOs)

| Mã CLO | Mô tả Chuẩn đầu ra Buổi 11 (Phòng Lab 02) | Thang đo Bloom | CĐR HP (Bảng 3.1) |
| :---: | :--- | :---: | :---: |
| **CLO 11.1** | Vận dụng quy trình từ **Flowchart / Pseudocode** để phân rã bài toán trung bình thành nhiều **Hàm `static`** (có sử dụng `ref`/`out` và hàm Generic khi phù hợp). | Level 3 & 4 (Apply/Analyze) | CLO3, CLO6 |
| **CLO 11.2** | Cài đặt thành thạo các **Vòng lặp lồng nhau (Nested Loops)** và phối hợp `if-else`, `switch`, `break`, `continue` để giải quyết bài toán số học, hình học và tài chính thực tế. | Level 3 (Apply) | CLO2, CLO6 |
| **CLO 11.3** | Sử dụng thành thạo trình **Visual Studio Debugger (`F9`, `F10`, `F11`, Locals/Watch)** để truy vết giá trị biến qua từng vòng lặp và phát hiện lỗi logic / lỗi biên (*Off-by-One*). | Level 4 (Analyze) | CLO5 |

---

## III. PHÂN BỔ THỜI GIAN & TIẾN TRÌNH THỰC HÀNH (135 PHÚT = 3 TIẾT × 45 PHÚT)

```text
========================================================================================================
TIẾT 1 (00' - 45'): CHUẨN HÓA GỠ LỖI DEBUGGER & GIAI ĐOẠN 1 — HÀM MÔ-ĐUN + REF/OUT (3 BÀI)
--------------------------------------------------------------------------------------------------------
00' - 10' (10p): Hướng dẫn thực chiến Visual Studio Debugger (Breakpoint F9, F10 Step Over, F11 Step Into,
                 Watch Window, Call Stack Window) để tự "bắt mạch" vòng lặp và hàm.
10' - 25' (15p): [BÀI 1 - CÓ HƯỚNG DẪN] Viết bộ hàm phân tích số nguyên tố & Số hoàn hảo trong đoạn [A, B],
                 dùng `out` trả về đồng thời số lượng và tổng các số thỏa mãn.
25' - 45' (20p): [BÀI 2 & 3 - TỰ CODE CÓ TEST CASE] Hàm Rút gọn Phân số (dùng `ref` cho Tử và Mẫu với GCD)
                 & Hàm Generic `Clamp<T>` / Hoán đổi `Swap<T>`.
--------------------------------------------------------------------------------------------------------
TIẾT 2 (45' - 90'): GIAI ĐOẠN 2 — VÒNG LẶP LỒNG NHAU, LỊCH TRẢ GÓP & MÔ PHỎNG XÁC SUẤT
--------------------------------------------------------------------------------------------------------
45' - 60' (15p): [BÀI 4 - CÓ HƯỚNG DẪN] Vẽ ma trận hình học * (Tam giác cân đặc/rỗng & Hình thoi) -> Phân tích
                 công thức biến `space` và `star` theo chỉ số dòng `i`.
60' - 90' (30p): [BÀI 5 - THỰC HÀNH TRỌNG TÂM] Lập Bảng Lịch Trả Nợ Vay Ngân Hàng theo Dư Nợ Giảm Dần
                 (for + decimal) hoặc Mô phỏng Trò chơi Tung Xúc Xắc Craps (Deitel Fig. 7.8) không dùng OOP.
--------------------------------------------------------------------------------------------------------
TIẾT 3 (90' - 135'): GIAI ĐOẠN 3 — THỬ THÁCH ĐÁNH GIÁ LAB 02 (BỆ PHÓNG GIỮA KỲ) & CHẤM BÀI
--------------------------------------------------------------------------------------------------------
90' - 120' (30p): [THỬ THÁCH LAB 02 - CHẤM ĐIỂM TẠI CHỖ]
                  Hệ thống Quản lý Giao dịch ATM & Thống kê Phiên Làm việc (Menu do...while + switch +
                  Hàm Nạp/Rút `ref balance` + `out fee` + Bắt sai PIN tối đa 3 lần bằng vòng lặp).
120' - 135' (15p): Chấm bài nhanh theo Rubric 4 tiêu chí, chữa các lỗi Debug hay gặp & Dặn dò Ôn tập Giữa kỳ (Buổi 12).
========================================================================================================
```

---

## IV. BẢN ĐỒ TÀI NGUYÊN & HÌNH ẢNH TRÍCH XUẤT TỪ TEXTBOOK

| Mã hình đề xuất | Vị trí Textbook | Tên hình gốc trong SGK | Vai trò sư phạm trong Slide |
| :--- | :--- | :--- | :--- |
| `fig5_13_nested_exam.png` | Ch. 5, PDF p.212 | Fig. 5.13: Analysis of examination results using nested control statements | Mẫu bài toán lồng `while` + `if...else` đếm kết quả Đạt/Rớt |
| `fig7_08_craps_game.png` | Ch. 7, PDF p.299 | Fig. 7.8: `Craps` class simulates the dice game (Enum + Random + Switch + Loop) | Cảm hứng thiết kế trò chơi mô phỏng bằng Hàm + `enum` + `while` |
| *Screenshot VS Debugger* | Tự chụp VS 2022 | Hình minh họa Breakpoint đỏ (`F9`), Mũi tên vàng, Cửa sổ Watch & Call Stack | Hướng dẫn trực quan kỹ năng Debug cho sinh viên CLO5 |

---

## V. CẤU TRÚC CHI TIẾT HỆ THỐNG SLIDE (32 SLIDES — CHIA 3 PHẦN $\le$ 15 SLIDE/PHẦN)

### PHẦN 1 (`P1`): KỸ NĂNG DEBUGGER & BỘ BÀI TẬP HÀM MÔ-ĐUN (Slides 01 – 11)
- **Slide 01:** [Bìa] Buổi 11: Thực hành Lab 02 — Thuật toán, Hàm Mô-đun & Vòng lặp Lồng nhau (`135 phút`)
- **Slide 02:** [Mục tiêu & Lộ trình] 3 Chuẩn đầu ra Lab 02 & Quy trình làm bài chuẩn 3 bước
- **Slide 03:** [Kỹ năng CLO5] Giải mã Visual Studio Debugger: Breakpoint (`F9`), `F10` (Step Over), `F11` (Step Into)
- **Slide 04:** [Theo dõi RAM] Cách dùng cửa sổ **Watch / Locals** và **Call Stack** để bắt lỗi vòng lặp sai biên
- **Slide 05:** [Lab Bài 1 - Mẫu] Thống kê Số Nguyên Tố & Số Hoàn Hảo trong $[A, B]$ (Lưu đồ + Code `out count, out sum`)
- **Slide 06:** [Phân tích Bài 1] Giải thích tối ưu vòng lặp kiểm tra ước tới $\sqrt{n}$ và dùng `out` trả 2 giá trị
- **Slide 07:** [Lab Bài 2 - Tự code] Bài toán **Rút gọn Phân số**: Viết `SimplifyFraction(ref int num, ref int den)`
- **Slide 08:** [Test Cases Bài 2] Kiểm thử mẫu âm (`-6/8 -> -3/4`), mẫu `0` (báo lỗi), phân số tối giản
- **Slide 09:** [Lab Bài 3 - Tự code] Bài toán **Hàm Generic `Clamp<T>` & Đệ quy Lũy thừa Nhanh**
- **Slide 10:** [Bẫy lỗi Debug 1] Dấu `;` thừa, quên cập nhật `ref`, lỗi làm tròn trong phân số
- **Slide 11:** [Checkpoint Nhanh] Chẩn đoán lỗi từ ảnh chụp Debugger Watch

### PHẦN 2 (`P2`): VÒNG LẶP LỒNG NHAU, HÌNH HỌC & TÀI CHÍNH / MÔ PHỎNG (Slides 12 – 22)
- **Slide 12:** [Mở Tiết 2] Tư duy Vòng lặp lồng nhau (Outer Loop = Hàng `row`, Inner Loop = Cột `col`)
- **Slide 13:** [Lab Bài 4 - Mẫu] Vẽ **Tam Giác Cân Sao Rỗng** & **Đồng Hồ Cát** theo chiều cao $h$
- **Slide 14:** [Bảng quy luật] Bảng phân tích toán học số khoảng trắng (`h - row`) và số dấu sao (`2 * row - 1`)
- **Slide 15:** [Lab Bài 5A - Tài chính] Bài toán **Bảng Lịch Trả Góp Ngân Hàng** (Gốc đều, Lãi giảm dần từng tháng)
- **Slide 16:** [Gợi ý Code 5A] Định dạng bảng Console sắc nét (`{month,5}{principalPay,15:N0}...`)
- **Slide 17:** [Lab Bài 5B - Mô phỏng] Trò chơi **Tung Xúc Xắc Lucky 7 / Craps** (Chuyển hóa `Fig. 7.8` sang Hàm thủ tục + `enum`)
- **Slide 18:** [Luật chơi & Sơ đồ] Lưu đồ luật thắng ngay lượt đầu (`7, 11`), thua ngay (`2, 3, 12`) và điểm `Point`
- **Slide 19:** [Test Cases] Bảng kiểm thử xác minh tính đúng đắn cho Bài 4 và Bài 5
- **Slide 20:** [Kinh nghiệm thực tế] Cách viết câu lệnh sạch trong vòng lặp lồng nhau (tách vòng trong thành hàm `PrintRow()`)
- **Slide 21:** [Bẫy lỗi Debug 2] Bị kẹt vòng lặp vô hạn khi người dùng nhập dữ liệu không hợp lệ
- **Slide 22:** [Chuyển tiếp Tiết 3] Phổ biến quy chuẩn bài Thử thách tổng hợp chấm điểm tại chỗ

### PHẦN 3 (`P3`): THỬ THÁCH LAB 02 (ATM MINI THỦ TỤC) & CHỐT ÔN TẬP GIỮA KỲ (Slides 23 – 32)
- **Slide 23:** [Đề Thử thách 30'] **Hệ thống Phiên Giao dịch ATM Mini** (Đóng gói toàn bộ bằng Hàm `static` & Vòng lặp)
- **Slide 24:** [Yêu cầu 1] Đăng nhập PIN tối đa 3 lần sai $\to$ Khóa thẻ (Dùng vòng lặp `while` + biến đếm `attempts`)
- **Slide 25:** [Yêu cầu 2] Menu `do...while` + `switch`: `1. Xem số dư`, `2. Nạp tiền`, `3. Rút tiền (bội 50k)`, `4. Đổi PIN`, `0. Thoát`
- **Slide 26:** [Yêu cầu 3] Viết hàm `bool Withdraw(ref decimal balance, decimal amount, out decimal fee)`
- **Slide 27:** [Yêu cầu 4] Ghi nhận thống kê phiên: Tổng số giao dịch thành công, Tổng tiền đã rút
- **Slide 28:** [Bảng Test Cases] 5 Ca kiểm thử bắt buộc (Sai PIN 3 lần, Rút quá số dư, Rút không chia hết 50.000, Phí 1.100đ)
- **Slide 29:** [Rubric Chấm điểm] Tiêu chí đánh giá 10 điểm Lab 02 (Flowchart/Code sạch 2đ, Đăng nhập 2đ, Nghiệp vụ `ref/out` 4đ, Validation 2đ)
- **Slide 30:** [Lời giải mẫu] Khung mã nguồn tham khảo hàm `AuthenticatePIN` và `Withdraw`
- **Slide 31:** [Cầu nối Buổi 12] Hướng dẫn ôn tập **Kiểm tra Giữa kỳ (120 phút)** & Cấu trúc đề thi chuẩn
- **Slide 32:** [Tổng kết] Checklist 3 CLOs Lab 02 & Quy định đóng gói nộp bài

---

## VI. HỆ THỐNG MÃ NGUỒN MẪU PHÒNG LAB (`Lab02_Master.cs`)

```csharp
using System;

class Lab02_ProceduralATM
{
    // 1. Hàm đăng nhập PIN cho phép sai tối đa 3 lần
    static bool AuthenticatePin(string correctPin)
    {
        int attempts = 0;
        const int MAX_ATTEMPTS = 3;

        while (attempts < MAX_ATTEMPTS)
        {
            Console.Write($"Nhập mã PIN ({MAX_ATTEMPTS - attempts} lần còn lại): ");
            string input = Console.ReadLine();
            if (input == correctPin)
            {
                return true;
            }
            attempts++;
            Console.WriteLine("-> Sai mã PIN!");
        }
        return false; // Đã sai quá 3 lần -> Khóa thẻ
    }

    // 2. Hàm rút tiền dùng ref (cập nhật số dư) và out (trả phí giao dịch)
    static bool Withdraw(ref decimal balance, decimal amount, out decimal fee)
    {
        fee = 1100m; // Phí giao dịch cố định 1,100 VNĐ
        if (amount <= 0 || amount % 50000m != 0)
        {
            Console.WriteLine("[Lỗi] Số tiền rút phải > 0 và là bội số của 50,000 VNĐ!");
            fee = 0;
            return false;
        }
        if (amount + fee > balance)
        {
            Console.WriteLine("[Lỗi] Số dư không đủ để rút và trả phí giao dịch!");
            fee = 0;
            return false;
        }
        balance -= (amount + fee);
        return true;
    }

    // 3. Bài bổ trợ: Rút gọn phân số tại chỗ bằng ref & Euclid GCD
    static int GCD(int a, int b) => (b == 0) ? Math.Abs(a) : GCD(b, a % b);

    static void SimplifyFraction(ref int num, ref int den)
    {
        if (den == 0) return;
        if (den < 0) { num = -num; den = -den; } // Đưa dấu âm lên tử số
        int gcd = GCD(num, den);
        num /= gcd;
        den /= gcd;
    }

    static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        decimal balance = 5_000_000m;
        if (!AuthenticatePin("123456"))
        {
            Console.WriteLine("THẺ ĐÃ BỊ KHÓA DO NHẬP SAI QUÁ 3 LẦN!");
            return;
        }
        if (Withdraw(ref balance, 1_500_000m, out decimal txFee))
        {
            Console.WriteLine($"Rút thành công! Phí: {txFee:N0} VNĐ | Số dư mới: {balance:N0} VNĐ");
        }
    }
}
```

---

## VII. BÀI TẬP CHUẨN BỊ GIỮA KỲ (TỰ LUYỆN SAU LAB 02)
1. Viết Lưu đồ + Mã giả + Code C# cho bài toán: Nhập dãy số nguyên dương đến khi gặp số $0$, dùng hàm tách riêng kiểm tra số đối xứng (Palindrome), tìm số đối xứng lớn nhất trong dãy vừa nhập.
2. Viết chương trình vẽ **Tam giác Pascal** chiều cao $h$ ($1 \le h \le 12$) bằng hàm tính giai thừa/tổ hợp kết hợp vòng lặp lồng nhau.
