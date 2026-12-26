const TUTOR_CSDL_SESSIONS = [
  {
    "session": 1,
    "title": "Tổng Quan KTLT, Kiến Trúc Máy Tính, .NET & Visual C#",
    "subtitle": "Chương 1 Deitel (1.1–1.6): 6 khối phần cứng, Luật Moore, Phân cấp dữ liệu & Chu trình CLR/MSIL/JIT",
    "reference": "Đề cương Bài 1 (Ch. 1) | Deitel Ch. 1 (tr. 41–72) | CLO 1.1–1.5",
    "exercises": [
      {
        "code": "B1-01",
        "name": "Chương trình Console C# đầu tiên: Thẻ Sinh Viên IT26M",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Console.WriteLine, using System, Main()",
        "prompt": "Viết chương trình Console C# in ra khung thông tin sinh viên gồm 3 dòng: Họ tên, Lớp (IT26M) và Mục tiêu học tập môn Kỹ thuật Lập trình (.NET 8).",
        "testCases": "Chạy chương trình in ra đủ 3 dòng thông tin đóng khung không bị lỗi thiếu dấu ; (CS1002)."
      },
      {
        "code": "B1-02",
        "name": "Phân loại 6 Khối Chức Năng Phần Cứng Máy Tính",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Input, Output, Memory, ALU, CPU, Secondary Storage",
        "prompt": "Viết chương trình Console hỏi người dùng nhập tên một thiết bị/thành phần (ban phim, man hinh, RAM, CPU, o cung SSD) hoặc số thứ tự 1..5 và in ra tên Khối chức năng logic tương ứng cùng vai trò của nó.",
        "testCases": "Nhập '1' -> Input Unit (Ban phim); Nhập '3' -> Primary Memory (RAM); Nhập sai -> Thông báo không hợp lệ."
      },
      {
        "code": "B1-03",
        "name": "Quy Đổi Dung Lượng Bộ Nhớ (Bit, Byte, KB, MB)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Phân cấp dữ liệu, 1 Byte = 8 bits, 1 KB = 1024 Bytes",
        "prompt": "Viết chương trình nhập vào dung lượng tính theo Megabyte (MB, kiểu int) và tính toán in ra số Kilobyte (KB), số Byte và tổng số Bit tương ứng.",
        "testCases": "TC1: 1 MB -> 1,024 KB -> 1,048,576 Bytes -> 8,388,608 bits; TC2: 500 MB -> 4,194,304,000 bits (phải dùng long)."
      },
      {
        "code": "B1-04",
        "name": "Mô Phỏng Chu Trình Biên Dịch 2 Giai Đoạn C# (MSIL & JIT)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": ".cs -> MSIL -> CLR JIT -> Machine Code",
        "prompt": "Viết chương trình hiển thị sơ đồ 4 bước biên dịch và thực thi một ứng dụng C# trên .NET và in ra tên các thành phần tương ứng (CSC, MSIL, CLR, JIT) khi người dùng nhấn Enter qua từng bước.",
        "testCases": "Nhấn Enter 4 lần hiển thị đúng trình tự 4 giai đoạn từ .cs đến Native Machine Code."
      },
      {
        "code": "B1-05",
        "name": "Mô Phỏng Định Luật Moore Về Tốc Độ Nâng Cấp Phần Cứng",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Moore's Law, Math.Pow(2, years / 2.0)",
        "prompt": "Theo Định luật Moore, số lượng bóng bán dẫn trên vi mạch (gần đúng năng lực tính toán) tăng gấp đôi sau mỗi 2 năm. Nhập số năm N (0..30), tính và in ra hệ số tăng trưởng năng lực tính toán sau N năm.",
        "testCases": "N=0 -> 1x; N=2 -> 2x; N=10 -> 32x; N=3 -> ~2.83x; N=-1 -> Báo lỗi không hợp lệ."
      },
      {
        "code": "B1-06",
        "name": "Kiểm Chứng Kích Thước Các Kiểu Dữ Liệu Cơ Bản Trong Bộ Nhớ",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "sizeof(), MinValue, MaxValue",
        "prompt": "Viết chương trình dùng toán tử sizeof(...) và hằng số MinValue/MaxValue để in ra bảng thông số (Kích thước Byte, Tổng Bit, Giá trị nhỏ nhất, Giá trị lớn nhất) của byte, short, int, long và double.",
        "testCases": "byte=1B (0..255), short=2B, int=4B (~-2.14e9..2.14e9), long=8B, double=8B."
      },
      {
        "code": "B1-07",
        "name": "Dự Toán Bộ Nhớ Lưu Trữ Hình Ảnh & Văn Bản (Data Hierarchy)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Tính dung lượng Byte/KB/MB thực tế của Record & File",
        "prompt": "Một hồ sơ sinh viên (Record) gồm: Mã SV (10 ký tự UTF-16, mỗi char 2 bytes), Điểm TB (double 8 bytes), Năm sinh (int 4 bytes) và Học bổng (bool 1 byte). Nhập số lượng sinh viên N (N > 0), tính tổng dung lượng File lưu N bản ghi theo Byte và Kilobyte (KB), và kiểm tra xem có chứa vừa USB 4 MB hay không.",
        "testCases": "N=1000 -> 33,000 Bytes (~32.23 KB, Vừa 4 MB); N=200,000 -> 6,600,000 Bytes (~6.29 MB, Vượt quá 4 MB)."
      },
      {
        "code": "B1-08",
        "name": "Mô Phỏng So Sánh Thông Dịch vs Biên Dịch & Hàng Đợi Tiến Trình",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Thông dịch vs Biên dịch 2 bước (MSIL/JIT), Đo thời gian Stopwatch",
        "prompt": "Viết chương trình dùng System.Diagnostics.Stopwatch đo thời gian thực thi một vòng lặp tính tổng từ 1 đến 10,000,000 hai lần liên tiếp để quan sát tốc độ thực thi mã máy sau khi JIT Compiler đã biên dịch hàm Main.",
        "testCases": "Tổng 1..10,000,000 = 50,000,005,000,000 (bắt buộc dùng long, không tràn int); thời gian in ra dạng ms."
      }
    ]
  },
  {
    "session": 2,
    "title": "Visual Studio IDE & Lập Trình Trực Quan (RAD)",
    "subtitle": "Chương 2 Deitel (tr. 73–104): Solution/Project, Properties Window, Events & Console Menu mô phỏng",
    "reference": "Đề cương Bài 1.5 | Deitel Ch. 2 | CLO 1.1–1.4",
    "exercises": [
      {
        "code": "B2-01",
        "name": "Thiết lập Console App Đầu Tiên & Trang Trí Giao Diện (ForegroundColor)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "ConsoleColor, Console.Title, Visual Studio Run Ctrl+F5",
        "prompt": "Viết chương trình C# thiết lập tiêu đề cửa sổ Console thành 'IT26M - Buoi 02', đổi màu chữ tiêu đề sang Xanh Cyan, in ra đường viền 40 dấu '=' và khôi phục màu mặc định.",
        "testCases": "Tiêu đề cửa sổ đổi đúng tên; khung '=' in ra màu xanh và dòng cuối trở lại màu trắng mặc định."
      },
      {
        "code": "B2-02",
        "name": "Phát Hiện & Sửa 3 Lỗi Cú Pháp IDE Kinh Điển (CS1002, CS1513, CS0103)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Error List, Dấu ';', Ngoặc '{}', Phân biệt Hoa/Thường",
        "prompt": "Cho đoạn mã lỗi gồm 3 sai sót phổ biến trên IDE: thiếu dấu ';', thiếu ngoặc nhọn đóng '}' và viết sai hoa thường 'console.writeline'. Hãy sửa đúng để chạy ra 'Buoi 02 OK!' trên .NET 8.",
        "testCases": "Build sạch 0 Error, Console in đúng 'Buoi 02 OK!'."
      },
      {
        "code": "B2-03",
        "name": "Mô Phỏng Bảng Thuộc Tính (Properties Window) Cho Nút Nhấn & Nhãn",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Thuộc tính Name, Text, BackColor, Enabled",
        "prompt": "Viết chương trình cho phép người dùng nhập Text mới cho một nhãn mô phỏng (lblStatus) và trạng thái Bật/Tắt (Enabled: true/false), sau đó in ra bảng Properties tóm tắt.",
        "testCases": "Nhập Text='Dang nhap', Enabled='true' -> In bảng Properties đầy đủ."
      },
      {
        "code": "B2-04",
        "name": "Mô Phỏng Giao Diện & Logic Đồng Hồ Bấm Giờ (StopWatch — Ex. 2.7)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Stopwatch, Menu 3 nút Start/Stop/Reset, DateTime.Now",
        "prompt": "Dựa theo bài thiết kế StopWatch GUI (Deitel Ex. 2.7), viết chương trình Console có 3 lệnh mô phỏng 3 nút bấm: '1' = Start (bắt đầu đếm), '2' = Stop (tạm dừng & in tổng giây trôi qua), '3' = Reset về 00:00:00, '0' = Thoát.",
        "testCases": "Chọn 1 -> chờ 2s -> chọn 2 -> hiển thị >= 00:00:02; chọn 3 -> về 00:00:00."
      },
      {
        "code": "B2-05",
        "name": "Mô Phỏng Màn Hình Đăng Nhập (Login Form — Ex. 2.8)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "txtUser, txtPass, Giới hạn 3 lần thử sai, Khóa tài khoản",
        "prompt": "Xây dựng chương trình mô phỏng màn hình Đăng nhập (tài khoản đúng: 'admin', mật khẩu: 'it26m'). Cho phép nhập sai tối đa 3 lần; nếu sai 3 lần liên tiếp thì thông báo khóa tài khoản và dừng chương trình.",
        "testCases": "Đúng ngay lần 1 -> Dừng luôn; Sai 3 lần -> Thông báo Tai khoan bi khoa!"
      },
      {
        "code": "B2-06",
        "name": "Bàn Phím Máy Tính Bỏ Túi Mini (Calculator Keypad — Ex. 2.9)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Menu phép toán + - * /, TryParse, Chặn chia cho 0",
        "prompt": "Mô phỏng giao diện Máy tính bỏ túi: Nhập 2 số thực a, b và ký tự phép toán (+, -, *, /). Hiển thị kết quả dạng máy tính và cảnh báo nếu chia cho 0.",
        "testCases": "5 + 3 = 8; 10 / 0 -> Loi chia cho 0; 7 / 2 = 3.5."
      },
      {
        "code": "B2-07",
        "name": "Đồng Hồ Báo Thức Điện Tử (Alarm Clock — Ex. 2.10)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Validate giờ (0..23) & phút (0..59), So sánh giờ hệ thống",
        "prompt": "Xây dựng ứng dụng cài đặt Báo thức: nhập Giờ (0..23) và Phút (0..59) hợp lệ, sau đó so sánh với giờ hệ thống hiện tại (DateTime.Now) để in ra số phút còn lại cho đến lúc chuông reo (nếu qua giờ hôm nay thì tính cho ngày mai).",
        "testCases": "Nhập H=25 -> Báo lỗi; Đặt 06:30 khi đang 23:00 -> Báo còn 7 giờ 30 phút."
      },
      {
        "code": "B2-08",
        "name": "Mô Phỏng Máy Nghe Đài Bán Dẫn (Radio GUI — Ex. 2.11)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Quản lý trạng thái AM/FM, Âm lượng 0..100 (Clamp), 6 Kênh nhớ",
        "prompt": "Xây dựng trình mô phỏng bảng điều khiển Radio gồm các trạng thái: Băng tần (AM/FM), Tần số hiện tại (ví dụ FM 99.9 MHz), Âm lượng (0..100, không cho phép < 0 hoặc > 100), và nút chọn 1 trong 3 kênh lưu sẵn.",
        "testCases": "Tăng Volume từ 95 -> dừng ở 100; Chọn kênh 2 -> chuyển sang FM 91.0 MHz."
      }
    ]
  },
  {
    "session": 3,
    "title": "Console App, Kiểu Dữ Liệu, Biến, Số Học & If Cơ Bản",
    "subtitle": "Bài 2 & 3 Đề cương | Deitel Ch. 3 (tr. 105–145): I/O, Biến, Escape Sequence, Interpolation, Toán học & If",
    "reference": "Đề cương Ch. 2 (2.1–2.8) | Deitel Ch. 3 | CLO 1.1–1.4, CLO 2.1",
    "exercises": [
      {
        "code": "B3-01",
        "name": "In Bảng Định Dạng Cột Bằng Escape Sequences (Deitel Ex. 3.8)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Escape \\t, \\n, \\\"",
        "prompt": "Viết câu lệnh C# in ra dòng tiêu đề trích dẫn \"Bang Thong Tin\" (có dấu ngoặc kép thật) và 3 dòng danh sách có các cột thẳng hàng dùng ký tự tab \\t.",
        "testCases": "Màn hình hiện đúng dấu ngoặc kép quanh chữ Bang Thong Tin và các cột tách nhau bằng khoảng Tab."
      },
      {
        "code": "B3-02",
        "name": "Tổng, Hiệu, Tích, Thương & Chia Dư Hai Số Nguyên",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "int.Parse / TryParse, + - * / %, String Interpolation",
        "prompt": "Viết chương trình yêu cầu người dùng nhập hai số nguyên a và b (b != 0), sau đó tính và in ra Tổng, Hiệu, Tích, Thương nguyên và Số dư của phép chia a cho b dùng String Interpolation ($\"\").",
        "testCases": "a=17, b=5 -> Tong=22, Hieu=12, Tich=85, Thuong=3, Du=2; b=0 -> Không bị crash."
      },
      {
        "code": "B3-03",
        "name": "Ứng Dụng Product.cs — Tính Tích Ba Số Nguyên (Deitel Ex. 3.6)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Khai báo 3 biến, Console.ReadLine, Tích 3 số",
        "prompt": "Theo đúng chuẩn Deitel Ex. 3.6: viết chương trình nhắc người dùng nhập 3 số nguyên x, y, z, tính product = x * y * z và in ra \"Product is {product}\".",
        "testCases": "(2, 3, 4) -> Product is 24; (-5, 4, 2) -> Product is -40."
      },
      {
        "code": "B3-04",
        "name": "Vẽ Các Hình Khối Hình Học Bằng Ký Tự Hoa Thị (Ex. 3.25)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Căn chỉnh Console.WriteLine, Ký tự ASCII Art",
        "prompt": "Viết chương trình sử dụng các lệnh Console.WriteLine để vẽ cạnh nhau hoặc nối tiếp 4 hình: Hình chữ nhật rỗng, Hình Oval, Mũi tên hướng lên và Hình thoi bằng dấu '*'.",
        "testCases": "In ra đủ 4 hình không bị lệch dòng hay thiếu đóng ngoặc."
      },
      {
        "code": "B3-05",
        "name": "Bảng Bình Phương & Lập Phương Các Số Từ 0 Đến 10 (Ex. 3.26)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "In bảng với \\t, Phép nhân i*i và i*i*i",
        "prompt": "Viết chương trình tính bình phương (number * number) và lập phương (number * number * number) của các số nguyên từ 0 đến 10 và in ra bảng 3 cột number, square, cube.",
        "testCases": "0 -> 0, 0; 2 -> 4, 8; 5 -> 25, 125; 10 -> 100, 1000."
      },
      {
        "code": "B3-06",
        "name": "Ứng Dụng Tính Toán Hình Tròn Circle (Deitel Ex. 3.14)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Math.PI, Chu vi, Đường kính, Diện tích số thực",
        "prompt": "Nhập bán kính r (số thực dương) của hình tròn. Tính và in ra Đường kính (2 * r), Chu vi (2 * Math.PI * r) và Diện tích (Math.PI * r * r) làm tròn 2 chữ số thập phân.",
        "testCases": "r=5 -> Duong kinh=10.00, Chu vi=31.42, Dien tich=78.54; r=-2 -> Báo lỗi."
      },
      {
        "code": "B3-07",
        "name": "Kiểm Tra Số Chẵn/Lẻ & Kiểm Tra Bội Số (Multiple)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Toán tử Modulo %, Câu lệnh rẽ nhánh if",
        "prompt": "Nhập hai số nguyên a và b. Cho biết: (1) a là số chẵn hay lẻ; (2) a có phải là bội số của b không (chú ý chặn b == 0 trước khi tính a % b).",
        "testCases": "a=12, b=4 -> Chan, La boi cua 4; a=7, b=0 -> Le, Khong the chia cho 0."
      },
      {
        "code": "B3-08",
        "name": "Tìm Lớn Nhất, Nhỏ Nhất & Trung Bình Cộng 3 Số Nguyên Bằng If",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Chuỗi if so sánh, Chia thực tính Trung bình",
        "prompt": "Nhập 3 số nguyên a, b, c. In ra Tổng, Trung bình cộng (số thực 2 chữ số lẻ), Tích, Số nhỏ nhất và Số lớn nhất dùng câu lệnh if.",
        "testCases": "(3, 8, 2) -> Sum=13, Avg=4.33, Prod=48, Min=2, Max=8; (-5, -5, -5) -> Min=Max=-5."
      },
      {
        "code": "B3-09",
        "name": "Tách Từng Chữ Số Của Một Số Nguyên 5 Chữ Số (Deitel Ex. 3.28)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Kết hợp chia nguyên / và chia lấy dư %",
        "prompt": "Nhập một số nguyên gồm đúng 5 chữ số (10000..99999), tách rời 5 chữ số và in ra cách nhau bởi 3 dấu cách (ví dụ nhập 42339 -> in ra: 4   2   3   3   9).",
        "testCases": "42339 -> 4   2   3   3   9; 10205 -> 1   0   2   0   5; 999 -> Báo lỗi không đủ 5 chữ số."
      },
      {
        "code": "B3-10",
        "name": "Máy Tính Chỉ Số Khối Cơ Thể BMI Calculator (Making-a-Difference)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Công thức BMI, Chuỗi điều kiện phân loại sức khỏe",
        "prompt": "Nhập cân nặng (kg) và chiều cao (mét, hoặc nhập cm tự đổi sang mét). Tính chỉ số BMI = weight / (height * height) và phân loại: < 18.5 (Thiếu cân), 18.5..24.9 (Bình thường), 25.0..29.9 (Thừa cân), >= 30.0 (Béo phì).",
        "testCases": "(65kg, 1.70m) -> BMI=22.49 (Binh thuong); (50kg, 1.75m) -> 16.33 (Thieu can); height=0 -> Từ chối."
      }
    ]
  },
  {
    "session": 4,
    "title": "Thực Hành Lab 01: Lập Trình Thủ Tục & Thuật Toán (Ch. 1–3)",
    "subtitle": "Tổng hợp thực chiến Chương 1–3: Gỡ lỗi cú pháp, TryParse, Thời gian, Tam giác, Cước Taxi & Tiền Điện Bậc Thang",
    "reference": "Giờ TH Lab 1/5 | Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Chuong-1-den-3-v2.pdf",
    "exercises": [
      {
        "code": "B4-01",
        "name": "Lab 1.1 — Sửa 3 Lỗi Cú Pháp Kinh Điển (CS1002, CS1513, CS0103)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Visual Studio Error List, Tạo Solution Console .NET 8",
        "prompt": "Cho đoạn mã gồm 3 lỗi thường gặp nhất của sinh viên mới tạo Solution Lab 01: thiếu dấu ';' sau khai báo biến, dùng biến chuVii chưa khai báo (gây CS0103), và thiếu ngoặc nhọn đóng '}'. Hãy sửa đúng để chạy tính chu vi hình vuông cạnh 5.",
        "testCases": "Chạy ra 'Chu vi hinh vuong canh 5 = 20' với 0 Error, 0 Warning."
      },
      {
        "code": "B4-02",
        "name": "Nhập Điểm 3 Môn Toán–Lý–Hóa An Toàn & Xếp Loại Học Lực",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "TryParse đoạn [0..10], Trọng số, if-else if xếp loại",
        "prompt": "Nhập 3 điểm Toán (hệ số 2), Lý (hệ số 1), Hóa (hệ số 1) đều thuộc đoạn [0..10]. Tính Điểm trung bình có trọng số và xếp loại: >= 8.0 Giỏi, >= 6.5 Khá, >= 5.0 Trung bình, < 5.0 Yếu.",
        "testCases": "(9, 8, 7) -> TB=8.25 (Gioi); (5, 5, 5) -> 5.00 (Trung binh); (11, 5, 5) -> Báo lỗi."
      },
      {
        "code": "B4-03",
        "name": "Lab 1.2 — Chuyển Đổi Tổng Số Giây Sang Giờ : Phút : Giây",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Chia nguyên / 3600, % 3600 / 60, Định dạng :D2",
        "prompt": "Nhập tổng số giây nguyên không âm T (ví dụ 3665 giây), quy đổi và in ra định dạng HH:MM:SS (ví dụ 01:01:05).",
        "testCases": "0 -> 00:00:00; 3665 -> 01:01:05; 86399 -> 23:59:59; -5 -> Báo lỗi."
      },
      {
        "code": "B4-04",
        "name": "Tính Tiền Hóa Đơn Siêu Thị & Chiết Khấu Theo Ngưỡng",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Chiết khấu %, Đơn giá * Số lượng, Định dạng tiền :N0",
        "prompt": "Nhập Đơn giá (VNĐ) và Số lượng mua (nguyên > 0). Tính Thành tiền; nếu Thành tiền >= 500,000 VNĐ thì giảm giá 10%, ngược lại không giảm. In hóa đơn định dạng dấu phẩy hàng nghìn.",
        "testCases": "(250000, 2) -> 500,000 - 50,000 = 450,000; (100000, 3) -> 300,000 (0 giảm)."
      },
      {
        "code": "B4-05",
        "name": "Kiểm Tra Tam Giác Hợp Lệ & Tính Diện Tích Công Thức Heron",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Bất đẳng thức tam giác, Nửa chu vi p, Math.Sqrt",
        "prompt": "Nhập 3 cạnh a, b, c (số thực). Kiểm tra 3 cạnh có tạo thành một tam giác hợp lệ không; nếu có, tính Chu vi và Diện tích theo công thức Heron S = Sqrt(p*(p-a)*(p-b)*(p-c)).",
        "testCases": "(3,4,5) -> Chu vi=12, S=6.00; (1,2,3) -> Khong tao thanh tam giac."
      },
      {
        "code": "B4-06",
        "name": "Giải Phương Trình Bậc Nhất ax + b = 0 Đủ Mọi Bẫy Biên",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Bẫy a == 0, Biện luận 3 trường hợp nghiệm",
        "prompt": "Nhập hai hệ số thực a, b. Giải và biện luận phương trình ax + b = 0 cho đủ cả 3 trường hợp: a == 0 && b == 0 (Vô số nghiệm), a == 0 && b != 0 (Vô nghiệm), và a != 0 (1 nghiệm duy nhất x = -b / a).",
        "testCases": "(2, -6) -> x=3.00; (0, 5) -> Vo nghiem; (0, 0) -> Vo so nghiem."
      },
      {
        "code": "B4-07",
        "name": "Lab 1.3 — Tính Cước Taxi Lũy Tiến Theo Quãng Đường Km",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Tính tiền bậc thang 3 mức, Math.Ceiling/số thực km",
        "prompt": "Tính tiền cước Taxi theo quãng đường km (> 0): 1 km đầu giá cố định 15,000đ; từ > 1 đến 5 km giá 13,500đ/km; từ > 5 km trở đi giá 11,000đ/km. Nếu quãng đường > 120 km được giảm thêm 10% tổng hóa đơn.",
        "testCases": "0.8km -> 15,000; 3km -> 42,000; 8km -> 102,000; 130km -> giam 10%."
      },
      {
        "code": "B4-08",
        "name": "Lab 1.4 — Đồ Án Tiền Điện Bậc Thang 4 Mức + 8% VAT",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Chỉ số cũ/mới, Bảng giá 4 bậc, Thuế VAT 8%",
        "prompt": "Nhập chỉ số điện cũ (>= 0) và chỉ số điện mới (>= chỉ số cũ). Tính kWh = mới - cũ và tính hóa đơn theo 4 bậc: 50 kWh đầu (1,800đ), 50 kWh kế (2,000đ), 100 kWh kế (2,500đ), từ kWh 201 trở lên (3,000đ), cuối cùng cộng 8% VAT.",
        "testCases": "40kWh -> 72,000 (+VAT 77,760); 80kWh -> 150,000 (+VAT 162,000); 150kWh -> 315,000 (+VAT 340,200); 250kWh -> 590,000 (+VAT 637,200)."
      }
    ]
  },
  {
    "session": 5,
    "title": "Biểu Thức, Toán Tử Nâng Cao, Bitwise & Ép Kiểu An Toàn",
    "subtitle": "Tổng hợp Kỹ thuật C# cho Biểu thức phức hợp, Tiền tố/Hậu tố, Short-circuit, Bitmasking, TryParse & Checked",
    "reference": "Slide & Thực hành Buổi 05 (it26m) | Deitel Ch. 3–5 | CLO 1.3, 2.2",
    "exercises": [
      {
        "code": "B5-01",
        "name": "Tính Cước Vận Chuyển Hàng Không (Air Cargo) & Làm Tròn Thương Mại",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Biểu thức số học, ép kiểu thực, Math.Round AwayFromZero",
        "prompt": "Công ty Air Cargo tính cước vận chuyển theo trọng lượng w (kg, số thực): mức cơ bản 25.5 USD/kg, phụ phí nhiên liệu 8% trên cước cơ bản, nếu w > 20 kg thì được giảm 5% tổng hóa đơn. Hãy nhập w (có kiểm tra w > 0 bằng double.TryParse) và in tổng tiền dùng decimal làm tròn 2 chữ số theo chuẩn AwayFromZero.",
        "testCases": "TC1: w=10 -> 10*25.5*1.08 = 275.40; TC2: w=25 -> 25*25.5*1.08*0.95 = 654.075 -> 654.08 (AwayFromZero); TC3: w=-3 -> Báo không hợp lệ."
      },
      {
        "code": "B5-02",
        "name": "Xét Học Bổng & Bảo Vệ Chia 0 Bằng Short-Circuit (&&, ||)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Short-circuit Evaluation, toán tử logic && ||, phòng lỗi chia 0",
        "prompt": "Nhập số tín chỉ đã học (credits), tổng điểm tích lũy (totalPoints) và điểm rèn luyện (drl). Chỉ tính GPA = totalPoints / credits nếu credits > 0, sau đó xét điều kiện học bổng: (GPA >= 3.2 và drl >= 80) HOẶC (GPA >= 3.6 và credits >= 15). Bắt buộc viết biểu thức an toàn tận dụng Short-circuit để KHÔNG BAO GIỜ chia cho 0 kể cả khi viết gộp trên 1 câu lệnh if.",
        "testCases": "TC1: credits=0, totalPoints=0, drl=90 -> Không crash, kết luận Không đạt; TC2: credits=12, totalPoints=40.8 (GPA=3.4), drl=85 -> Đạt; TC3: credits=16, totalPoints=58.0 (GPA=3.625), drl=70 -> Đạt."
      },
      {
        "code": "B5-03",
        "name": "Máy Phát Số Thứ Tự Quầy Giao Dịch & Truy Vết ++x / x++",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Toán tử tăng/giảm tiền tố (++x) và hậu tố (x++)",
        "prompt": "Xây dựng chương trình mô phỏng quầy phát số thứ tự bắt đầu từ ticket = 100. Minh họa rõ sự khác biệt giữa phát phiếu cho 2 khách hàng bằng hậu tố (ticket++) và gọi số khẩn cấp ưu tiên bằng tiền tố (++ticket), sau đó đánh giá giá trị của biểu thức int kq = (ticket++) + (++ticket) và in giá trị cuối cùng của ticket và kq.",
        "testCases": "Bắt đầu 100 -> khách 1 nhận 100 (ticket=101) -> ưu tiên ++ticket nhận 102 -> (ticket++)+(++ticket) = 102+104 = 206, ticket cuối = 104."
      },
      {
        "code": "B5-04",
        "name": "Kiểm Tra Chẵn/Lẻ & Lũy Thừa Của 2 Bằng Toán Tử Bit (&)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Bitwise AND (&), kiểm tra bit cuối, mẹo (n & (n - 1)) == 0",
        "prompt": "Nhập số nguyên dương n (không dùng phép chia lấy dư % và không dùng vòng lặp). Dùng toán tử bitwise & để: (1) Kiểm tra n là số chẵn hay lẻ; (2) Kiểm tra xem n có phải là lũy thừa đúng của 2 (1, 2, 4, 8, 16...) hay không.",
        "testCases": "TC1: n=16 -> Chẵn, Là lũy thừa của 2; TC2: n=12 -> Chẵn, Không phải lũy thừa của 2; TC3: n=0 -> Chẵn, Không phải lũy thừa của 2."
      },
      {
        "code": "B5-05",
        "name": "Dịch Bit Nhanh (<<, >>) & Hoán Đổi 2 Biến Không Cần Biến Tạm Bằng XOR",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Bit Shift (<<, >>), Hoán đổi XOR (a ^= b; b ^= a; a ^= b)",
        "prompt": "Nhập 2 số nguyên không âm a, b. (1) Tính kết quả a * 8 và b / 4 bằng toán tử dịch bit << và >>; (2) Thực hiện hoán đổi giá trị hai biến a và b MÀ KHÔNG dùng biến trung gian temp bằng 3 phép XOR liên tiếp, in kết quả trước và sau hoán đổi.",
        "testCases": "TC1: a=5, b=20 -> a<<3=40, b>>2=5; sau XOR swap: a=20, b=5. TC2: a=0, b=9 -> 0<<3=0, 9>>2=2; sau swap a=9, b=0."
      },
      {
        "code": "B5-06",
        "name": "Phòng Thủ TryParse & So Sánh Làm Tròn ToEven vs AwayFromZero",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "int.TryParse, double.TryParse, MidpointRounding.ToEven vs AwayFromZero",
        "prompt": "Viết chương trình yêu cầu người dùng nhập lặp đi lặp lại một số thực điểm GPA (0.0 đến 10.0) cho tới khi nhập đúng bằng double.TryParse (không cho crash khi gõ chữ như \"abc\"). Sau đó in ra kết quả làm tròn 1 chữ số thập phân theo cả 2 chế độ: MidpointRounding.ToEven (mặc định của C#) và MidpointRounding.AwayFromZero.",
        "testCases": "TC1: Nhập 'xyz', rồi '-1', rồi '2.25' -> không crash, ToEven=2.2, AwayFromZero=2.3; TC2: Nhập '2.35' -> ToEven=2.4, AwayFromZero=2.4."
      },
      {
        "code": "B5-07",
        "name": "Phát Hiện Tràn Số Nguyên Với Khối Checked & OverflowException",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Kiểu byte/int giới hạn biên, từ khóa checked, try-catch OverflowException",
        "prompt": "Viết chương trình nhập 2 số nguyên int a và b. Đầu tiên thực hiện phép nhân trong khối unchecked (hoặc mặc định) để quan sát hiện tượng tràn bit âm bất ngờ nếu tích vượt quá 2,147,483,647; sau đó thực hiện lại phép nhân đó trong khối checked { ... } bọc try-catch(OverflowException) để báo cảnh báo tràn số an toàn.",
        "testCases": "TC1: a=100000, b=30000 -> unchecked ra số âm -1294967296; checked bắt được OverflowException báo lỗi tràn số. TC2: a=500, b=200 -> cả hai ra 100000."
      },
      {
        "code": "B5-08",
        "name": "Quản Lý Phân Quyền File (READ/WRITE/EXEC/DEL) Bằng Bitmask",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Bitmasking trên byte: | (cấp), &~ (thu hồi), ^ (đảo), & != 0 (kiểm tra)",
        "prompt": "Định nghĩa 4 hằng số quyền kiểu byte: READ = 1 (bit 0), WRITE = 2 (bit 1), EXEC = 4 (bit 2), DEL = 8 (bit 3). Khởi tạo quyền ban đầu chỉ có READ. Thực hiện lần lượt: (1) Cấp thêm WRITE và EXEC; (2) Kiểm tra xem hiện có quyền DEL không; (3) Đảo trạng thái quyền WRITE (nếu đang bật thì tắt, nếu tắt thì bật); (4) Thu hồi quyền EXEC và in chuỗi nhị phân 4-bit cuối cùng (Convert.ToString(perm, 2).PadLeft(4, '0')).",
        "testCases": "Khởi tạo 0001 -> sau cấp WRITE|EXEC: 0111 -> kiểm tra DEL: False -> đảo WRITE: 0101 -> thu hồi EXEC: 0001."
      },
      {
        "code": "B5-09",
        "name": "Giải Mã Trạng Thái 8 Cảm Biến IoT & Mã Hóa Thông Điệp Bằng XOR Cipher",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Giải mã bitmask 8-bit trong byte, vòng lặp kiểm tra bit (1 << i), XOR đối xứng",
        "prompt": "Một gói tin IoT gửi về 1 số nguyên byte sensorStatus (0..255) biểu diễn trạng thái ON/OFF của 8 cảm biến S0..S7 (bit 0 là S0, bit 7 là S7). Ngoài ra, viết phần 2 mã hóa một số nguyên secretData bằng khóa bitmask XOR (key = 0x5A) và chứng minh tính chất tự giải mã (encrypted ^ key == secretData).",
        "testCases": "TC1: status=165 (10100101 nhị phân) -> S0=ON, S2=ON, S5=ON, S7=ON, các bit còn lại OFF. TC2: data=199, key=90 -> enc=157, dec=199."
      },
      {
        "code": "B5-10",
        "name": "Capstone: Hệ Phương Trình Tuyến Tính Cramer 2 Ẩn & Kiểm Soát Tồn Kho",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Định thức Cramer, biểu thức đại số phức hợp, so sánh số thực với sai số epsilon",
        "prompt": "Giải hệ phương trình 2 ẩn: a1*x + b1*y = c1 và a2*x + b2*y = c2 bằng quy tắc định thức Cramer (D = a1*b2 - a2*b1, Dx = c1*b2 - c2*b1, Dy = a1*c2 - a2*c1). Xử lý đầy đủ 3 trường hợp: nghiệm duy nhất (so sánh |D| >= 1e-9), vô số nghiệm (D == 0 và Dx == 0, Dy == 0), vô nghiệm. Đồng thời kiểm tra nghiệm (x, y) tìm được có thỏa mãn điều kiện tồn kho x >= 0 và y >= 0 hay không.",
        "testCases": "TC1: 2x+y=5, x-y=1 -> D=-3, x=2, y=1 (Hợp lệ tồn kho); TC2: x+y=2, 2x+2y=4 -> Vô số nghiệm; TC3: x+y=2, x+y=5 -> Vô nghiệm."
      }
    ]
  },
  {
    "session": 6,
    "title": "Hàm (Methods) & Cấu Trúc Chương Trình (Phần 1)",
    "subtitle": "Kiến trúc Boss–Worker, Hàm static (.NET 8), Lỗi CS0120/CS0161, Call Stack (LIFO), Scope, Random & Enum",
    "reference": "Slide & Thực hành Buổi 06 | Deitel Ch. 6 | CLO 1.4, 2.2, 3.1",
    "exercises": [
      {
        "code": "B6-01",
        "name": "Hàm Static Đầu Tiên: Lời Chào & Tính Chu Vi / Diện Tích Hình Chữ Nhật",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Khai báo hàm void và hàm có kiểu trả về, từ khóa static",
        "prompt": "Viết 3 hàm static bên ngoài Main(): (1) PrintHeader(string title) (void) in tiêu đề trang trí; (2) CalcPerimeter(double w, double h) trả về chu vi; (3) CalcArea(double w, double h) trả về diện tích. Trong Main(), nhập chiều dài và chiều rộng rồi gọi 3 hàm này.",
        "testCases": "w=4.5, h=2.0 -> Chu vi = 13.00, Diện tích = 9.00."
      },
      {
        "code": "B6-02",
        "name": "Hàm Đọc Số Nguyên Dương ReadPositiveInt & Phá Bẫy Lỗi CS0120",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Hàm nhập liệu tái sử dụng, sửa lỗi CS0120 (quên static)",
        "prompt": "Viết hàm static int ReadPositiveInt(string prompt) hiển thị lời nhắc prompt, đọc và kiểm tra lặp cho đến khi người dùng nhập được số nguyên > 0 hợp lệ rồi trả về. Giải thích tại sao nếu bỏ từ khóa static khỏi hàm này thì trình biên dịch báo lỗi CS0120 khi gọi từ Main().",
        "testCases": "Nhập 'abc', rồi '0', rồi '-5', cuối cùng '12' -> trả về đúng 12 không crash."
      },
      {
        "code": "B6-03",
        "name": "Thư Viện Math (Math.Floor Âm vs Truncate) & Hàm Max3Clean",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Math.Floor(-4.2) vs Math.Truncate(-4.2), tái sử dụng Max2 thành Max3Clean",
        "prompt": "(1) Viết đoạn nhỏ in kết quả Math.Floor(-4.2), Math.Ceiling(-4.2), Math.Truncate(-4.2) để thấy sự khác biệt với số âm; (2) Viết hàm static int Max2(int a, int b) rồi xây dựng static int Max3Clean(int a, int b, int c) chỉ bằng cách gọi lại Max2 (không viết thêm câu lệnh if nào trong Max3Clean).",
        "testCases": "Floor(-4.2)=-5, Ceil(-4.2)=-4, Trunc(-4.2)=-4; Max3Clean(10, 42, 27) = 42."
      },
      {
        "code": "B6-04",
        "name": "Phạm Vi Biến (Scope) & Khắc Phục Lỗi CS0161 (Thiếu Return)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Biến cục bộ vs cấp lớp, sửa lỗi CS0161 (not all code paths return a value)",
        "prompt": "Viết hàm static string ClassifyScore(double score) xếp loại điểm: >= 8.5 là \"Gioi\", >= 6.5 là \"Kha\", >= 5.0 là \"Trung binh\", còn lại là \"Yeu\". Đảm bảo mọi nhánh đường đi đều có giá trị return để KHÔNG gặp lỗi biên dịch CS0161, đồng thời minh họa 1 biến static int counter đếm tổng số lần hàm xếp loại được gọi từ Main().",
        "testCases": "Gọi 3 lần với (9.0, 7.2, 4.0) -> Gioi, Kha, Yeu -> Tổng lượt gọi counter = 3."
      },
      {
        "code": "B6-05",
        "name": "Mô Phỏng Tung Đồng Xu Kết Hợp Random & Kiểu Enum",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Random.Shared.Next(min, max), khai báo enum, ép kiểu sang enum",
        "prompt": "Khai báo kiểu liệt kê enum CoinFace { Heads, Tails }. Viết hàm static CoinFace TossCoin() sinh ngẫu nhiên 0 hoặc 1 bằng Random.Shared.Next(0, 2) và trả về CoinFace. Trong Main(), tung đồng xu 10 lần và đếm số lần ra mặt Heads.",
        "testCases": "In đúng 10 kết quả Heads/Tails và tổng số mặt Heads + số mặt Tails bằng đúng 10."
      },
      {
        "code": "B6-06",
        "name": "Kiến Trúc Boss–Worker: Tính Lương Nhân Viên Hoặc Tiền Điện Bậc Thang",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Tách hàm Boss–Worker, mỗi hàm đúng 1 nhiệm vụ (SRP)",
        "prompt": "Thiết kế theo mô hình Boss–Worker cho bài toán tính lương thực lãnh: hàm Worker 1 CalcGrossPay(double hours, double rate) tính lương gốc (trên 40 giờ thì phần vượt tính hệ số 1.5); hàm Worker 2 CalcTax(double gross) tính thuế (<= 5 triệu miễn thuế, trên 5 triệu tính 10% phần vượt); hàm Boss PrintPaySlip(...) gọi 2 worker trên và in bảng lương hoàn chỉnh.",
        "testCases": "TC1: 45 giờ, 200,000/h -> Gross = 40*200k + 5*300k = 9,500,000 -> Tax = 450,000 -> Net = 9,050,000. TC2: 20 giờ, 150,000/h -> Gross=3,000,000, Tax=0."
      },
      {
        "code": "B6-07",
        "name": "Kiểm Tra Năm Nhuận & Ngày Tháng Hợp Lệ Bằng Hàm Ghép Nối",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Hàm logic trả về bool, switch expression, tái sử dụng hàm trong hàm",
        "prompt": "Xây dựng 3 hàm ghép nối: (1) static bool IsLeapYear(int y); (2) static int GetDaysInMonth(int m, int y) (gọi lại IsLeapYear cho tháng 2); (3) static bool IsValidDate(int d, int m, int y) (kiểm tra y > 0, m từ 1..12, d từ 1..GetDaysInMonth).",
        "testCases": "TC1: 29/02/2024 -> Hợp lệ; TC2: 29/02/1900 -> Không hợp lệ; TC3: 31/04/2026 -> Không hợp lệ."
      },
      {
        "code": "B6-08",
        "name": "Hàm Hình Học Khoảng Cách & So Sánh Số Thực An Toàn Với Epsilon 1e-6",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Math.Sqrt, Math.Pow, so sánh dấu phẩy động Math.Abs(a - b) < 1e-6",
        "prompt": "Viết hàm static double Distance(double x1, double y1, double x2, double y2) và hàm static bool IsClose(double a, double b) kiểm tra hai số thực có xấp xỉ nhau với sai số < 1e-6. Nhập tọa độ 3 điểm A, B, C và dùng hai hàm trên để kiểm tra 3 điểm có tạo thành tam giác vuông tại A (kiểm tra AB^2 + AC^2 xấp xỉ BC^2) hay không.",
        "testCases": "TC1: A(0,0), B(3,0), C(0,4) -> Vuông tại A; TC2: A(0,0), B(1,1), C(-1,1) (AB=AC=sqrt(2), BC=2) -> Vuông tại A nhờ 1e-6."
      },
      {
        "code": "B6-09",
        "name": "Diễn Tập Call Stack (LIFO) & Biến Che Khuất (ScopeStackDrill)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Call Stack LIFO (Push/Pop), Scope cục bộ vs cấp lớp, Shadowing",
        "prompt": "Viết chương trình ScopeStackDrill có biến static int level = 10; ở cấp lớp. Hàm Main() gọi StepA(), StepA() tạo biến cục bộ int level = 20 rồi gọi StepB(level), StepB(int x) tạo int level = x + 5 và gọi StepC(). Mỗi hàm in dòng thông báo lúc BẮT ĐẦU (PUSH) và lúc KẾT THÚC (POP) kèm giá trị level nhìn thấy được. Hãy tự dự đoán chính xác thứ tự các dòng in ra trước khi chạy.",
        "testCases": "Thứ tự PUSH: Main -> StepA(20) -> StepB(25) -> StepC(10); Thứ tự POP: StepC -> StepB -> StepA -> Main."
      },
      {
        "code": "B6-10",
        "name": "Thí Nghiệm Tung Hai Xúc Xắc 600,000 Lần (Two-Dice Simulation)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Random.Shared, mảng tần suất đếm tổng 2..12, luật số lớn",
        "prompt": "Viết hàm RollDice() trả về số nguyên 1..6. Viết hàm SimulateTwoDice(int trials) mô phỏng tung ĐỒNG THỜI 2 viên xúc xắc 600,000 lần (gọi RollDice() 2 lần rồi cộng lại, KHÔNG gộp thành Random(2, 13)!), lưu tần suất xuất hiện của từng tổng từ 2 đến 12 và in bảng tỷ lệ phần trăm đối chiếu xác suất lý thuyết (tổng 7 phải xấp xỉ ~16.67%).",
        "testCases": "Tổng cả 11 ô (2..12) đúng bằng 600,000; tổng 7 chiếm khoảng 16.5%–16.8%, tổng 2 và 12 khoảng 2.7%–2.9%."
      },
      {
        "code": "B6-11",
        "name": "Bộ Thư Viện Hàm MathHelper Gồm 5 Công Cụ Số Học",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Tổ chức nhiều hàm chuyên biệt, thiết kế thư viện hàm tĩnh",
        "prompt": "Xây dựng 5 hàm tĩnh chuẩn cho lớp tiện ích MathHelper: (1) IsPrime(int n) kiểm tra số nguyên tố; (2) Factorial(int n) trả về long tính n!; (3) Gcd(int a, int b) tìm ƯCLN Euclid bằng vòng lặp; (4) SumDigits(int n) tính tổng các chữ số; (5) PowerInt(int b, int e) tính b^e. Viết Main() kiểm thử nhanh cả 5 hàm.",
        "testCases": "IsPrime(29)=True, IsPrime(1)=False; Factorial(5)=120; Gcd(48,18)=6; SumDigits(-925)=16; PowerInt(2,10)=1024."
      },
      {
        "code": "B6-12",
        "name": "Capstone: LuckyArenaApp — Kiến Trúc Boss–Worker Đa Vòng",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Kiến trúc chương trình hoàn chỉnh, Enum trạng thái Game, Random, Scope",
        "prompt": "Xây dựng trò chơi LuckyArenaApp theo kiến trúc Boss–Worker hoàn chỉnh với vốn ban đầu balance = 1000 điểm: định nghĩa enum GameOutcome { Win, Lose, Push }. Người chơi chọn mức cược bet (bằng ReadBet hợp lệ 1..balance), tung 2 xúc xắc cùng máy (PlayerRoll vs BotRoll). Thắng được cộng +bet, thua trừ -bet, hòa (Push) giữ nguyên điểm. Chơi nhiều vòng đến khi người chơi chọn dừng hoặc balance == 0.",
        "testCases": "Cược > balance hoặc <= 0 bị bắt nhập lại; Thắng tăng balance đúng bet; Balance về 0 tự động kết thúc Game Over."
      }
    ]
  },
  {
    "session": 7,
    "title": "Hàm & Cấu Trúc Chương Trình (Phần 2): Tham Số, Overloading, Generic & Đệ Quy",
    "subtitle": "Truyền tham trị vs ref/out/in, Nạp chồng (Overloading), Optional/Named, Generic <T> (IComparable<T>) & Đệ quy",
    "reference": "Slide & Thực hành Buổi 07 | Deitel Ch. 6 (6.9–6.15) | CLO 1.4, 2.2, 3.2",
    "exercises": [
      {
        "code": "B7-01",
        "name": "[Dễ 1] Truyền Tham Trị: DoubleValue & ResetIfNegative",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Truyền tham trị (Pass-by-value), bản sao ô nhớ",
        "prompt": "Viết 2 hàm truyền tham trị thông thường: static void DoubleValue(int x) nhân đôi x bên trong hàm, và static void ResetIfNegative(int x) gán x = 0 nếu x < 0. Trong Main(), tạo int a = 10, int b = -5, gọi cả 2 hàm rồi in lại a và b để kiểm chứng biến gốc bên ngoài KHÔNG thay đổi.",
        "testCases": "a=10: trong hàm=20, ngoài Main sau khi gọi vẫn=10; b=-5: trong hàm=0, ngoài Main sau gọi vẫn=-5."
      },
      {
        "code": "B7-02",
        "name": "[Dễ 2] Hoán Đổi Bằng ref (SwapRef) & Sửa Lỗi CS0165 / CS1620",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Từ khóa ref, sửa lỗi CS0165 (chưa khởi tạo) và CS1620 (thiếu ref khi gọi)",
        "prompt": "Viết hàm static void SwapRef(ref int a, ref int b) hoán đổi trực tiếp giá trị 2 biến bên ngoài Main(). Thực hành gọi đúng SwapRef(ref x, ref y) với biến đã gán giá trị, đồng thời giải thích trong ghi chú lý do C# chặn 2 lỗi: gọi với biến chưa gán trị (CS0165) và quên chữ ref tại lời gọi (CS1620).",
        "testCases": "x=3, y=9 -> sau SwapRef(ref x, ref y): x=9, y=3."
      },
      {
        "code": "B7-03",
        "name": "[Dễ 3] Đa Kết Quả Với out: CalcSumAndDiff & Discard out _ (IsNumericString)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Tham số out trả nhiều giá trị, Discard out _",
        "prompt": "(1) Viết hàm static void CalcSumAndDiff(int a, int b, out int sum, out int diff) trả ra cả tổng và hiệu; (2) Viết hàm static bool IsNumericString(string s) chỉ kiểm tra chuỗi s có phải số nguyên hợp lệ hay không bằng int.TryParse(s, out _) sử dụng biến bỏ qua Discard (_).",
        "testCases": "CalcSumAndDiff(12, 5) -> sum=17, diff=7; IsNumericString(\"42\")=True, IsNumericString(\"4a\")=False."
      },
      {
        "code": "B7-04",
        "name": "[Dễ 4] Nạp Chồng Hàm Multiply (Overloading) & Expression-Bodied (=>)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Method Overloading (cùng tên khác tham số), ký hiệu =>",
        "prompt": "Viết 3 phiên bản nạp chồng (Overloading) cho hàm Multiply bằng cú pháp mũi tên (=>): (1) Multiply(int a, int b); (2) Multiply(int a, int b, int c); (3) Multiply(double a, double b). Gọi cả 3 hàm từ Main() với dữ liệu phù hợp.",
        "testCases": "Multiply(3,4)=12; Multiply(2,3,4)=24; Multiply(2.5,4.0)=10.0."
      },
      {
        "code": "B7-05",
        "name": "[Dễ 5] Tham Số Mặc Định (Optional) & Gọi Theo Tên (Named Arguments)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Optional Parameters, Named Arguments, tránh lỗi thứ tự CS1737",
        "prompt": "(1) Viết hàm static void GreetStudent(string name, string role = \"Sinh vien\", string greeting = \"Xin chao\") (chú ý đặt tham số mặc định ở cuối để tránh lỗi CS1737); (2) Viết hàm static void PrintBanner(string text, char border = '*', int width = 20). Gọi hàm bằng cả cách bỏ bớt đối số lẫn truyền Named Arguments (đảo thứ tự theo tên).",
        "testCases": "GreetStudent(\"An\") -> Xin chao Sinh vien An; GreetStudent(\"Binh\", greeting: \"Hi\") -> Hi Sinh vien Binh."
      },
      {
        "code": "B7-06",
        "name": "[Dễ 6] Khuôn Mẫu Hàm Generic Cơ Bản: Swap<T>, PrintTwice<T> & PrintField<TKey, TVal>",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Hàm Generic 1 kiểu <T> và nhiều kiểu <TKey, TVal>",
        "prompt": "Viết 3 hàm Generic: (1) static void Swap<T>(ref T a, ref T b) hoán đổi mọi kiểu dữ liệu; (2) static void PrintTwice<T>(T item) in giá trị 2 lần trên một dòng; (3) static void PrintField<TKey, TVal>(TKey key, TVal val) in cặp khóa–giá trị theo dạng [key]: val. Kiểm thử Swap với cả int và string.",
        "testCases": "Swap(10, 20) -> 20, 10; Swap(\"A\", \"B\") -> \"B\", \"A\"; PrintTwice(3.14) -> 3.14 | 3.14; PrintField(\"ID\", 101) -> [ID]: 101."
      },
      {
        "code": "B7-07",
        "name": "[Dễ 7] Ràng Buộc Generic Constraint: MinTwo<T> & Clamp<T> (IComparable<T>)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Generic Constraint where T : IComparable<T>, phương thức CompareTo",
        "prompt": "Viết 2 hàm Generic có ràng buộc so sánh: (1) static T MinTwo<T>(T a, T b) where T : IComparable<T> trả về giá trị nhỏ hơn; (2) static T Clamp<T>(T val, T min, T max) where T : IComparable<T> ép giá trị val nằm trong đoạn [min, max] (nhỏ hơn min thì trả min, lớn hơn max thì trả max). Chạy thử trên int, double và string.",
        "testCases": "MinTwo(15, 8)=8; MinTwo(\"Cam\", \"Binh\")=\"Binh\"; Clamp(12.5, 0.0, 10.0)=10.0; Clamp(-2, 0, 100)=0."
      },
      {
        "code": "B7-08",
        "name": "[Dễ 8] Đệ Quy Khởi Động: Factorial(n), PrintDesc(n) & PrintAsc(n)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Base Case, Recursive Step, khác biệt vị trí lệnh trước vs sau lời gọi đệ quy",
        "prompt": "Viết 3 hàm đệ quy cơ bản: (1) static long Factorial(int n) tính n!; (2) static void PrintDesc(int n) in dãy giảm dần n n-1 ... 1; (3) static void PrintAsc(int n) in dãy tăng dần 1 2 ... n mà KHÔNG dùng biến đếm phụ hay vòng lặp — chỉ đảo vị trí câu lệnh Console.Write.",
        "testCases": "Factorial(5)=120, Factorial(0)=1; PrintDesc(5)='5 4 3 2 1'; PrintAsc(5)='1 2 3 4 5'."
      },
      {
        "code": "B7-09",
        "name": "[Dễ 9] Đệ Quy Số Học: SumEven(n), CountDigits(n) & PowSimple(a, b)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Công thức truy hồi đệ quy trên số nguyên",
        "prompt": "Viết 3 hàm đệ quy hoàn toàn không dùng vòng lặp for/while: (1) static int SumEven(int n) tính tổng các số chẵn từ 2 đến n (n >= 0); (2) static int CountDigits(int n) đếm số chữ số của số nguyên dương n (n = 0 tính 1 chữ số); (3) static long PowSimple(int a, int b) tính a^b (b >= 0).",
        "testCases": "SumEven(7)=12 (2+4+6); CountDigits(2026)=4, CountDigits(0)=1; PowSimple(3,4)=81, PowSimple(5,0)=1."
      },
      {
        "code": "B7-10",
        "name": "[Trung bình 1] SplitTime, DivideWithRemainder (out/bool) & Tham Chiếu Chỉ-Đọc (in)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Kết hợp return bool báo thành công + out dữ liệu, từ khóa in bảo vệ read-only",
        "prompt": "(1) Viết SplitTime(int totalSeconds, out int hours, out int mins, out int secs) quy đổi giây sang giờ/phút/giây; (2) Viết static bool DivideWithRemainder(int a, int b, out int quot, out int rem) trả về false (gán 0 cho out) nếu b == 0, ngược lại trả true kèm thương và số dư; (3) Viết static double CalcDistanceFromOrigin(in double x, in double y) dùng từ khóa in.",
        "testCases": "SplitTime(3665) -> 1h 1m 5s; DivideWithRemainder(17, 5) -> True, q=3, r=2; DivideWithRemainder(10, 0) -> False, q=0, r=0."
      },
      {
        "code": "B7-11",
        "name": "[Trung bình 2] CalcFinalPrice (Overload + Optional) & CountOccurrences<T>",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Nạp chồng kết hợp Optional/Named, Generic duyệt mảng với EqualityComparer<T>",
        "prompt": "(1) Viết CalcFinalPrice(decimal basePrice, decimal discountRate = 0.0m, decimal vatRate = 0.08m) và bản nạp chồng nhận thêm quantity (int qty, decimal unitPrice, ...) tính tổng tiền sau giảm giá và VAT; (2) Viết hàm Generic static int CountOccurrences<T>(T[] arr, T target) đếm số lần target xuất hiện trong mảng bằng EqualityComparer<T>.Default.Equals(item, target).",
        "testCases": "CalcFinalPrice(1000, discountRate: 0.1m) -> 900 * 1.08 = 972; CountOccurrences({1,2,2,3}, 2) = 2; CountOccurrences({\"C#\",\"Java\",\"C#\"}, \"C#\") = 2."
      },
      {
        "code": "B7-12",
        "name": "[Trung bình 3] Thuật Toán Euclid GCD, PrintBinary(n) & FibRec vs FibLoop",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Đệ quy Euclid, Unwinding in nhị phân, Hiệu năng O(2^n) vs O(n)",
        "prompt": "(1) Viết GCD(int a, int b) đệ quy theo Euclid: nếu b == 0 trả a, ngược lại GCD(b, a % b); (2) Viết PrintBinary(int n) in dạng nhị phân của số nguyên không âm n bằng đệ quy; (3) Viết cả FibRec(n) (đệ quy cây) lẫn FibLoop(n) (vòng lặp) và thử tính Fibonacci tại n = 40 để cảm nhận chênh lệch tốc độ.",
        "testCases": "GCD(56, 98)=14; PrintBinary(13)='1101', PrintBinary(0)='0'; FibLoop(40)=102334155 == FibRec(40)."
      },
      {
        "code": "B7-13",
        "name": "[Trung bình 4] Mini-Lab: SolveQuadratic (out) + Swap<T> + PowerRec (O(log n))",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Tổng hợp out đa nghiệm, Generic <T>, Đệ quy chia đôi lũy thừa nhanh",
        "prompt": "Hoàn thành Mini-Lab tích hợp 3 kỹ thuật: (1) static int SolveQuadratic(double a, double b, double c, out double x1, out double x2) giải ax^2+bx+c=0 trả về số lượng nghiệm (0, 1, 2, hoặc -1 nếu vô số nghiệm) và gán đúng x1, x2; (2) Dùng Swap<T> để đảm bảo x1 <= x2 khi có 2 nghiệm; (3) Viết PowerRec(double x, int n) đệ quy chia đôi O(log n).",
        "testCases": "SolveQuadratic(1, -5, 6) -> 2 nghiệm x1=2, x2=3; (0, 2, -8) -> 1 nghiệm x1=x2=4; (1, 0, 1) -> 0 nghiệm; PowerRec(2, 10)=1024."
      },
      {
        "code": "B7-14",
        "name": "[Khó 1] SortThreeRef, WithdrawSafe (ref + out) & SortThreeGeneric<T>",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Kết hợp ref + out trong giao dịch ngân hàng, sắp xếp Generic với IComparable<T>",
        "prompt": "(1) Viết SortThreeRef(ref int a, ref int b, ref int c) sắp xếp 3 biến tăng dần tại chỗ; (2) Viết static bool WithdrawSafe(ref decimal balance, decimal amount, out string message) kiểm tra rút tiền an toàn (amount <= 0 hoặc > balance thì không trừ số dư và trả thông báo lỗi, hợp lệ thì trừ trực tiếp vào balance); (3) Nâng cấp SortThreeRef thành SortThreeGeneric<T>(ref T a, ref T b, ref T c) where T : IComparable<T>.",
        "testCases": "SortThreeGeneric(ref \"Z\", ref \"A\", ref \"M\") -> \"A\", \"M\", \"Z\"; WithdrawSafe(1000, 1500) -> False, balance vẫn 1000; WithdrawSafe(1000, 400) -> True, balance=600."
      },
      {
        "code": "B7-15",
        "name": "[Khó 2] Đệ Quy Hai Con Trỏ IsPalindromeRec & Mảng Đệ Quy ArrayMathHelper",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Đệ quy chuỗi 2 chỉ số (left, right), đệ quy trên mảng (Sum, Max, Reverse)",
        "prompt": "(1) Viết static bool IsPalindromeRec(string s, int left, int right) kiểm tra chuỗi đối xứng không dùng vòng lặp và không tạo chuỗi cắt con Substring; (2) Xây dựng bộ hàm ArrayMathHelper hoàn toàn bằng đệ quy: SumArrayRec(int[] a, int n), MaxArrayRec(int[] a, int n) và ReverseArrayRec(int[] a, int left, int right) đảo ngược mảng tại chỗ.",
        "testCases": "IsPalindromeRec(\"radar\", 0, 4)=True, (\"hello\", 0, 4)=False; Array {3, 9, 2, 7} -> Sum=21, Max=9, Reverse={7, 2, 9, 3}."
      },
      {
        "code": "B7-16",
        "name": "[Khó 3] Capstone: AlgoExplorerApp & Bài Toán Tháp Hà Nội (Hanoi 2^n - 1)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Đệ quy phân rã bài toán Tháp Hà Nội, ref đếm bước di chuyển, Menu tích hợp",
        "prompt": "Xây dựng ứng dụng menu AlgoExplorerApp tích hợp thuật toán Tháp Hà Nội: viết static void Hanoi(int n, char src, char aux, char dst, ref long steps) in từng bước di chuyển n đĩa từ cọc nguồn src sang cọc đích dst qua cọc trung gian aux, đồng thời đếm tổng số bước thực tế bằng biến ref steps để kiểm chứng công thức toán học 2^n - 1 (ví dụ n=3 là 7 bước, n=4 là 15 bước).",
        "testCases": "TC1: n=1 -> 1 bước (A -> C); TC2: n=3 -> 7 bước đúng thứ tự; TC3: n=4 -> 15 bước (2^4 - 1 = 15)."
      }
    ]
  },
  {
    "session": 8,
    "title": "Buổi 08: Chương 4 (Phần 1) — Lưu Đồ, Mã Giả, Khối Lệnh {} & Cấu Trúc Rẽ Nhánh If–Else",
    "subtitle": "Đề cương Mục 4.1–4.4 & Deitel Ch. 5 (5.1–5.7): 5 ký hiệu Flowchart ISO, Mã giả Top-Down, Đoản mạch &&/||, Guard Clauses, 4 bẫy If–Else & Kiểm thử Biên",
    "reference": "Slide & Thực hành Buổi 08 (BaiTapCShape.pdf tr. 57–76) | Deitel Ch. 5 | CLO 8.1–8.4",
    "exercises": [
      {
        "code": "B8-01",
        "name": "[Dễ 1] Chuyển Đổi Nhiệt Độ & Cảnh Báo Sốt Từ Mã Giả (Bài 1.3)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Ánh xạ Mã giả 1-1 sang C#, tránh bẫy chia nguyên 9/5 = 1",
        "prompt": "Cài đặt chương trình C# (.NET 8) ánh xạ 1-1 đoạn mã giả: Nhập nhiệt độ độ C (double celsius bằng TryParse); tính độ F = celsius * 9.0 / 5.0 + 32; nếu celsius >= 37.5 in \"Canh bao: Co dau hieu sot!\", ngược lại in \"Nhiet do binh thuong\", kèm nhiệt độ F làm tròn 1 chữ số thập phân (:F1).",
        "testCases": "celsius = 36.6 -> 97.9 F, \"Nhiet do binh thuong\"; celsius = 38.2 -> 100.8 F, \"Canh bao: Co dau hieu sot!\"."
      },
      {
        "code": "B8-02",
        "name": "[Dễ 2] Lính Canh Tìm Min 3 Số (FindMinOfThree) & Chia Hết Cho 3 Và 5 (Bài 1.4–1.5)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Mã giả kỹ thuật lính canh min = a, toán tử && và phép chia lấy dư %",
        "prompt": "Viết 2 hàm static: (1) static int FindMinOfThree(int a, int b, int c) dùng biến lính canh min = a (chỉ 2 câu if rời); (2) static string CheckDiv3And5(int n) trả về \"Chia het cho 3 va 5\" nếu n % 3 == 0 && n % 5 == 0, ngược lại trả về \"Khong chia het cho ca 3 va 5\".",
        "testCases": "FindMinOfThree(15, 7, 22)=7; FindMinOfThree(-5, -12, -5)=-12; CheckDiv3And5(30)='Chia het...'; CheckDiv3And5(10)='Khong chia het...'."
      },
      {
        "code": "B8-03",
        "name": "[Dễ 3] Kiểm Tra Tuổi Bầu Cử & Tính Lương Làm Thêm Giờ 1.5x (Bài 2.3–2.4)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Rẽ nhánh if/else đơn-đôi, kiểu decimal chính xác cho tiền lương",
        "prompt": "Viết 2 hàm static: (1) CheckVotingAge(int age): chặn age < 0 báo lỗi, >= 18 in \"Du 18 tuoi: Co quyen bau cu va thi bang lai A1!\", ngược lại in số năm còn thiếu (18 - age); (2) static decimal CalcWeeklySalary(double hours, decimal hourlyRate): <= 40h trả (decimal)hours * hourlyRate, > 40h phần vượt nhân hệ số 1.5m.",
        "testCases": "CheckVotingAge(16) -> con thieu 2 nam; CalcWeeklySalary(38, 50000m) = 1,900,000đ; CalcWeeklySalary(45, 50000m) = 2,375,000đ."
      },
      {
        "code": "B8-04",
        "name": "[Dễ 4] Thực Hành Toán Tử 3 Ngôi (? :) Trong Chuỗi Nội Suy (Bài 2.5)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Conditional operator ? :, bọc ngoặc tròn (?:) trong chuỗi nội suy $\"...\"",
        "prompt": "KHÔNG dùng từ khóa if, chỉ dùng toán tử 3 ngôi (? :) viết 3 yêu cầu: (1) static int MyAbs(int n) => ... trả trị tuyệt đối của n; (2) static int MaxTwo(int a, int b) => ... trả số lớn hơn giữa a và b; (3) In thông báo đúng ngữ pháp số ít/nhiều tiếng Anh dạng $\"Ban co {files} {(files <= 1 ? \"file\" : \"files\")}\".",
        "testCases": "MyAbs(-17)=17, MyAbs(9)=9; MaxTwo(12, 25)=25; files=1 -> \"Ban co 1 file\"; files=5 -> \"Ban co 5 files\"."
      },
      {
        "code": "B8-05",
        "name": "[Dễ 5] Phân Loại Thời Tiết Theo Nhiệt Độ Bậc Thang (Bài 3.3)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Chuỗi bậc thang if...else if...else giảm dần đúng thứ tự không nuốt nhánh",
        "prompt": "Viết hàm static string ClassifyTemperature(double tempC) phân loại cảm giác thời tiết theo các mốc giảm dần: >= 37 -> \"Nang nong gay gat\"; >= 28 -> \"Nong am\"; >= 20 -> \"Mat me ly tuong\"; >= 12 -> \"Se lanh\"; < 12 -> \"Ret dam / Lanh gia\". Kiểm thử đầy đủ các điểm biên 11.9, 12, 20, 28, 37.",
        "testCases": "ClassifyTemperature(38)=\"Nang nong gay gat\"; (28)=\"Nong am\"; (22)=\"Mat me ly tuong\"; (12)=\"Se lanh\"; (9)=\"Ret dam / Lanh gia\"."
      },
      {
        "code": "B8-06",
        "name": "[Dễ 6] Săn & Sửa 3 Bẫy Lỗi If–Else Trong CheckSpeed (Bài 3.4)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Câu lệnh rỗng ';', bẫy Dangling-Else thiếu {} và xếp ngược thứ tự bậc thang",
        "prompt": "Chép và sửa lại hàm CheckSpeed(int speed) đang gài 3 lỗi: (1) có dấu ';' ngay sau if (speed < 0); (2) 2 lệnh if lồng thiếu {} dẫn tới Dangling-Else; (3) nhánh speed >= 65 đặt trước speed >= 80 khiến xe chạy 95 km/h bị nuốt nhánh. Viết bản sửa sạch dùng {} và đúng thứ tự ngưỡng từ cao xuống thấp.",
        "testCases": "CheckSpeed(-5)=\"Loi am\"; CheckSpeed(30)=\"Di cham <= 40\"; CheckSpeed(55)=\"Binh thuong\"; CheckSpeed(72)=\"Vuot nhe\"; CheckSpeed(95)=\"Phat nguoi!\"."
      },
      {
        "code": "B8-07",
        "name": "[Dễ 7] Làm Phẳng Nested If Bằng Guard Clauses: EvaluateScholarship (Bài 3.5)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Kỹ thuật Clean Code Guard Clauses (return sớm), kiểm tra biên dữ liệu [0..10] / [0..100]",
        "prompt": "Viết hàm static string EvaluateScholarship(double gpa, int drl, bool noRetake) sử dụng Guard Clauses phẳng (không lồng if sâu): kiểm tra ngoài biên gpa ngoài [0..10] hoặc drl ngoài [0..100] trước, rồi kiểm tra lần lượt noRetake == false, gpa < 8.0, drl < 80 để thông báo rõ lý do trượt, đạt hết mới trả về \"Dat Hoc Bong!\".",
        "testCases": "(-1, 90, true)->\"Loi: GPA ngoai [0..10]\"; (8.5, 90, false)->\"Truot: Co mon thi lai\"; (7.8, 90, true)->\"Truot: GPA < 8.0\"; (8.6, 85, true)->\"Dat Hoc Bong!\"."
      },
      {
        "code": "B8-08",
        "name": "[Dễ 8] Tính Cước Taxi Lũy Tiến & Tiền Điện Sinh Hoạt (decimal) (Bài 4.3)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Ánh xạ mã giả tính tiền bậc thang, kiểu decimal hậu tố m",
        "prompt": "Từ mã giả tính cước Taxi bậc thang, cài đặt hàm static decimal CalcTaxiFare(double km): chặn km <= 0 trả về -1m; nếu km <= 1.0 cước = 15,000m; nếu <= 10.0 cước = 15,000m + ((decimal)km - 1m) * 12,000m; nếu > 10.0 cước = 15,000m + 9m * 12,000m + ((decimal)km - 10m) * 10,000m.",
        "testCases": "CalcTaxiFare(0.8)=15,000đ; CalcTaxiFare(5.0)=63,000đ; CalcTaxiFare(15.0)=173,000đ; CalcTaxiFare(-2)=-1m."
      },
      {
        "code": "B8-09",
        "name": "[Dễ 9] Phạt Sách Thư Viện & Viết Helper Kiểm Thử AssertTest (Bài 4.4–4.5)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Kiểm thử biên tự động (PASS/FAIL), tham số out decimal + bậc thang điều kiện",
        "prompt": "(1) Viết hàm static string ClassifyGrade(double gpa) (A+:>=9.0, A:>=8.0, B:>=6.5, C:>=5.0, F:<5.0, ngoài [0..10] báo \"Loi\"); (2) Viết helper AssertTest(string tcName, double gpa, string expected) in [PASS]/[FAIL]; (3) Viết static string CalcLibraryFine(int lateDays, out decimal fine): 1..5 ngày 2k/ngày, 6..14 ngày thêm 5k/ngày vượt, >=15 ngày cộng phạt khóa thẻ 50,000đ.",
        "testCases": "AssertTest cho 6 mốc biên (-0.5, 0, 4.99, 5.0, 8.0, 9.0); CalcLibraryFine(10) -> fine=35,000đ; (16) -> fine=5*2k + 11*5k + 50k = 115,000đ."
      },
      {
        "code": "B8-10",
        "name": "[Trung bình 1] Flowchart + Mã Giả + Hàm Kiểm Tra Năm Nhuận IsLeapYear (Bài 1.6)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Biểu thức bool phức hợp (400 / 4 / 100), kiểm tra năm thế kỷ 1900 vs 2000",
        "prompt": "Xây dựng hàm static bool IsLeapYear(int year) theo quy tắc lịch Dương lịch: trả về true khi (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0). Trong Main(), đọc năm bằng int.TryParse và dùng Guard Clause chặn year <= 0 trước khi gọi IsLeapYear.",
        "testCases": "TC1: 2024 -> True; TC2: 2000 -> True; TC3: 1900 -> False (bẫy chia hết 100!); TC4: 2026 -> False; TC5: -400 -> Báo lỗi year <= 0."
      },
      {
        "code": "B8-11",
        "name": "[Trung bình 2] Bảo Vệ Đầu Vào Với Đoản Mạch && / || (Null & Chia 0) (Bài 2.6)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Short-Circuit Evaluation tránh NullReferenceException và DivideByZeroException",
        "prompt": "Viết 2 hàm BẮT BUỘC tận dụng Short-Circuit Evaluation để không bao giờ phát sinh Exception: (1) static bool IsValidPinCode(string pin) trả true khi pin != null && pin.Length == 6 && pin[0] != '0'; (2) static bool IsRatioAbove(int a, int b, double threshold) trả true khi b != 0 && ((double)a / b >= threshold).",
        "testCases": "IsValidPinCode(null)=False (không crash NullReferenceException!); (\"123456\")=True; (\"012345\")=False; IsRatioAbove(10, 0, 2.0)=False."
      },
      {
        "code": "B8-12",
        "name": "[Trung bình 3] Đánh Giá BMI Chuẩn WHO & Phí Gửi Xe Thông Minh (Bài 3.6 & 4.6)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Guard Clauses chia 0, bậc thang điểm gãy WHO, Nested Conditions + Vé tháng",
        "prompt": "(1) Viết ClassifyBMI(double weightKg, double heightM) chặn weightKg <= 0 || heightM <= 0, phân loại BMI < 18.5 (Gay), < 25.0 (Binh thuong), < 30.0 (Thua can), >= 30.0 (Beo phi); (2) Viết CalcParkingFee(int vehicleType, bool isOvernight, bool hasMonthlyPass): Xe máy (1): 5k + 15k qua đêm; Ô tô (2): 20k + 50k qua đêm; Thẻ tháng giảm 50% tổng phí; khác 1/2 trả -1m.",
        "testCases": "BMI(72.25, 1.70)=25.00->\"Thua can\"; BMI(60, 0)->\"Bao loi\"; CalcParkingFee(1, true, false)=20,000đ; CalcParkingFee(2, true, true)=35,000đ; (9,false,false)=-1m."
      },
      {
        "code": "B8-13",
        "name": "[Trung bình 4] Mini-Lab Trọng Tâm: Hệ Thống Kiểm Tra Ngày Hợp Lệ IsValidDate (Bài 5.2)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Kiến trúc Boss–Worker 3 hàm, toán tử 3 ngôi trong tháng 2, 7 Edge Cases",
        "prompt": "Hoàn thành Mini-Lab tách đúng 3 hàm static: (1) IsLeapYear(int year); (2) GetDaysInMonth(int month, int year) dùng (IsLeapYear(year) ? 29 : 28) cho tháng 2, nhóm 30 ngày (4,6,9,11) và 31 ngày còn lại (ngoài 1..12 trả 0); (3) IsValidDate(int d, int m, int y) dùng Guard Clauses. Kiểm thử đủ 7 test cases trong Main().",
        "testCases": "29/02/2024->Hop le; 29/02/2023->Khong hop le; 29/02/1900->Khong hop le; 29/02/2000->Hop le; 31/04/2026->Khong hop le; 00/05/2026->Khong hop le; 15/13/2026->Khong hop le."
      },
      {
        "code": "B8-14",
        "name": "[Khó 1] Biện Luận PT Bậc Nhất (-0.00) & Giao Dịch ATM An Toàn Đa Điều Kiện (Bài 1.7 & 2.7)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Top-Down ax + b = 0 xử lý chuẩn IEEE-754 '-0.00', kết hợp ref + out + decimal",
        "prompt": "(1) Viết static string SolveLinearEquation(double a, double b) xét đủ 3 nhánh toán học và xử lý if (Math.Abs(x) < 1e-9) x = 0; để không in ra '-0.00'; (2) Viết static bool WithdrawATM(ref decimal balance, decimal amount, out string message): số rút > 0 và chia hết 50,000đ, tối đa 5,000,000đ/lần và balance - amount >= 50,000đ duy trì tài khoản.",
        "testCases": "SolveLinear(0, 0)->Vo so nghiem; (0, 5)->Vo nghiem; (2, 0)->x = 0.00; WithdrawATM(balance=1,000,000, 960,000)->False (lệch bội 50k/thiếu số dư tối thiểu); (1,000,000, 500,000)->True, balance=500,000."
      },
      {
        "code": "B8-15",
        "name": "[Khó 2] Tam Giác Với EPSILON 1e-4 & Đánh Giá Tín Dụng Ngân Hàng AssessCreditRisk (Bài 3.7 & 4.7)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Thứ tự Đều -> Vuông Cân -> Vuông/Cân với Math.Abs < 1e-4, Guard Clauses ngân hàng",
        "prompt": "(1) Viết ClassifyTriangle(double a, double b, double c) dùng Eq(x,y) => Math.Abs(x-y) < 1e-4 nhận diện đúng (1, 1, 1.414214) là \"Tam giac Vuong Can\" và (5, 5, 5) là \"Tam giac Deu\"; (2) Viết AssessCreditRisk(int age, decimal income, double dtiRatio, bool hasBadDebt) chặn tuổi <18 hoặc >70, nợ xấu, income < 5tr, dtiRatio > 0.6 trước khi phân Hạng A/B/C.",
        "testCases": "ClassifyTriangle(1,1,Math.Sqrt(2))->Vuong Can; (1,2,3)->Khong phai tam giac; AssessCreditRisk(28, 30000000m, 0.2, false)->HANG A; hasBadDebt=true->TU CHOI."
      },
      {
        "code": "B8-16",
        "name": "[Khó 3] Capstone Buổi 08: Hệ Thống Điều Phối Nghiệp Vụ DecisionStudioApp (Bài 5.3)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Ứng dụng Menu tích hợp 4 module (Thuế/Điện decimal, Tam giác EPSILON, IsValidDate, Tín dụng)",
        "prompt": "Xây dựng ứng dụng Console DecisionStudioApp với Menu chọn 1..4 (dùng TryParse an toàn): [1] Tính Thuế TNCN / Tiền điện bậc thang (decimal); [2] Phân tích & Phân loại Tam giác (double + EPSILON 1e-4); [3] Kiểm tra Ngày hợp lệ (IsValidDate) + Auto-Test 7 Edge Cases; [4] Đánh giá Rủi ro Tín dụng & Phí Gửi Xe (Guard Clauses). Yêu cầu nộp kèm Flowchart/Mã giả cho tối thiểu 2 chức năng.",
        "testCases": "Auto-Test đạt 100% các biên: 29/02/1900=False, 29/02/2000=True; Thuế 25tr = 2,350,000đ; Tam giác (1,1,1.414214)=Vuong Can; Nhập chữ ở Menu không bị crash."
      }
    ]
  },
  {
    "session": 9,
    "title": "Buổi 09: Chương 4 (Phần 2) — Cấu Trúc Switch–Case, So Sánh If–Else vs Switch & Pattern Matching",
    "subtitle": "Đề cương Mục 4.5–4.6 & Deitel Ch. 6 (6.8–6.9): CS0163, Case Stacking, score/10, char/string/enum, switch Expression, Jump Table & Mini-Lab Quầy Đồ Uống IT26M",
    "reference": "Slide & Thực hành Buổi 09 (BaiTapCShape.pdf tr. 77–98) | Deitel Ch. 6 (6.8–6.9) | CLO 9.1–9.4",
    "exercises": [
      {
        "code": "B9-01",
        "name": "[Dễ 1] Thứ Trong Tuần & Ngày Làm Việc / Cuối Tuần (Case Stacking) (Bài 1.3)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Cú pháp switch–case–break–default trên int, kỹ thuật Case Stacking",
        "prompt": "Viết hàm static string ClassifyWeekDay(int day) nhận số nguyên 2..8: dùng Case Stacking gom case 2..6 trả về \"Ngay lam viec (Hanh chinh)\"; gom case 7, 8 trả về \"Cuoi tuan (Nghi ngoi)\"; mọi số khác trả về \"Ma ngay khong hop le\". Trong Main() dùng int.TryParse nhập an toàn.",
        "testCases": "ClassifyWeekDay(2)->\"Ngay lam viec...\"; ClassifyWeekDay(7)->\"Cuoi tuan...\"; ClassifyWeekDay(9)->\"Ma ngay khong hop le\"."
      },
      {
        "code": "B9-02",
        "name": "[Dễ 2] Đếm Số Ngày Trong Tháng & Quý / Mùa Trong Năm (Bài 1.1 & 1.4)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Case Stacking đa nhóm (31 / 30 / 28-29 ngày), tham số out + switch",
        "prompt": "Viết 2 hàm static: (1) GetDaysInMonth(int month, int year) dùng Case Stacking nhóm 31 ngày, nhóm 30 ngày, tháng 2 xét năm nhuận và default trả 0; (2) TryGetQuarterAndSeason(int month, out int quarter, out string season) ánh xạ 1..12 sang Quý 1..4 và Xuan/Ha/Thu/Dong (ngoài 1..12 trả false, 0, \"Khong hop le\").",
        "testCases": "GetDaysInMonth(2, 2024)=29; (2, 1900)=28; (4, 2026)=30; (13, 2026)=0; TryGetQuarterAndSeason(8)->true, quarter=3, season=\"Thu\"."
      },
      {
        "code": "B9-03",
        "name": "[Dễ 3] Quy Đổi Điểm Hệ 100 Sang Điểm Chữ & GPA 4.0 Bằng Chia Nguyên (Bài 1.2 & 1.5)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Kỹ thuật Deitel Fig. 6.9 (switch(score / 10)), Guard Clause chặn ngoài [0..100]",
        "prompt": "Viết hàm static string ConvertToGpa4(int score, out double gpa4): BẮT BUỘC đặt Guard Clause chặn score < 0 || score > 100 trước, rồi dùng switch (score / 10) với case 10: case 9: -> \"A\" (4.0), case 8 -> \"B\" (3.0), case 7 -> \"C\" (2.0), case 6 -> \"D\" (1.0), default -> \"F\" (0.0).",
        "testCases": "(96)->\"A\", 4.0; (85)->\"B\", 3.0; (48)->\"F\", 0.0; (105)->Loi ngoai [0..100], -1; (-5)->Loi ngoai [0..100], -1."
      },
      {
        "code": "B9-04",
        "name": "[Dễ 4] Máy Tính Bốn Phép Toán An Toàn Với char + out (Bài 2.1)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Switch trên kiểu char ('+', '-', '*', '/'), bảo vệ chia 0 bằng Math.Abs < 1e-12",
        "prompt": "Viết hàm static bool TryCalculate(double a, char op, double b, out double result, out string error) xử lý '+', '-', '*', '/'; tại nhánh '/' kiểm tra Math.Abs(b) < 1e-12 để gán error=\"Khong the chia cho 0!\" và trả false; nhánh default báo lỗi phép toán lạ.",
        "testCases": "(15, '+', 4.5)->true, 19.50; (20, '/', 0)->false, \"Khong the chia cho 0!\"; (9, '^', 2)->false, \"Phep toan '^' khong duoc ho tro!\"."
      },
      {
        "code": "B9-05",
        "name": "[Dễ 5] Phân Loại Ký Tự Thông Minh Với Switch Expression C# 9+ (Bài 2.3)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Relational Pattern (>= '0' and <= '9'), or Pattern trên char, Discard '_'",
        "prompt": "Viết hàm static string ClassifyChar(char ch) chỉ dùng 1 biểu thức switch Expression C# 9+: phân biệt Nguyên âm (a,e,i,o,u cả HOA/thường), Chữ số (>= '0' and <= '9'), Toán tử số học ('+','-','*','/','%'), Phụ âm chữ cái còn lại, và nhánh '_' trả về \"Ky tu dac biet / Khoang trang\".",
        "testCases": "('E')->\"Nguyen am\"; ('7')->\"Chu so\"; ('k')->\"Phu am\"; ('/')->\"Toan tu\"; ('@')->\"Ky tu dac biet\"."
      },
      {
        "code": "B9-06",
        "name": "[Dễ 6] Case Study AutoPolicy (Deitel Fig. 6.11) & Chuẩn Hóa String (Bài 2.2 & 2.4)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Switch trực tiếp trên string, chống null/cách/chữ thường (raw ?? \"\").Trim().ToUpperInvariant()",
        "prompt": "Cài đặt lại Case Study AutoPolicy (Fig. 6.11) với hàm static string DescribeUsState(string code, out bool isNoFault): chuẩn hóa code chống null/khoảng trắng; 8 bang No-Fault (CT, MA, ME, NH, NJ, NY, PA, VT) trả về tên bang + isNoFault=true; TX/CA/FL trả tên bang + false; còn lại báo chưa có trong danh bạ.",
        "testCases": "(\" pa \")->New York/Pennsylvania No-Fault=true; (null)->Khong hop le, false; (\"TX\")->Texas Traditional, false."
      },
      {
        "code": "B9-07",
        "name": "[Dễ 7] Chuyển Đổi Enum TransportMode Sang Switch Expression (Bài 2.5)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Kết hợp enum (Buổi 6) với switch Expression (=>, _), loại bỏ Magic Numbers",
        "prompt": "Định nghĩa enum TransportMode { Walk, Bicycle, Motorbike, Car, Metro }. Viết hàm static decimal EstimateTravelCost(TransportMode mode, double distanceKm): chặn distanceKm <= 0 trả -1m; dùng switch Expression: Walk/Bicycle -> 0m; Motorbike -> (decimal)distanceKm * 2_500m; Car -> (decimal)distanceKm * 12_000m; Metro -> 15_000m đồng giá.",
        "testCases": "(TransportMode.Motorbike, 10)->25,000đ; (TransportMode.Car, 5)->60,000đ; (TransportMode.Metro, 12)->15,000đ."
      },
      {
        "code": "B9-08",
        "name": "[Dễ 8] Phòng Lab Săn Lỗi: Vá 4 Lỗi CS0163, CS0152, CS0150 & CS0128 (Bài 3.2 & 3.4)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Sửa bẫy rơi xuyên, trùng nhãn, nhãn biến thường, trùng biến cục bộ & chuỗi thô",
        "prompt": "Viết hàm ClassifyChannelFixed(string rawChannel, int promoTier) đã sửa triệt để 4 lỗi kinh điển (ghi rõ trong comment nguyên nhân CS0163, CS0152, CS0150, CS0128 và bẫy chuỗi thô): dùng const int TIER_FLASH = 1, chuẩn hóa chuỗi, dùng break và tách phạm vi biến rõ ràng.",
        "testCases": "(\"  app \", 1)->\"Kenh Online [Flash Sale]\"; (\"POS\", 2)->\"Tai quay [Tich diem x2]\"; (\"ZALO\", 9)->\"Kenh khac [Thuong]\"."
      },
      {
        "code": "B9-09",
        "name": "[Dễ 9] Refactor Chuỗi If 7 Nhánh & Menu ATM Mô Phỏng 1 Lượt (Bài 3.5 & 4.3)",
        "level": "Dễ (Cấp 1/3)",
        "difficulty": "easy",
        "topic": "Switch Expression cho HTTP Code, tách ShowMenu + int.TryParse -> -1 + switch Dispatcher",
        "prompt": "(1) Refactor chuỗi if/else HTTP Status Code (200, 201, 400, 401, 403, 404, 500, 502 or 503) thành 1 biểu thức switch Expression; (2) Viết Menu ATM 1 lượt với số dư 5,000,000đ: 1 Xem số dư, 2 Rút tiền (bội 50,000đ), 3 Nạp tiền, 4 Đổi PIN, 0 Thoát; đọc lựa chọn bằng int.TryParse trả -1 nếu gõ chữ.",
        "testCases": "ExplainHttp(503)->\"Bad Gateway / Service Unavailable\"; Nhập chữ 'abc' ở Menu ATM -> vào nhánh default báo lỗi không bị crash."
      },
      {
        "code": "B9-10",
        "name": "[Trung bình 1] Điều Khiển Đèn Giao Thông (goto case) & Học Bổng Relational + when (Bài 1.6 & 2.6)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "goto case tường minh, Relational Pattern + Case Guard 'when' tránh lỗi thứ tự",
        "prompt": "(1) Viết SimulateTrafficLight(int signalCode): 1 Xanh, 2 Vang, 3 Do, 4 Chop vang, riêng 99 dùng goto case 3 cảnh báo khẩn cấp; (2) Viết EvaluateScholarship(double gpa, int credits, bool hasWarning): dùng Guard chặn kỷ luật/sai biên, rồi dùng gpa switch với >= 9.0 when credits >= 15 (100%), >= 8.0 when credits >= 15 (50%), >= 7.0 when credits >= 12 (Khuyến khích).",
        "testCases": "SimulateTrafficLight(99)->\"[KHAN CAP] -> Do\"; EvaluateScholarship(9.2, 14, false)->KHÔNG được 100% vì thiếu tín chỉ (credits < 15)!"
      },
      {
        "code": "B9-11",
        "name": "[Trung bình 2] Trạm Thu Phí BOT Thông Minh GetTollFee & ePass Mở Rộng (Bài 4.2 & 4.6)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Tách switch phẳng tránh lồng sâu, chuẩn hóa kép, decimal chính xác tiền tệ",
        "prompt": "Viết hàm static decimal CalcElectronicToll(string vehicleType, string passType, bool isPeakHour): xe \"CUUTHUONG\" hoặc \"CONGVU\" trả 0m; xe thường (XEMAY 5k, OTO4 35k, OTOTAI 75k, CONTAINER 140k) nhân 1.15m nếu isPeakHour; cuối cùng nhân hệ số vé passType (\"LUOT\" x1.0, \"THANG\" x0.70, \"QUY\" x0.60); sai một trong hai mã trả -1m.",
        "testCases": "(\"oto4\",\"luot\",true)=40,250đ; (\"OTOTAI\",\"THANG\",false)=52,500đ; (\"Container\",\"QUY\",true)=96,600đ; (\" cuuthuong \",\"LUOT\",true)=0đ; sai pass/xe=-1m."
      },
      {
        "code": "B9-12",
        "name": "[Trung bình 3] Mini-Lab Trọng Tâm: Quầy Order Đồ Uống IT26M (6 Test Cases) (Bài 5.2)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Kiến trúc Boss–Worker 3 hàm (switch statement + out + switch Expression + Guard Clauses)",
        "prompt": "Tách bắt buộc 3 hàm static: (1) GetDrinkPrice(string code, out string name): TS01=25k, TS02=32k, CF01=22k, CF02=26k, TR01=30k (sai -> -1m); (2) GetSizeSurcharge(char size): S=0, M=5k, L=10k (sai -> -1m); (3) CalcOrderTotal(string code, char size, int qty, bool isMember, out string msg): kiểm tra 3 Guard Clauses (unit < 0, extra < 0, qty < 1 || qty > 50), giảm 10% nếu isMember. Viết Auto-Test đủ 6 Test Cases trong Main().",
        "testCases": "TC1 ('ts01','l',2,true)->63,000đ; TC2 ('CF02','M',1,false)->31,000đ; TC3 ('TR01','S',3,true)->81,000đ; TC4 ('XX99')->-1; TC5 ('TS02','X')->-1; TC6 (qty=0)->-1."
      },
      {
        "code": "B9-13",
        "name": "[Trung bình 4] Bộ Phân Tích Lệnh CLI & Tra Cứu 12 Con Giáp / Cung Hoàng Đạo (Bài 3.6 & BTVN)",
        "level": "Trung bình (Cấp 2/3)",
        "difficulty": "medium",
        "topic": "Split chuỗi kết hợp switch lệnh CLI, toán tử % 12 & switch + ?: ngày sinh",
        "prompt": "(1) Viết ExecuteCliCommand(string line) tách chuỗi lệnh dạng \"SUM 10 25\", \"SUB 30 12\", \"HELLO Nam\", \"HELP\" bằng Split + switch (rào thiếu tham số & TryParse); (2) Viết GetZodiacAnimal(int year) dùng switch (year % 12) trả 12 Con Giáp và GetWesternZodiac(int d, int m) dùng switch (month) kết hợp toán tử 3 ngôi.",
        "testCases": "ExecuteCliCommand(\"  sum 12 8 \")->20; ExecuteCliCommand(\"SUM abc 5\")->Bao loi; GetZodiacAnimal(2026)->\"Ngo\"; GetWesternZodiac(25, 3)->\"Bach Duong\"."
      },
      {
        "code": "B9-14",
        "name": "[Khó 1] Đổi Đa Tiền Tệ (Tuple Pattern) & Tính Tiền Gói Internet Trả Trước (Bài 1.7 & 2.7)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Tuple Switch Expression (from, to), chuỗi chu kỳ đóng trước & chiết khấu decimal",
        "prompt": "(1) Viết ConvertCurrency(decimal amount, string from, string to) hỗ trợ VND, USD (25,400), EUR (27,500), JPY (165) bằng Tuple/chuyển đổi chéo qua VND (âm/mã lạ -> -1m); (2) Viết CalcInternetBill(int planTier, int prepaidMonths, out string note): Gói 1..4 (180k/240k/320k/550k), chu kỳ 1 tháng (nguyên), 6 tháng (tặng T7), 12 tháng (giảm 10% + tặng 2 tháng), khác trả -1m.",
        "testCases": "ConvertCurrency(100m, \"usd\", \"eur\")≈92.36 EUR; CalcInternetBill(2, 12, out note)=2,592,000đ (Tang 2 thang); (2, 5)->-1m."
      },
      {
        "code": "B9-15",
        "name": "[Khó 2] Cước Logistics Hỗn Hợp (If + Switch) & Điều Phối IT Helpdesk SLA (Bài 3.7 & 4.7)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Áp dụng Mục 4.6 kết hợp nhuần nhuyễn bậc thang trọng lượng if với switch mã vùng/dịch vụ",
        "prompt": "(1) Viết CalcLogisticsFee(string zoneCode, double weightKg, string serviceType, bool isFragile): Guard <= 0 || > 500 trả -1m; if–else hệ số cân (<=2kg x1.0, <=10kg x1.4, >10kg x2.0); switch vùng (BAC 28k, TRUNG 22k, NAM 30k); switch dịch vụ (STANDARD, EXPRESS +25k, SAMEDAY x1.8); isFragile +15k; (2) Viết RouteSupportTicket(string pCode, string modCode, out int slaMinutes) trả SLA P1..P4 & nhóm xử lý.",
        "testCases": "CalcLogisticsFee(\"trung\", 5.0, \"EXPRESS\", true) = 22k*1.4 + 25k + 15k = 70,800đ; RouteSupportTicket(\"P1\",\"PAY\",out sla)->sla=15, [CANH BAO EMAIL QUAN LY]."
      },
      {
        "code": "B9-16",
        "name": "[Khó 3] Capstone Buổi 09: Hệ Thống Đa Dịch Vụ FinanceAndServiceMenuApp (Bài 5.3)",
        "level": "Khó (Cấp 3/3)",
        "difficulty": "hard",
        "topic": "Menu-Driven 3 lớp (ShowMenu, ReadChoice, Dispatcher) tích hợp 4 Module + Auto-Test",
        "prompt": "Xây dựng ứng dụng Console FinanceAndServiceMenuApp với Menu 1..4 & 0 thoát (TryParse chống nhập chữ -> -1): [1] Quầy Order Đồ Uống IT26M (Mini-Lab 5.2 + Auto-Test 6/6 TC); [2] Quy đổi đa tiền tệ VND/USD/EUR/JPY; [3] Trạm thu phí BOT ePass (GetTollFee); [4] Tra cứu 12 Con Giáp & Số ngày trong tháng. Không viết switch lồng sâu quá 2 cấp.",
        "testCases": "Chạy chọn cả 4 chức năng hợp lệ và chọn mã sai '99'/'abc' đều ổn định; Auto-Test Mini-Lab Đồ Uống đạt 6/6 PASS."
      }
    ]
  },
  {
    "session": 10,
    "title": "Vòng lặp (while, do...while, for) & break/continue",
    "subtitle": "Chương 4 (4.7–4.11) & Deitel Ch. 5–6",
    "reference": "Đề cương Bài 9 | Deitel Ch. 5–6 | CLO 10.1–10.4",
    "exercises": [
      {
        "id": "B10-01",
        "title": "Bài 01: Luyện tập Vòng lặp #1",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 1 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-02",
        "title": "Bài 02: Luyện tập Vòng lặp #2",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 2 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-03",
        "title": "Bài 03: Luyện tập Vòng lặp #3",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 3 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-04",
        "title": "Bài 04: Luyện tập Vòng lặp #4",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 4 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-05",
        "title": "Bài 05: Luyện tập Vòng lặp #5",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 5 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-06",
        "title": "Bài 06: Luyện tập Vòng lặp #6",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 6 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-07",
        "title": "Bài 07: Luyện tập Vòng lặp #7",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 7 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-08",
        "title": "Bài 08: Luyện tập Vòng lặp #8",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 8 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-09",
        "title": "Bài 09: Luyện tập Vòng lặp #9",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 9 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-10",
        "title": "Bài 10: Luyện tập Vòng lặp #10",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 10 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-11",
        "title": "Bài 11: Luyện tập Vòng lặp #11",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 11 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-12",
        "title": "Bài 12: Luyện tập Vòng lặp #12",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 12 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-13",
        "title": "Bài 13: Luyện tập Vòng lặp #13",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 13 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-14",
        "title": "Bài 14: Luyện tập Vòng lặp #14",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 14 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-15",
        "title": "Bài 15: Luyện tập Vòng lặp #15",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 15 (Buổi 10: while, do...while, for, break/continue)."
      },
      {
        "id": "B10-16",
        "title": "Bài 16: Luyện tập Vòng lặp #16",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài toán vòng lặp số 16 (Buổi 10: while, do...while, for, break/continue)."
      }
    ]
  },
  {
    "session": 11,
    "title": "Lab 02: Hàm mô-đun (ref/out, Generic), Vòng lặp lồng & Debugger",
    "subtitle": "Deitel Ch. 5–7 Case Studies & Bài tập tổng hợp trước Giữa kỳ",
    "reference": "Đề cương Lab 02 | Deitel Ch. 5–7 | CLO 11.1–11.3",
    "exercises": [
      {
        "id": "B11-01",
        "title": "Bài 01: Thực hành Lab 02 #1",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 1 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-02",
        "title": "Bài 02: Thực hành Lab 02 #2",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 2 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-03",
        "title": "Bài 03: Thực hành Lab 02 #3",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 3 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-04",
        "title": "Bài 04: Thực hành Lab 02 #4",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 4 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-05",
        "title": "Bài 05: Thực hành Lab 02 #5",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 5 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-06",
        "title": "Bài 06: Thực hành Lab 02 #6",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 6 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-07",
        "title": "Bài 07: Thực hành Lab 02 #7",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 7 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-08",
        "title": "Bài 08: Thực hành Lab 02 #8",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 8 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-09",
        "title": "Bài 09: Thực hành Lab 02 #9",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 9 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-10",
        "title": "Bài 10: Thực hành Lab 02 #10",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 10 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-11",
        "title": "Bài 11: Thực hành Lab 02 #11",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 11 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-12",
        "title": "Bài 12: Thực hành Lab 02 #12",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 12 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-13",
        "title": "Bài 13: Thực hành Lab 02 #13",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 13 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-14",
        "title": "Bài 14: Thực hành Lab 02 #14",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 14 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-15",
        "title": "Bài 15: Thực hành Lab 02 #15",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 15 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      },
      {
        "id": "B11-16",
        "title": "Bài 16: Thực hành Lab 02 #16",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 02 số 16 (Buổi 11: Hàm ref/out, Generic, Vòng lặp lồng nhau, ATM)."
      }
    ]
  },
  {
    "session": 13,
    "title": "Mảng (Array) 1D/2D & Thuật toán Tìm kiếm, Sắp xếp",
    "subtitle": "Chương 5 (Mục 4.1) & Deitel Ch. 8, 18, 21.3",
    "reference": "Đề cương Bài 11 | Deitel Ch. 8 & 18 | CLO 13.1–13.4",
    "exercises": [
      {
        "id": "B13-01",
        "title": "Bài 01: Luyện tập Mảng & Thuật toán #1",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 1 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-02",
        "title": "Bài 02: Luyện tập Mảng & Thuật toán #2",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 2 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-03",
        "title": "Bài 03: Luyện tập Mảng & Thuật toán #3",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 3 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-04",
        "title": "Bài 04: Luyện tập Mảng & Thuật toán #4",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 4 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-05",
        "title": "Bài 05: Luyện tập Mảng & Thuật toán #5",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 5 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-06",
        "title": "Bài 06: Luyện tập Mảng & Thuật toán #6",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 6 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-07",
        "title": "Bài 07: Luyện tập Mảng & Thuật toán #7",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 7 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-08",
        "title": "Bài 08: Luyện tập Mảng & Thuật toán #8",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 8 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-09",
        "title": "Bài 09: Luyện tập Mảng & Thuật toán #9",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 9 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-10",
        "title": "Bài 10: Luyện tập Mảng & Thuật toán #10",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 10 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-11",
        "title": "Bài 11: Luyện tập Mảng & Thuật toán #11",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 11 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-12",
        "title": "Bài 12: Luyện tập Mảng & Thuật toán #12",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 12 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-13",
        "title": "Bài 13: Luyện tập Mảng & Thuật toán #13",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 13 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-14",
        "title": "Bài 14: Luyện tập Mảng & Thuật toán #14",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 14 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-15",
        "title": "Bài 15: Luyện tập Mảng & Thuật toán #15",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 15 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      },
      {
        "id": "B13-16",
        "title": "Bài 16: Luyện tập Mảng & Thuật toán #16",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Mảng số 16 (Buổi 13: Mảng 1D/2D, foreach, Search/Sort)."
      }
    ]
  },
  {
    "session": 14,
    "title": "Chuỗi (string, StringBuilder, char) & Ngoại lệ (try-catch)",
    "subtitle": "Chương 5 (Mục 4.2) & Deitel Ch. 13, 16",
    "reference": "Đề cương Bài 11 (P2) | Deitel Ch. 13 & 16 | CLO 14.1–14.4",
    "exercises": [
      {
        "id": "B14-01",
        "title": "Bài 01: Luyện tập Chuỗi & Ngoại lệ #1",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 1 (Buổi 14)."
      },
      {
        "id": "B14-02",
        "title": "Bài 02: Luyện tập Chuỗi & Ngoại lệ #2",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 2 (Buổi 14)."
      },
      {
        "id": "B14-03",
        "title": "Bài 03: Luyện tập Chuỗi & Ngoại lệ #3",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 3 (Buổi 14)."
      },
      {
        "id": "B14-04",
        "title": "Bài 04: Luyện tập Chuỗi & Ngoại lệ #4",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 4 (Buổi 14)."
      },
      {
        "id": "B14-05",
        "title": "Bài 05: Luyện tập Chuỗi & Ngoại lệ #5",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 5 (Buổi 14)."
      },
      {
        "id": "B14-06",
        "title": "Bài 06: Luyện tập Chuỗi & Ngoại lệ #6",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 6 (Buổi 14)."
      },
      {
        "id": "B14-07",
        "title": "Bài 07: Luyện tập Chuỗi & Ngoại lệ #7",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 7 (Buổi 14)."
      },
      {
        "id": "B14-08",
        "title": "Bài 08: Luyện tập Chuỗi & Ngoại lệ #8",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 8 (Buổi 14)."
      },
      {
        "id": "B14-09",
        "title": "Bài 09: Luyện tập Chuỗi & Ngoại lệ #9",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 9 (Buổi 14)."
      },
      {
        "id": "B14-10",
        "title": "Bài 10: Luyện tập Chuỗi & Ngoại lệ #10",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 10 (Buổi 14)."
      },
      {
        "id": "B14-11",
        "title": "Bài 11: Luyện tập Chuỗi & Ngoại lệ #11",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 11 (Buổi 14)."
      },
      {
        "id": "B14-12",
        "title": "Bài 12: Luyện tập Chuỗi & Ngoại lệ #12",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 12 (Buổi 14)."
      },
      {
        "id": "B14-13",
        "title": "Bài 13: Luyện tập Chuỗi & Ngoại lệ #13",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 13 (Buổi 14)."
      },
      {
        "id": "B14-14",
        "title": "Bài 14: Luyện tập Chuỗi & Ngoại lệ #14",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 14 (Buổi 14)."
      },
      {
        "id": "B14-15",
        "title": "Bài 15: Luyện tập Chuỗi & Ngoại lệ #15",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 15 (Buổi 14)."
      },
      {
        "id": "B14-16",
        "title": "Bài 16: Luyện tập Chuỗi & Ngoại lệ #16",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài tập Chuỗi & Ngoại lệ số 16 (Buổi 14)."
      }
    ]
  },
  {
    "session": 15,
    "title": "Lab 03: Mảng song song, Ma trận 2D, Chuỗi & Ngoại lệ",
    "subtitle": "Deitel Ch. 8, 13, 16, 18 — Thực hành Tổng hợp",
    "reference": "Đề cương Lab 03 | CLO 15.1–15.3",
    "exercises": [
      {
        "id": "B15-01",
        "title": "Bài 01: Thực hành Lab 03 #1",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 1 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-02",
        "title": "Bài 02: Thực hành Lab 03 #2",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 2 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-03",
        "title": "Bài 03: Thực hành Lab 03 #3",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 3 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-04",
        "title": "Bài 04: Thực hành Lab 03 #4",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 4 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-05",
        "title": "Bài 05: Thực hành Lab 03 #5",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 5 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-06",
        "title": "Bài 06: Thực hành Lab 03 #6",
        "level": "Cơ bản",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 6 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-07",
        "title": "Bài 07: Thực hành Lab 03 #7",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 7 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-08",
        "title": "Bài 08: Thực hành Lab 03 #8",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 8 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-09",
        "title": "Bài 09: Thực hành Lab 03 #9",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 9 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-10",
        "title": "Bài 10: Thực hành Lab 03 #10",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 10 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-11",
        "title": "Bài 11: Thực hành Lab 03 #11",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 11 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-12",
        "title": "Bài 12: Thực hành Lab 03 #12",
        "level": "Trung bình",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 12 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-13",
        "title": "Bài 13: Thực hành Lab 03 #13",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 13 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-14",
        "title": "Bài 14: Thực hành Lab 03 #14",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 14 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-15",
        "title": "Bài 15: Thực hành Lab 03 #15",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 15 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      },
      {
        "id": "B15-16",
        "title": "Bài 16: Thực hành Lab 03 #16",
        "level": "Nâng cao",
        "prompt": "Viết chương trình C# (.NET 8) giải bài Lab 03 số 16 (Buổi 15: Mảng song song, Rạp 2D, CSV bẩn)."
      }
    ]
  },
  {
    "session": 20,
    "title": "Ôn tập Tổng hợp Thi Kết thúc Học phần (Câu 1–4)",
    "subtitle": "Lưu đồ & Mã giả, Điều khiển & Vòng lặp, Array/ArrayList/Stack, Hàm static",
    "reference": "Đề cương Ôn tập Cuối kỳ | CLO2, CLO3, CLO4, CLO6",
    "exercises": [
      {
        "id": "B20-01",
        "title": "Bài 01: Luyện thi Cuối kỳ #1",
        "level": "Cơ bản",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 1 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-02",
        "title": "Bài 02: Luyện thi Cuối kỳ #2",
        "level": "Cơ bản",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 2 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-03",
        "title": "Bài 03: Luyện thi Cuối kỳ #3",
        "level": "Cơ bản",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 3 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-04",
        "title": "Bài 04: Luyện thi Cuối kỳ #4",
        "level": "Cơ bản",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 4 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-05",
        "title": "Bài 05: Luyện thi Cuối kỳ #5",
        "level": "Cơ bản",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 5 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-06",
        "title": "Bài 06: Luyện thi Cuối kỳ #6",
        "level": "Cơ bản",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 6 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-07",
        "title": "Bài 07: Luyện thi Cuối kỳ #7",
        "level": "Trung bình",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 7 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-08",
        "title": "Bài 08: Luyện thi Cuối kỳ #8",
        "level": "Trung bình",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 8 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-09",
        "title": "Bài 09: Luyện thi Cuối kỳ #9",
        "level": "Trung bình",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 9 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-10",
        "title": "Bài 10: Luyện thi Cuối kỳ #10",
        "level": "Trung bình",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 10 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-11",
        "title": "Bài 11: Luyện thi Cuối kỳ #11",
        "level": "Trung bình",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 11 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-12",
        "title": "Bài 12: Luyện thi Cuối kỳ #12",
        "level": "Trung bình",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 12 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-13",
        "title": "Bài 13: Luyện thi Cuối kỳ #13",
        "level": "Nâng cao",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 13 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-14",
        "title": "Bài 14: Luyện thi Cuối kỳ #14",
        "level": "Nâng cao",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 14 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-15",
        "title": "Bài 15: Luyện thi Cuối kỳ #15",
        "level": "Nâng cao",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 15 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      },
      {
        "id": "B20-16",
        "title": "Bài 16: Luyện thi Cuối kỳ #16",
        "level": "Nâng cao",
        "prompt": "Giải bài tập Ôn tập Cuối kỳ số 16 (Buổi 20: Câu 1–4 chuẩn thi Tự luận 75 phút)."
      }
    ]
  }
];
