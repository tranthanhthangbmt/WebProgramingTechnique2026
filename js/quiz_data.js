// ============================================================================
// HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (4 TÍN CHỈ) - IT26M
// NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHƯƠNG 1: INTRODUCTION TO COMPUTERS, THE INTERNET AND VISUAL C#
// ĐẶC TẢ CHUẨN HÓA:
// - Tổng số: 40 câu trắc nghiệm chuẩn hóa 4 lựa chọn (A, B, C, D)
// - Cân bằng độ dài ngẫu nhiên tuyệt đối:
//   * 10 câu đáp án đúng là lựa chọn NGẮN NHẤT (Hạng 1)
//   * 10 câu đáp án đúng là lựa chọn NGẮN THỨ NHÌ (Hạng 2)
//   * 10 câu đáp án đúng là lựa chọn DÀI THỨ NHÌ (Hạng 3)
//   * 10 câu đáp án đúng là lựa chọn DÀI NHẤT (Hạng 4)
// - Phân bố vị trí đáp án đúng đều tuyệt đối: Đúng 10 câu A, 10 câu B, 10 câu C, 10 câu D
// - Độ dài các phương án trong mỗi câu biến thiên tự nhiên, không có phương án cụt lủn hay phình to bất thường
// - Triệt tiêu hoàn toàn khả năng đoán đáp án đúng dựa vào độ dài phương án
// - Giáo trình gốc: Visual C# How to Program (Deitel & Deitel) - Chapter 1
// ============================================================================

const QUIZ_CHAPTER_01 = [
  {
    "id": 1,
    "category": "Nền tảng Tính toán",
    "bloom": "Remember",
    "question": "Máy tính xử lý dữ liệu dưới sự điều khiển của các chuỗi chỉ thị được gọi là gì?",
    "options": [
      "Hệ thống các tệp tin dữ liệu nhị phân lưu trữ trên các đĩa từ tính.",
      "Các vi mạch bán dẫn phần cứng tích hợp chuyên dụng gắn cố định trên bo mạch chủ.",
      "Chương trình máy tính (hay các phần mềm hệ thống và ứng dụng / Programs).",
      "Các thanh ghi lưu trữ trạng thái phần cứng được thiết kế bên trong đế chip vi xử lý."
    ],
    "correct": 2,
    "explanation": "Theo mục 1.3 giáo trình Deitel: Máy tính xử lý dữ liệu dưới sự điều khiển của các chuỗi chỉ thị gọi là chương trình máy tính (computer programs) hay phần mềm (software)."
  },
  {
    "id": 2,
    "category": "Phần cứng Máy tính",
    "bloom": "Understand",
    "question": "Nội dung cốt lõi của Định luật Gordon Moore (đồng sáng lập Intel, 1965) là gì?",
    "options": [
      "Dung lượng bộ nhớ RAM máy tính cá nhân sẽ tăng gấp 4 lần sau mỗi chu kỳ 5 năm phát triển công nghệ.",
      "Tốc độ truyền dữ liệu của mạng Internet toàn cầu tăng gấp đôi sau mỗi 12 tháng nhờ mở rộng mạng cáp quang.",
      "Số lượng bóng bán dẫn trên vi mạch tăng gấp đôi xấp xỉ sau mỗi 18-24 tháng với chi phí không đổi.",
      "Giá thành sản xuất vi mạch xử lý máy tính sẽ giảm đi một nửa sau mỗi chu kỳ ba năm hoạt động trên thị trường."
    ],
    "correct": 2,
    "explanation": "Định luật Moore (mục 1.3.1): Số lượng bóng bán dẫn trên các vi mạch tích hợp tăng gấp đôi xấp xỉ sau mỗi 18-24 tháng trong khi chi phí sản xuất giữ nguyên, giúp máy tính ngày càng mạnh mẽ và rẻ hơn."
  },
  {
    "id": 3,
    "category": "Kiến trúc Máy tính",
    "bloom": "Remember",
    "question": "Theo cách phân loại kiến trúc logic của giáo trình Deitel, máy tính được chia thành mấy khối chức năng logic?",
    "options": [
      "4 khối phần cứng cơ bản của máy tính cá nhân gồm màn hình hiển thị, chuột, bàn phím và CPU.",
      "3 khối xử lý tổng quát bao gồm khối tiếp nhận dữ liệu, khối xử lý trung tâm và khối xuất thông tin.",
      "8 khối chức năng bao gồm bộ giải mã lệnh, bus truyền dẫn, thanh ghi cache cùng các cổng kết nối ngoại vi.",
      "6 khối chức năng logic (Input, Output, Memory, ALU, CPU, Secondary Storage)."
    ],
    "correct": 3,
    "explanation": "Mục 1.3.2 phân loại máy tính thành 6 khối chức năng logic: Input unit, Output unit, Memory unit, ALU, CPU, Secondary storage unit."
  },
  {
    "id": 4,
    "category": "Kiến trúc Máy tính",
    "bloom": "Understand",
    "question": "Khối chức năng logic nào trực tiếp thực hiện các phép tính số học và so sánh logic (A > B)?",
    "options": [
      "Khối điều khiển trung tâm (Control Unit - CU) điều phối hệ thống.",
      "Bộ nhớ chính tạm thời (Memory Unit / RAM) lưu trữ lệnh và biến số.",
      "Bộ nhớ thứ cấp (Secondary Storage Unit) lưu trữ tệp tin nhị phân lâu dài trên các ổ đĩa.",
      "Đơn vị số học và logic (Arithmetic and Logic Unit - ALU) tính toán số học và so sánh."
    ],
    "correct": 3,
    "explanation": "ALU (Arithmetic and Logic Unit) là bộ phận trực tiếp thực hiện mọi phép tính toán số học cơ bản (+, -, *, /) và các phép so sánh logic (==, >, <)."
  },
  {
    "id": 5,
    "category": "Kiến trúc Máy tính",
    "bloom": "Understand",
    "question": "Đặc tính kỹ thuật quan trọng nhất của Bộ nhớ chính (Memory unit / RAM) mà lập trình viên cần ghi nhớ là gì?",
    "options": [
      "Dữ liệu được lưu trữ vĩnh viễn trên các phiến đĩa từ và không bao giờ bị mất đi khi mất điện.",
      "Dữ liệu mang tính khả biến (volatile), sẽ mất hoàn toàn khi bị ngắt nguồn điện.",
      "Tốc độ truy xuất chậm hơn ổ cứng hàng nghìn lần nên CPU chỉ truy cập khi hệ thống cạn kiệt bộ nhớ ảo.",
      "Chỉ cho phép đọc dữ liệu nhị phân mà tuyệt đối không hỗ trợ ghi đè hay cập nhật giá trị mới của chương trình."
    ],
    "correct": 1,
    "explanation": "Bộ nhớ chính RAM có tốc độ truy xuất cực nhanh nhưng là bộ nhớ khả biến (volatile), dữ liệu lưu trữ trên RAM sẽ biến mất hoàn toàn khi tắt máy."
  },
  {
    "id": 6,
    "category": "Kiến trúc Máy tính",
    "bloom": "Understand",
    "question": "Tại sao trong kiến trúc máy tính, CPU không xử lý dữ liệu trực tiếp trên ổ cứng mà phải nạp vào RAM?",
    "options": [
      "Do kiến trúc phần cứng của CPU và ổ đĩa cứng xung đột chuẩn mã nhị phân.",
      "Do ổ cứng chỉ hỗ trợ lưu trữ tệp tin văn bản mà không thể chứa mã máy thực thi.",
      "Do hệ điều hành Windows ngăn cấm CPU thực hiện đọc trực tiếp từ các cung từ ổ đĩa.",
      "Vì RAM truy xuất nhanh hơn ổ cứng hàng nghìn lần, giúp cung cấp dữ liệu kịp thời cho CPU."
    ],
    "correct": 3,
    "explanation": "Sự chênh lệch tốc độ giữa RAM và bộ nhớ thứ cấp (SSD/HDD) lên tới hàng nghìn lần. Nạp dữ liệu vào RAM giúp CPU luôn được cung cấp dữ liệu ở tốc độ cao nhất của bus hệ thống."
  },
  {
    "id": 7,
    "category": "Phần cứng Máy tính",
    "bloom": "Remember",
    "question": "Một bộ vi xử lý đa nhân (multicore processor) có cấu trúc đặc trưng như thế nào?",
    "options": [
      "Tích hợp hai hoặc nhiều nhân vi xử lý hoàn chỉnh (CPUs) trên cùng một vi mạch bán dẫn duy nhất.",
      "Chỉ sở hữu một nhân CPU duy nhất nhưng tăng gấp đôi tốc độ xung nhịp thạch anh hệ thống.",
      "Sử dụng hai thanh RAM độc lập gắn trên bo mạch chủ nhằm tăng tốc độ truyền tải bus dữ liệu trung tâm.",
      "Ghép nối nhiều thùng máy tính vật lý với nhau thông qua mạng nội bộ để chia sẻ tác vụ tính toán phân tán."
    ],
    "correct": 0,
    "explanation": "Giáo trình định nghĩa: Bộ vi xử lý đa nhân tích hợp hai hoặc nhiều nhân xử lý (CPUs) trên cùng một đế chip bán dẫn (ví dụ dual-core có 2 CPU, quad-core có 4 CPU)."
  },
  {
    "id": 8,
    "category": "Kiến trúc Máy tính",
    "bloom": "Understand",
    "question": "Vai trò của Bộ nhớ thứ cấp (Secondary Storage Unit) trong hệ thống tính toán là gì?",
    "options": [
      "Trực tiếp thực hiện các phép nhân chia số thực dấu phẩy động của CPU.",
      "Chuyển đổi tín hiệu analog sang digital để phục vụ kết xuất âm thanh loa.",
      "Lưu trữ dữ liệu dung lượng lớn, bền vững (persistent) ngay cả khi mất nguồn điện.",
      "Đóng vai trò làm bộ tạo xung nhịp đồng hồ điều phối chu kỳ xử lý của toàn bộ bo mạch chủ máy tính."
    ],
    "correct": 2,
    "explanation": "Secondary Storage (SSD, HDD, USB) là bộ lưu trữ bất biến (persistent), dung lượng cao và chi phí thấp trên mỗi byte, giữ dữ liệu lâu dài khi tắt máy."
  },
  {
    "id": 9,
    "category": "Phân cấp Dữ liệu",
    "bloom": "Remember",
    "question": "Đơn vị dữ liệu nhỏ nhất trong máy tính, chỉ có thể mang giá trị 0 hoặc 1, được gọi là gì?",
    "options": [
      "Ký tự mã hóa nhị phân chuẩn định dạng văn bản ký tự ASCII.",
      "Bit (viết tắt của Binary Digit, biểu diễn chữ số nhị phân 0 hoặc 1).",
      "Trường dữ liệu đơn vị chứa một nhóm ký tự mang ý nghĩa hoàn chỉnh (Field).",
      "Byte dữ liệu tiêu chuẩn được cấu thành từ chuỗi liên tiếp gồm đúng 8 bits nhị phân."
    ],
    "correct": 1,
    "explanation": "Bit (viết tắt của Binary Digit) là đơn vị thông tin nhỏ nhất, mang giá trị 0 hoặc 1."
  },
  {
    "id": 10,
    "category": "Phân cấp Dữ liệu",
    "bloom": "Understand",
    "question": "Thứ tự sắp xếp đúng từ đơn giản nhất đến phức tạp nhất trong Cấu trúc phân cấp dữ liệu là gì?",
    "options": [
      "Bit -> Byte (Character) -> Field -> Record -> File -> Database.",
      "Bit -> Field -> Byte -> Record -> File -> Hệ cơ sở dữ liệu quan hệ hoàn chỉnh.",
      "Byte -> Bit -> Record -> Field -> File -> Database quản trị dữ liệu quy mô lớn.",
      "Record -> Field -> File -> Byte -> Bit -> Hệ thống kho dữ liệu phân tán đám mây."
    ],
    "correct": 0,
    "explanation": "Theo Hình 1.3: Cấu trúc phân cấp dữ liệu chuẩn: Bit -> Byte (Ký tự) -> Field (Trường) -> Record (Bản ghi) -> File (Tệp) -> Database (Cơ sở dữ liệu) -> Big Data."
  },
  {
    "id": 11,
    "category": "Phân cấp Dữ liệu",
    "bloom": "Understand",
    "question": "Một Byte gồm bao nhiêu bits và có thể biểu diễn được bao nhiêu trạng thái phân biệt?",
    "options": [
      "Gồm đúng 4 bits nhị phân và mã hóa được 16 giá trị trạng thái tín hiệu.",
      "Gồm đúng 8 bits nhị phân và biểu diễn được 256 trạng thái khác nhau (từ 0 đến 255).",
      "Gồm đúng 10 bits nhị phân và mã hóa được 1024 trạng thái lưu trữ bus dữ liệu.",
      "Gồm đúng 16 bits mở rộng cho phép biểu diễn tới 65.536 ký tự đa ngôn ngữ chuẩn Unicode."
    ],
    "correct": 1,
    "explanation": "1 Byte = 8 bits. Số trạng thái tối đa là 2^8 = 256 giá trị riêng biệt, đủ để mã hóa bảng ký tự ASCII chuẩn."
  },
  {
    "id": 12,
    "category": "Phân cấp Dữ liệu",
    "bloom": "Apply",
    "question": "Trong phân cấp dữ liệu, tập hợp các trường như Mã SV, Họ tên, Điểm thi của cùng một sinh viên được gọi là gì?",
    "options": [
      "Một trường dữ liệu đơn vị (Field) của cơ sở dữ liệu.",
      "Một Bản ghi (Record) chứa tập hợp các trường thông tin có liên quan về một đối tượng.",
      "Một tệp tin nhị phân có cấu trúc (Structured File) trên ổ cứng.",
      "Một cơ sở dữ liệu quan hệ gồm nhiều bảng dữ liệu liên kết với nhau."
    ],
    "correct": 1,
    "explanation": "Record (Bản ghi) là tập hợp các trường thông tin có liên quan mật thiết về một thực thể hoặc đối tượng cụ thể."
  },
  {
    "id": 13,
    "category": "Đo lường Dữ liệu",
    "bloom": "Remember",
    "question": "Theo quy ước khoa học máy tính (hệ nhị phân), 1 Megabyte (MB) bằng bao nhiêu Kilobytes (KB)?",
    "options": [
      "Bằng đúng 1024 Kilobytes (KB) theo quy chuẩn tính lũy thừa nhị phân 2 mũ 10.",
      "Bằng đúng 512 Kilobytes (KB) theo phân bổ khối bộ nhớ đệm.",
      "Bằng đúng 1000 Kilobytes (KB) theo quy tắc làm tròn hệ thập phân.",
      "Bằng đúng 2048 Kilobytes (KB) theo quy chuẩn phân chia dung lượng của bộ nhớ kênh đôi RAM."
    ],
    "correct": 0,
    "explanation": "Trong hệ nhị phân, các đơn vị tăng theo lũy thừa 2^10 = 1024. Do đó 1 MB = 1024 KB = 1.048.576 Bytes."
  },
  {
    "id": 14,
    "category": "Đo lường Dữ liệu",
    "bloom": "Understand",
    "question": "Thứ tự tăng dần chuẩn xác của các đơn vị đo lường dung lượng dữ liệu trên máy tính là:",
    "options": [
      "Byte < KB < MB < TB < GB < PB (đặt sai thứ tự TB và GB).",
      "Byte < KB < MB < GB < TB < PB < EB < ZB < YB (sắp xếp hoàn toàn chính xác).",
      "Byte < KB < GB < MB < TB < PB (đặt sai thứ tự giữa GB và MB).",
      "Byte < KB < MB < GB < TB < PB < ZB < EB < YB (đặt sai thứ tự ZB và EB)."
    ],
    "correct": 1,
    "explanation": "Bảng Hình 1.4 giáo trình Deitel: Kilobyte (KB) < Megabyte (MB) < Gigabyte (GB) < Terabyte (TB) < Petabyte (PB) < Exabyte (EB) < Zettabyte (ZB) < Yottabyte (YB)."
  },
  {
    "id": 15,
    "category": "Tiến hóa Ngôn ngữ",
    "bloom": "Remember",
    "question": "Ngôn ngữ duy nhất mà phần cứng máy tính (CPU) trực tiếp hiểu và thực thi không qua chương trình dịch là gì?",
    "options": [
      "Hợp ngữ (Assembly Language) sử dụng các mã lệnh viết tắt gợi nhớ thao tác.",
      "Ngôn ngữ C++ biên dịch với cờ tối ưu hóa phần cứng ở mức cao nhất của trình dịch.",
      "Ngôn ngữ máy (Machine Language) bao gồm các chuỗi nhị phân gồm chữ số 0 và 1.",
      "Mã trung gian chuẩn ECMA được thực thi độc lập trên mọi loại kiến trúc vi xử lý hiện đại."
    ],
    "correct": 2,
    "explanation": "Ngôn ngữ máy (Machine Language) gồm các chuỗi nhị phân 0 và 1 là ngôn ngữ 'bản địa' duy nhất mà mạch điện CPU hiểu và thực thi trực tiếp."
  },
  {
    "id": 16,
    "category": "Tiến hóa Ngôn ngữ",
    "bloom": "Understand",
    "question": "Hợp ngữ (Assembly Language) sử dụng các từ viết tắt tiếng Anh mang tính gợi nhớ (như LOAD, ADD, STORE) được gọi là gì?",
    "options": [
      "Keywords (các từ khóa cú pháp dành riêng của ngôn ngữ lập trình).",
      "Variables (các biến số lưu trữ giá trị tạm thời trong vùng nhớ RAM).",
      "Mnemonics (các từ viết tắt mang tính gợi nhớ đại diện cho chỉ thị phần cứng máy tính).",
      "Directives (các chỉ thị tiền xử lý dùng để cấu hình trình biên dịch)."
    ],
    "correct": 2,
    "explanation": "Hợp ngữ sử dụng các từ viết tắt gợi nhớ gọi là mnemonics để đại diện cho các chỉ thị máy nguyên thủy."
  },
  {
    "id": 17,
    "category": "Biên dịch & Thông dịch",
    "bloom": "Understand",
    "question": "Điểm khác biệt cốt lõi giữa Trình biên dịch (Compiler) và Trình thông dịch (Interpreter) là gì?",
    "options": [
      "Compiler dịch toàn bộ mã sang mã máy trước khi chạy; Interpreter dịch và thực thi từng dòng.",
      "Compiler chỉ dùng cho web; Interpreter chỉ dùng cho phát triển hệ thống.",
      "Compiler không tạo file chạy; Interpreter luôn tạo tệp tin thực thi .exe độc lập.",
      "Compiler chỉ kiểm tra lỗi logic hệ thống; Interpreter chỉ kiểm tra lỗi cú pháp biên dịch."
    ],
    "correct": 0,
    "explanation": "Compiler biên dịch trọn vẹn chương trình ra mã máy trước khi chạy (tốc độ cao). Interpreter dịch và chạy từng dòng lệnh một (linh hoạt nhưng chậm hơn)."
  },
  {
    "id": 18,
    "category": "Biên dịch & Thông dịch",
    "bloom": "Understand",
    "question": "Cơ chế thực thi của ngôn ngữ C# và nền tảng .NET là gì?",
    "options": [
      "Thuần túy thông dịch từng dòng lệnh mã nguồn C# mỗi khi người dùng khởi chạy ứng dụng.",
      "Cơ chế lai (Hybrid): Dịch ra mã MSIL trước, sau đó JIT Compiler dịch sang mã máy khi chạy.",
      "Thuần túy biên dịch trực tiếp ra mã máy nhị phân bản địa của CPU tương tự như ngôn ngữ C/C++.",
      "Chuyển đổi trực tiếp mã nguồn C# thành mã kịch bản JavaScript để thực thi trong trình duyệt web."
    ],
    "correct": 1,
    "explanation": "C# kết hợp ưu điểm của cả hai: Biên dịch trước ra MSIL (độc lập nền tảng) và dùng JIT (Just-In-Time) Compiler biên dịch sang mã máy tại thời điểm thực thi."
  },
  {
    "id": 19,
    "category": "Tiến hóa Ngôn ngữ",
    "bloom": "Understand",
    "question": "Chương trình dùng để chuyển đổi mã hợp ngữ (Assembly) sang mã máy (Machine language) được gọi là gì?",
    "options": [
      "Debugger (công cụ hỗ trợ theo dõi và gỡ lỗi phần mềm máy tính).",
      "Loader (trình nạp mã chương trình vào RAM để chuẩn bị thực thi).",
      "Linker (trình liên kết các tệp tin đối tượng nhị phân thành tệp chương trình thực thi).",
      "Assembler (trình hợp dịch chuyên trách dịch mã hợp ngữ sang chuỗi mã máy)."
    ],
    "correct": 3,
    "explanation": "Assembler (trình hợp dịch) là phần mềm chuyên trách dịch các chỉ thị hợp ngữ (Assembly) thành mã máy tương ứng."
  },
  {
    "id": 20,
    "category": "Công nghệ Đối tượng",
    "bloom": "Understand",
    "question": "Trong Lập trình hướng đối tượng (OOP), sự khác biệt cơ bản giữa Thuộc tính (Attributes) và Hành vi (Behaviors) là gì?",
    "options": [
      "Thuộc tính là các hằng số bất biến; Hành vi là các biến số thay đổi theo thời gian chạy.",
      "Thuộc tính mô tả trạng thái dữ liệu; Hành vi là thao tác đối tượng thực hiện.",
      "Thuộc tính chỉ khai báo trên tài liệu thiết kế; Hành vi là mã nguồn viết trong tệp chương trình.",
      "Thuộc tính quyết định tốc độ xử lý phần cứng; Hành vi quyết định dung lượng bộ nhớ RAM mà đối tượng chiếm giữ."
    ],
    "correct": 1,
    "explanation": "Thuộc tính đại diện cho dữ liệu và trạng thái của đối tượng (ví dụ: màu sơn, số dư). Hành vi đại diện cho các hành động (ví dụ: tăng tốc, rút tiền) được hiện thực bằng phương thức."
  },
  {
    "id": 21,
    "category": "Công nghệ Đối tượng",
    "bloom": "Understand",
    "question": "Mối quan hệ chính xác giữa Lớp (Class) và Đối tượng (Object) trong ngôn ngữ C# là gì?",
    "options": [
      "Class và Object là hai khái niệm hoàn toàn đồng nghĩa trong ngôn ngữ C#.",
      "Class là bản vẽ mẫu thiết kế (blueprint); Object là thực thể cụ thể sinh ra từ Class.",
      "Object là bản thiết kế trên giấy còn Class là thực thể cụ thể sống trong RAM.",
      "Một Object có thể chứa đồng thời hàng trăm Class độc lập bên trong cấu trúc phân cấp kế thừa đa tầng."
    ],
    "correct": 1,
    "explanation": "Class là bản vẽ mẫu (blueprint). Từ một Class, ta có thể khởi tạo vô số đối tượng cụ thể (instances) bằng toán tử new."
  },
  {
    "id": 22,
    "category": "Công nghệ Đối tượng",
    "bloom": "Remember",
    "question": "Mục tiêu tối thượng hàng đầu của Lập trình hướng đối tượng (OOP) đối với ngành công nghiệp phần mềm là gì?",
    "options": [
      "Tiết kiệm dung lượng lưu trữ trên ổ đĩa cứng của máy tính bằng cách nén mã nguồn.",
      "Loại bỏ hoàn toàn sự can thiệp của con người trong khâu kiểm thử và phát hiện lỗi phần mềm.",
      "Tái sử dụng phần mềm (Software Reuse) để nâng cao chất lượng và năng suất.",
      "Bắt buộc người dùng cuối phải tương tác bằng dòng lệnh thay vì sử dụng giao diện đồ họa trực quan."
    ],
    "correct": 2,
    "explanation": "Tái sử dụng phần mềm (Software Reuse) là lợi ích kinh tế và kỹ thuật to lớn nhất của OOP, giúp tận dụng các lớp đã được kiểm thử để giảm thời gian phát triển."
  },
  {
    "id": 23,
    "category": "Công nghệ Đối tượng",
    "bloom": "Understand",
    "question": "Trụ cột Đóng gói (Encapsulation) trong công nghệ đối tượng mang lại lợi ích gì cho việc bảo vệ mã nguồn?",
    "options": [
      "Cho phép các chương trình bên ngoài truy cập và sửa đổi trực tiếp dữ liệu biến.",
      "Mở toàn bộ mã nguồn của các hàm thành viên cho tất cả thành viên trong nhóm dự án.",
      "Gom dữ liệu và phương thức vào lớp, che giấu chi tiết cài đặt để bảo vệ tính toàn vẹn dữ liệu.",
      "Tự động tăng tốc độ tính toán số học của vi xử lý lên gấp đôi khi chạy thuật toán đa luồng."
    ],
    "correct": 2,
    "explanation": "Đóng gói (Encapsulation) gom nhóm dữ liệu và hàm xử lý, đồng thời che giấu chi tiết cài đặt (information hiding) để bảo vệ tính toàn vẹn của đối tượng."
  },
  {
    "id": 24,
    "category": "Công nghệ Đối tượng",
    "bloom": "Understand",
    "question": "Trụ cột Kế thừa (Inheritance) trong lập trình C# có ý nghĩa kỹ thuật là gì?",
    "options": [
      "Tự động xóa bỏ lớp cha cũ khỏi bộ nhớ RAM để tiết kiệm không gian lưu trữ heap.",
      "Chuyển đổi kiểu dữ liệu của biến số từ kiểu số nguyên sang kiểu số thực dấu phẩy động chính xác cao.",
      "Sao chép thủ công toàn bộ mã nguồn giữa các tệp tin khác nhau trong cùng một dự án phần mềm ứng dụng C#.",
      "Tạo lớp mới từ lớp có sẵn, kế thừa thuộc tính và hành vi đồng thời bổ sung tính năng mới."
    ],
    "correct": 3,
    "explanation": "Kế thừa cho phép một lớp con (derived class) tiếp thu các thuộc tính và phương thức từ một lớp cha (base class) có sẵn, thúc đẩy tái sử dụng mã nguồn."
  },
  {
    "id": 25,
    "category": "Công nghệ Đối tượng",
    "bloom": "Apply",
    "question": "Trong cú pháp C#, câu lệnh nào sau đây dùng để khởi tạo một đối tượng mới từ lớp 'Car' trong bộ nhớ RAM?",
    "options": [
      "Car myCar = Car.CreateInstance();",
      "Car myCar = allocate Memory<Car>(\"VinFast\", \"Do\");",
      "Car myCar = construct Object.From(\"Car\", \"VF8\", \"Do\");",
      "Car myCar = new Car(\"VinFast VF8\", \"Do\");"
    ],
    "correct": 3,
    "explanation": "Toán tử new trong C# được sử dụng để cấp phát vùng nhớ trên Managed Heap cho một đối tượng mới và gọi phương thức khởi tạo (constructor)."
  },
  {
    "id": 26,
    "category": "Lịch sử C#",
    "bloom": "Remember",
    "question": "Ngôn ngữ C# được ra mắt vào năm nào, bởi tập đoàn nào và ai là kiến trúc sư trưởng chỉ huy thiết kế?",
    "options": [
      "Năm 2000, bởi tập đoàn Microsoft, do kiến trúc sư Anders Hejlsberg chỉ huy thiết kế.",
      "Năm 1995, bởi Sun Microsystems, do kiến trúc sư James Gosling thiết kế.",
      "Năm 1983, bởi Bell Laboratories, do nhà khoa học Bjarne Stroustrup sáng tạo.",
      "Năm 1991, bởi tổ chức mã nguồn mở Python Software Foundation phát triển toàn cầu."
    ],
    "correct": 0,
    "explanation": "C# được Microsoft công bố năm 2000 cùng sáng kiến .NET. Kiến trúc sư trưởng thiết kế C# là Anders Hejlsberg (người cũng thiết kế Turbo Pascal, Delphi, TypeScript)."
  },
  {
    "id": 27,
    "category": "Lịch sử C#",
    "bloom": "Understand",
    "question": "Nguồn gốc tên gọi 'C#' xuất phát từ ý nghĩa biểu tượng nào?",
    "options": [
      "Dấu thăng (#) trong âm nhạc thể hiện sự thăng tiến, và ghép từ 4 dấu cộng (++) của C++.",
      "Viết tắt từ cụm từ tiếng Anh 'Computer Sharp' biểu thị sự tinh tế của máy tính.",
      "Được đặt tên theo một câu lệnh điều khiển dòng đặc biệt xuất hiện trong hệ điều hành Unix.",
      "Do nhóm kỹ sư phần mềm lựa chọn ngẫu nhiên từ các phím ký tự đặc biệt trên bàn phím máy tính."
    ],
    "correct": 0,
    "explanation": "Dấu '#' mượn từ ký hiệu thăng trong âm nhạc biểu thị sự nâng cấp cao hơn, và được ghép từ 4 dấu '+' của C++ xếp lại, ngụ ý sự kế thừa và tiến hóa."
  },
  {
    "id": 28,
    "category": "Đặc trưng C#",
    "bloom": "Understand",
    "question": "Cơ chế Thu gom rác tự động (Garbage Collection - GC) trong môi trường .NET có nhiệm vụ cốt lõi là gì?",
    "options": [
      "Quét sạch các mã độc và phần mềm gián điệp khỏi tệp tin dự án.",
      "Tự động thu hồi vùng nhớ heap của các đối tượng không còn sử dụng để tránh rò rỉ bộ nhớ.",
      "Tự động dọn dẹp các tệp tin tạm nằm trong Recycle Bin của hệ điều hành Windows.",
      "Tự động sửa chữa các lỗi cú pháp phát sinh trong lúc lập trình viên gõ mã nguồn."
    ],
    "correct": 1,
    "explanation": "Garbage Collector (GC) là cơ chế tự động của CLR chịu trách nhiệm theo dõi và thu hồi vùng nhớ heap đã cấp phát cho các đối tượng không còn được sử dụng."
  },
  {
    "id": 29,
    "category": "Đặc trưng C#",
    "bloom": "Remember",
    "question": "Cặp từ khóa nào trong C# được dùng để lập trình bất đồng bộ giúp giao diện người dùng không bị đơ treo?",
    "options": [
      "Cặp từ khóa async và await dùng cho tác vụ bất đồng bộ.",
      "Cặp từ khóa lock và monitor dùng để đồng bộ hóa các luồng xử lý dữ liệu.",
      "Cặp từ khóa try và catch dùng trong khối cấu trúc bắt và xử lý ngoại lệ lỗi.",
      "Cặp từ khóa public và private dùng để thiết lập phạm vi truy cập biến thành viên."
    ],
    "correct": 0,
    "explanation": "Từ khóa async và await trong C# cho phép lập trình viên viết code bất đồng bộ một cách tự nhiên, giữ cho ứng dụng luôn mượt mà khi xử lý các tác vụ I/O tốn thời gian."
  },
  {
    "id": 30,
    "category": "Kiến trúc .NET",
    "bloom": "Remember",
    "question": "Hai trụ cột nền tảng cốt lõi cấu thành nên hệ sinh thái Microsoft .NET là gì?",
    "options": [
      "Thư viện lớp (.NET FCL) và Môi trường thực thi mã chung CLR.",
      "Hệ điều hành Windows 11 bản quyền cùng bộ công cụ văn phòng Microsoft Office 365.",
      "Trình duyệt web Microsoft Edge và Công cụ tìm kiếm dữ liệu phân tán quy mô lớn Bing.",
      "Phần cứng vi xử lý Intel Core đa nhân cùng hệ thống thanh nhớ RAM tốc độ cao có tản nhiệt."
    ],
    "correct": 0,
    "explanation": "Kiến trúc .NET gồm hai thành phần chủ chốt: FCL (kho thư viện lớp đồ sộ có sẵn) và CLR (máy ảo thực thi, quản lý vòng đời ứng dụng)."
  },
  {
    "id": 31,
    "category": "Kiến trúc .NET",
    "bloom": "Understand",
    "question": "Khái niệm 'Managed Code' (Mã được quản lý) trong thế giới .NET có nghĩa là gì?",
    "options": [
      "Mã nguồn được đặt mật khẩu bảo vệ quyền truy cập trong thư mục dự án.",
      "Mã nguồn phần mềm do trực tiếp Giám đốc dự án (Project Manager) giám sát.",
      "Mã máy nhị phân chạy trực tiếp trên chip mà không cần máy ảo trung gian hỗ trợ.",
      "Mã được biên dịch ra MSIL và chạy dưới sự kiểm soát, quản lý an toàn của máy ảo CLR."
    ],
    "correct": 3,
    "explanation": "Managed code là mã được CLR quản lý trực tiếp trong lúc chạy, cung cấp các dịch vụ như thu gom rác, kiểm tra kiểu dữ liệu an toàn và xử lý biệt lệ."
  },
  {
    "id": 32,
    "category": "Kiến trúc .NET",
    "bloom": "Understand",
    "question": "Khi lập trình viên biên dịch mã nguồn C# (*.cs) bằng trình biên dịch csc.exe, kết quả đầu ra trực tiếp là gì?",
    "options": [
      "Mã nguồn C++ tương đương để lập trình viên chỉnh sửa thủ công.",
      "Mã máy nhị phân thuần túy tối ưu riêng cho dòng vi xử lý Intel x86/x64.",
      "Mã trung gian MSIL kèm siêu dữ liệu Metadata đóng gói trong tệp assembly .dll hoặc .exe.",
      "Tệp tin văn bản định dạng HTML chứa tài liệu hướng dẫn kỹ thuật của phần mềm."
    ],
    "correct": 2,
    "explanation": "Trình biên dịch C# không dịch trực tiếp ra mã máy CPU mà dịch thành mã trung gian MSIL (Microsoft Intermediate Language) kèm Metadata lưu trong file assembly (.dll/.exe)."
  },
  {
    "id": 33,
    "category": "Kiến trúc .NET",
    "bloom": "Understand",
    "question": "Bộ phận nào trong máy ảo CLR chịu trách nhiệm chuyển đổi mã trung gian MSIL thành mã máy bản địa khi ứng dụng chạy?",
    "options": [
      "Trình nạp lớp đối tượng hệ thống (Class Loader) của môi trường thực thi.",
      "Bộ thu gom rác tự động của vùng nhớ heap (Garbage Collector) trên máy ảo.",
      "Hệ quản trị cơ sở dữ liệu quan hệ tích hợp sẵn trong nhân hệ điều hành máy tính.",
      "Trình biên dịch tức thời JIT Compiler (Just-In-Time Compiler)."
    ],
    "correct": 3,
    "explanation": "JIT (Just-In-Time) Compiler là thành phần của CLR có nhiệm vụ biên dịch mã MSIL sang mã máy bản địa của CPU cụ thể ngay khi phương thức được gọi lần đầu."
  },
  {
    "id": 34,
    "category": "Kiến trúc .NET",
    "bloom": "Understand",
    "question": "Nguy cơ bảo mật và sự cố hệ thống nghiêm trọng nhất khi thực thi 'Unmanaged Code' (như C/C++ truyền thống) là gì?",
    "options": [
      "Làm tiêu tốn điện năng của pin máy tính xách tay nhanh hơn so với bình thường.",
      "Không thể hiển thị được các ký tự font chữ Unicode tiếng Việt trên giao diện ứng dụng.",
      "Lỗi con trỏ bộ nhớ và tràn bộ đệm (Buffer Overflow) có thể làm sập hệ thống hoặc màn hình xanh.",
      "Bắt buộc máy tính phải duy trì kết nối mạng Internet liên tục thì mới tải được các thư viện liên kết."
    ],
    "correct": 2,
    "explanation": "Unmanaged code không có CLR giám sát. Sai sót con trỏ bộ nhớ có thể gây tràn bộ đệm (Buffer Overflow), rò rỉ bộ nhớ nghiêm trọng hoặc làm sập toàn bộ hệ điều hành."
  },
  {
    "id": 35,
    "category": "Độc lập Nền tảng",
    "bloom": "Understand",
    "question": "Tính độc lập nền tảng (Platform Independence) của .NET Core và .NET 8 mang lại quyền năng gì cho lập trình viên?",
    "options": [
      "Chỉ cho phép ứng dụng khởi chạy duy nhất trên hệ điều hành Windows có bản quyền đầy đủ.",
      "Viết và biên dịch một lần; tệp MSIL có thể chạy trên Windows, Linux và macOS nếu có CLR phù hợp.",
      "Tự động chuyển đổi máy tính cá nhân thành máy chủ đám mây phân tán mà không cần cấu hình mạng phức tạp.",
      "Không cần cài đặt bất kỳ phần mềm môi trường thực thi nào ứng dụng vẫn tự động chạy được trên tất cả các loại chip."
    ],
    "correct": 1,
    "explanation": "Nhờ mã trung gian MSIL và máy ảo CLR đa nền tảng, một ứng dụng .NET có thể chạy mượt mà trên Windows, macOS và các bản phân phối Linux mà không cần biên dịch lại."
  },
  {
    "id": 36,
    "category": "Tương tác Đa ngôn ngữ",
    "bloom": "Understand",
    "question": "Khả năng Tương tác đa ngôn ngữ (Language Interoperability) trong hệ sinh thái .NET được hiện thực hóa dựa trên nguyên lý nào?",
    "options": [
      "Các ngôn ngữ tương thích .NET (C#, VB.NET, F#) đều được biên dịch về chung định dạng mã trung gian chuẩn MSIL.",
      "Lập trình viên tự sử dụng công cụ trí tuệ nhân tạo để dịch mã nguồn thủ công qua lại giữa các ngôn ngữ.",
      "Tất cả các ngôn ngữ lập trình đều bắt buộc phải tuân thủ nghiêm ngặt quy tắc ngữ pháp tiếng Anh thông dụng.",
      "Hệ điều hành Windows tự động phát hiện cú pháp khác biệt và sửa chữa mã lệnh trong quá trình nạp vào bộ nhớ RAM."
    ],
    "correct": 0,
    "explanation": "Do C#, Visual Basic .NET và F# đều biên dịch ra cùng một chuẩn MSIL và dùng chung kiểu dữ liệu CTS (Common Type System), chúng có thể kế thừa và gọi hàm qua lại không rào cản."
  },
  {
    "id": 37,
    "category": "Visual Studio IDE",
    "bloom": "Understand",
    "question": "Trong môi trường Visual Studio IDE, mối quan hệ phân cấp giữa Solution (*.sln) và Project (*.csproj) là gì?",
    "options": [
      "Project là thùng chứa cấp cao nhất quản lý hàng loạt các Solution độc lập bên trong.",
      "Solution và Project là hai thuật ngữ hoàn toàn đồng nghĩa và có thể dùng thay thế cho nhau.",
      "Solution chỉ dùng cấu hình cơ sở dữ liệu; Project chỉ dùng để thiết kế giao diện bằng kéo thả điều khiển.",
      "Solution chứa một hoặc nhiều Project; mỗi Project chứa các tệp mã nguồn và tài nguyên liên quan."
    ],
    "correct": 3,
    "explanation": "Solution (.sln) là container cấp cao nhất quản lý một hoặc nhiều Project (.csproj) cùng các cấu hình build và dependencies liên kết."
  },
  {
    "id": 38,
    "category": "Lập trình Trực quan",
    "bloom": "Remember",
    "question": "Trong ứng dụng đồ họa Painter (mục 1.12), điều khiển GUI nào được dùng để người dùng rê chuột vẽ các nét vẽ màu lên bề mặt?",
    "options": [
      "Điều khiển Button (nút bấm kích hoạt hành động tức thì Undo hoặc Clear).",
      "Điều khiển GroupBox (khung chứa phân nhóm các nút tùy chọn màu sắc và kích cỡ nét vẽ).",
      "Điều khiển RadioButton (nút chọn hình tròn mang tính chất loại trừ lẫn nhau trong cùng nhóm).",
      "Điều khiển Panel (vùng không gian đồ họa tiếp nhận thao tác vẽ từ chuột)."
    ],
    "correct": 3,
    "explanation": "Panel màu trắng là vùng không gian giao diện tiếp nhận các thao tác chuột (MouseDown, MouseMove) để hiển thị các nét vẽ nghệ thuật."
  },
  {
    "id": 39,
    "category": "Lập trình Trực quan",
    "bloom": "Understand",
    "question": "Tính chất đặc trưng nhất của điều khiển RadioButton khi được đặt trong cùng một GroupBox là gì?",
    "options": [
      "Cho phép người dùng đánh dấu chọn đồng thời tất cả các nút trong nhóm cùng lúc.",
      "Tự động đổi màu sắc hiển thị khi con trỏ chuột của người dùng rê ngang qua bề mặt form.",
      "Tính loại trừ: Chỉ duy nhất một nút được chọn tại một thời điểm.",
      "Không thể kích hoạt bất kỳ sự kiện xử lý nào khi người dùng tương tác nhấp chuột trên giao diện."
    ],
    "correct": 2,
    "explanation": "Trong cùng một GroupBox, các RadioButton mang tính loại trừ lẫn nhau: người dùng chỉ có thể chọn đúng một tùy chọn duy nhất tại một thời điểm."
  },
  {
    "id": 40,
    "category": "Lập trình Hướng sự kiện",
    "bloom": "Understand",
    "question": "Trong mô hình Lập trình Hướng sự kiện (Event-Driven Programming), chương trình phản hồi lại các thao tác của người dùng như thế nào?",
    "options": [
      "Duy trì Event Loop lắng nghe; khi có sự kiện thì kích hoạt Event Handler tương ứng để xử lý.",
      "Chương trình thực thi tuần tự từ đầu đến cuối tệp mã nguồn rồi tự động kết thúc.",
      "Bắt buộc người dùng nhập các chuỗi dòng lệnh văn bản từ bàn phím thì mới có thể xử lý.",
      "Tự động suy đoán trước hành vi tiếp theo của người dùng thông qua thuật toán học máy tích hợp sẵn."
    ],
    "correct": 0,
    "explanation": "Ứng dụng GUI vận hành theo mô hình Event-Driven: ứng dụng luôn ở trạng thái lắng nghe trong Event Loop, khi có sự kiện (Event) xảy ra thì Trình xử lý sự kiện (Event Handler) tương ứng sẽ được gọi."
  }
];

// ============================================================================
// HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (4 TÍN CHỈ) - IT26M
// NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHƯƠNG 2: INTRODUCTION TO VISUAL STUDIO AND VISUAL PROGRAMMING
// ĐẶC TẢ CHUẨN HÓA:
// - Tổng số: 40 câu trắc nghiệm chuẩn hóa 4 lựa chọn (A, B, C, D)
// - Phân bố đáp án đúng: Chính xác 10 A, 10 B, 10 C, 10 D
// - Phân bố độ dài đáp án đúng: 10 Ngắn nhất (Rank 1), 10 Rank 2, 10 Rank 3, 10 Dài nhất (Rank 4)
// - Thang đo Bloom: Remember (12), Understand (14), Apply (9), Analyze (5)
// ============================================================================
const QUIZ_CHAPTER_02 = [
  {
    "id": 1,
    "category": "Tổng quan IDE",
    "bloom": "Remember",
    "question": "Thuật ngữ viết tắt IDE trong môi trường phát triển ứng dụng Visual C# là viết tắt của cụm từ nào?",
    "options": [
      "Integrated Development Environment.",
      "Interactive Data Execution for Systems Programming.",
      "Interface Deployment Engine for Windows Applications.",
      "Internal Developer Equipment for Systems Architecture."
    ],
    "answer": 0,
    "explanation": "Theo mục 2.1 giáo trình Deitel: IDE là viết tắt của Integrated Development Environment (Môi trường phát triển tích hợp), đóng gói trình soạn thảo, biên dịch, thiết kế giao diện và gỡ lỗi trên một phần mềm thống nhất."
  },
  {
    "id": 2,
    "category": "Triết lý RAD",
    "bloom": "Understand",
    "question": "Đặc trưng then chốt nhất của mô hình Phát triển Ứng dụng Nhanh (RAD) trong lập trình Windows Forms là gì?",
    "options": [
      "Chỉ viết mã nguồn bằng dòng lệnh console.",
      "Tái sử dụng linh kiện có sẵn và tạo mẫu giao diện nhanh bằng kéo thả.",
      "Yêu cầu lập trình viên phải tự tính toán tọa độ điểm ảnh pixel cho từng nút bấm.",
      "Loại bỏ hoàn toàn trình biên dịch và thực thi trực tiếp mã C# trên bo mạch chủ phần cứng."
    ],
    "answer": 1,
    "explanation": "RAD tập trung vào việc tạo nhanh bản mẫu (Prototyping), kéo thả linh kiện trực quan và tái sử dụng tối đa các lớp điều khiển có sẵn trong .NET Framework Class Library (FCL)."
  },
  {
    "id": 3,
    "category": "Tổng quan IDE",
    "bloom": "Remember",
    "question": "Phiên bản Visual Studio nào sau đây được Microsoft cung cấp hoàn toàn miễn phí phục vụ đào tạo sinh viên và dự án cá nhân?",
    "options": [
      "Visual Studio Pro.",
      "Visual Studio Enterprise Suite.",
      "Visual Studio Community bản đầy đủ tính năng cho học tập.",
      "Visual Studio Professional dành riêng cho doanh nghiệp quy mô vừa và lớn trên toàn cầu."
    ],
    "answer": 2,
    "explanation": "Visual Studio Community là ấn bản miễn phí bản quyền nhưng sở hữu đầy đủ tính năng thiết kế giao diện, biên dịch C# và gỡ lỗi nâng cao phục vụ sinh viên, giảng viên và nghiên cứu cá nhân."
  },
  {
    "id": 4,
    "category": "Màn hình Khởi động",
    "bloom": "Remember",
    "question": "Khu vực 'Recent' trên màn hình Start Page khi vừa mở Visual Studio có công dụng chính là gì?",
    "options": [
      "Xem bản vá lỗi Windows.",
      "Cập nhật tin tức công nghệ.",
      "Xóa sạch bộ nhớ đệm cũ.",
      "Hiển thị danh sách các giải pháp và dự án đã làm việc gần đây để mở lại tức thì chỉ bằng một cú nhấp chuột."
    ],
    "answer": 3,
    "explanation": "Khu vực Recent trên Start Page liệt kê danh sách các dự án (.csproj) và giải pháp (.sln) được truy cập gần nhất, giúp lập trình viên mở lại công việc nhanh mà không cần tìm kiếm thư mục."
  },
  {
    "id": 5,
    "category": "Hộp thoại New Project",
    "bloom": "Apply",
    "question": "Để tạo dự án phần mềm giao diện đồ họa cửa sổ màn hình Desktop bằng Visual C#, lập trình viên chọn mẫu template nào?",
    "options": [
      "Console Application độc lập dòng lệnh đen trắng.",
      "Windows Forms Application.",
      "WCF Service Application cho dịch vụ phân tán đám mây.",
      "ASP.NET Web Forms Application cho ứng dụng trực tuyến."
    ],
    "answer": 1,
    "explanation": "Mẫu Windows Forms Application trong phân mục Visual C# -> Windows được dùng để xây dựng các ứng dụng đồ họa máy tính tương tác chuẩn mực trên hệ điều hành Windows."
  },
  {
    "id": 6,
    "category": "Hộp thoại New Project",
    "bloom": "Understand",
    "question": "Tại sao trong ô nhập tên dự án (Name), lập trình viên nên đặt tên theo chuẩn PascalCase, viết liền không dấu tiếng Việt?",
    "options": [
      "Để giảm dung lượng RAM của hệ điều hành.",
      "Vì hệ điều hành Windows không hỗ trợ lưu tệp tin có khoảng trắng trên ổ đĩa cứng chuẩn NTFS.",
      "Vì tên dự án sẽ trở thành Namespace mặc định và tên tệp thực thi .exe của ứng dụng.",
      "Nhằm giúp máy tính tự động tăng gấp đôi tốc độ xung nhịp của CPU trong quá trình biên dịch mã nguồn."
    ],
    "answer": 2,
    "explanation": "Tên dự án được Visual Studio sử dụng làm Không gian tên mặc định (Default Namespace) và tên file nhị phân đầu ra (.exe). Nếu chứa khoảng trắng hay ký tự đặc biệt, nó có thể gây lỗi cú pháp và đường dẫn."
  },
  {
    "id": 7,
    "category": "Hộp thoại New Project",
    "bloom": "Understand",
    "question": "Mục đích quan trọng của việc tích chọn ô kiểm 'Create directory for solution' khi tạo dự án mới là gì?",
    "options": [
      "Mã hóa tệp tin chống sao chép.",
      "Tự động tải mã nguồn lên kho lưu trữ đám mây.",
      "Bắt buộc người dùng máy tính phải nhập mật khẩu quản trị viên mới có thể mở được ứng dụng trên máy trạm.",
      "Tạo thư mục cha bao bọc toàn bộ giải pháp giúp quản lý mã nguồn, tài nguyên gọn gàng và độc lập."
    ],
    "answer": 3,
    "explanation": "Tích chọn 'Create directory for solution' giúp tạo thư mục cha riêng chứa tệp giải pháp .sln và các thư mục dự án con, thuận tiện khi sao lưu, nén nộp bài hoặc chia sẻ mã nguồn."
  },
  {
    "id": 8,
    "category": "Khung nhìn Design View",
    "bloom": "Understand",
    "question": "Bề mặt Form1 màu xám hiển thị ở trung tâm màn hình Design View có vai trò kỹ thuật là gì?",
    "options": [
      "Là tấm toan vẽ đồ họa đại diện cho cửa sổ ứng dụng Windows thực tế để kéo thả và bài trí các điều khiển giao diện.",
      "Chỉ là một hình ảnh tĩnh để minh họa.",
      "Là bảng hiển thị các lỗi cú pháp lập trình.",
      "Là nơi kiểm tra bộ nhớ RAM đang hoạt động thực tế."
    ],
    "answer": 0,
    "explanation": "Design View hiển thị Form1 như một tấm toan vẽ (Canvas) trực quan, cho phép lập trình viên kéo thả, căn chỉnh vị trí và thay đổi thuộc tính của các điều khiển đồ họa theo mô hình WYSIWYG."
  },
  {
    "id": 9,
    "category": "Khung nhìn Design View",
    "bloom": "Apply",
    "question": "Các ô vuông nhỏ màu trắng (Sizing handles) xuất hiện quanh viền Form1 khi được nhấp chọn dùng để làm gì?",
    "options": [
      "Đổi màu nền của Form sang màu trắng tinh khôi.",
      "Xóa vĩnh viễn Form hiện hành ra khỏi dự án đang mở.",
      "Kéo giãn thay đổi kích thước Form.",
      "Khóa cố định vị trí cửa sổ trên màn hình máy tính cá nhân."
    ],
    "answer": 2,
    "explanation": "Sizing handles (chốt điều chỉnh kích thước) ở 4 góc và 4 cạnh cho phép dùng chuột kéo giãn để tăng giảm chiều rộng và chiều cao của Form một cách trực quan."
  },
  {
    "id": 10,
    "category": "Hệ thống Menu Bar",
    "bloom": "Remember",
    "question": "Khi vô tình đóng mất một cửa sổ làm việc như Solution Explorer hoặc Toolbox, menu nào là nơi giúp mở lại nhanh nhất?",
    "options": [
      "Menu File trên Menu Bar.",
      "Menu Edit chứa các lệnh hoàn tác và tìm kiếm văn bản.",
      "Menu Tools dùng cấu hình môi trường phát triển phần mềm.",
      "Menu View chứa danh mục các cửa sổ công cụ của IDE."
    ],
    "answer": 3,
    "explanation": "Menu View là trung tâm quản lý hiển thị của IDE. Mọi cửa sổ bị ẩn hay đóng nhầm đều có thể mở lại thông qua menu View (View -> Solution Explorer, View -> Toolbox...)."
  },
  {
    "id": 11,
    "category": "Menu Build",
    "bloom": "Analyze",
    "question": "Sự khác biệt then chốt giữa lệnh 'Build Solution' và lệnh 'Rebuild Solution' trong menu Build là gì?",
    "options": [
      "Build biên dịch các file vừa sửa, còn Rebuild xóa sạch file nhị phân cũ trong bin/obj rồi dịch lại toàn bộ từ đầu.",
      "Build dịch mã C#, Rebuild dịch mã C++.",
      "Build chạy ứng dụng, Rebuild chỉ lưu file mã nguồn.",
      "Build dành riêng cho hệ điều hành Windows 32-bit, trong khi Rebuild được tối ưu cho các dòng máy tính 64-bit đa nhân hiện đại."
    ],
    "answer": 0,
    "explanation": "Build Solution thực hiện biên dịch gia tăng (Incremental Build) cho các file có thay đổi để tiết kiệm thời gian; Rebuild Solution dọn sạch toàn bộ thư mục bin/obj rồi biên dịch mới 100% để loại bỏ lỗi cache."
  },
  {
    "id": 12,
    "category": "Menu Debug",
    "bloom": "Analyze",
    "question": "Lệnh 'Start Debugging' (F5) khác với lệnh 'Start Without Debugging' (Ctrl + F5) ở điểm cốt lõi nào?",
    "options": [
      "F5 chỉ dịch mã, Ctrl+F5 chạy ngay.",
      "F5 chạy ứng dụng có kết nối với bộ giám sát lỗi của IDE, còn Ctrl+F5 chạy ứng dụng độc lập với tốc độ cao nhất.",
      "F5 chỉ chạy được trên hệ điều hành 64-bit.",
      "F5 yêu cầu quyền quản trị viên máy tính phòng máy."
    ],
    "answer": 1,
    "explanation": "F5 kích hoạt Debugger để theo dõi biến và bắt điểm dừng Breakpoint khi có sự cố. Ctrl+F5 chạy trực tiếp không gắn cờ Debugger, thích hợp khi cần kiểm thử tốc độ thực tế của người dùng."
  },
  {
    "id": 13,
    "category": "Menu Format",
    "bloom": "Apply",
    "question": "Menu nào trên thanh Menu Bar sẽ tự động xuất hiện khi lập trình viên chọn đồng thời từ hai điều khiển trở lên trên Form?",
    "options": [
      "Menu Project để thêm mới tệp tin.",
      "Menu Tools cung cấp các tiện ích hệ thống.",
      "Menu Debug dùng để đặt các điểm dừng kiểm thử.",
      "Menu Format."
    ],
    "answer": 3,
    "explanation": "Menu Format chỉ hiển thị khi có từ hai điều khiển trở lên được chọn, cung cấp các lệnh căn lề (Align), chỉnh bằng kích thước (Make Same Size) và giãn khoảng cách (Horizontal/Vertical Spacing)."
  },
  {
    "id": 14,
    "category": "Standard Toolbar",
    "bloom": "Apply",
    "question": "Tại sao lập trình viên luôn được khuyến nghị sử dụng nút 'Save All' (Ctrl + Shift + S) thay vì Save thường (Ctrl + S)?",
    "options": [
      "Vì thao tác kéo thả Form làm biến động đồng thời cả Form1.cs, Form1.Designer.cs và Form1.resx.",
      "Để giải phóng dung lượng bộ nhớ RAM.",
      "Vì thao tác Save All sẽ tự động biên dịch toàn bộ chương trình mã nguồn C# sang tệp nhị phân .exe trên máy tính.",
      "Vì nếu chỉ bấm Save thường thì các điều khiển đồ họa trên Form sẽ bị khôi phục về giá trị mặc định."
    ],
    "answer": 0,
    "explanation": "Trong Windows Forms, mỗi thay đổi trên giao diện ảnh hưởng đồng thời tới tệp mã logic (Form1.cs), tệp mã sinh tự động (Form1.Designer.cs) và tài nguyên (.resx). Save All đảm bảo toàn bộ được lưu an toàn."
  },
  {
    "id": 15,
    "category": "Thanh Công cụ",
    "bloom": "Remember",
    "question": "Tính năng hiển thị một nhãn nhỏ màu vàng nhạt mô tả chức năng của nút bấm khi rê chuột qua nút công cụ được gọi là gì?",
    "options": [
      "Smart Tag.",
      "Tooltip (Chú giải công cụ kèm phím tắt).",
      "Context Menu.",
      "Status Label nằm ở thanh trạng thái dưới chân màn hình."
    ],
    "answer": 1,
    "explanation": "Tooltip là nhãn chú giải nổi lên khi rê chuột dừng trên một nút công cụ, hiển thị tên lệnh và phím tắt tương ứng trong dấu ngoặc đơn."
  },
  {
    "id": 16,
    "category": "Phím tắt Chuẩn",
    "bloom": "Remember",
    "question": "Phím tắt mặc định trong Visual Studio dùng để mở nhanh Cửa sổ Thuộc tính (Properties Window) là phím nào?",
    "options": [
      "Phím F2.",
      "Phím F7.",
      "Phím F4 (kích hoạt cửa sổ Properties của đối tượng đang chọn).",
      "Tổ hợp phím Shift + F5."
    ],
    "answer": 2,
    "explanation": "Phím F4 là phím tắt mặc định để mở hoặc di chuyển tiêu điểm trực tiếp đến Properties Window để cấu hình thuộc tính của đối tượng đang chọn."
  },
  {
    "id": 17,
    "category": "Trợ giúp Ngữ cảnh",
    "bloom": "Understand",
    "question": "Phím F1 trong Visual Studio kích hoạt tính năng Trợ giúp Ngữ cảnh (Context-Sensitive Help) có cơ chế hoạt động như thế nào?",
    "options": [
      "Mở tài liệu MSDN đúng điều khiển đang chọn.",
      "Tự động sửa toàn bộ lỗi cú pháp trong mã lệnh C#.",
      "Gửi thông báo cầu cứu đến máy chủ hỗ trợ kỹ thuật.",
      "Chuyển giao diện làm việc của Visual Studio sang ngôn ngữ tiếng Việt."
    ],
    "answer": 0,
    "explanation": "Phím F1 nhận diện đối tượng đang được chọn (trên Form hoặc từ khóa trong code) và tự động mở đúng trang tài liệu Microsoft MSDN / Learn liên quan đến đối tượng đó."
  },
  {
    "id": 18,
    "category": "Kỹ thuật Điều hướng",
    "bloom": "Understand",
    "question": "Khi biểu tượng chiếc đinh ghim (Pushpin) trên thanh tiêu đề của một cửa sổ công cụ xoay sang tư thế nằm ngang, cửa sổ đó đang ở trạng thái nào?",
    "options": [
      "Cửa sổ bị khóa.",
      "Kích hoạt chế độ Tự động ẩn (Auto-Hide).",
      "Cửa sổ đang ở trạng thái Ghim cố định trên màn hình.",
      "Cửa sổ đã bị gỡ bỏ hoàn toàn khỏi môi trường phát triển."
    ],
    "answer": 1,
    "explanation": "Khi đinh ghim nằm ngang (Horizontal pin), tính năng Auto-Hide được kích hoạt: cửa sổ thu thành tab nhỏ ở mép màn hình, chỉ mở ra khi rê chuột vào và thụt lại khi rê chuột ra."
  },
  {
    "id": 19,
    "category": "Kỹ thuật Điều hướng",
    "bloom": "Apply",
    "question": "Biểu tượng hướng dẫn ghép nối (Docking Visualizer) hình chữ thập với 4 mũi tên xuất hiện khi người dùng thực hiện thao tác nào?",
    "options": [
      "Nhấp đúp chuột lên Form.",
      "Nhấn tổ hợp phím tắt Ctrl + Shift + B.",
      "Nhấp giữ thanh tiêu đề của một cửa sổ và kéo di chuyển trên màn hình.",
      "Mở hộp thoại New Project để khởi tạo một giải pháp mới với cấu trúc đa tầng phức tạp."
    ],
    "answer": 2,
    "explanation": "Docking Visualizer xuất hiện khi kéo thanh tiêu đề cửa sổ, hỗ trợ neo (dock) cửa sổ vào cạnh màn hình hoặc thả vào tâm để gộp thành tab."
  },
  {
    "id": 20,
    "category": "Kỹ thuật Điều hướng",
    "bloom": "Apply",
    "question": "Lệnh nào sau đây giúp khôi phục toàn bộ bố cục các cửa sổ công cụ về trạng thái xuất xưởng mặc định khi giao diện bị xáo trộn?",
    "options": [
      "File -> Close Solution.",
      "Edit -> Undo All Window Moves.",
      "Tools -> Import and Export Settings.",
      "Window -> Reset Window Layout (khôi phục toàn bộ giao diện IDE về trạng thái chuẩn ban đầu)."
    ],
    "answer": 3,
    "explanation": "Lệnh Window -> Reset Window Layout trên thanh Menu Bar sẽ sắp xếp lại toàn bộ các cửa sổ làm việc về vị trí và bố cục mặc định của nhà sản xuất."
  },
  {
    "id": 21,
    "category": "Solution Explorer",
    "bloom": "Understand",
    "question": "Thứ bậc phân cấp giữa Solution (.sln) và Project (.csproj) trong Visual Studio được hiểu đúng như thế nào?",
    "options": [
      "Project là cấp cha chứa các Solution con bên trong.",
      "Solution chứa một hoặc nhiều Project con.",
      "Solution và Project hoàn toàn ngang hàng và không có quan hệ chứa nhau.",
      "Mỗi Solution chỉ được phép chứa duy nhất một tệp tin mã nguồn C# đơn lẻ."
    ],
    "answer": 1,
    "explanation": "Solution (đuôi .sln) là cấp cao nhất đóng vai trò như một chiếc cặp lớn, có thể chứa một hoặc nhiều Project (.csproj) cùng phối hợp hoạt động."
  },
  {
    "id": 22,
    "category": "Giải phẫu Tệp tin",
    "bloom": "Understand",
    "question": "Tệp tin nào trong dự án Windows Forms là nơi lập trình viên chúng ta viết mã xử lý nghiệp vụ và các phương thức xử lý sự kiện?",
    "options": [
      "Tệp cấu hình App.config.",
      "Tệp tin tài nguyên nhị phân Form1.resx của dự án.",
      "Tệp tin mã nguồn chính Form1.cs.",
      "Tệp tin sinh mã tự động Form1.Designer.cs của IDE."
    ],
    "answer": 2,
    "explanation": "Tệp Form1.cs là nơi lập trình viên viết mã nguồn nghiệp vụ và các hàm xử lý sự kiện (Event Handlers) cho ứng dụng."
  },
  {
    "id": 23,
    "category": "Giải phẫu Tệp tin",
    "bloom": "Analyze",
    "question": "Tại sao trong tệp Form1.Designer.cs có cảnh báo lập trình viên không được tự ý sửa đổi mã trong phương thức InitializeComponent()?",
    "options": [
      "Vì chứa mã bản quyền Windows.",
      "Vì nó sẽ làm hỏng kết nối mạng Internet.",
      "Vì mã tại đây sẽ tự động kích hoạt lệnh xóa sạch toàn bộ hệ quản trị cơ sở dữ liệu của máy chủ doanh nghiệp khi biên dịch phần mềm.",
      "Vì phương thức này do Form Designer quản lý tự động, việc sửa tay dễ gây xung đột làm hỏng màn hình Design View."
    ],
    "answer": 3,
    "explanation": "InitializeComponent() hoàn toàn do công cụ trực quan Form Designer đồng bộ tự động. Sửa tay sai cú pháp có thể khiến IDE không phân tích cú pháp thiết kế được và không mở lại được Design View."
  },
  {
    "id": 24,
    "category": "Giải phẫu Tệp tin",
    "bloom": "Remember",
    "question": "Tệp tin Form1.resx đi kèm với Form trong dự án Windows Forms đảm nhiệm vai trò gì?",
    "options": [
      "Lưu trữ các dữ liệu tài nguyên phi mã nguồn của form như chuỗi ký tự đa ngôn ngữ, hình ảnh và biểu tượng nhị phân.",
      "Chứa mã hợp ngữ của CPU.",
      "Quản lý mạng không dây của máy tính.",
      "Lưu lịch sử đăng nhập phòng máy sinh viên."
    ],
    "answer": 0,
    "explanation": "Tệp .resx (Resource XML) dùng để lưu trữ các tài nguyên nhị phân và chuỗi bản địa hóa đi kèm với Form như hình ảnh, biểu tượng (icon) và văn bản dịch."
  },
  {
    "id": 25,
    "category": "Giải phẫu Tệp tin",
    "bloom": "Understand",
    "question": "Phương thức tĩnh static void Main() - điểm khởi nhập (Entry Point) của toàn bộ ứng dụng Windows Forms nằm trong tệp nào?",
    "options": [
      "Tệp giao diện Form1.cs.",
      "Tệp tài nguyên Form1.Designer.cs.",
      "Tệp Program.cs.",
      "Tệp thông tin hợp ngữ AssemblyInfo.cs."
    ],
    "answer": 2,
    "explanation": "Tệp Program.cs chứa hàm Main() tĩnh, là điểm bắt đầu thực thi của toàn bộ ứng dụng khi được nạp vào máy ảo .NET CLR."
  },
  {
    "id": 26,
    "category": "Thư viện References",
    "bloom": "Analyze",
    "question": "Hai thư viện nền tảng (.dll) cốt lõi nào trong nhánh References bắt buộc phải có để ứng dụng hiển thị được cửa sổ và vẽ đồ họa?",
    "options": [
      "System.IO và System.Net.",
      "System.Xml và System.Linq cho xử lý dữ liệu.",
      "System.Security và System.Data cho hệ quản trị cơ sở dữ liệu.",
      "System.Windows.Forms và System.Drawing."
    ],
    "answer": 3,
    "explanation": "System.Windows.Forms cung cấp các lớp điều khiển GUI (Form, Button, Label...) và System.Drawing cung cấp các dịch vụ đồ họa GDI+ (màu sắc, phông chữ, điểm ảnh, khung hình)."
  },
  {
    "id": 27,
    "category": "Toolbox",
    "bloom": "Understand",
    "question": "Vì sao khi mở một tệp mã nguồn code .cs thuần túy, cửa sổ Toolbox lại bị trống trơn và hiển thị thông báo 'no usable controls'?",
    "options": [
      "Vì Toolbox chỉ kích hoạt cho bề mặt đồ họa Design View, khi đang xem văn bản code thì không có canvas để nhận điều khiển.",
      "Do Visual Studio bị lỗi phân tích cú pháp.",
      "Do máy tính bị mất kết nối thư viện đám mây.",
      "Vì sinh viên chưa tiến hành kích hoạt bản quyền chính hãng của hệ điều hành Microsoft Windows trên máy trạm của trường học."
    ],
    "answer": 0,
    "explanation": "Toolbox là công cụ thiết kế trực quan. Khi con trỏ nằm ở tab soạn thảo văn bản code .cs, Toolbox tự động ẩn các linh kiện; chỉ khi mở tab Form [Design] các linh kiện mới hiện lên."
  },
  {
    "id": 28,
    "category": "Common Controls",
    "bloom": "Remember",
    "question": "Đặc điểm nhận diện quan trọng nhất của điều khiển Label trong nhóm Common Controls là gì?",
    "options": [
      "Cho phép gõ văn bản tự do.",
      "Dùng để hiển thị văn bản tĩnh, chú thích hoặc tiêu đề mà người dùng cuối không thể nhấp chuột gõ sửa trực tiếp.",
      "Dùng để nạp và phát video.",
      "Tự động gửi email thông báo hệ thống."
    ],
    "answer": 1,
    "explanation": "Label dùng để hiển thị văn bản hướng dẫn hoặc nhãn tiêu đề tĩnh; người dùng cuối nhìn thấy nội dung nhưng không thể nhấp vào gõ chỉnh sửa trực tiếp."
  },
  {
    "id": 29,
    "category": "Common Controls",
    "bloom": "Remember",
    "question": "Điều khiển nào trong Windows Forms cho phép người dùng nhập dữ liệu văn bản từ bàn phím vào chương trình?",
    "options": [
      "Điều khiển Label gắn nhãn tĩnh.",
      "Điều khiển PictureBox hiển thị hình ảnh.",
      "Điều khiển Panel dùng làm khung chứa giao diện.",
      "TextBox."
    ],
    "answer": 3,
    "explanation": "TextBox là điều khiển chuyên dụng tiếp nhận dữ liệu văn bản nhập từ bàn phím máy tính của người dùng."
  },
  {
    "id": 30,
    "category": "Common Controls",
    "bloom": "Remember",
    "question": "Điều khiển đồ họa nào cung cấp nút bấm trực quan để người dùng nhấp chuột kích hoạt một hành động xử lý nghiệp vụ?",
    "options": [
      "Điều khiển Button (nút bấm).",
      "Điều khiển GroupBox.",
      "Điều khiển ProgressBar thể hiện tiến độ xử lý tác vụ.",
      "Điều khiển ToolTip hiển thị nhãn gợi ý nhỏ khi rê chuột."
    ],
    "answer": 0,
    "explanation": "Điều khiển Button cung cấp bề mặt nút bấm trực quan, kích hoạt sự kiện Click khi người dùng nhấp chuột để thực thi đoạn mã tương ứng."
  },
  {
    "id": 31,
    "category": "Common Controls",
    "bloom": "Remember",
    "question": "Điều khiển nào trong Windows Forms chuyên dùng để nạp và hiển thị các tệp hình ảnh như PNG, JPG, GIF hay BMP?",
    "options": [
      "ImageViewer.",
      "PictureBox (khung hiển thị hình ảnh).",
      "GraphicCanvas đồ họa.",
      "MediaElement hỗ trợ âm thanh đa kênh và hình ảnh động."
    ],
    "answer": 1,
    "explanation": "PictureBox là điều khiển đồ họa chuẩn trong Windows Forms được thiết kế để hiển thị các tệp tin hình ảnh tĩnh hoặc ảnh động gif."
  },
  {
    "id": 32,
    "category": "Properties Window",
    "bloom": "Understand",
    "question": "Khung Mô tả Thuộc tính (Description Pane) ở đáy cửa sổ Properties cung cấp thông tin hữu ích nào?",
    "options": [
      "Báo dung lượng ổ đĩa cứng.",
      "Thống kê số lượng sinh viên trực tuyến.",
      "Hiển thị đoạn văn ngắn giải thích ý nghĩa kỹ thuật và hướng dẫn cách thiết lập giá trị cho thuộc tính đang chọn.",
      "Đo lường điện năng tiêu thụ của cạc đồ họa."
    ],
    "answer": 2,
    "explanation": "Description Pane hiển thị tài liệu tóm lược về ý nghĩa chức năng của thuộc tính đang chọn, là trợ thủ đắc lực giúp người học tự tra cứu và hiểu bản chất thuộc tính."
  },
  {
    "id": 33,
    "category": "Properties Window",
    "bloom": "Apply",
    "question": "Để tìm nhanh một thuộc tính khi đã biết rõ tên gọi bắt đầu bằng chữ cái nào (ví dụ SizeMode hay TextAlign), ta chọn chế độ xem nào?",
    "options": [
      "Chế độ Alphabetical (A-Z).",
      "Chế độ Categorized phân nhóm theo chủ đề.",
      "Chế độ xem các sự kiện Events của điều khiển.",
      "Chế độ xem mã nguồn nhị phân cấp thấp của máy tính."
    ],
    "answer": 0,
    "explanation": "Chế độ xem Alphabetical sắp xếp danh sách thuộc tính theo thứ tự bảng chữ cái từ A đến Z, giúp lập trình viên tìm nhanh thuộc tính theo ký tự đầu."
  },
  {
    "id": 34,
    "category": "Thuộc tính Điều khiển",
    "bloom": "Analyze",
    "question": "Sự khác biệt bản chất giữa thuộc tính '(Name)' và thuộc tính 'Text' của một điều khiển trên Form là gì?",
    "options": [
      "Name đổi màu, Text đổi font.",
      "Name là tên biến trong mã C#, còn Text là chuỗi ký tự hiển thị trực quan lên giao diện.",
      "Name chỉ áp dụng cho Form, còn Text là thuộc tính riêng của nút bấm Button trên màn hình.",
      "Name bắt buộc viết bằng tiếng Việt có dấu, còn Text chỉ được phép viết bằng tiếng Anh chuẩn."
    ],
    "answer": 1,
    "explanation": "Thuộc tính (Name) là định danh biến đối tượng trong mã C# để lập trình viên gọi lệnh; còn Text là chuỗi văn bản hiển thị ra ngoài giao diện cho người dùng nhìn thấy."
  },
  {
    "id": 35,
    "category": "Thuộc tính BackColor",
    "bloom": "Apply",
    "question": "Tại sao khi tùy biến màu nền BackColor cho Form hoặc điều khiển, lập trình viên nên ưu tiên chọn màu trong tab 'Web'?",
    "options": [
      "Vì tab Web giúp máy chạy mát hơn.",
      "Vì tab Web chỉ hoạt động khi có mạng.",
      "Vì màu tab Web là màu cố định, không bị méo mó đổi màu khi máy tính người dùng thay đổi Theme giao diện.",
      "Vì màu tab Web giúp ứng dụng tự động đồng bộ lên trang web cá nhân của người lập trình viên trên máy chủ."
    ],
    "answer": 2,
    "explanation": "Các màu trong tab Web có mã màu cố định, đảm bảo ứng dụng luôn hiển thị đúng tone màu mong muốn trên mọi máy tính, không bị biến đổi theo Theme (Dark/Light) của hệ điều hành."
  },
  {
    "id": 36,
    "category": "Thuộc tính Font",
    "bloom": "Apply",
    "question": "Khi nhấp vào nút dấu 3 chấm [...] (Ellipsis button) ở thuộc tính Font của Label, điều gì sẽ xảy ra?",
    "options": [
      "Thuộc tính Font bị xóa.",
      "Mở trình soạn thảo Word.",
      "Tự động tải thêm phông chữ từ Internet.",
      "Mở hộp thoại Font Dialog cho phép lựa chọn trực quan kiểu phông chữ, kiểu dáng in đậm/nghiêng và kích thước cỡ chữ."
    ],
    "answer": 3,
    "explanation": "Nút dấu 3 chấm [...] mở hộp thoại đồ họa chuẩn Font Dialog cho phép chọn FontFamily, FontStyle (Bold, Italic) và Size (pt) một cách trực quan."
  },
  {
    "id": 37,
    "category": "Thuộc tính TextAlign",
    "bloom": "Apply",
    "question": "Lưới đồ họa 9 ô vuông nhỏ (3x3) của thuộc tính TextAlign trên Label cung cấp giá trị căn giữa hoàn hảo nào?",
    "options": [
      "TopLeft ở góc trên bên trái.",
      "MiddleCenter.",
      "BottomRight ở góc dưới bên phải.",
      "CenterAlign theo trục tọa độ độc lập."
    ],
    "answer": 1,
    "explanation": "Ô vuông ở chính tâm đại diện cho giá trị MiddleCenter - căn đều văn bản vào chính giữa nhãn theo cả trục ngang và trục dọc."
  },
  {
    "id": 38,
    "category": "Đường căn Snap Lines",
    "bloom": "Understand",
    "question": "Tính năng 'Đường căn thông minh' (Snap Lines) tự động xuất hiện khi kéo thả điều khiển mang lại lợi ích gì?",
    "options": [
      "Tự động vẽ các biểu đồ hình học.",
      "Kiểm tra xem hệ thống máy tính có bị nhiễm virus hay các phần mềm gián điệp độc hại hay không.",
      "Bắt dính thẳng hàng các mép điều khiển và duy trì khoảng cách lề chuẩn UI khuyến nghị.",
      "Tự động đổi màu tất cả các nút bấm trên Form sang màu hồng thắm và xanh lam rực rỡ sắc nét."
    ],
    "answer": 2,
    "explanation": "Snap Lines là các đường căn thông minh tự động bắt dính mép các điều khiển thẳng hàng nhau và giữ khoảng cách đệm (Padding/Margin) chuẩn theo khuyến nghị UI của Microsoft."
  },
  {
    "id": 39,
    "category": "PictureBox Resource",
    "bloom": "Apply",
    "question": "Khi nạp ảnh cho PictureBox trong hộp thoại Select Resource, tại sao nên chọn 'Project resource file' thay vì 'Local resource'?",
    "options": [
      "Vì tùy chọn này giúp ảnh nét hơn.",
      "Vì nó sẽ giảm kích thước tệp ảnh xuống thấp.",
      "Vì nó cho phép người dùng tự do chỉnh sửa tệp ảnh trực tiếp bằng các phần mềm đồ họa chuyên nghiệp của bên thứ ba độc lập trên máy trạm.",
      "Vì ảnh được đóng gói vĩnh viễn vào tệp tài nguyên của dự án và nhúng vào tệp .exe khi biên dịch, không lo bị mất ảnh."
    ],
    "answer": 3,
    "explanation": "Chọn 'Project resource file' nhúng trực tiếp bức ảnh vào tệp tài nguyên .resx và đóng gói vào tệp thực thi .exe, giúp ứng dụng đem đi máy khác vẫn hiển thị nguyên vẹn mà không bị đứt liên kết."
  },
  {
    "id": 40,
    "category": "Thuộc tính SizeMode",
    "bloom": "Analyze",
    "question": "Khi muốn hình ảnh trong PictureBox tự động co giãn để vừa khít hoàn toàn 100% cả chiều rộng và chiều cao khung điều khiển, ta thiết lập thuộc tính SizeMode mang giá trị nào?",
    "options": [
      "StretchImage (ép bức ảnh co giãn vừa khít hoàn toàn cả chiều ngang lẫn chiều dọc của khung PictureBox).",
      "Normal (cắt xén ảnh).",
      "CenterImage (căn ảnh vào giữa).",
      "AutoSize (khung tự phình to bằng ảnh)."
    ],
    "answer": 0,
    "explanation": "StretchImage ép hình ảnh co giãn vừa khít toàn bộ diện tích của PictureBox. (Normal cắt xén; AutoSize làm khung phình theo ảnh; CenterImage căn giữa; Zoom co giãn giữ nguyên tỷ lệ Aspect Ratio)."
  }
];


// ============================================================================
// NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHƯƠNG 3: INTRODUCTION TO C# APP PROGRAMMING
// (40 CÂU CÂN BẰNG ĐỘ DÀI & ĐÁP ÁN: 10 A, 10 B, 10 C, 10 D; 10 R1, 10 R2, 10 R3, 10 R4)
// ============================================================================
const QUIZ_CHAPTER_03 = [
  {
    "id": 1,
    "category": "Cấu trúc Ứng dụng Console",
    "bloom": "Remember",
    "question": "Điểm khởi nhập (Entry Point) duy nhất mà máy ảo .NET CLR kích hoạt khi chạy ứng dụng C# là gì?",
    "options": [
      "Phương thức Main.",
      "Lớp cơ sở System.Object được nạp đầu tiên trong bộ nhớ.",
      "Phương thức khởi tạo constructor của lớp chứa giao diện đồ họa Form.",
      "Chỉ thị tiền xử lý using directive khai báo ở dòng đầu tiên của tệp mã nguồn."
    ],
    "correct": 0,
    "explanation": "Theo mục 3.2 giáo trình Deitel: Mọi ứng dụng C# đều bắt đầu thực thi từ phương thức Main. Phương thức này phải được khai báo với từ khóa static.",
    "answer": 0
  },
  {
    "id": 2,
    "category": "Cú pháp & Chú thích",
    "bloom": "Understand",
    "question": "Ký hiệu nào sau đây được dùng để bắt đầu một dòng chú thích đơn (Single-line comment) trong C#?",
    "options": [
      "Dấu thăng # đơn độc.",
      "Cặp dấu gạch chéo // ở đầu chú thích.",
      "Cặp dấu gạch chéo và dấu hoa thị /* bao bọc khối văn bản chú thích.",
      "Ký hiệu dấu chấm phẩy ; đặt ở cuối mỗi câu lệnh thực thi trong mã nguồn."
    ],
    "correct": 1,
    "explanation": "Mục 3.2.1 Deitel: Hai dấu gạch chéo // bắt đầu một chú thích một dòng, trình biên dịch C# sẽ bỏ qua mọi ký tự từ // đến cuối dòng đó.",
    "answer": 1
  },
  {
    "id": 3,
    "category": "Khai báo Lớp",
    "bloom": "Remember",
    "question": "Theo quy ước đặt tên chuẩn của Microsoft và giáo trình Deitel, tên Lớp (Class) trong C# nên tuân theo quy tắc nào?",
    "options": [
      "Quy ước camelCase.",
      "Viết hoa toàn bộ từ đầu đến cuối.",
      "Quy ước PascalCase viết hoa chữ cái đầu của mỗi từ cấu thành tên lớp.",
      "Viết thường toàn bộ tên lớp và ngăn cách các từ bằng các dấu gạch dưới snake_case."
    ],
    "correct": 2,
    "explanation": "Mục 3.2.4 Deitel: Tên lớp trong C# sử dụng quy ước PascalCase, viết hoa chữ cái đầu tiên của mỗi từ cấu thành (ví dụ: Welcome1, BankAccount).",
    "answer": 2
  },
  {
    "id": 4,
    "category": "Khai báo Lớp",
    "bloom": "Understand",
    "question": "Cặp ký tự nào được ngôn ngữ C# quy định để xác định ranh giới bắt đầu và kết thúc của một khối mã lệnh (Block)?",
    "options": [
      "Cặp ngoặc tròn ( ).",
      "Cặp ngoặc vuông [ ].",
      "Cặp từ khóa BEGIN và END.",
      "Cặp dấu ngoặc nhọn mở { để bắt đầu và dấu ngoặc nhọn đóng } để kết thúc phạm vi khối mã."
    ],
    "correct": 3,
    "explanation": "Mục 3.2.7 Deitel: Cặp dấu ngoặc nhọn mở { và đóng } tạo thành một khối mã (Block), xác định phạm vi của lớp, phương thức hay cấu trúc điều khiển.",
    "answer": 3
  },
  {
    "id": 5,
    "category": "Xuất dữ liệu Console",
    "bloom": "Remember",
    "question": "Phương thức nào của lớp Console có chức năng in chuỗi ký tự ra màn hình và đưa con trỏ xuống đầu dòng tiếp theo?",
    "options": [
      "Phương thức Console.Write giữ nguyên vị trí con trỏ trên dòng.",
      "Console.WriteLine.",
      "Phương thức Console.ReadLine chờ người dùng nhấn phím Enter.",
      "Phương thức Console.Clear làm sạch toàn bộ cửa sổ giao diện dòng lệnh."
    ],
    "correct": 1,
    "explanation": "Mục 3.2.6 Deitel: Console.WriteLine xuất dòng văn bản ra màn hình console và tự động định vị con trỏ ở đầu dòng mới kế tiếp.",
    "answer": 1
  },
  {
    "id": 6,
    "category": "Xuất dữ liệu Console",
    "bloom": "Understand",
    "question": "Điểm khác biệt cốt lõi giữa hai phương thức Console.Write và Console.WriteLine trong C# là gì?",
    "options": [
      "Write in chậm hơn WriteLine.",
      "Console.WriteLine chỉ cho phép xuất các số nguyên mà không thể xuất chuỗi ký tự văn bản.",
      "Console.Write không đưa con trỏ xuống dòng mới sau khi xuất xong.",
      "Console.Write yêu cầu quyền quản trị viên Administrator hệ thống mới có thể thực thi thành công."
    ],
    "correct": 2,
    "explanation": "Mục 3.4.1 Deitel: Console.Write in chuỗi nhưng không đưa con trỏ xuống dòng mới, trong khi Console.WriteLine tự động gửi thêm ký tự xuống dòng.",
    "answer": 2
  },
  {
    "id": 7,
    "category": "Ký tự thoát Escape Sequences",
    "bloom": "Remember",
    "question": "Ký tự thoát (Escape Sequence) nào trong chuỗi ký tự C# đại diện cho hành động đưa con trỏ xuống một dòng mới (Newline)?",
    "options": [
      "Ký hiệu \\t.",
      "Ký hiệu \\r lùi đầu dòng.",
      "Ký hiệu hai dấu gạch chéo ngược \\\\ in ra dấu gạch chéo đơn độc lập trên màn hình.",
      "Ký tự thoát \\n quy định xuống một dòng mới trong chuỗi văn bản."
    ],
    "correct": 3,
    "explanation": "Mục 3.4.2 Deitel: Ký tự thoát \\n (Newline) đẩy con trỏ xuống đầu dòng tiếp theo; \\ đại diện cho ký tự thoát (Escape character).",
    "answer": 3
  },
  {
    "id": 8,
    "category": "Ký tự thoát Escape Sequences",
    "bloom": "Apply",
    "question": "Để in ra màn hình chuỗi ký tự chứa dấu ngoặc kép: \"Hello\", câu lệnh C# nào sau đây là hoàn toàn hợp lệ?",
    "options": [
      "Console.WriteLine(\"\\\"Hello\\\"\"); sử dụng ký tự thoát \\\" để vô hiệu hóa ý nghĩa kết thúc chuỗi của dấu ngoặc kép.",
      "Console.WriteLine(\"\"Hello\"\");",
      "Console.WriteLine('/Hello/');",
      "Console.WriteLine(@'Hello');"
    ],
    "correct": 0,
    "explanation": "Mục 3.4.2 Deitel: Để nhúng dấu ngoặc kép bên trong một chuỗi ký tự mà không làm đóng chuỗi, ta phải dùng ký tự thoát \\\".",
    "answer": 0
  },
  {
    "id": 9,
    "category": "Ký tự thoát Escape Sequences",
    "bloom": "Remember",
    "question": "Ký tự thoát nào sau đây được sử dụng để căn lề ngang theo từng bước Tab (Tab stop) trên màn hình Console?",
    "options": [
      "Ký hiệu \\b lùi một khoảng trắng.",
      "Ký hiệu \\r đưa con trỏ về đầu dòng hiện hành.",
      "Ký tự thoát \\t.",
      "Ký hiệu \\a phát ra âm thanh cảnh báo hệ thống qua loa máy tính."
    ],
    "correct": 2,
    "explanation": "Mục 3.4.2 Deitel: Ký tự \\t dịch chuyển con trỏ màn hình đến vị trí tab kế tiếp (Horizontal Tab), rất hữu ích khi in các bảng số liệu.",
    "answer": 2
  },
  {
    "id": 10,
    "category": "String Interpolation",
    "bloom": "Remember",
    "question": "Tính năng Định dạng chuỗi nội suy (String Interpolation) trong C# được kích hoạt bằng ký tự tiền tố nào đặt trước chuỗi?",
    "options": [
      "Dấu thăng # ở đầu chuỗi.",
      "Ký tự dấu chấm hỏi ? đặt trước tên biến bên trong khối ngoặc nhọn.",
      "Ký tự chữ a còng @ dùng để định dạng chuỗi nguyên văn bỏ qua ký tự thoát.",
      "Ký tự dollar $ đặt ngay trước dấu mở ngoặc kép của chuỗi."
    ],
    "correct": 3,
    "explanation": "Mục 3.5 Deitel: Ký tự dollar $ đặt ngay trước dấu mở ngoặc kép biến chuỗi thành một chuỗi nội suy (Interpolated string).",
    "answer": 3
  },
  {
    "id": 11,
    "category": "String Interpolation",
    "bloom": "Apply",
    "question": "Giả sử biến int age = 20; câu lệnh Console.WriteLine($\"Tuoi cua ban la {age}\"); sẽ xuất ra kết quả gì?",
    "options": [
      "Dòng văn bản: Tuoi cua ban la 20 hiển thị trọn vẹn trên màn hình.",
      "Tuoi cua ban la {age}.",
      "Lỗi biên dịch cú pháp.",
      "Dòng văn bản: Tuoi cua ban la {20} bao gồm cả hai dấu ngoặc nhọn bao quanh giá trị số."
    ],
    "correct": 0,
    "explanation": "Mục 3.5 Deitel: Trình biên dịch C# thay thế biểu thức nội suy {age} bằng giá trị thực tế của biến age tại thời điểm chạy.",
    "answer": 0
  },
  {
    "id": 12,
    "category": "String Interpolation",
    "bloom": "Understand",
    "question": "Ưu điểm vượt trội nhất của String Interpolation ($) so với phép nối chuỗi bằng toán tử cộng (+) truyền thống là gì?",
    "options": [
      "Cho phép bỏ qua hoàn toàn kiểu dữ liệu.",
      "Cú pháp trực quan, dễ bảo trì, nhúng trực tiếp biến vào biểu thức và tối ưu hóa cấp phát bộ nhớ hơn phép nối chuỗi cộng.",
      "Tự động dịch mã sang tệp nhị phân Assembly.",
      "Không cần sử dụng lớp Console."
    ],
    "correct": 1,
    "explanation": "Mục 3.5 Deitel: String Interpolation giúp mã nguồn trong sáng, dễ đọc, hạn chế lỗi nhầm lẫn dấu cách và được tối ưu hóa hiệu năng biên dịch.",
    "answer": 1
  },
  {
    "id": 13,
    "category": "Kiểu Dữ liệu & Biến",
    "bloom": "Remember",
    "question": "Kiểu dữ liệu nào trong C# được sử dụng để lưu trữ các giá trị số nguyên trong phạm vi từ khoảng -2.14 tỷ đến +2.14 tỷ?",
    "options": [
      "Kiểu dữ liệu bool chỉ lưu giá trị đúng sai.",
      "Kiểu dữ liệu string chuyên dùng lưu chuỗi văn bản.",
      "Kiểu dữ liệu double lưu trữ số thực dấu phẩy động 64-bit.",
      "Kiểu dữ liệu int."
    ],
    "correct": 3,
    "explanation": "Mục 3.6.1 Deitel: Kiểu int trong C# đại diện cho số nguyên có dấu 32-bit (System.Int32), có dải giá trị từ -2,147,483,648 đến +2,147,483,647.",
    "answer": 3
  },
  {
    "id": 14,
    "category": "Kiểu Dữ liệu & Biến",
    "bloom": "Understand",
    "question": "Quy tắc đặt tên định danh cho biến (Variable Identifier) nào sau đây là KHÔNG hợp lệ trong C#?",
    "options": [
      "Tên biến bắt đầu bằng một chữ số như 1stValue hay 2Total.",
      "Tên biến có chứa dấu gạch dưới.",
      "Tên biến sử dụng chữ in hoa và chữ in thường kết hợp theo quy ước camelCase.",
      "Tên biến có độ dài vượt quá 20 ký tự nhưng chỉ bao gồm các chữ cái hợp lệ."
    ],
    "correct": 0,
    "explanation": "Mục 3.6.1 Deitel: Tên định danh trong C# không được bắt đầu bằng chữ số (ví dụ: 1number là bất hợp lệ); chỉ được bắt đầu bằng chữ cái hoặc dấu gạch dưới _.",
    "answer": 0
  },
  {
    "id": 15,
    "category": "Nhập liệu Bàn phím",
    "bloom": "Remember",
    "question": "Phương thức Console.ReadLine() trong C# trả về kết quả thuộc kiểu dữ liệu nào sau khi người dùng nhấn Enter?",
    "options": [
      "Kiểu số nguyên int.",
      "Kiểu chuỗi ký tự string chứa toàn bộ nội dung dòng văn bản vừa nhập.",
      "Kiểu logic bool.",
      "Kiểu mảng nhị phân các byte đại diện cho mã quét phần cứng của từng phím bấm vừa gõ."
    ],
    "correct": 1,
    "explanation": "Mục 3.6.4 Deitel: Console.ReadLine() luôn đọc toàn bộ dòng ký tự từ bàn phím và trả về một đối tượng kiểu chuỗi (string).",
    "answer": 1
  },
  {
    "id": 16,
    "category": "Ép kiểu & Phân tích",
    "bloom": "Apply",
    "question": "Để chuyển đổi một chuỗi văn bản do Console.ReadLine() trả về sang số nguyên int, phương thức nào sau đây được sử dụng?",
    "options": [
      "Phương thức int.Convert().",
      "Hàm ép kiểu tĩnh (int).",
      "Phương thức int.Parse() nhận tham số là chuỗi và trả về giá trị số nguyên kiểu int tương ứng nếu cú pháp hợp lệ.",
      "Phương thức String.ToInt()."
    ],
    "correct": 2,
    "explanation": "Mục 3.6.4 Deitel: int.Parse(string) nhận vào một chuỗi ký tự biểu diễn số và chuyển đổi thành giá trị kiểu int tương ứng.",
    "answer": 2
  },
  {
    "id": 17,
    "category": "Xử lý Lỗi Ngoại lệ",
    "bloom": "Understand",
    "question": "Hiện tượng gì sẽ xảy ra nếu người dùng nhập chuỗi \"hello\" vào câu lệnh int.Parse(Console.ReadLine())?",
    "options": [
      "Ném ngoại lệ FormatException.",
      "Chương trình tự động gán giá trị 0 cho biến mà không thông báo lỗi.",
      "Trình biên dịch tự động khởi động lại máy tính để khôi phục trạng thái ban đầu.",
      "Hệ điều hành chuyển đổi chuỗi hello thành độ dài 5 ký tự và lưu vào biến số nguyên."
    ],
    "correct": 0,
    "explanation": "Mục 3.6.4 Deitel: Nếu chuỗi không thể phân tích cú pháp thành một số nguyên hợp lệ, phương thức int.Parse sẽ ném ra lỗi ngoại lệ FormatException.",
    "answer": 0
  },
  {
    "id": 18,
    "category": "Bản chất Bộ nhớ RAM",
    "bloom": "Understand",
    "question": "Bản chất kỹ thuật thực sự của một Biến (Variable) trong bộ nhớ máy tính là gì?",
    "options": [
      "Một tệp tin lưu trên ổ cứng SSD.",
      "Tên định danh đại diện cho một vị trí địa chỉ ô nhớ trong bộ nhớ RAM.",
      "Một chỉ thị lệnh được vi xử lý CPU thực thi trực tiếp trên bo mạch chủ hệ thống.",
      "Một bản ghi cơ sở dữ liệu được lưu trữ vĩnh viễn trên dịch vụ điện toán đám mây."
    ],
    "correct": 1,
    "explanation": "Mục 3.7 Deitel: Mọi biến đều có tên, kiểu, kích thước và giá trị; biến thực chất là tên định danh đại diện cho một vị trí ô nhớ trong RAM.",
    "answer": 1
  },
  {
    "id": 19,
    "category": "Bản chất Bộ nhớ RAM",
    "bloom": "Understand",
    "question": "Thao tác gán giá trị mới cho một biến đã tồn tại trong C# (ví dụ: number1 = 99;) tuân theo nguyên lý nào?",
    "options": [
      "Nguyên lý Đọc không phá hủy.",
      "Nguyên lý phân mảnh ô nhớ RAM.",
      "Nguyên lý Ghi đè phá hủy (Destructive): giá trị cũ trong ô nhớ bị xóa vĩnh viễn để nhường chỗ cho giá trị mới.",
      "Nguyên lý đồng bộ hóa dữ liệu song song và nhân bản phân tán qua hai tiến trình xử lý ngầm độc lập có giám sát chặt chẽ của hệ thống."
    ],
    "correct": 2,
    "explanation": "Mục 3.7 Deitel: Ghi giá trị vào ô nhớ là thao tác phá hủy (destructive) - giá trị cũ bị xóa hoàn toàn và thay thế bởi giá trị mới.",
    "answer": 2
  },
  {
    "id": 20,
    "category": "Bản chất Bộ nhớ RAM",
    "bloom": "Understand",
    "question": "Khi CPU đọc giá trị từ biến number1 để thực hiện phép tính cộng sum = number1 + number2, giá trị của number1 trong RAM sẽ ra sao?",
    "options": [
      "Bị xóa sạch về giá trị 0.",
      "Tự động tăng thêm 1 đơn vị.",
      "Bị hủy giải phóng khỏi RAM.",
      "Giá trị trong ô nhớ number1 vẫn được giữ nguyên vẹn không hề suy suyển vì thao tác đọc bộ nhớ là không phá hủy (non-destructive)."
    ],
    "correct": 3,
    "explanation": "Mục 3.7 Deitel: Đọc giá trị từ một vị trí bộ nhớ là thao tác không phá hủy (non-destructive) - giá trị gốc trong ô nhớ vẫn được bảo tồn.",
    "answer": 3
  },
  {
    "id": 21,
    "category": "Toán tử Số học",
    "bloom": "Remember",
    "question": "Ký hiệu nào sau đây được sử dụng để biểu diễn phép toán nhân trong ngôn ngữ C#?",
    "options": [
      "Ký tự chữ x viết thường.",
      "Dấu hoa thị *.",
      "Ký hiệu dấu chấm ở giữa biểu thức.",
      "Từ khóa multiply tích hợp sẵn trong thư viện."
    ],
    "correct": 1,
    "explanation": "Mục 3.8 Deitel: Trong C#, phép nhân sử dụng dấu sao *, phép chia dùng dấu gạch chéo /, không dùng dấu nhân x hay dấu chia hai chấm :.",
    "answer": 1
  },
  {
    "id": 22,
    "category": "Phép chia Số nguyên",
    "bloom": "Apply",
    "question": "Trong C#, kết quả của biểu thức số học 7 / 4 khi cả hai toán hạng đều là số nguyên (int) là bao nhiêu?",
    "options": [
      "Giá trị là 1.75.",
      "Giá trị là 2 do cơ chế tự động làm tròn số lên của hệ điều hành.",
      "Giá trị 1 vì phần thập phân bị cắt bỏ hoàn toàn.",
      "Chương trình báo lỗi biên dịch do không chia hết cho nhau."
    ],
    "correct": 2,
    "explanation": "Mục 3.8 Deitel: Phép chia giữa hai số nguyên là phép chia nguyên (Integer division) - phần thập phân bị cắt bỏ hoàn toàn, 7 / 4 bằng 1.",
    "answer": 2
  },
  {
    "id": 23,
    "category": "Toán tử Chia lấy dư",
    "bloom": "Apply",
    "question": "Toán tử chia lấy phần dư (%) trong C# khi áp dụng cho biểu thức 17 % 5 sẽ cho kết quả là bao nhiêu?",
    "options": [
      "Giá trị là 3.",
      "Giá trị là 3.4.",
      "Giá trị là 0 do toán tử phần trăm tự động quy đổi biểu thức về dạng tỷ lệ phần trăm.",
      "Giá trị 2 là phần dư còn lại sau phép chia số nguyên."
    ],
    "correct": 3,
    "explanation": "Mục 3.8 Deitel: Toán tử % (remainder / modulus) trả về phần dư sau phép chia nguyên: 17 chia cho 5 được 3 dư 2.",
    "answer": 3
  },
  {
    "id": 24,
    "category": "Thứ tự Ưu tiên Toán tử",
    "bloom": "Remember",
    "question": "Thứ tự ưu tiên tính toán của các toán tử số học trong C# tuân theo quy tắc chuẩn mực nào sau đây?",
    "options": [
      "Ngoặc đơn () được thực hiện trước tiên, kế đến là các phép nhân (*), chia (/), chia lấy dư (%), sau cùng là cộng (+) và trừ (-).",
      "Cộng trừ trước, nhân chia sau.",
      "Tính tuần tự từ phải sang trái.",
      "Mọi toán tử có độ ưu tiên như nhau."
    ],
    "correct": 0,
    "explanation": "Mục 3.8.3 Deitel: Biểu thức trong ngoặc () ưu tiên cao nhất, kế đến là *, /, %, thấp hơn là +, -, cùng độ ưu tiên thì tính từ trái sang phải.",
    "answer": 0
  },
  {
    "id": 25,
    "category": "Thứ tự Ưu tiên Toán tử",
    "bloom": "Apply",
    "question": "Giá trị của biểu thức C# sau đây: 2 + 3 * 4 - 6 / 2 là bao nhiêu?",
    "options": [
      "Giá trị 10 sau khi tính tuần tự.",
      "Giá trị 7 do nhầm lẫn thứ tự các phép toán cộng trừ.",
      "Giá trị 11.",
      "Giá trị 14 khi các phép tính nhân chia được thực hiện sau cùng."
    ],
    "correct": 2,
    "explanation": "Mục 3.8.3 Deitel: 3 * 4 = 12; 6 / 2 = 3; biểu thức trở thành 2 + 12 - 3 = 11.",
    "answer": 2
  },
  {
    "id": 26,
    "category": "Biểu thức Đại số",
    "bloom": "Apply",
    "question": "Để tính đa thức đại số bậc 2: y = a*x^2 + b*x + c trong C#, cách viết mã lệnh nào sau đây là chuẩn xác nhất?",
    "options": [
      "y = ax^2 + bx + c;",
      "y = (a * x)^2 + (b * x) + c;",
      "y = a * (x ^ 2) + b * x + c do ký tự mũ được hiểu là lũy thừa trong toán học.",
      "y = a * x * x + b * x + c;"
    ],
    "correct": 3,
    "explanation": "Mục 3.8.4 Deitel: Trong C# không có toán tử mũ ^ cho số học (^ là bitwise XOR), do đó x^2 phải viết thành x * x.",
    "answer": 3
  },
  {
    "id": 27,
    "category": "Cấu trúc Rẽ nhánh if",
    "bloom": "Understand",
    "question": "Biểu thức điều kiện nằm bên trong cặp dấu ngoặc đơn của câu lệnh if trong C# bắt buộc phải thuộc kiểu dữ liệu nào?",
    "options": [
      "Kiểu boolean chỉ nhận một trong hai giá trị logic là true hoặc false.",
      "Kiểu số nguyên int.",
      "Kiểu chuỗi văn bản string.",
      "Kiểu con trỏ địa chỉ ô nhớ trỏ trực tiếp đến thanh ghi điều khiển của bộ vi xử lý CPU."
    ],
    "correct": 0,
    "explanation": "Mục 3.9 Deitel: C# yêu cầu điều kiện của câu lệnh if phải là kiểu boolean (chỉ có giá trị true hoặc false), không cho phép số nguyên như C/C++.",
    "answer": 0
  },
  {
    "id": 28,
    "category": "Toán tử So sánh Quan hệ",
    "bloom": "Remember",
    "question": "Toán tử nào sau đây trong C# được sử dụng để kiểm tra điều kiện 'Hai toán hạng có giá trị bằng nhau hay không'?",
    "options": [
      "Một dấu bằng đơn = duy nhất.",
      "Cặp hai dấu bằng liền nhau == biểu thị phép so sánh bằng, phân biệt hoàn toàn với toán tử gán giá trị một dấu bằng =.",
      "Ký hiệu hai dấu gạch chéo //.",
      "Ký hiệu dấu hai chấm bằng :=."
    ],
    "correct": 1,
    "explanation": "Mục 3.9 Deitel: Toán tử kiểm tra bằng nhau trong C# là hai dấu bằng liền nhau ==, còn một dấu bằng đơn = là toán tử gán giá trị.",
    "answer": 1
  },
  {
    "id": 29,
    "category": "Toán tử So sánh Quan hệ",
    "bloom": "Remember",
    "question": "Ký hiệu nào sau đây trong C# đại diện cho toán tử so sánh 'Khác nhau' (Not equal to)?",
    "options": [
      "Ký hiệu cặp ngoặc nhọn <>.",
      "Ký hiệu dấu ngã bằng ~=.",
      "Từ khóa notequal tích hợp sẵn trong lớp Console.",
      "Toán tử !=."
    ],
    "correct": 3,
    "explanation": "Mục 3.9 Deitel: Toán tử khác nhau trong C# là != (dấu chấm than kết hợp dấu bằng).",
    "answer": 3
  },
  {
    "id": 30,
    "category": "Toán tử So sánh Quan hệ",
    "bloom": "Remember",
    "question": "Toán tử nào sau đây trong C# đại diện cho phép so sánh 'Lớn hơn hoặc bằng'?",
    "options": [
      "Toán tử >= với dấu lớn hơn đứng trước dấu bằng.",
      "Toán tử => ngược lại.",
      "Ký hiệu hai dấu lớn hơn liền nhau >> biểu thị phép dịch bit.",
      "Từ khóa greater_or_equal định nghĩa trong thư viện chuẩn .NET FCL."
    ],
    "correct": 0,
    "explanation": "Mục 3.9 Deitel: Toán tử lớn hơn hoặc bằng là >=. Viết => là sai cú pháp (=> là lambda operator trong các phiên bản sau).",
    "answer": 0
  },
  {
    "id": 31,
    "category": "Lỗi Lập trình Kinh điển",
    "bloom": "Analyze",
    "question": "Hậu quả logic nào sẽ xảy ra nếu lập trình viên vô tình đặt dấu chấm phẩy ngay sau mệnh đề điều kiện của if: if (x == y); Console.WriteLine(\"Bang nhau\");?",
    "options": [
      "Trình biên dịch báo lỗi CS1002.",
      "Dấu chấm phẩy tạo thành câu lệnh rỗng khiến lệnh in luôn luôn được thực thi bất kể x có bằng y hay không.",
      "Chương trình bị crash ngay lập tức.",
      "Hệ điều hành Windows sẽ tự động kích hoạt tính năng phục hồi lỗi cú pháp và xóa bỏ dấu chấm phẩy thừa đó của lập trình viên."
    ],
    "correct": 1,
    "explanation": "Mục 3.9 Deitel: Dấu chấm phẩy sau if tạo thành một câu lệnh rỗng (empty statement). Khối lệnh phía sau sẽ luôn luôn được thực thi dù điều kiện đúng hay sai!",
    "answer": 1
  },
  {
    "id": 32,
    "category": "Lỗi Lập trình Kinh điển",
    "bloom": "Understand",
    "question": "Tại sao trong C#, lỗi gõ nhầm if (x = 7) thay vì if (x == 7) lại được trình biên dịch phát hiện và cảnh báo ngay lập tức?",
    "options": [
      "Vì C# cấm sử dụng số 7.",
      "Vì dấu bằng đơn không có trong C#.",
      "Vì phép gán x = 7 trả về giá trị số nguyên 7, trong khi câu lệnh if trong C# bắt buộc biểu thức điều kiện phải thuộc kiểu dữ liệu boolean.",
      "Vì biến x chưa được khai báo kiểu."
    ],
    "correct": 2,
    "explanation": "Mục 3.9 Deitel: Phép gán x = 7 trả về giá trị số nguyên 7, trong khi if bắt buộc điều kiện phải là kiểu bool. Do đó C# báo lỗi type mismatch, tránh được bug nghiêm trọng của C/C++.",
    "answer": 2
  },
  {
    "id": 33,
    "category": "Từ khóa C#",
    "bloom": "Remember",
    "question": "Từ khóa nào trong C# biểu thị rằng phương thức không trả về bất kỳ giá trị nào cho lời gọi?",
    "options": [
      "Từ khóa void.",
      "Từ khóa null chỉ giá trị rỗng.",
      "Từ khóa empty khai báo chuỗi rỗng.",
      "Từ khóa return dừng thực thi khối lệnh."
    ],
    "correct": 0,
    "explanation": "Mục 3.2.5 Deitel: Từ khóa void quy định kiểu trả về rỗng, phương thức sẽ thực hiện tác vụ mà không trả dữ liệu về nơi gọi.",
    "answer": 0
  },
  {
    "id": 34,
    "category": "Môi trường Visual Studio",
    "bloom": "Understand",
    "question": "Tổ hợp phím tắt nào được sử dụng trong Visual Studio để biên dịch và chạy ứng dụng Console mà giữ cửa sổ không bị đóng ngay?",
    "options": [
      "Phím F5 chạy có gỡ lỗi.",
      "Tổ hợp phím tắt Ctrl + F5 để chạy không gỡ lỗi.",
      "Tổ hợp phím tắt Alt + F4 dùng để đóng ngay cửa sổ ứng dụng đang mở.",
      "Tổ hợp phím Ctrl + Shift + B dùng để biên dịch toàn bộ solution mà không chạy."
    ],
    "correct": 1,
    "explanation": "Mục 3.3.4 Deitel: Tổ hợp phím Ctrl + F5 (Start Without Debugging) chạy ứng dụng và tự động hiển thị dòng 'Press any key to continue...' giữ màn hình console.",
    "answer": 1
  },
  {
    "id": 35,
    "category": "Môi trường Visual Studio",
    "bloom": "Remember",
    "question": "Tính năng nào của Visual Studio tự động liệt kê danh sách các thành viên, phương thức và từ khóa gợi ý khi người dùng đang gõ mã nguồn?",
    "options": [
      "Cửa sổ Solution Explorer.",
      "Cửa sổ Output Log.",
      "Tính năng trợ giúp thông minh IntelliSense hỗ trợ tự động hoàn thiện mã nguồn.",
      "Trình biên dịch tức thời Just-In-Time Compiler chạy ngầm bên dưới hệ thống máy ảo CLR."
    ],
    "correct": 2,
    "explanation": "Mục 3.3.3 Deitel: IntelliSense là trợ lý mã nguồn thông minh giúp tự động hoàn thành từ khóa, hiển thị danh sách thành viên và tham số hàm.",
    "answer": 2
  },
  {
    "id": 36,
    "category": "Môi trường Visual Studio",
    "bloom": "Understand",
    "question": "Cửa sổ nào trong Visual Studio hiển thị danh sách các lỗi cú pháp, số dòng và mô tả chi tiết khi chương trình biên dịch thất bại?",
    "options": [
      "Cửa sổ Toolbox kéo thả.",
      "Cửa sổ Properties thiết lập.",
      "Cửa sổ Solution Explorer.",
      "Cửa sổ Error List hiển thị mã lỗi, mô tả chi tiết, số dòng và cho phép nhấp đúp chuột để nhảy đến đúng vị trí mã lỗi."
    ],
    "correct": 3,
    "explanation": "Mục 3.3.5 Deitel: Cửa sổ Error List liệt kê toàn bộ các lỗi cú pháp (Syntax errors) và cảnh báo (Warnings), cho phép nhấp đúp để nhảy ngay đến dòng lỗi.",
    "answer": 3
  },
  {
    "id": 37,
    "category": "Thứ tự Ưu tiên Toàn diện",
    "bloom": "Remember",
    "question": "Trong tất cả các toán tử sau đây: (+, ==, *, =), toán tử nào có mức độ ưu tiên tính toán THẤP NHẤT?",
    "options": [
      "Toán tử nhân *.",
      "Toán tử gán =.",
      "Toán tử cộng số học +.",
      "Toán tử so sánh bằng nhau ==."
    ],
    "correct": 1,
    "explanation": "Mục 3.9 & Hình 3.23 Deitel: Toán tử gán = có độ ưu tiên thấp nhất để đảm bảo toàn bộ phép tính toán và so sánh hoàn tất xong mới gán kết quả vào biến.",
    "answer": 1
  },
  {
    "id": 38,
    "category": "Khoảng trắng & Định dạng",
    "bloom": "Understand",
    "question": "Khái niệm khoảng trắng (Whitespace) trong C# bao gồm những thành phần nào sau đây?",
    "options": [
      "Chỉ bao gồm dấu cách đơn lẻ.",
      "Chỉ các khối chú thích XML bắt đầu bằng ba dấu gạch chéo /// trong phần đầu tệp tin.",
      "Các ký tự dấu cách, dấu tab, ký tự xuống dòng và dòng trống trong mã nguồn.",
      "Toàn bộ các dòng mã lệnh chứa phương thức Main được đánh dấu đặc biệt bởi lập trình viên."
    ],
    "correct": 2,
    "explanation": "Mục 3.2.3 Deitel: Whitespace bao gồm ký tự dấu cách (space), ký tự tab, ký tự xuống dòng (newline) và dòng trống; trình biên dịch bỏ qua các khoảng trắng thừa.",
    "answer": 2
  },
  {
    "id": 39,
    "category": "Toán tử Số học",
    "bloom": "Apply",
    "question": "Để kết quả phép chia 7 / 4 trong C# nhận được giá trị số thực chính xác là 1.75, lập trình viên cần viết biểu thức như thế nào?",
    "options": [
      "Viết phép tính là 7 : 4.",
      "Thêm dấu chấm phẩy vào sau số 4.",
      "Bắt buộc phải khai báo lại toàn bộ các biến số nguyên trong chương trình thành kiểu chuỗi ký tự string.",
      "Viết ít nhất một toán hạng dưới dạng số thực như 7.0 / 4 hoặc (double)7 / 4."
    ],
    "correct": 3,
    "explanation": "Mục 3.8 Deitel: Muốn kết quả phép chia là số thực, ít nhất một trong hai toán hạng phải là số thực (ví dụ: 7.0 / 4 hoặc 7 / 4.0 hoặc ép kiểu (double)7 / 4).",
    "answer": 3
  },
  {
    "id": 40,
    "category": "Tổng kết Chương 3",
    "bloom": "Understand",
    "question": "Quy trình chuẩn mực 3 bước của một ứng dụng Console nhập dữ liệu, tính toán và hiển thị kết quả trong C# là gì?",
    "options": [
      "Bước 1: Nhắc và đọc chuỗi từ bàn phím bằng Console.ReadLine rồi ép kiểu với int.Parse; Bước 2: Thực hiện tính toán số học trong bộ nhớ RAM; Bước 3: Xuất kết quả ra màn hình với Console.WriteLine sử dụng String Interpolation $.",
      "Bước 1: Tạo Form; Bước 2: Kéo thả Button; Bước 3: Đổi màu BackColor.",
      "Bước 1: Khởi động máy ảo CLR; Bước 2: Dịch mã sang MSIL; Bước 3: Tắt máy.",
      "Bước 1: Đọc bàn phím; Bước 2: Ghi dữ liệu ra tệp tin; Bước 3: Gửi email."
    ],
    "correct": 0,
    "explanation": "Mục 3.6 Deitel: Quy trình kinh điển của chương trình Addition.cs gồm: 1) Nhập chuỗi từ bàn phím qua Console.ReadLine và ép kiểu bằng int.Parse; 2) Tính toán số học trong bộ nhớ RAM; 3) Xuất kết quả qua Console.WriteLine bằng String Interpolation $.",
    "answer": 0
  }
];



// ============================================================================
// NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM CHƯƠNG 4: CLASSES, OBJECTS, METHODS AND STRINGS
// (40 CÂU CÂN BẰNG ĐỘ DÀI & ĐÁP ÁN: 10 A, 10 B, 10 C, 10 D; 10 R1, 10 R2, 10 R3, 10 R4)
// ============================================================================
const QUIZ_CHAPTER_04 = [
  {
    "id": 1,
    "category": "Lớp và Đối tượng",
    "bloom": "Understand",
    "clo": "CLO 4.1",
    "question": "Trong lập trình hướng đối tượng C#, mối quan hệ giữa Lớp (Class) và Đối tượng (Object) được định nghĩa chuẩn xác như thế nào?",
    "options": [
      "Lớp là bản thiết kế, đối tượng là thực thể được tạo ra.",
      "Đối tượng là mã nguồn khai báo, còn lớp là dữ liệu thực thi khi chạy.",
      "Lớp chỉ chứa các biến dữ liệu, còn đối tượng chỉ chứa các phương thức xử lý.",
      "Lớp và đối tượng là hai khái niệm hoàn toàn tương đồng và có thể thay thế lẫn nhau."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.2 Deitel: Lớp đóng vai trò là bản thiết kế (blueprint/template), còn đối tượng là một thực thể sống (instance) cụ thể được sinh ra từ bản thiết kế đó trong bộ nhớ."
  },
  {
    "id": 2,
    "category": "Khởi tạo Đối tượng",
    "bloom": "Apply",
    "clo": "CLO 4.1",
    "question": "Toán tử nào trong C# được sử dụng để yêu cầu máy ảo CLR cấp phát bộ nhớ trên Heap và khởi tạo một đối tượng mới?",
    "options": [
      "Từ khóa this.",
      "Toán tử new để cấp phát bộ nhớ trên Managed Heap.",
      "Toán tử định kiểu typeof kết hợp với reflection của nền tảng .NET.",
      "Phương thức tĩnh Object.CreateInstance() định nghĩa trong không gian tên System."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.3.1 Deitel: Toán tử new cấp phát bộ nhớ cho một đối tượng trên Managed Heap và gọi hàm tạo constructor để khởi tạo đối tượng."
  },
  {
    "id": 3,
    "category": "Kiểu Dữ liệu",
    "bloom": "Understand",
    "clo": "CLO 4.1",
    "question": "Giá trị mặc định của một biến thể hiện thuộc Kiểu Tham chiếu (Reference Type) khi chưa được gán đối tượng là gì?",
    "options": [
      "Số 0 nguyên.",
      "Chuỗi rỗng \"\".",
      "Giá trị null biểu thị biến chưa tham chiếu tới bất kỳ đối tượng nào.",
      "Giá trị không xác định chứa dữ liệu rác ngẫu nhiên còn sót lại trong ngăn xếp Stack."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.3.2 Deitel: Các biến kiểu tham chiếu chưa trỏ tới đối tượng nào sẽ tự động được khởi tạo giá trị đặc biệt là null."
  },
  {
    "id": 4,
    "category": "Quản lý Bộ nhớ",
    "bloom": "Analyze",
    "clo": "CLO 4.1",
    "question": "Điều gì sẽ xảy ra nếu một chương trình cố gắng gọi phương thức thông qua một biến tham chiếu đang mang giá trị null?",
    "options": [
      "Trình biên dịch báo lỗi CS0103.",
      "Phương thức sẽ tự động bỏ qua.",
      "Hệ điều hành cấp phát đối tượng rỗng.",
      "Chương trình sẽ ngay lập tức ném ra ngoại lệ nghiêm trọng lúc thực thi mang tên NullReferenceException."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.3.2 Deitel: Cố gắng sử dụng biến null để truy cập thành viên của đối tượng sẽ gây ra lỗi nghiêm trọng lúc chạy NullReferenceException."
  },
  {
    "id": 5,
    "category": "Nguyên lý Đóng gói",
    "bloom": "Understand",
    "clo": "CLO 4.2",
    "question": "Từ khóa nào được sử dụng để khai báo biến thể hiện nhằm thực hiện nguyên lý Ẩn giấu Dữ liệu (Data Hiding)?",
    "options": [
      "Từ khóa public cho phép toàn cục truy cập.",
      "Từ khóa private.",
      "Từ khóa static chia sẻ vùng nhớ chung cho mọi thể hiện.",
      "Từ khóa protected cho phép truy cập từ các lớp cùng gói thư viện."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.4 Deitel: Từ khóa private hạn chế quyền truy cập, chỉ cho phép các phương thức bên trong chính lớp đó thao tác trực tiếp với biến thể hiện."
  },
  {
    "id": 6,
    "category": "Phương thức",
    "bloom": "Remember",
    "clo": "CLO 4.2",
    "question": "Từ khóa void xuất hiện trong phần đầu của một khai báo phương thức biểu thị điều gì?",
    "options": [
      "Phương thức là hàm ảo.",
      "Phương thức bắt buộc phải chứa ít nhất một câu lệnh return giá trị nguyên 0.",
      "Phương thức không trả về dữ liệu cho nơi gọi.",
      "Phương thức không thể tiếp nhận bất kỳ tham số nào trong danh sách ngoặc đơn."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.4.1 Deitel: Kiểu trả về void chỉ ra rằng phương thức chỉ thực hiện một nhiệm vụ cụ thể và không trả về bất kỳ dữ liệu nào khi hoàn tất."
  },
  {
    "id": 7,
    "category": "Biến & Vùng nhớ",
    "bloom": "Understand",
    "clo": "CLO 4.2",
    "question": "Điểm khác biệt căn bản giữa Biến thể hiện (Instance Variable) và Biến cục bộ (Local Variable) là gì?",
    "options": [
      "Biến thể hiện luôn là public.",
      "Biến cục bộ dùng cho mọi lớp.",
      "Biến cục bộ luôn được C# tự động khởi tạo giá trị mặc định là 0 hoặc null ngay khi khai báo.",
      "Biến thể hiện tồn tại theo đối tượng trên Heap, còn biến cục bộ mất khi hàm kết thúc."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.4.3 Deitel: Biến thể hiện tồn tại cùng vòng đời của đối tượng trên Heap và có giá trị mặc định; biến cục bộ nằm trên Stack và mất đi khi hàm kết thúc."
  },
  {
    "id": 8,
    "category": "Mô hình Hóa UML",
    "bloom": "Understand",
    "clo": "CLO 4.2",
    "question": "Trong Sơ đồ Lớp UML (UML Class Diagram), ký hiệu dấu trừ (-) và dấu cộng (+) trước tên thành viên có ý nghĩa gì?",
    "options": [
      "Dấu trừ (-) biểu thị phạm vi truy cập private, còn dấu cộng (+) biểu thị phạm vi truy cập công khai public.",
      "Dấu trừ là biến, dấu cộng là hàm.",
      "Dấu trừ là xóa, dấu cộng là thêm mới.",
      "Dấu trừ là số âm, dấu cộng là số dương."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.4.4 Deitel: Ký hiệu dấu trừ (-) biểu thị phạm vi truy cập private, dấu cộng (+) biểu thị phạm vi truy cập công khai public."
  },
  {
    "id": 9,
    "category": "Thuộc tính C#",
    "bloom": "Remember",
    "clo": "CLO 4.3",
    "question": "Hai khối mã lệnh thành phần (accessors) cấu thành nên một Thuộc tính (Property) trong C# là gì?",
    "options": [
      "Phương thức read và phương thức write.",
      "Cặp từ khóa input nhận dữ liệu và output xuất giá trị.",
      "Bộ truy cập get và set.",
      "Hai khối lệnh try xử lý ngoại lệ và catch bắt giữ lỗi lúc chạy."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.6 Deitel: Một thuộc tính trong C# bao gồm hai bộ truy cập get (để đọc dữ liệu) và set (để sửa đổi dữ liệu)."
  },
  {
    "id": 10,
    "category": "Thuộc tính C#",
    "bloom": "Understand",
    "clo": "CLO 4.3",
    "question": "Từ khóa ngữ cảnh nào trong bộ truy cập set đại diện ngầm định cho giá trị được gán từ vế phải của biểu thức?",
    "options": [
      "Từ khóa this.",
      "Từ khóa tham số mặc định args truyền từ hàm Main.",
      "Biến cục bộ inputData do người lập trình bắt buộc phải tự khai báo.",
      "Từ khóa ngữ cảnh mang tên value."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.6.2 Deitel: Từ khóa ngữ cảnh value trong bộ truy cập set đại diện cho giá trị mới được cung cấp bởi câu lệnh gán phía client."
  },
  {
    "id": 11,
    "category": "UML Stereotype",
    "bloom": "Remember",
    "clo": "CLO 4.3",
    "question": "Trong Sơ đồ Lớp UML, thuộc tính của C# được phân biệt với các phương thức thông thường bằng ký hiệu đặc biệt nào?",
    "options": [
      "Stereotype «property» đặt bên cạnh tên thuộc tính trong ngăn thứ hai hoặc ba.",
      "Ký tự hoa thị *.",
      "Biểu tượng mũi tên ->.",
      "Đường viền nét đứt màu đỏ bao quanh toàn bộ hình chữ nhật của lớp đối tượng trong sơ đồ."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.6.3 Deitel: Thuộc tính trong UML được biểu diễn kèm theo một stereotype đặt trong cặp ngoặc kép Pháp: «property»."
  },
  {
    "id": 12,
    "category": "Thuộc tính Tự động",
    "bloom": "Apply",
    "clo": "CLO 4.3",
    "question": "Ưu điểm nổi bật nhất của cú pháp Thuộc tính Tự động (Auto-Implemented Properties) như public string Name { get; set là gì?",
    "options": [
      "Chạy nhanh hơn biến bình thường.",
      "Trình biên dịch tự động sinh ra biến backing field ẩn và mã lệnh get/set, giúp mã nguồn ngắn gọn và tăng tốc độ phát triển.",
      "Tự động đồng bộ hóa đa luồng an toàn.",
      "Không bao giờ bị lỗi NullReferenceException."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.7 Deitel: Trình biên dịch C# tự động tạo biến backing field ẩn và sinh code get/set, giúp mã nguồn cực kỳ ngắn gọn và sạch sẽ."
  },
  {
    "id": 13,
    "category": "Hàm tạo Constructor",
    "bloom": "Remember",
    "clo": "CLO 4.4",
    "question": "Tên của một Hàm tạo (Constructor) trong C# bắt buộc phải tuân theo quy tắc nào sau đây?",
    "options": [
      "Bắt đầu bằng từ khóa Create kèm theo tên của lớp.",
      "Bắt buộc phải mang tên là Init hoặc InitializeComponent.",
      "Có thể đặt bất kỳ tên hợp lệ nào miễn là có chứa từ khóa static.",
      "Trùng hoàn toàn với tên của Lớp."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.8.1 Deitel: Hàm tạo constructor bắt buộc phải có tên hoàn toàn trùng khớp với tên của lớp chứa nó."
  },
  {
    "id": 14,
    "category": "Cú pháp Constructor",
    "bloom": "Understand",
    "clo": "CLO 4.4",
    "question": "Điểm khác biệt quan trọng nhất về cú pháp giữa một Hàm tạo (Constructor) và một Phương thức thông thường là gì?",
    "options": [
      "Hàm tạo tuyệt đối không có kiểu dữ liệu trả về.",
      "Hàm tạo không có tham số.",
      "Hàm tạo bắt buộc phải có từ khóa static đi kèm ở phần đầu khai báo.",
      "Hàm tạo luôn phải trả về một đối tượng kiểu Object cho máy ảo CLR."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.8.1 Deitel: Khác với phương thức, constructor tuyệt đối không thể chỉ định kiểu dữ liệu trả về, kể cả từ khóa void cũng không được phép có."
  },
  {
    "id": 15,
    "category": "Default Constructor",
    "bloom": "Understand",
    "clo": "CLO 4.4",
    "question": "Khi nào thì trình biên dịch C# sẽ KHÔNG tự động cung cấp Hàm tạo mặc định không tham số (Default Constructor) cho một lớp?",
    "options": [
      "Khi lớp chứa biến private.",
      "Khi lớp đã được người lập trình khai báo ít nhất một hàm tạo tùy biến.",
      "Khi lớp kế thừa từ System.",
      "Khi lớp được lưu trữ trong một tệp mã nguồn độc lập có phần mở rộng là .cs trong Visual Studio."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.8.2 Deitel: Một khi bạn đã tự tay định nghĩa bất kỳ một constructor nào (kể cả constructor có tham số), trình biên dịch sẽ không tạo default constructor nữa."
  },
  {
    "id": 16,
    "category": "Khởi tạo Đa đối tượng",
    "bloom": "Apply",
    "clo": "CLO 4.4",
    "question": "Khi đoạn mã Account acc1 = new Account(\"Jane\"); Account acc2 = new Account(\"John\"); thực thi, vùng nhớ được tổ chức như thế nào?",
    "options": [
      "Chỉ có một vùng nhớ duy nhất.",
      "Đối tượng acc2 sẽ ghi đè acc1.",
      "Hai đối tượng độc lập được tạo ra trên Managed Heap, mỗi đối tượng sở hữu vùng nhớ riêng biệt cho thuộc tính Name.",
      "Hai biến dùng chung một thuộc tính Name."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.8.2 Deitel: Hai đối tượng Account độc lập được tạo trên Heap, mỗi đối tượng có vùng nhớ riêng cho thuộc tính Name của mình."
  },
  {
    "id": 17,
    "category": "Số học Tài chính",
    "bloom": "Understand",
    "clo": "CLO 4.5",
    "question": "Tại sao trong các ứng dụng tài chính ngân hàng, lập trình viên không nên sử dụng kiểu double hoặc float để lưu trữ tiền tệ?",
    "options": [
      "Vì xảy ra sai số làm tròn nhị phân.",
      "Vì kiểu double chiếm quá nhiều dung lượng bộ nhớ RAM.",
      "Vì Visual Studio không hỗ trợ toán tử cộng trừ cho kiểu double.",
      "Vì kiểu float không thể chuyển đổi hiển thị thành chuỗi ký tự trên Console."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.9 Deitel: float và double biểu diễn số thực dưới dạng nhị phân, dẫn đến sai số làm tròn thập phân không thể chấp nhận được trong kế toán tài chính."
  },
  {
    "id": 18,
    "category": "Kiểu Dữ liệu decimal",
    "bloom": "Remember",
    "clo": "CLO 4.5",
    "question": "Kiểu dữ liệu decimal trong C# có kích thước bộ nhớ bao nhiêu bits và mang lại độ chính xác bao nhiêu chữ số có nghĩa?",
    "options": [
      "64 bits, chính xác 15 chữ số.",
      "Kích thước 128 bits, độ chính xác 28-29 chữ số có nghĩa.",
      "Kích thước 32 bits, độ chính xác tối đa 7 chữ số phần thập phân.",
      "Kích thước 256 bits, độ chính xác vô hạn không giới hạn phần nguyên."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.9 Deitel: Kiểu decimal sử dụng 128 bits (16 bytes) và cho độ chính xác cực cao từ 28 đến 29 chữ số có nghĩa thập phân."
  },
  {
    "id": 19,
    "category": "Cú pháp decimal",
    "bloom": "Apply",
    "clo": "CLO 4.5",
    "question": "Khi gán một hằng số số thực cho biến kiểu decimal trong mã nguồn C#, ký tự hậu tố nào bắt buộc phải gắn liền sau con số?",
    "options": [
      "Hậu tố d hoặc D.",
      "Hậu tố f hoặc F.",
      "Hậu tố m hoặc M biểu thị giá trị thuộc kiểu số thực decimal tiền tệ.",
      "Hậu tố c hoặc C tương ứng với ký tự định dạng Currency trong chuỗi xuất."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.9.1 Deitel: Hằng số kiểu decimal bắt buộc phải có hậu tố m hoặc M (viết tắt của Monetary), nếu không C# sẽ coi là kiểu double."
  },
  {
    "id": 20,
    "category": "Data Validation",
    "bloom": "Analyze",
    "clo": "CLO 4.5",
    "question": "Trong phương thức Deposit(decimal depositAmount) của lớp Account, tại sao cần câu lệnh kiểm tra if (depositAmount > 0.0m)?",
    "options": [
      "Để tránh lỗi tràn bộ nhớ.",
      "Để kích hoạt máy ảo CLR.",
      "Để in thông báo nạp thành công.",
      "Để đảm bảo tính toàn vẹn dữ liệu, ngăn chặn việc nạp số tiền âm hoặc bằng 0 làm thay đổi số dư bất hợp lệ."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.9.1 Deitel: Cơ chế Data Validation đảm bảo rằng chỉ có số tiền gửi dương mới được cộng vào số dư, ngăn chặn việc làm sai lệch tài khoản."
  },
  {
    "id": 21,
    "category": "Bảo vệ Thuộc tính",
    "bloom": "Understand",
    "clo": "CLO 4.3",
    "question": "Kỹ thuật nào giúp thuộc tính Balance cho phép bên ngoài đọc tự do nhưng chỉ nội bộ lớp Account mới được quyền sửa đổi?",
    "options": [
      "Xóa bỏ hoàn toàn bộ truy cập get khỏi thuộc tính.",
      "Khai báo private set.",
      "Thêm từ khóa readonly vào trước khai báo thuộc tính public.",
      "Chuyển toàn bộ lớp Account thành lớp niêm phong với từ khóa sealed."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.9.1 Deitel: Khai báo public decimal Balance { get; private set hạn chế quyền ghi chỉ dành riêng cho các thành viên bên trong lớp."
  },
  {
    "id": 22,
    "category": "Định dạng Chuỗi",
    "bloom": "Apply",
    "clo": "CLO 4.5",
    "question": "Trong biểu thức nội suy chuỗi $\"{account.Balance:C}\", ký hiệu định dạng :C có ý nghĩa gì?",
    "options": [
      "Chuyển số thành ký tự char.",
      "Chuyển đổi số thực sang hệ thống cơ số 16 hexa không dấu.",
      "Định dạng giá trị số theo tiền tệ chuẩn quốc tế.",
      "Căn lề chuỗi văn bản vào chính giữa màn hình cửa sổ console."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.9.2 Deitel: Ký tự định dạng C (Currency) hiển thị số theo định dạng tiền tệ của hệ thống, bao gồm ký hiệu tiền tệ và 2 chữ số thập phân."
  },
  {
    "id": 23,
    "category": "Ký tự Định dạng",
    "bloom": "Remember",
    "clo": "CLO 4.5",
    "question": "Ký tự định dạng nào trong .NET được dùng để hiển thị số nguyên thập phân và có thể chèn thêm các số 0 ở đầu (ví dụ: {x:D5})?",
    "options": [
      "Ký tự định dạng F.",
      "Ký tự định dạng N.",
      "Ký tự định dạng P tự động nhân giá trị với 100 và thêm ký hiệu phần trăm ở cuối.",
      "Ký tự định dạng D dùng cho số nguyên và tự chèn thêm số 0 ở đầu."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.9.2 (Hình 4.13) Deitel: Ký tự D (Decimal) định dạng số nguyên thập phân và có thể đi kèm số lượng chữ số tối thiểu."
  },
  {
    "id": 24,
    "category": "Ký tự Định dạng",
    "bloom": "Remember",
    "clo": "CLO 4.5",
    "question": "Ký tự định dạng nào trong .NET tự động nhân giá trị số với 100 và hiển thị kèm theo ký hiệu phần trăm (%) ở phía sau?",
    "options": [
      "Ký tự định dạng P (Percentage) tự động nhân số với 100 và thêm ký hiệu phần trăm ở cuối.",
      "Ký tự định dạng C.",
      "Ký tự định dạng E.",
      "Ký tự định dạng G."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.9.2 (Hình 4.13) Deitel: Ký tự P (Percentage) định dạng phần trăm, tự động nhân số với 100 và thêm ký hiệu %."
  },
  {
    "id": 25,
    "category": "Nhập xuất Dữ liệu",
    "bloom": "Apply",
    "clo": "CLO 4.5",
    "question": "Phương thức nào của kiểu decimal được dùng để chuyển đổi một chuỗi văn bản nhập từ bàn phím thành giá trị số decimal?",
    "options": [
      "Phương thức ToString() của lớp Object.",
      "Toán tử ép kiểu ngầm định (decimal)Console.ReadLine().",
      "Phương thức decimal.Parse().",
      "Hàm toàn cục ConvertToMoney() trong không gian tên System."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.9.2 Deitel: Phương thức tĩnh decimal.Parse() tiếp nhận chuỗi ký tự và chuyển đổi thành giá trị kiểu decimal."
  },
  {
    "id": 26,
    "category": "Cạm bẫy OOP",
    "bloom": "Analyze",
    "clo": "CLO 4.3",
    "question": "Điều gì sẽ xảy ra nếu lập trình viên viết: public string Name { get { return Name }?",
    "options": [
      "Chương trình chạy bình thường.",
      "Trình biên dịch C# tự động phát hiện và chuyển thành mã thuộc tính tự động.",
      "Hệ thống sẽ tự động gán giá trị chuỗi rỗng cho thuộc tính Name ngay lập tức.",
      "Gây đệ quy vô hạn và làm sập ứng dụng với lỗi StackOverflowException."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.6.2 Deitel: Thuộc tính tự gọi chính nó trong bộ get sẽ tạo ra vòng đệ quy vô hạn dẫn tới lỗi tràn ngăn xếp StackOverflowException."
  },
  {
    "id": 27,
    "category": "Cạm bẫy OOP",
    "bloom": "Analyze",
    "clo": "CLO 4.4",
    "question": "Trong hàm tạo: public Account(string name) { string Name = name, lỗi lập trình nghiêm trọng nào đã xảy ra?",
    "options": [
      "Khai báo lại kiểu dữ liệu tạo biến cục bộ che khuất thuộc tính của lớp.",
      "Lỗi thiếu từ khóa static.",
      "Lỗi sai kiểu dữ liệu số.",
      "Trình biên dịch C# bắt buộc hàm tạo phải luôn luôn có câu lệnh return một giá trị boolean."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Lập trình viên khai báo thêm từ khóa string trước Name, tạo thành biến cục bộ che khuất thuộc tính của lớp; giá trị không được lưu vào đối tượng."
  },
  {
    "id": 28,
    "category": "Tái cấu trúc Mã nguồn",
    "bloom": "Apply",
    "clo": "CLO 4.5",
    "question": "Mục đích chính của việc thiết kế phương thức dùng chung static void DisplayAccount(Account accountToDisplay) là gì?",
    "options": [
      "Để tăng tốc độ CPU thực thi.",
      "Áp dụng nguyên lý DRY để loại bỏ sự lặp lại mã nguồn, giúp code gọn gàng, dễ bảo trì và tập trung nơi thay đổi định dạng xuất.",
      "Để mã hóa bảo mật số dư.",
      "Để đối tượng tự động giải phóng."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Exercise 4.13 Deitel: Áp dụng nguyên lý DRY (Don't Repeat Yourself) để loại bỏ mã in thông tin tài khoản lặp đi lặp lại nhiều lần trong Main."
  },
  {
    "id": 29,
    "category": "Nghiệp vụ Ngân hàng",
    "bloom": "Apply",
    "clo": "CLO 4.5",
    "question": "Trong Bài tập 4.11, điều kiện kiểm tra nào bắt buộc phải có trước khi thực hiện trừ tiền trong phương thức Withdraw(decimal amount)?",
    "options": [
      "Tài khoản phải có số tiền gửi ban đầu là 100 đô la.",
      "Người dùng phải nhập mật khẩu mã PIN từ bàn phím console.",
      "Tên chủ tài khoản ngân hàng không được phép trùng với từ khóa C#.",
      "Số tiền rút phải nhỏ hơn hoặc bằng số dư."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Exercise 4.11 Deitel: Số tiền rút phải không vượt quá số dư (amount <= Balance) để tránh tình trạng thấu chi tài khoản."
  },
  {
    "id": 30,
    "category": "Nghiệp vụ Ngân hàng",
    "bloom": "Understand",
    "clo": "CLO 4.5",
    "question": "Theo yêu cầu Bài tập 4.11, nếu số tiền rút vượt quá số dư hiện có, phương thức Withdraw cần thực hiện hành vi gì?",
    "options": [
      "Giữ nguyên số dư và in thông báo số tiền rút vượt quá số dư.",
      "Cho phép rút âm số dư.",
      "Tự động đóng băng tài khoản và thoát khỏi ứng dụng console ngay tức thì.",
      "Chuyển toàn bộ số tiền còn lại sang tài khoản phụ của người dùng khác."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Exercise 4.11 Deitel: Nếu số tiền rút vượt quá số dư, số dư không thay đổi và phương thức in thông báo 'Withdrawal amount exceeded account balance.'"
  },
  {
    "id": 31,
    "category": "Định dạng Cố định",
    "bloom": "Remember",
    "clo": "CLO 4.5",
    "question": "Ký tự định dạng F trong chuỗi $\"{x:F3}\" sẽ định dạng số thực theo cách nào?",
    "options": [
      "Làm tròn thành số nguyên.",
      "Hiển thị số thực với đúng 3 chữ số cố định ở phần thập phân sau dấu phẩy.",
      "Chuyển số sang dạng phân số.",
      "Tự động chuyển đổi số thực thành định dạng biểu diễn số mũ khoa học có ký tự E."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Hình 4.13 Deitel: Ký tự định dạng F (Fixed-point) hiển thị số thực với số chữ số phần thập phân cố định theo sau (ở đây là đúng 3 chữ số)."
  },
  {
    "id": 32,
    "category": "Giá trị Mặc định",
    "bloom": "Understand",
    "clo": "CLO 4.1",
    "question": "Giá trị mặc định ban đầu của các biến thể hiện kiểu bool, int và decimal trong một đối tượng C# khi mới khởi tạo là gì?",
    "options": [
      "Tất cả đều mang giá trị null.",
      "Tất cả đều có giá trị bằng 1.",
      "Kiểu bool có giá trị mặc định là false, kiểu int là 0, và kiểu decimal là 0.0m.",
      "Giá trị rác ngẫu nhiên trong bộ nhớ."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.3.2 & 4.9.1 Deitel: Biến kiểu bool có mặc định là false, biến kiểu số nguyên int là 0, và biến decimal là 0.0m."
  },
  {
    "id": 33,
    "category": "Khai báo Lớp",
    "bloom": "Remember",
    "clo": "CLO 4.2",
    "question": "Từ khóa nào trong C# xác định rằng một lớp có thể được truy cập và khởi tạo bởi bất kỳ lớp nào khác trong dự án?",
    "options": [
      "Từ khóa public.",
      "Từ khóa internal giới hạn trong thư viện dll.",
      "Từ khóa private chỉ cho phép truy cập cục bộ.",
      "Từ khóa abstract yêu cầu phải kế thừa trước khi tạo."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Mục 4.3 Deitel: Công cụ sửa đổi quyền truy cập public cho phép lớp hoặc thành viên được truy cập từ mọi mã nguồn khác."
  },
  {
    "id": 34,
    "category": "Cấu trúc Dự án",
    "bloom": "Understand",
    "clo": "CLO 4.2",
    "question": "Quy chuẩn tổ chức tệp tin chuyên nghiệp của Microsoft đối với các lớp trong dự án C# là gì?",
    "options": [
      "Gom mọi lớp vào Program.cs.",
      "Mỗi lớp được lưu trong một tệp .cs riêng trùng tên với lớp.",
      "Tất cả các lớp phải được biên dịch sẵn thành các tệp văn bản .txt phụ trợ.",
      "Mỗi phương thức của lớp phải được đặt ở một tệp tin mã nguồn hoàn toàn tách biệt."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.3.3 Deitel: Mỗi lớp nên được lưu trữ trong một tệp mã nguồn .cs riêng biệt có tên trùng khớp với tên của lớp."
  },
  {
    "id": 35,
    "category": "Kiểu Tham chiếu",
    "bloom": "Understand",
    "clo": "CLO 4.1",
    "question": "Trong C#, mảng (arrays) và chuỗi ký tự (strings) thuộc nhóm kiểu dữ liệu nào sau đây?",
    "options": [
      "Kiểu Giá trị (Value Types).",
      "Kiểu Con trỏ không an toàn.",
      "Kiểu Tham chiếu (Reference Types) có dữ liệu lưu trên Managed Heap.",
      "Kiểu Cấu trúc nguyên thủy struct được cấp phát trực tiếp và cố định trên ngăn xếp Stack."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.3.2 Deitel: Cả string và array đều là Kiểu Tham chiếu (Reference Types), dữ liệu thực sự nằm trên Managed Heap."
  },
  {
    "id": 36,
    "category": "Hàm tạo Constructor",
    "bloom": "Understand",
    "clo": "CLO 4.4",
    "question": "Tại sao trong sơ đồ lớp UML, Hàm tạo (Constructor) không bao giờ có kiểu dữ liệu trả về sau dấu hai chấm?",
    "options": [
      "Vì hàm tạo luôn trả về void.",
      "Do sơ đồ UML thiếu không gian vẽ.",
      "Vì hàm tạo tự động trả về kiểu int.",
      "Vì theo chuẩn UML và cú pháp ngôn ngữ C#, hàm tạo không phải là phương thức thông thường và không bao giờ có kiểu trả về."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Mục 4.8.2 Deitel: Vì trong cả UML và C#, constructor không trả về bất kỳ giá trị nào, mục đích duy nhất của nó là khởi tạo đối tượng."
  },
  {
    "id": 37,
    "category": "Biến Thể hiện",
    "bloom": "Remember",
    "clo": "CLO 4.2",
    "question": "Một tên gọi kỹ thuật chuẩn khác thường được dùng để chỉ Biến thể hiện (Instance Variable) trong C# là gì?",
    "options": [
      "Hằng số toàn cục (Global Constant).",
      "Trường dữ liệu (Field).",
      "Biến môi trường hệ điều hành (Environment Variable).",
      "Phương thức thực thi nghiệp vụ (Business Logic Operation)."
    ],
    "correct": 1,
    "answer": 1,
    "explanation": "Mục 4.4 Deitel: Biến thể hiện thường được gọi là Trường (Field) của lớp."
  },
  {
    "id": 38,
    "category": "Đóng gói & Hướng đối tượng",
    "bloom": "Understand",
    "clo": "CLO 4.2",
    "question": "Lợi ích then chốt của việc che giấu cấu trúc dữ liệu nội bộ (Information Hiding) thông qua Properties là gì?",
    "options": [
      "Giảm một nửa dung lượng RAM.",
      "Làm cho ứng dụng tự động chạy song song trên tất cả các nhân của bộ vi xử lý CPU.",
      "Có thể sửa đổi cấu trúc bên trong lớp mà không làm hỏng mã nguồn bên ngoài.",
      "Ngăn chặn hoàn toàn việc người dùng biên dịch ngược tệp tin thực thi .exe của dự án."
    ],
    "correct": 2,
    "answer": 2,
    "explanation": "Mục 4.4 & 4.6 Deitel: Cho phép thay đổi cấu trúc dữ liệu bên trong lớp mà không làm ảnh hưởng hay phá vỡ mã nguồn của các lớp bên ngoài (Loose Coupling)."
  },
  {
    "id": 39,
    "category": "Bài tập HeartRates",
    "bloom": "Apply",
    "clo": "CLO 4.5",
    "question": "Trong Bài tập Y tế Số 4.14 (HeartRates), công thức của Hiệp hội Tim mạch Hoa Kỳ (AHA) tính nhịp tim tối đa theo số tuổi là gì?",
    "options": [
      "Lấy 100 cộng với số tuổi.",
      "Nhân số tuổi với 2.5 lần.",
      "Lấy chỉ số khối cơ thể BMI nhân với hệ số vận động thể chất chuẩn y tế là 1.85.",
      "Nhịp tim tối đa được tính bằng 220 trừ đi số tuổi của một người (220 - age)."
    ],
    "correct": 3,
    "answer": 3,
    "explanation": "Exercise 4.14 Deitel: Nhịp tim tối đa (Maximum Heart Rate) tính bằng 220 trừ đi số tuổi của người đó (220 - age)."
  },
  {
    "id": 40,
    "category": "Tổng kết Chương 4",
    "bloom": "Understand",
    "clo": "CLO 4.1 - 4.5",
    "question": "Phát biểu nào sau đây tổng kết chính xác nhất các nguyên lý lập trình hướng đối tượng nền tảng đã học trong Chương 4?",
    "options": [
      "Đóng gói dữ liệu với biến private, kiểm soát truy cập bằng thuộc tính get/set, khởi tạo trạng thái hợp lệ bằng constructor và tính toán tiền tệ chính xác với decimal.",
      "Tất cả các biến phải là public.",
      "Lập trình hướng đối tượng không cần lớp.",
      "Toán tử new chỉ dùng cho các biến int."
    ],
    "correct": 0,
    "answer": 0,
    "explanation": "Chương 4 Deitel: Tổng hợp đầy đủ đóng gói dữ liệu bằng private, giao tiếp qua Property get/set, khởi tạo bằng constructor và độ chính xác decimal."
  }
];


// ============================================================================
// BỘ CÂU HỎI TRẮC NGHIỆM BUỔI 4: THỰC HÀNH LAB 01 (20 CÂU CHUẨN HÓA)
// ============================================================================
const QUIZ_CHAPTER_04_LAB = [
  {
    "id": 1,
    "category": "Cấu trúc Project & VS",
    "bloom": "Understand",
    "question": "Trong môi trường Visual Studio 2022, mối quan hệ giữa Solution (.sln) và Project (.csproj) được quy định như thế nào?",
    "options": [
      "Một Project chứa nhiều Solution con bên trong.",
      "Solution là vùng chứa cấp cao nhất (Container) có thể chứa một hoặc nhiều Project con liên quan.",
      "Solution và Project là hai tên gọi hoàn toàn đồng nghĩa của cùng một tệp tin.",
      "Project chỉ chứa mã nguồn C#, còn Solution chỉ chứa hình ảnh và tài nguyên giao diện."
    ],
    "correct": 1,
    "explanation": "Solution (.sln) đóng vai trò là thư mục dự án cấp cao nhất quản lý một hoặc nhiều Project (.csproj) cùng các cấu hình build của giải pháp phần mềm."
  },
  {
    "id": 2,
    "category": "Phím tắt & Biên dịch",
    "bloom": "Remember",
    "question": "Để biên dịch và thực thi ứng dụng Console C# trên Visual Studio mà cửa sổ Console KHÔNG tự động đóng lại sau khi chạy xong, ta dùng phím tắt nào?",
    "options": [
      "F5 (Start Debugging)",
      "Ctrl + F5 (Start Without Debugging)",
      "Shift + F5 (Stop Debugging)",
      "Ctrl + Shift + B (Build Solution)"
    ],
    "correct": 1,
    "explanation": "Phím tắt Ctrl + F5 (Start Without Debugging) sẽ giữ cửa sổ Console dừng lại kèm thông báo 'Press any key to close this window...' giúp lập trình viên quan sát kết quả."
  },
  {
    "id": 3,
    "category": "Bẫy lỗi Cú pháp",
    "bloom": "Analyze",
    "question": "Khi biên dịch, trình biên dịch C# báo lỗi 'CS1002: ; expected'. Lỗi này xuất phát từ nguyên nhân nào?",
    "options": [
      "Chương trình thiếu cặp ngoặc nhọn đóng lớp class.",
      "Cuối một câu lệnh thực thi thiếu dấu chấm phẩy (;).",
      "Khai báo sai tên biến hoặc trùng lặp từ khóa của C#.",
      "Chưa nạp không gian tên using System; ở đầu tệp."
    ],
    "correct": 1,
    "explanation": "CS1002 là mã lỗi phổ biến nhất của người mới học C#, báo hiệu một câu lệnh C# kết thúc mà thiếu dấu chấm phẩy (;)."
  },
  {
    "id": 4,
    "category": "Bẫy lỗi Cú pháp",
    "bloom": "Analyze",
    "question": "Mã lỗi 'CS1513: } expected' thường xảy ra khi lập trình viên gặp tình huống nào sau đây?",
    "options": [
      "Viết hoa sai tên phương thức Main.",
      "Quên đóng ngoặc nhọn } cho một khối lệnh if, phương thức hoặc lớp class.",
      "Chia một số nguyên cho số 0.",
      "Nhập chữ cái vào câu lệnh int.Parse()."
    ],
    "correct": 1,
    "explanation": "CS1513 xảy ra khi số lượng ngoặc mở { nhiều hơn số lượng ngoặc đóng }, thường do quên đóng ngoặc khối lệnh."
  },
  {
    "id": 5,
    "category": "Luồng I/O Console",
    "bloom": "Understand",
    "question": "Phương thức Console.ReadLine() trong C# luôn trả về dữ liệu thuộc kiểu nào?",
    "options": [
      "Kiểu số nguyên int 32-bit.",
      "Kiểu ký tự char đơn lẻ.",
      "Kiểu chuỗi ký tự string.",
      "Tự động nhận diện kiểu dữ liệu mà người dùng nhập từ bàn phím."
    ],
    "correct": 2,
    "explanation": "Console.ReadLine() luôn đọc toàn bộ dòng văn bản từ bàn phím dưới dạng chuỗi ký tự (string), bắt buộc phải Parse nếu muốn tính toán số học."
  },
  {
    "id": 6,
    "category": "Ép kiểu & Parse",
    "bloom": "Apply",
    "question": "Nếu người dùng nhập chuỗi \"123a\" vào câu lệnh: int n = int.Parse(Console.ReadLine()); thì điều gì sẽ xảy ra?",
    "options": [
      "Biến n nhận giá trị 123 và bỏ qua chữ 'a'.",
      "Chương trình tự động gán n = 0.",
      "Chương trình bị ngắt và ném ra ngoại lệ System.FormatException.",
      "Trình biên dịch báo lỗi cú pháp ngay khi gõ code."
    ],
    "correct": 2,
    "explanation": "int.Parse() yêu cầu chuỗi phải hoàn toàn là các ký tự số hợp lệ; nếu chứa ký tự chữ cái sẽ ném ra ngoại lệ runtime FormatException."
  },
  {
    "id": 7,
    "category": "Cạm bẫy Số học",
    "bloom": "Evaluate",
    "question": "Trong C#, kết quả của biểu thức số học sau là bao nhiêu: double x = 5 / 2; ?",
    "options": [
      "2.5",
      "2.0",
      "2",
      "Lỗi biên dịch vì không thể gán int cho double."
    ],
    "correct": 1,
    "explanation": "Vì 5 và 2 đều là số nguyên (int), phép chia 5 / 2 là chia nguyên ra 2. Sau đó giá trị 2 mới được ép ngầm định sang kiểu double thành 2.0. Đây là cạm bẫy kinh điển!"
  },
  {
    "id": 8,
    "category": "Cạm bẫy Số học",
    "bloom": "Apply",
    "question": "Để biểu thức tính nhiệt độ Celsius từ Fahrenheit C = 5/9 * (F - 32) tính đúng kết quả thực trong C#, ta phải viết thế nào?",
    "options": [
      "double C = 5 / 9 * (F - 32);",
      "double C = 5.0 / 9 * (F - 32);",
      "int C = (double)5 / 9 * (F - 32);",
      "double C = (5 / 9) * (double)(F - 32);"
    ],
    "correct": 1,
    "explanation": "Viết 5 / 9 sẽ bằng 0 khiến toàn bộ kết quả luôn ra 0. Phải viết 5.0 / 9 hoặc 5 / 9.0 để thực hiện phép chia số thực."
  },
  {
    "id": 9,
    "category": "Toán tử Số học",
    "bloom": "Apply",
    "question": "Kết quả của phép chia lấy dư: int r = 29 % 6; trong C# bằng bao nhiêu?",
    "options": [
      "4",
      "5",
      "4.83",
      "1"
    ],
    "correct": 1,
    "explanation": "29 chia cho 6 được thương số nguyên là 4 và phần dư là 5 (29 = 6 * 4 + 5), do đó 29 % 6 = 5."
  },
  {
    "id": 10,
    "category": "Thuật toán Đổi thời gian",
    "bloom": "Apply",
    "question": "Cho biến int totalSeconds = 3665; Công thức nào sau đây tính đúng số phút còn lại (sau khi đã trừ đi số giờ)?",
    "options": [
      "int minutes = totalSeconds / 60;",
      "int minutes = (totalSeconds % 3600) / 60;",
      "int minutes = totalSeconds % 60;",
      "int minutes = (totalSeconds / 3600) % 60;"
    ],
    "correct": 1,
    "explanation": "totalSeconds % 3600 lấy phần giây dư sau các giờ tròn (65 giây), chia tiếp cho 60 được 1 phút."
  },
  {
    "id": 11,
    "category": "Bẫy lỗi Logic",
    "bloom": "Analyze",
    "question": "Đoạn mã sau có lỗi gì: if (x = 5) { Console.WriteLine(\"Bang 5\"); } trong C#?",
    "options": [
      "Không có lỗi, in ra 'Bang 5'.",
      "Lỗi biên dịch CS0029 vì dấu = là phép gán trả về int, không thể chuyển đổi sang bool trong biểu thức if.",
      "Lỗi runtime khi chạy chương trình.",
      "Chương trình chạy vô tận."
    ],
    "correct": 1,
    "explanation": "Khác với ngôn ngữ C/C++, trong C# câu lệnh if bắt buộc biểu thức điều kiện phải có kiểu bool. Dấu = là phép gán trả về int nên C# chặn ngay bằng lỗi biên dịch CS0029."
  },
  {
    "id": 12,
    "category": "Bẫy lỗi Logic",
    "bloom": "Analyze",
    "question": "Quan sát đoạn mã sau:\\nint score = 4;\\nif (score >= 5);\\n{\\n    Console.WriteLine(\"Đỗ môn\");\\n}\\nKhi chạy, kết quả màn hình là gì?",
    "options": [
      "Màn hình không in gì cả vì 4 < 5.",
      "In ra 'Đỗ môn' vì dấu chấm phẩy ; ngay sau if đã kết thúc câu lệnh if rỗng, khối ngoặc bên dưới luôn được thực thi!",
      "Lỗi biên dịch do có dấu chấm phẩy sau if.",
      "Báo lỗi cú pháp CS1002."
    ],
    "correct": 1,
    "explanation": "Đây là cạm bẫy 'Trailing Semicolon': dấu ; kết thúc câu lệnh if rỗng, khiến khối lệnh { ... } phía sau trở thành một khối độc lập và luôn chạy bất chấp điều kiện!"
  },
  {
    "id": 13,
    "category": "Cạm bẫy Số học",
    "bloom": "Understand",
    "question": "Khi thực hiện phép tính int a = 10 / 0; trong C#, kết quả là gì?",
    "options": [
      "Biến a nhận giá trị Infinity (vô cực).",
      "Biến a nhận giá trị 0.",
      "Chương trình ném ra ngoại lệ System.DivideByZeroException khi chạy.",
      "Trình biên dịch tự động sửa thành 10 / 1."
    ],
    "correct": 2,
    "explanation": "Phép chia số nguyên cho 0 trong C# luôn gây ra ngoại lệ thời gian chạy System.DivideByZeroException."
  },
  {
    "id": 14,
    "category": "Cấu trúc Rẽ nhánh",
    "bloom": "Evaluate",
    "question": "Cho đoạn mã sau:\\nint a = 10, b = 20;\\nint max = (a > b) ? a : b;\\nGiá trị của biến max sau khi thực thi là:",
    "options": [
      "10",
      "20",
      "true",
      "Lỗi cú pháp toán tử ba ngôi"
    ],
    "correct": 1,
    "explanation": "Toán tử điều kiện ba ngôi ? : đánh giá a > b (10 > 20 là false) nên trả về vế sau dấu hai chấm là b (20)."
  },
  {
    "id": 15,
    "category": "Định dạng Chuỗi",
    "bloom": "Apply",
    "question": "Để in giá trị biến double pi = 3.141592; lấy đúng 2 chữ số thập phân dùng String Interpolation, ta viết cú pháp nào?",
    "options": [
      "$\"pi = {pi:2}\"",
      "$\"pi = {pi:F2}\"",
      "$\"pi = {pi.ToString(2)}\"",
      "$\"pi = %0.2f\""
    ],
    "correct": 1,
    "explanation": "Cú pháp {pi:F2} định dạng số thực theo dạng Fixed-point với 2 chữ số sau dấu thập phân, cho kết quả 3.14."
  },
  {
    "id": 16,
    "category": "Thuật toán Tiền điện",
    "bloom": "Apply",
    "question": "Một hộ gia đình tiêu thụ 70 kWh điện trong tháng. Với biểu giá: Bậc 1 (0-50 kWh): 1.678 đ/kWh; Bậc 2 (51-100 kWh): 1.734 đ/kWh. Tiền điện chưa thuế được tính theo công thức nào?",
    "options": [
      "70 * 1734 = 121,380 VNĐ",
      "(50 * 1678) + (20 * 1734) = 118,580 VNĐ",
      "70 * 1678 = 117,460 VNĐ",
      "(70 - 50) * 1678 = 33,560 VNĐ"
    ],
    "correct": 1,
    "explanation": "Biểu giá điện bậc thang có tính chất lũy tiến: 50 kWh đầu tính theo giá bậc 1 (50 * 1678), 20 kWh vượt tính theo giá bậc 2 (20 * 1734). Tổng là 118,580 VNĐ."
  },
  {
    "id": 17,
    "category": "Thuật toán Thuế VAT",
    "bloom": "Apply",
    "question": "Nếu tiền điện chưa thuế là 100,000 VNĐ và thuế suất GTGT là 8%, tổng tiền thanh toán là bao nhiêu?",
    "options": [
      "100,000 VNĐ",
      "108,000 VNĐ",
      "110,000 VNĐ",
      "100,800 VNĐ"
    ],
    "correct": 1,
    "explanation": "Thuế VAT = 100,000 * 0.08 = 8,000 VNĐ. Tổng tiền thanh toán = 100,000 + 8,000 = 108,000 VNĐ."
  },
  {
    "id": 18,
    "category": "Validation Dữ liệu",
    "bloom": "Understand",
    "question": "Trong bài toán nhập chỉ số điện, điều kiện hợp lệ cơ bản giữa chỉ số cũ (soCu) và chỉ số mới (soMoi) là gì?",
    "options": [
      "soCu phải lớn hơn soMoi.",
      "soMoi phải lớn hơn hoặc bằng soCu và cả hai đều không âm (>= 0).",
      "Tổng soMoi + soCu phải chia hết cho 2.",
      "Không cần kiểm tra vì người dùng luôn nhập đúng."
    ],
    "correct": 1,
    "explanation": "Chỉ số mới đo sản lượng tiêu thụ sau chỉ số cũ nên bắt buộc soMoi >= soCu và >= 0 để sản lượng tiêu thụ kwh >= 0."
  },
  {
    "id": 19,
    "category": "Cấu trúc Tam giác",
    "bloom": "Apply",
    "question": "Để ba cạnh a, b, c lập thành một tam giác hợp lệ, điều kiện bất đẳng thức tam giác trong C# phải viết thế nào?",
    "options": [
      "(a + b > c) || (a + c > b) || (b + c > a)",
      "(a + b > c) && (a + c > b) && (b + c > a)",
      "a > 0 || b > 0 || c > 0",
      "a == b && b == c"
    ],
    "correct": 1,
    "explanation": "Bất đẳng thức tam giác đòi hỏi tổng hai cạnh bất kỳ phải lớn hơn cạnh còn lại: phải đồng thời thỏa mãn cả 3 điều kiện nên dùng toán tử logic &&."
  },
  {
    "id": 20,
    "category": "Tiêu chuẩn Rubric",
    "bloom": "Remember",
    "question": "Trong Rubric đánh giá thực hành phòng máy 10 điểm của học phần, giai đoạn thử thách tính tiền điện bậc thang chiếm bao nhiêu điểm?",
    "options": [
      "1.0 Điểm",
      "2.0 Điểm",
      "2.5 Điểm",
      "3.0 Điểm"
    ],
    "correct": 3,
    "explanation": "Theo chuẩn Rubric đào tạo phòng lab: Giai đoạn 1 (2.0đ), Giai đoạn 2 (2.5đ), Giai đoạn 3 (2.5đ), Giai đoạn 4 Thử thách tính tiền điện chiếm 3.0 điểm."
  }
];

// ============================================================================
// BỘ CÂU HỎI TRẮC NGHIỆM BUỔI 5: NỀN TẢNG NGÔN NGỮ (25 CÂU CHUẨN HÓA)
// ============================================================================
const QUIZ_CHAPTER_05 = [
  {
    "id": 1,
    "category": "Khái niệm Biểu thức",
    "bloom": "Understand",
    "question": "Trong ngôn ngữ C#, một 'Biểu thức' (Expression) được định nghĩa chuẩn xác là gì?",
    "options": [
      "Là một dòng chú thích giải thích thuật toán cho lập trình viên.",
      "Là sự kết hợp giữa các toán tử (operators) và toán hạng (operands) được đánh giá để tính ra một giá trị duy nhất.",
      "Là một tệp tin mã nguồn có phần mở rộng .cs trong dự án.",
      "Là một khối lệnh được bao quanh bởi cặp ngoặc nhọn { }."
    ],
    "correct": 1,
    "explanation": "Theo chuẩn C# Language Specification: Biểu thức là chuỗi kết hợp các toán tử và toán hạng tính toán sinh ra một giá trị thuộc kiểu dữ liệu xác định."
  },
  {
    "id": 2,
    "category": "Toán tử Tăng Tiền tố",
    "bloom": "Understand",
    "question": "Toán tử tăng tiền tố (++x) hoạt động theo cơ chế nào trong một biểu thức?",
    "options": [
      "Trả về giá trị hiện tại của x cho biểu thức trước, sau đó mới tăng x lên 1.",
      "Tăng giá trị của biến x lên 1 trước, sau đó mới trả về giá trị mới đã tăng cho biểu thức.",
      "Chỉ tăng biến x mà không trả về giá trị nào cho biểu thức.",
      "Nhân đôi giá trị của x trong bộ nhớ RAM."
    ],
    "correct": 1,
    "explanation": "Toán tử tiền tố (++x) thực hiện tăng giá trị biến trước (Pre-increment), rồi mới đưa giá trị mới vào đánh giá biểu thức."
  },
  {
    "id": 3,
    "category": "Toán tử Tăng Hậu tố",
    "bloom": "Understand",
    "question": "Toán tử tăng hậu tố (x++) hoạt động theo cơ chế nào trong một biểu thức?",
    "options": [
      "Tăng biến x lên 1 trước rồi trả về giá trị mới.",
      "Trả về giá trị hiện tại của x cho biểu thức sử dụng trước, sau đó mới tăng giá trị x lên 1.",
      "Làm giảm giá trị x đi 1 đơn vị.",
      "Tạo ra một bản sao không thể thay đổi của biến x."
    ],
    "correct": 1,
    "explanation": "Toán tử hậu tố (x++) sử dụng giá trị hiện thời trong biểu thức trước (Post-increment), sau đó biến mới được tăng thêm 1 đơn vị."
  },
  {
    "id": 4,
    "category": "Truy vết Biểu thức",
    "bloom": "Apply",
    "question": "Cho đoạn mã sau:\\nint a = 5;\\nint b = ++a;\\nSau khi thực thi, giá trị của a và b lần lượt là:",
    "options": [
      "a = 5, b = 6",
      "a = 6, b = 5",
      "a = 6, b = 6",
      "a = 5, b = 5"
    ],
    "correct": 2,
    "explanation": "++a tăng a từ 5 lên 6 trước, sau đó gán giá trị mới (6) cho b. Kết quả cả a và b đều bằng 6."
  },
  {
    "id": 5,
    "category": "Truy vết Biểu thức",
    "bloom": "Apply",
    "question": "Cho đoạn mã sau:\\nint a = 5;\\nint b = a++;\\nSau khi thực thi, giá trị của a và b lần lượt là:",
    "options": [
      "a = 5, b = 6",
      "a = 6, b = 5",
      "a = 6, b = 6",
      "a = 5, b = 5"
    ],
    "correct": 1,
    "explanation": "a++ gán giá trị ban đầu (5) cho b trước, sau đó mới tăng a lên 6. Do đó a = 6, b = 5."
  },
  {
    "id": 6,
    "category": "Cạm bẫy Side Effects",
    "bloom": "Analyze",
    "question": "Đoạn mã sau in ra giá trị gì:\\nint x = 3;\\nint result = ++x + x++;\\nConsole.WriteLine(result);",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correct": 2,
    "explanation": "++x tăng x lên 4 và trả về 4. Tiếp theo x++ sử dụng giá trị 4 hiện tại rồi mới tăng x lên 5. Kết quả: 4 + 4 = 8."
  },
  {
    "id": 7,
    "category": "Gán Phức hợp",
    "bloom": "Understand",
    "question": "Câu lệnh: x *= y + 2; trong C# tương đương chính xác với câu lệnh nào sau đây?",
    "options": [
      "x = x * y + 2;",
      "x = x * (y + 2);",
      "x = (x * y) + 2;",
      "x = x + y * 2;"
    ],
    "correct": 1,
    "explanation": "Toán tử gán phức hợp coi toàn bộ biểu thức bên phải dấu bằng như một khối được bao trong ngoặc: x = x * (y + 2)."
  },
  {
    "id": 8,
    "category": "Khái niệm Bitwise",
    "bloom": "Understand",
    "question": "Các toán tử thao tác bit (Bitwise Operators) trong C# xử lý dữ liệu ở cấp độ nào?",
    "options": [
      "Ở cấp độ chuỗi ký tự Unicode trong bộ nhớ Heap.",
      "Trực tiếp trên từng bit nhị phân (0 và 1) của các kiểu số nguyên trong thanh ghi CPU.",
      "Ở cấp độ pixel hình ảnh trên giao diện đồ họa.",
      "Trên các đối tượng tham chiếu của lớp Class."
    ],
    "correct": 1,
    "explanation": "Bitwise operators thao tác trực tiếp trên các bit nhị phân trong ô nhớ, mang lại tốc độ xử lý phần cứng tối đa."
  },
  {
    "id": 9,
    "category": "Phép toán AND Bit",
    "bloom": "Apply",
    "question": "Kết quả của phép tính bitwise: 12 & 10 (trong đó 12 = 1100_2 và 10 = 1010_2) bằng bao nhiêu?",
    "options": [
      "14",
      "8",
      "2",
      "0"
    ],
    "correct": 1,
    "explanation": "1100 & 1010 = 1000 (nhị phân). Chuyển sang hệ thập phân là 8."
  },
  {
    "id": 10,
    "category": "Phép toán OR Bit",
    "bloom": "Apply",
    "question": "Kết quả của phép tính bitwise: 12 | 10 (trong đó 12 = 1100_2 và 10 = 1010_2) bằng bao nhiêu?",
    "options": [
      "14",
      "8",
      "6",
      "12"
    ],
    "correct": 0,
    "explanation": "1100 | 1010 = 1110 (nhị phân). Chuyển sang hệ thập phân là 14 (8 + 4 + 2)."
  },
  {
    "id": 11,
    "category": "Phép toán XOR Bit",
    "bloom": "Apply",
    "question": "Kết quả của phép tính bitwise: 12 ^ 10 (trong đó 12 = 1100_2 và 10 = 1010_2) bằng bao nhiêu?",
    "options": [
      "14",
      "8",
      "6",
      "0"
    ],
    "correct": 2,
    "explanation": "1100 ^ 1010 = 0110 (nhị phân, bit khác nhau ra 1). Chuyển sang hệ thập phân là 6 (4 + 2)."
  },
  {
    "id": 12,
    "category": "Phép toán NOT Bit",
    "bloom": "Understand",
    "question": "Trong hệ biểu diễn số có dấu bù 2 (Two's Complement), phép NOT bit ~x của một số nguyên dương x cho kết quả là:",
    "options": [
      "-x",
      "-(x + 1)",
      "-(x - 1)",
      "x"
    ],
    "correct": 1,
    "explanation": "Trong chuẩn mã bù 2, đảo toàn bộ bit của x (~x) tương đương với -(x + 1). Ví dụ ~5 = -6."
  },
  {
    "id": 13,
    "category": "Phép Dịch Trái",
    "bloom": "Apply",
    "question": "Phép dịch trái bit: int result = 5 << 2; trong C# cho kết quả bằng bao nhiêu?",
    "options": [
      "10",
      "20",
      "25",
      "2"
    ],
    "correct": 1,
    "explanation": "Dịch trái 2 vị trí tương đương nhân với 2^2 = 4. Do đó 5 * 4 = 20 (nhị phân: 0101 << 2 = 10100_2 = 20)."
  },
  {
    "id": 14,
    "category": "Phép Dịch Phải",
    "bloom": "Apply",
    "question": "Phép dịch phải bit: int result = 40 >> 3; trong C# cho kết quả bằng bao nhiêu?",
    "options": [
      "5",
      "10",
      "20",
      "320"
    ],
    "correct": 0,
    "explanation": "Dịch phải 3 vị trí tương đương chia nguyên cho 2^3 = 8. Do đó 40 / 8 = 5."
  },
  {
    "id": 15,
    "category": "Thuật toán Bitwise",
    "bloom": "Apply",
    "question": "Biểu thức bitwise nào sau đây kiểm tra một số nguyên n có phải là số chẵn hay không với tốc độ cao nhất?",
    "options": [
      "(n % 2) == 0",
      "(n & 1) == 0",
      "(n | 1) == n",
      "(n >> 1) == 0"
    ],
    "correct": 1,
    "explanation": "Bit cuối cùng (LSB) của số chẵn luôn là 0. Do đó phép AND bit (n & 1) == 0 kiểm tra tính chẵn cực nhanh ở cấp độ CPU mà không cần phép chia."
  },
  {
    "id": 16,
    "category": "Thuật toán Bitwise",
    "bloom": "Analyze",
    "question": "Biểu thức: (n > 0) && ((n & (n - 1)) == 0) dùng để kiểm tra tính chất toán học nào của số nguyên n?",
    "options": [
      "n là số nguyên tố.",
      "n là một lũy thừa của 2 (1, 2, 4, 8, 16, 32...).",
      "n là số chia hết cho 10.",
      "n là số chính phương."
    ],
    "correct": 1,
    "explanation": "Lũy thừa của 2 chỉ có đúng 1 bit 1 (ví dụ 8 là 1000). Khi lấy 8 & 7 (1000 & 0111) kết quả sẽ triệt tiêu về 0."
  },
  {
    "id": 17,
    "category": "Mặt nạ Bit & Enum",
    "bloom": "Understand",
    "question": "Để định nghĩa enum hỗ trợ kết hợp nhiều cờ bitwise (Mặt nạ bit - Bitmask), ta cần thêm thuộc tính (Attribute) nào phía trên enum?",
    "options": [
      "[Serializable]",
      "[Flags]",
      "[Bitmask]",
      "[Combined]"
    ],
    "correct": 1,
    "explanation": "Thuộc tính [Flags] báo cho trình biên dịch và runtime biết enum này được dùng như một tập cờ bitwise kết hợp, hiển thị tên cờ cách nhau bởi dấu phẩy."
  },
  {
    "id": 18,
    "category": "Thao tác Bitmask",
    "bloom": "Apply",
    "question": "Để BẬT (kích hoạt) một quyền Permission.Write vào biến userPerms hiện có, ta dùng câu lệnh nào?",
    "options": [
      "userPerms &= Permission.Write;",
      "userPerms |= Permission.Write;",
      "userPerms ^= Permission.Write;",
      "userPerms = ~Permission.Write;"
    ],
    "correct": 1,
    "explanation": "Toán tử OR bit (|=) dùng để bật các bit của mặt nạ mà không làm thay đổi các bit khác."
  },
  {
    "id": 19,
    "category": "Thao tác Bitmask",
    "bloom": "Apply",
    "question": "Để TẮT (thu hồi) một quyền Permission.Write khỏi biến userPerms, ta dùng câu lệnh nào?",
    "options": [
      "userPerms &= ~Permission.Write;",
      "userPerms |= ~Permission.Write;",
      "userPerms ^= Permission.Write;",
      "userPerms -= Permission.Write;"
    ],
    "correct": 0,
    "explanation": "Toán tử &= ~MASK đảo bit của quyền cần xóa thành 0 và giữ các bit khác là 1, dùng phép AND để xóa sạch bit đó."
  },
  {
    "id": 20,
    "category": "Thao tác Bitmask",
    "bloom": "Apply",
    "question": "Để KIỂM TRA xem biến userPerms có chứa quyền Permission.Execute hay không, ta dùng biểu thức nào?",
    "options": [
      "(userPerms | Permission.Execute) != 0",
      "(userPerms & Permission.Execute) == Permission.Execute",
      "userPerms == Permission.Execute",
      "userPerms > Permission.Execute"
    ],
    "correct": 1,
    "explanation": "Phép AND (userPerms & MASK) sẽ lọc ra bit cần kiểm tra; nếu bit đó tồn tại kết quả trả về đúng bằng MASK."
  },
  {
    "id": 21,
    "category": "Ép kiểu Ngầm định",
    "bloom": "Understand",
    "question": "Phát biểu nào sau đây là ĐÚNG về ép kiểu ngầm định (Implicit Type Conversion) trong C#?",
    "options": [
      "Xảy ra khi chuyển từ kiểu dữ liệu có phạm vi lớn sang kiểu nhỏ hơn.",
      "Xảy ra tự động khi chuyển từ kiểu có phạm vi/độ chính xác nhỏ sang lớn hơn (ví dụ int sang double), không làm mất dữ liệu.",
      "Bắt buộc lập trình viên phải ghi rõ kiểu dữ liệu trong dấu ngoặc đơn (type).",
      "Luôn có nguy cơ ném ra ngoại lệ OverflowException."
    ],
    "correct": 1,
    "explanation": "Ép kiểu ngầm định (Widening conversion) xảy ra tự động vì kiểu đích hoàn toàn chứa trọn vẹn giá trị của kiểu nguồn mà không bị mất dữ liệu."
  },
  {
    "id": 22,
    "category": "Ép kiểu Tường minh",
    "bloom": "Understand",
    "question": "Khi thực hiện câu lệnh: double price = 9.99; int intPrice = (int)price; biến intPrice nhận giá trị là:",
    "options": [
      "10 (làm tròn lên)",
      "9 (cắt cụt phần thập phân)",
      "9.99",
      "Báo lỗi biên dịch vì mất dữ liệu"
    ],
    "correct": 1,
    "explanation": "Toán tử ép kiểu tường minh (int) thực hiện chặt cụt (truncation) phần thập phân của số thực, không thực hiện làm tròn toán học."
  },
  {
    "id": 23,
    "category": "Kiểm soát Tràn số",
    "bloom": "Understand",
    "question": "Hiện tượng Tràn số Số học (Arithmetic Overflow) xảy ra khi nào?",
    "options": [
      "Khi chia một số thực cho 0.",
      "Khi kết quả của một phép tính vượt quá giới hạn cực đại (MaxValue) hoặc cực tiểu (MinValue) mà kiểu dữ liệu đó có thể biểu diễn.",
      "Khi người dùng nhập chuỗi văn bản vào biến số nguyên.",
      "Khi đặt tên biến quá dài trong mã nguồn C#."
    ],
    "correct": 1,
    "explanation": "Tràn số xảy ra khi số bit của kiểu dữ liệu không đủ để chứa giá trị kết quả, dẫn đến giá trị bị cuộn vòng sai lệch."
  },
  {
    "id": 24,
    "category": "Từ khóa checked",
    "bloom": "Apply",
    "question": "Từ khóa checked trong C# có tác dụng gì trong đoạn mã sau:\\nchecked { int max = int.MaxValue; int res = max + 1; }?",
    "options": [
      "Tự động ép kiểu res sang long để chứa đủ giá trị.",
      "Kích hoạt cơ chế phát hiện tràn số tại thời điểm chạy và ném ra ngoại lệ System.OverflowException.",
      "Bỏ qua lỗi và gán res = 0.",
      "Kiểm tra xem biến max có mang giá trị null hay không."
    ],
    "correct": 1,
    "explanation": "Khối lệnh checked ép buộc máy ảo CLR kiểm tra cờ tràn số của CPU; nếu xảy ra tràn số sẽ ném ngay OverflowException để bảo vệ tính toàn vẹn dữ liệu."
  },
  {
    "id": 25,
    "category": "Bảng Thứ tự Ưu tiên",
    "bloom": "Evaluate",
    "question": "Trong C#, toán tử nào sau đây có độ ưu tiên CAO NHẤT trong một biểu thức?",
    "options": [
      "Toán tử gán (=, +=)",
      "Toán tử cộng trừ (+, -)",
      "Toán tử nhân chia (*, /, %)",
      "Toán tử nguyên thủy / ngoặc đơn () và tăng hậu tố (x++)"
    ],
    "correct": 3,
    "explanation": "Các toán tử nguyên thủy Primary Operators (như cặp ngoặc tròn (), truy cập thành viên ., tăng giảm hậu tố x++, x--) có độ ưu tiên cấp 1 cao nhất trong C#."
  }
];

// ============================================================================
// BỘ CÂU HỎI TRẮC NGHIỆM BUỔI 6: HÀM & CẤU TRÚC CHƯƠNG TRÌNH (30 CÂU CHUẨN HÓA)
// ============================================================================
const QUIZ_BUOI_06 = [
  {
    "id": 1,
    "category": "CLO 6.1 • Boss - Worker",
    "bloom": "Understand",
    "question": "Trong mô hình tổ chức chương trình theo hàm (Boss - Worker, Deitel Hình 7.1), vai trò chính của hàm Boss (thường là Main) là gì?",
    "options": [
      "Tự thực hiện trực tiếp mọi phép tính toán phức tạp rồi mới gọi hàm phụ.",
      "Điều phối thứ tự gọi các hàm Worker chuyên biệt và nhận kết quả trả về để tổng hợp xử lý.",
      "Thay thế hoàn toàn biến toàn cục và câu lệnh rẽ nhánh trong C#.",
      "Tạo ra càng nhiều bản sao mã nguồn giống nhau càng tốt."
    ],
    "correct": 1,
    "explanation": "Hàm Boss (Caller) đóng vai trò nhạc trưởng điều phối luồng gọi các hàm Worker (Callee) và tiếp nhận giá trị trả về, giúp chia bài toán lớn thành các phần nhỏ độc lập."
  },
  {
    "id": 2,
    "category": "CLO 6.1 • Nguyên lý DRY",
    "bloom": "Understand",
    "question": "Nguyên lý DRY (Don't Repeat Yourself) khi tổ chức chương trình thành các hàm mang lại lợi ích trực tiếp nào sau đây?",
    "options": [
      "Bắt buộc mọi hàm đều phải có kiểu trả về void.",
      "Giảm trùng lặp mã nguồn: chỉ viết logic tại một hàm duy nhất, dễ bảo trì và tái sử dụng nhiều nơi.",
      "Tăng tốc độ gõ phím nhưng làm kích thước tệp mã nguồn phình to gấp đôi.",
      "Cho phép bỏ qua bước kiểm tra kiểu dữ liệu khi biên dịch."
    ],
    "correct": 1,
    "explanation": "Nguyên lý DRY giúp tách logic lặp lại thành một hàm dùng chung; khi cần chỉnh sửa công thức chỉ phải sửa đúng một nơi."
  },
  {
    "id": 3,
    "category": "CLO 6.2 • Giải phẫu Hàm",
    "bloom": "Remember",
    "question": "Một định nghĩa hàm C# chuẩn gồm 6 thành phần chính. Thành phần nào KHÔNG nằm trong danh sách cấu tạo bắt buộc hoặc tiêu chuẩn của một hàm?",
    "options": [
      "Modifier (static) và Return Type (kiểu trả về / void)",
      "Method Name (PascalCase) và Parameter List (danh sách tham số)",
      "Method Body ({ ... }) và lệnh return (nếu khác void)",
      "Từ khóa new luôn phải viết bên trong cặp ngoặc đơn của tham số"
    ],
    "correct": 3,
    "explanation": "6 thành phần của hàm thủ tục C# gồm: modifier (static), return type (hoặc void), tên hàm PascalCase, danh sách tham số (...), thân hàm {...} và lệnh return."
  },
  {
    "id": 4,
    "category": "CLO 6.2 • Quy ước đặt tên",
    "bloom": "Remember",
    "question": "Theo quy ước đặt tên chuẩn công nghiệp .NET (Naming Convention), tên hàm trong C# nên đặt theo quy tắc nào?",
    "options": [
      "camelCase (ví dụ: calcTotalSalary)",
      "PascalCase và thường bắt đầu bằng động từ (ví dụ: CalcTotalSalary, IsPrime)",
      "snake_case viết thường toàn bộ (ví dụ: calc_total_salary)",
      "UPPER_CASE toàn chữ in hoa (ví dụ: CALCTOTALSALARY)"
    ],
    "correct": 1,
    "explanation": "Trong C#/.NET, tên phương thức/hàm dùng PascalCase (viết hoa chữ cái đầu mỗi từ) và thường bắt đầu bằng động từ mô tả hành động."
  },
  {
    "id": 5,
    "category": "CLO 6.2 • Void vs Return",
    "bloom": "Understand",
    "question": "Phát biểu nào sau đây là ĐÚNG khi làm việc với một hàm có kiểu trả về void trong C#?",
    "options": [
      "Hàm void có thể dùng ở vế phải câu lệnh gán: int kq = PrintHeader();",
      "Có thể dùng lệnh return; (không kèm biểu thức) để thoát sớm khỏi hàm void.",
      "Hàm void bắt buộc phải kết thúc bằng lệnh return 0;.",
      "Hàm void không thể nhận bất kỳ tham số nào."
    ],
    "correct": 1,
    "explanation": "Hàm void không trả về giá trị nên không thể gán vào biến hay viết return 0;, nhưng có thể dùng 'return;' để thoát sớm khỏi hàm."
  },
  {
    "id": 6,
    "category": "CLO 6.2 • Lỗi CS0161",
    "bloom": "Analyze",
    "question": "Đoạn code sau mắc phải lỗi biên dịch kinh điển nào?\nstatic int CheckSign(int n)\n{\n    if (n > 0) return 1;\n    else if (n < 0) return -1;\n}",
    "options": [
      "CS0120: Thiếu từ khóa static.",
      "CS0161: Not all code paths return a value (trường hợp n == 0 không có lệnh return).",
      "CS1501: Truyền sai số lượng đối số.",
      "Không có lỗi biên dịch nào."
    ],
    "correct": 1,
    "explanation": "Trình biên dịch C# kiểm tra mọi đường đi rẽ nhánh khả dĩ. Khi n == 0, cả hai điều kiện đều sai nên hàm thoát mà chưa gặp return -> lỗi CS0161."
  },
  {
    "id": 7,
    "category": "CLO 6.3 • Parameters vs Arguments",
    "bloom": "Understand",
    "question": "Cho khai báo hàm: static double CalcArea(double w, double h) và lời gọi tại Main(): double s = CalcArea(a + 2, 5.0);. Đâu là ĐỐI SỐ THỰC (Arguments)?",
    "options": [
      "double w và double h",
      "a + 2 và 5.0",
      "static và double",
      "biến s và từ khóa CalcArea"
    ],
    "correct": 1,
    "explanation": "w, h trong dòng khai báo hàm là Tham số hình thức (Parameters). Biểu thức a + 2 và hằng số 5.0 truyền lúc gọi hàm là Đối số thực (Arguments)."
  },
  {
    "id": 8,
    "category": "CLO 6.2 • Cú pháp tham số",
    "bloom": "Apply",
    "question": "Vì sao dòng khai báo hàm static int Add(int a, b) gây ra lỗi biên dịch trong C#?",
    "options": [
      "Thiếu từ khóa public trước static.",
      "C# yêu cầu phải ghi rõ kiểu dữ liệu riêng cho TỪNG tham số: (int a, int b).",
      "Tên biến a và b quá ngắn không hợp lệ.",
      "Hàm trả về int thì không được phép có nhiều hơn 1 tham số."
    ],
    "correct": 1,
    "explanation": "Khác với khai báo nhiều biến cùng dòng, trong danh sách tham số của hàm C# bắt buộc chỉ rõ kiểu dữ liệu cho từng tham số riêng biệt."
  },
  {
    "id": 9,
    "category": "CLO 6.3 • Pass-by-Value",
    "bloom": "Apply",
    "question": "Cho đoạn code:\nstatic void TangGapDoi(int n) { n = n * 2; }\nstatic void Main() { int x = 7; TangGapDoi(x); Console.Write(x); }\nKết quả in ra màn hình là bao nhiêu?",
    "options": [
      "14",
      "7",
      "0",
      "Lỗi biên dịch"
    ],
    "correct": 1,
    "explanation": "Theo mặc định truyền trị (Pass-by-Value), tham số n chỉ nhận bản sao của 7 trên Stack Frame riêng. Sửa n bên trong TangGapDoi không ảnh hưởng biến x trong Main()."
  },
  {
    "id": 10,
    "category": "CLO 6.3 • Từ khóa static",
    "bloom": "Understand",
    "question": "Vì sao hàm Main() trong ứng dụng Console C# phải gắn từ khóa static, và hệ quả đối với các hàm tiện ích khác trong class Program là gì?",
    "options": [
      "Để Main() chạy nhanh hơn gấp 10 lần và có thể bỏ qua kiểu trả về.",
      "Vì CLR cần gọi trực tiếp Main() mà chưa tạo đối tượng bằng new; do đó Main() chỉ gọi trực tiếp được các hàm cùng gắn static (tránh lỗi CS0120).",
      "Để Main() tự động lưu trữ mọi biến lên vùng nhớ đám mây.",
      "Vì C# không cho phép khai báo hàm không có static trong bất kỳ class nào."
    ],
    "correct": 1,
    "explanation": "Từ khóa static gắn hàm vào bản thân lớp thay vì một đối tượng cụ thể. Một hàm static không thể gọi trực tiếp thành viên non-static cùng lớp nếu không tạo đối tượng."
  },
  {
    "id": 11,
    "category": "CLO 6.3 • Argument Promotion",
    "bloom": "Apply",
    "question": "Cho hàm static double SquareRoot(double d). Khi gọi SquareRoot(25), trình biên dịch xử lý ra sao?",
    "options": [
      "Báo lỗi CS1503 vì 25 là kiểu int không khớp double.",
      "Tự động thăng cấp ngầm định (Argument Promotion) số nguyên 25 thành 25.0 kiểu double an toàn.",
      "Cắt cụt phần nguyên khiến kết quả bằng 0.",
      "Yêu cầu phải khai báo lại hàm nhận int."
    ],
    "correct": 1,
    "explanation": "Theo quy tắc thăng cấp đối số (Deitel Fig. 7.4), kiểu int tự động nâng cấp ngầm định an toàn lên long, float hoặc double mà không mất dữ liệu."
  },
  {
    "id": 12,
    "category": "CLO 6.3 • Argument Promotion",
    "bloom": "Analyze",
    "question": "Nếu hàm khai báo static int TinhGiaiThua(int n), điều gì xảy ra khi gọi TinhGiaiThua(5.9)?",
    "options": [
      "Tự động làm tròn 5.9 lên 6 và trả về 720.",
      "Lỗi biên dịch (CS1503) vì C# cấm tự động thu hẹp kiểu double về int; phải ép kiểu tường minh (int)5.9 hoặc Convert.ToInt32(5.9).",
      "Tự động cắt cụt còn 5 và chạy bình thường không cần ép kiểu.",
      "Ném lỗi chia cho 0 tại thời điểm chạy."
    ],
    "correct": 1,
    "explanation": "Chuyển từ miền rộng (double) về miền hẹp (int) có nguy cơ mất độ chính xác nên bị C# chặn ngầm định, bắt buộc lập trình viên tự ép kiểu tường minh."
  },
  {
    "id": 13,
    "category": "CLO 6.4 • System.Math",
    "bloom": "Apply",
    "question": "Giá trị trả về của biểu thức Math.Floor(-9.2) + Math.Ceiling(3.1) trong C# là bao nhiêu?",
    "options": [
      "-5.0",
      "-6.0",
      "-7.0",
      "-4.0"
    ],
    "correct": 1,
    "explanation": "Math.Floor(-9.2) làm tròn xuống số nguyên <= -9.2 tức là -10.0; Math.Ceiling(3.1) làm tròn lên >= 3.1 là 4.0. Tổng -10.0 + 4.0 = -6.0."
  },
  {
    "id": 14,
    "category": "CLO 6.4 • System.Math",
    "bloom": "Apply",
    "question": "So sánh giá trị của Math.Floor(-4.2) và biểu thức ép kiểu (int)(-4.2) lần lượt là:",
    "options": [
      "-4.0 và -4",
      "-5.0 và -4",
      "-5.0 và -5",
      "-4.0 và -5"
    ],
    "correct": 1,
    "explanation": "Math.Floor(-4.2) kéo xuống theo chiều âm thành -5.0, trong khi ép kiểu (int)-4.2 chỉ cắt bỏ phần thập phân nên thu được -4."
  },
  {
    "id": 15,
    "category": "CLO 6.4 • Nested Call",
    "bloom": "Apply",
    "question": "Cách viết nào sau đây sử dụng kỹ thuật gọi hàm lồng nhau (Nested Method Call) chuẩn xác để tìm giá trị lớn nhất trong 3 số x, y, z?",
    "options": [
      "return Math.Max(x, y, z);",
      "return Math.Max(x, Math.Max(y, z));",
      "return Math.Max(x) + Math.Max(y, z);",
      "return Math.Abs(x, Math.Max(y, z));"
    ],
    "correct": 1,
    "explanation": "Math.Max chuẩn chỉ nhận 2 đối số, do đó tìm max của 3 số gọn nhất bằng cách lồng Math.Max(x, Math.Max(y, z)) (Deitel Fig. 7.3)."
  },
  {
    "id": 16,
    "category": "CLO 6.5 • Local & Block Scope",
    "bloom": "Analyze",
    "question": "Cho đoạn code trong Main():\nif (true) { int k = 10; }\nConsole.WriteLine(k);\nĐiều gì sẽ xảy ra khi biên dịch?",
    "options": [
      "In ra số 10.",
      "In ra số 0.",
      "Lỗi biên dịch CS0103: tên 'k' không tồn tại ngoài khối lệnh if { }.",
      "Tràn bộ nhớ ngăn xếp StackOverflowException."
    ],
    "correct": 2,
    "explanation": "Biến k được khai báo bên trong khối lệnh { } của if nên chỉ có Block Scope từ dòng khai báo đến dấu } đóng khối if."
  },
  {
    "id": 17,
    "category": "CLO 6.5 • Variable Shadowing",
    "bloom": "Analyze",
    "question": "Trong lớp Program có static int x = 1;. Bên trong Main() khai báo int x = 5; rồi gọi static void UseStatic() { x *= 10; Console.Write(x); }. Kết quả hàm UseStatic() in ra là:",
    "options": [
      "50",
      "10",
      "5",
      "Lỗi biên dịch do trùng tên biến"
    ],
    "correct": 1,
    "explanation": "int x = 5 là biến cục bộ của riêng Main() (chỉ che khuất static x bên trong Main). Hàm UseStatic() không có biến cục bộ x nên truy cập trực tiếp biến static x = 1 và nhân 10 thành 10."
  },
  {
    "id": 18,
    "category": "CLO 6.5 • Trace Scope & Stack",
    "bloom": "Analyze",
    "question": "Cho đoạn mã (Checkpoint Slide 30):\nstatic int val = 10;\nstatic int FuncB(int x) => x + val;\nstatic int FuncA(int x) { int val = 100; return FuncB(x) + val; }\nstatic void Main() { Console.WriteLine(FuncA(5)); }\nKết quả in ra màn hình là:",
    "options": [
      "205",
      "115",
      "25",
      "105"
    ],
    "correct": 1,
    "explanation": "FuncB(5) là một Stack Frame riêng không thể nhìn thấy biến cục bộ val = 100 của FuncA; nó lấy static val = 10 nên trả 5 + 10 = 15. Sau đó FuncA cộng tiếp với local val = 100 thành 115."
  },
  {
    "id": 19,
    "category": "CLO 6.5 • Call Stack (LIFO)",
    "bloom": "Understand",
    "question": "Cấu trúc dữ liệu Ngăn xếp lời gọi hàm (Method-Call Stack) điều phối các Stack Frame theo nguyên tắc nào?",
    "options": [
      "FIFO (First-In, First-Out): Hàm nào gọi trước phải kết thúc trước.",
      "LIFO (Last-In, First-Out): Hàm nào được gọi sau cùng nằm trên đỉnh và phải kết thúc trước.",
      "Ngẫu nhiên tùy thuộc vào dung lượng ổ cứng SSD.",
      "Sắp xếp theo thứ tự bảng chữ cái tên hàm."
    ],
    "correct": 1,
    "explanation": "Call Stack hoạt động theo cơ chế LIFO: mỗi lần gọi hàm sẽ Push Activation Record mới lên đỉnh và chỉ Pop ra khi hàm trên đỉnh kết thúc."
  },
  {
    "id": 20,
    "category": "CLO 6.5 • Activation Record",
    "bloom": "Understand",
    "question": "Mỗi Bản ghi kích hoạt (Activation Record / Stack Frame) đẩy lên Call Stack khi gọi hàm lưu giữ những thành phần cốt lõi nào?",
    "options": [
      "Mã nguồn gốc file .cs và tệp thực thi .exe.",
      "Địa chỉ quay về (Return Location) ở hàm gọi cùng các tham số và biến cục bộ của hàm được gọi.",
      "Toàn bộ biến static của tất cả các lớp trong project.",
      "Bộ nhớ Heap của hệ điều hành Windows."
    ],
    "correct": 1,
    "explanation": "Stack Frame lưu địa chỉ quay về (để CPU quay lại đúng dòng dở dang sau khi return) cùng toàn bộ tham số và biến cục bộ riêng của lần gọi hàm đó."
  },
  {
    "id": 21,
    "category": "CLO 6.5 • StackOverflowException",
    "bloom": "Understand",
    "question": "Nguyên nhân nào gây ra ngoại lệ nghiêm trọng StackOverflowException khiến chương trình C# sập ngay lập tức?",
    "options": [
      "Ép kiểu từ int sang byte với giá trị lớn hơn 255.",
      "Hàm gọi lồng nhau hoặc đệ quy vô tận thiếu điều kiện dừng, Push quá nhiều Stack Frame vượt trần dung lượng Stack (~1–4 MB).",
      "Quên bật Console.OutputEncoding = Encoding.UTF8.",
      "Chia một số thực double cho 0.0."
    ],
    "correct": 1,
    "explanation": "Mỗi luồng chỉ có ~1–4 MB bộ nhớ Stack; khi gọi vô tận không Pop ra, Stack bị tràn và sập mà không thể bắt bằng try-catch trong .NET hiện đại."
  },
  {
    "id": 22,
    "category": "CLO 6.4 • Thư viện FCL",
    "bloom": "Remember",
    "question": "Các lớp Console, Math, Random và Convert trong .NET Framework Class Library (FCL) đều nằm trong Namespace cơ bản nào?",
    "options": [
      "System.IO",
      "System",
      "System.Collections.Generic",
      "System.Windows.Forms"
    ],
    "correct": 1,
    "explanation": "Namespace System chứa các kiểu dữ liệu cơ bản và các lớp tiện ích nền tảng như Console, Math, Random, Convert, DateTime."
  },
  {
    "id": 23,
    "category": "CLO 6.4 • Random.Next",
    "bloom": "Apply",
    "question": "Để sinh một số nguyên ngẫu nhiên nằm trong đoạn đóng từ 1 đến 6 (bao gồm cả mặt 1 và mặt 6 của viên xúc xắc), ta phải gọi lệnh nào?",
    "options": [
      "rnd.Next(1, 6)",
      "rnd.Next(1, 7)",
      "rnd.Next(0, 6)",
      "rnd.Next(6)"
    ],
    "correct": 1,
    "explanation": "Trong C#, rnd.Next(min, maxExclusive) có cận trên là cận loại trừ (không bao gồm maxExclusive). Vì vậy muốn lấy từ 1..6 bắt buộc viết rnd.Next(1, 7)."
  },
  {
    "id": 24,
    "category": "CLO 6.4 • Bẫy khởi tạo Random",
    "bloom": "Analyze",
    "question": "Vì sao KHÔNG nên viết Random rnd = new Random(); bên trong một vòng lặp chạy 1,000 lần liên tiếp để bốc số ngẫu nhiên?",
    "options": [
      "Vì lớp Random chỉ cho phép tạo tối đa 10 đối tượng trong một project.",
      "Vì CPU chạy quá nhanh khiến nhiều lượt lặp liên tiếp nhận cùng seed theo nhịp đồng hồ, tạo ra dãy số giống hệt nhau.",
      "Vì new Random() chỉ sinh được số chẵn bên trong vòng lặp.",
      "Vì từ khóa new gây lỗi CS0120 trong vòng lặp for."
    ],
    "correct": 1,
    "explanation": "Hãy tạo đúng MỘT đối tượng Random dùng chung (ở Main() rồi truyền vào tham số hàm hoặc biến static Random), tránh trùng seed đồng hồ."
  },
  {
    "id": 25,
    "category": "CLO 6.4 • Kiểu liệt kê enum",
    "bloom": "Understand",
    "question": "Cho khai báo: enum GameStatus { Continue, Won, Lost }. Nếu không chỉ định số cụ thể, giá trị số nguyên ngầm định của Won và lợi ích chính của enum là gì?",
    "options": [
      "Won có giá trị 0; giúp chương trình tự động kết nối Internet.",
      "Won có giá trị 1; giúp đặt tên hằng rõ nghĩa thay thế 'Magic Numbers' (0, 1, 2) và đảm bảo an toàn kiểu.",
      "Won có giá trị 2; giúp biến thành kiểu chuỗi string.",
      "Won không có giá trị số nào."
    ],
    "correct": 1,
    "explanation": "Mặc định phần tử đầu tiên của enum là 0 (Continue), tiếp theo là 1 (Won), 2 (Lost). Dùng enum giúp code tự giải thích và chống gán nhầm số bừa bãi."
  },
  {
    "id": 26,
    "category": "CLO 6.5 • Refactoring & SRP",
    "bloom": "Understand",
    "question": "Theo nguyên lý Đơn nhiệm (Single Responsibility) và Tách bạch Logic - UI, hàm static bool IsPrime(int n) được viết chuẩn mực khi nào?",
    "options": [
      "Bên trong hàm dùng Console.ReadLine() để hỏi người dùng nhập n và Console.WriteLine() để in kết quả.",
      "Chỉ nhận tham số int n, thực hiện thuật toán kiểm tra và dùng return trả về true/false, hoàn toàn không tự in ra Console.",
      "Phải khai báo tất cả biến là static cấp lớp thay cho tham số.",
      "Phải trả về kiểu void để đỡ tốn bộ nhớ."
    ],
    "correct": 1,
    "explanation": "Tách bạch Business Logic khỏi I/O giúp hàm IsPrime có thể tái sử dụng để đếm số nguyên tố, kiểm thử đơn vị hoặc nhúng vào giao diện Web/GUI."
  },
  {
    "id": 27,
    "category": "CLO 6.2 • Lỗi cú pháp hàm",
    "bloom": "Analyze",
    "question": "Lỗi biên dịch dây chuyền nào xảy ra khi lập trình viên gõ thừa dấu chấm phẩy ngay cuối dòng tiêu đề định nghĩa hàm: static int Square(int x); { return x * x; }?",
    "options": [
      "Chương trình vẫn biên dịch bình thường.",
      "Trình biên dịch báo lỗi cú pháp vì dấu chấm phẩy ';' kết thúc phần khai báo làm thân hàm {...} bên dưới mất liên kết.",
      "Hàm Square tự động biến thành kiểu void.",
      "Chương trình tự nhân 3 giá trị của x."
    ],
    "correct": 1,
    "explanation": "Không bao giờ đặt dấu chấm phẩy ';' sau cặp ngoặc đơn của dòng tiêu đề định nghĩa hàm đầy đủ { ... }."
  },
  {
    "id": 28,
    "category": "CLO 6.3 • Lỗi truyền sai thứ tự",
    "bloom": "Apply",
    "question": "Cho hàm static void PrintStudent(int age, string name). Nếu ở Main() ta gọi PrintStudent(\"An\", 20); thì lỗi gì xảy ra?",
    "options": [
      "C# tự động đảo ngược lại 20 và \"An\" cho đúng.",
      "Lỗi biên dịch CS1503 vì đối số 1 kiểu string không tương thích với tham số 1 kiểu int (sai thứ tự đối số).",
      "Lỗi CS0120 thiếu static.",
      "In ra bình thường nhưng đổi tên thành số 20."
    ],
    "correct": 1,
    "explanation": "C# ghép đối số với tham số theo đúng VỊ TRÍ THỨ TỰ (positional matching). Truyền sai thứ tự khác kiểu gây lỗi biên dịch CS1503 ngay lập tức."
  },
  {
    "id": 29,
    "category": "CLO 6.5 • Debug F10 vs F11",
    "bloom": "Apply",
    "question": "Trong Visual Studio khi đang dừng tại dòng gọi một hàm con ở Breakpoint (F9), sự khác biệt cốt lõi giữa nhấn F10 và F11 là gì?",
    "options": [
      "F10 chạy toàn bộ chương trình bỏ qua mọi Breakpoint; F11 tắt Debug.",
      "F10 (Step Over) chạy trọn vẹn hàm con rồi dừng ở dòng kế tiếp; F11 (Step Into) nhảy thẳng con trỏ vàng vào bên trong từng dòng của hàm con.",
      "F10 xóa Stack Frame; F11 tự động sửa lỗi CS0161.",
      "F10 và F11 hoàn toàn giống nhau."
    ],
    "correct": 1,
    "explanation": "Dùng F10 khi đã tin tưởng hàm con chạy đúng để đi nhanh qua hàm gọi; dùng F11 khi muốn bước sâu vào bên trong hàm con và quan sát cửa sổ Call Stack."
  },
  {
    "id": 30,
    "category": "CLO 6.4 • Kiểm thử biên số thực",
    "bloom": "Evaluate",
    "question": "Khi kiểm tra tam giác vuông trong hàm IsRightTriangle(1.0, 1.0, Math.Sqrt(2)), vì sao phải dùng Math.Abs(a*a + b*b - c*c) < 1e-6 thay vì viết a*a + b*b == c*c?",
    "options": [
      "Vì C# không hỗ trợ toán tử == cho kiểu double.",
      "Vì sai số biểu diễn số thực dấu phẩy động IEEE 754 khiến Math.Sqrt(2) * Math.Sqrt(2) lệch nhẹ (2.0000000000000004), dẫn đến phép == trả về false sai.",
      "Vì Math.Abs nhanh hơn phép nhân gấp 100 lần.",
      "Vì hằng số 1e-6 biến số thực thành kiểu int."
    ],
    "correct": 1,
    "explanation": "Với mọi phép so sánh bằng trên số thực double, luôn dùng trị tuyệt đối hiệu số nhỏ hơn sai số epsilon (ví dụ 1e-6 hoặc 1e-9) để tránh sai số IEEE 754."
  }
];

// ============================================================================
// BỘ CÂU HỎI TRẮC NGHIỆM BUỔI 7: REF/OUT, OVERLOADING, GENERIC <T> & ĐỆ QUY (30 CÂU)
// ============================================================================
const QUIZ_BUOI_07 = [
  {
    "id": 1,
    "category": "CLO 7.1 • Pass-by-Value vs Reference",
    "bloom": "Understand",
    "question": "Vì sao hàm static void SwapFail(int x, int y) không thể hoán đổi giá trị hai biến a và b ở trong hàm Main()?",
    "options": [
      "Vì kiểu int không hỗ trợ phép gán bên trong hàm phụ.",
      "Vì theo cơ chế mặc định Pass-by-Value, hàm nhận bản sao trên Stack Frame riêng chứ không trỏ vào ô nhớ gốc.",
      "Vì biến a và b trong Main luôn là hằng số chỉ đọc.",
      "Vì hàm void bị cấm thay đổi giá trị mọi tham số cục bộ."
    ],
    "correct": 1,
    "explanation": "Mặc định trong C# là truyền tham trị (Pass-by-Value): mọi thay đổi trên tham số bản sao x, y sẽ biến mất khi Stack Frame của SwapFail bị thu hồi."
  },
  {
    "id": 2,
    "category": "CLO 7.1 • Bí danh Alias & RAM",
    "bloom": "Understand",
    "question": "Khi truyền đối số với từ khóa ref, tham số hình thức trong hàm con đóng vai trò gì trên bộ nhớ RAM?",
    "options": [
      "Một biến hoàn toàn độc lập chứa giá trị bằng 0.",
      "Một bản sao được lưu trữ trên vùng nhớ Heap.",
      "Một Bí danh (Alias) lưu địa chỉ tham chiếu trỏ thẳng tới đúng ô nhớ thật của biến gốc ở hàm gọi.",
      "Một hằng số biên dịch không thể gán giá trị mới."
    ],
    "correct": 2,
    "explanation": "Từ khóa ref truyền địa chỉ biến gốc để tham số trở thành Bí danh (Alias) cùng thao tác trên một ô nhớ vật lý."
  },
  {
    "id": 3,
    "category": "CLO 7.1 • Quy tắc từ khóa ref",
    "bloom": "Apply",
    "question": "Đoạn mã: int x; SquareRef(ref x); (biết static void SquareRef(ref int a) { a *= a; }) sẽ gặp kết quả nào khi biên dịch?",
    "options": [
      "Lỗi biên dịch CS0165 vì biến x truyền cho ref chưa được khởi tạo giá trị trước khi gọi.",
      "Chạy bình thường và gán x = 0.",
      "Lỗi runtime DivideByZeroException.",
      "Tự động khởi tạo x = 1 trước khi nhân."
    ],
    "correct": 0,
    "explanation": "Tham số ref truyền dữ liệu 2 chiều (Vào & Ra) nên C# bắt buộc biến truyền vào phải được gán giá trị hợp lệ trước khi gọi (tránh CS0165)."
  },
  {
    "id": 4,
    "category": "CLO 7.1 • Lỗi gọi ref thiếu từ khóa",
    "bloom": "Apply",
    "question": "Nếu hàm khai báo static void Swap(ref int x, ref int y) nhưng ở Main() lại viết Swap(a, b); thiếu ref, trình biên dịch báo lỗi gì?",
    "options": [
      "CS0161: Thiếu lệnh return.",
      "CS1620: Đối số truyền vào bắt buộc phải đi kèm từ khóa 'ref'.",
      "CS0120: Thiếu static.",
      "Không báo lỗi, C# tự hiểu đó là ref."
    ],
    "correct": 1,
    "explanation": "C# bắt buộc ghi tường minh ref/out ở cả hai đầu (lúc khai báo và lúc gọi) để tránh biến bị sửa ngầm ngoài ý muốn (CS1620)."
  },
  {
    "id": 5,
    "category": "CLO 7.2 • Khác biệt ref vs out",
    "bloom": "Analyze",
    "question": "Điểm khác biệt quan trọng nhất giữa tham số out và ref trong C# là gì?",
    "options": [
      "Biến ngoài truyền cho out không cần gán giá trị trước, nhưng thân hàm BẮT BUỘC phải gán mọi biến out trước khi thoát hàm.",
      "Từ khóa out chỉ dùng được cho kiểu chuỗi string.",
      "Từ khóa ref cho phép trả về tối đa 2 biến, còn out không giới hạn.",
      "Tham số out không cần viết từ khóa out ở lúc gọi hàm."
    ],
    "correct": 0,
    "explanation": "out là tham số 1 chiều đi Ra: bên ngoài chưa cần khởi tạo nhưng bên trong hàm bắt buộc phải gán đủ trên mọi nhánh thực thi (nếu quên sẽ bị CS0177)."
  },
  {
    "id": 6,
    "category": "CLO 7.2 • Bẫy lỗi CS0177",
    "bloom": "Analyze",
    "question": "Vì sao hàm static void Check(bool ok, out int res) { if (ok) res = 10; } gây lỗi biên dịch CS0177?",
    "options": [
      "Vì chưa khởi tạo res trong Main().",
      "Vì tham số ok chưa được truyền bằng ref.",
      "Vì khi ok bằng false, hàm kết thúc mà tham số out int res chưa từng được gán giá trị.",
      "Vì kiểu bool không đi cùng kiểu int."
    ],
    "correct": 2,
    "explanation": "C# kiểm tra mọi đường đi thực thi: nhánh else ngầm định không gán giá trị cho res trước khi kết thúc hàm nên báo lỗi CS0177."
  },
  {
    "id": 7,
    "category": "CLO 7.2 • Inline out & Discard",
    "bloom": "Apply",
    "question": "Khi chỉ muốn kiểm tra chuỗi s có phải số nguyên hợp lệ không mà KHÔNG cần giữ lại con số sau khi chuyển đổi, cách viết gọn chuẩn .NET hiện đại nào đúng?",
    "options": [
      "bool ok = int.TryParse(s, ref 0);",
      "bool ok = int.TryParse(s, out null);",
      "bool ok = int.TryParse(s, out int _temp);",
      "bool ok = int.TryParse(s, out _);"
    ],
    "correct": 3,
    "explanation": "Toán tử discard (out _) cho phép bỏ qua giá trị đầu ra của tham số out mà không cần tạo biến lưu trữ dư thừa (C# 7.0+)."
  },
  {
    "id": 8,
    "category": "CLO 7.1 • Từ khóa in",
    "bloom": "Understand",
    "question": "Từ khóa in trong khai báo static double Calc(in double a, in double b) có tác dụng gì?",
    "options": [
      "Cho phép sửa giá trị của biến a bên trong hàm Calc.",
      "Truyền tham chiếu chỉ đọc (readonly ref): đọc thẳng biến gốc không tốn copy nhưng CẤM sửa đổi bên trong hàm (CS8331).",
      "Tự động đọc giá trị biến a từ bàn phím Console.",
      "Biến đổi hàm thành hàm Đệ quy."
    ],
    "correct": 1,
    "explanation": "Modifier 'in' truyền địa chỉ ô nhớ để tối ưu hiệu năng nhưng khóa quyền ghi; mọi phép gán lại biến 'in' đều bị trình biên dịch chặn đứng (CS8331)."
  },
  {
    "id": 9,
    "category": "CLO 7.2 • Truyền hằng vào ref/out",
    "bloom": "Apply",
    "question": "Lời gọi SquareRef(ref 5); báo lỗi biên dịch (CS0206 / CS1510) vì nguyên nhân nào?",
    "options": [
      "Vì số 5 là hằng số (literal), không phải tên một biến có ô nhớ cụ thể để ghi kết quả ra ngoài.",
      "Vì số 5 là số lẻ.",
      "Vì phải viết (int)5.",
      "Vì hằng số 5 quá nhỏ."
    ],
    "correct": 0,
    "explanation": "Tham số ref và out đòi hỏi một biến khả ghi (l-value); hằng số hay biểu thức (out a + b) không có vị trí biến để lưu kết quả trả ra."
  },
  {
    "id": 10,
    "category": "CLO 7.2 • Trace Value + ref + out",
    "bloom": "Analyze",
    "question": "Cho static void Trace(int a, ref int b, out int c) { a += 10; b *= 2; c = a + b; }. Gọi int x=5, y=3, z; Trace(x, ref y, out z); Kết quả in ra \"{x}, {y}, {z}\" là gì?",
    "options": [
      "15, 6, 21",
      "5, 3, 8",
      "5, 6, 21",
      "15, 3, 18"
    ],
    "correct": 2,
    "explanation": "a là tham trị nên x vẫn là 5 (còn a thành 15); b là ref nên y từ 3 thành 6; c = a + b = 15 + 6 = 21 => In ra: 5, 6, 21."
  },
  {
    "id": 11,
    "category": "CLO 7.3 • Nạp chồng hàm (Overloading)",
    "bloom": "Understand",
    "question": "Chữ ký hàm (Method Signature) trong C# dùng để phân biệt các hàm Nạp chồng gồm những yếu tố nào?",
    "options": [
      "Kiểu trả về + Tên hàm.",
      "Tên hàm + Danh sách tham số (Số lượng, Kiểu, Thứ tự kiểu, hoặc Modifier ref/out/in).",
      "Chỉ dựa vào tên các tham số hình thức.",
      "Tên hàm + Số dòng lệnh bên trong thân hàm."
    ],
    "correct": 1,
    "explanation": "Chữ ký hàm được xác định bởi Tên hàm và danh sách kiểu/số lượng/thứ tự/modifier của tham số; tên tham số và Kiểu trả về KHÔNG nằm trong Chữ ký hàm."
  },
  {
    "id": 12,
    "category": "CLO 7.3 • Bẫy CS0111 Return Type",
    "bloom": "Apply",
    "question": "Đặt hai hàm static int Square(int x) và static double Square(int x) trong cùng một lớp sẽ dẫn đến điều gì?",
    "options": [
      "Biên dịch thành công vì khác kiểu trả về.",
      "Tự động chọn hàm double khi truyền số thực.",
      "Lỗi biên dịch CS0111 vì trùng hoàn toàn Tên hàm và Tham số (Kiểu trả về không tạo signature mới).",
      "Chỉ báo cảnh báo nhẹ lúc chạy."
    ],
    "correct": 2,
    "explanation": "Nếu người gọi viết Square(5); mà không hứng giá trị, compiler không biết gọi bản int hay double nên C# cấm nạp chồng chỉ khác Return Type (CS0111)."
  },
  {
    "id": 13,
    "category": "CLO 7.3 • Tham số tùy chọn (CS1737)",
    "bloom": "Apply",
    "question": "Khai báo hàm nào sau đây BỊ LỖI BIÊN DỊCH (CS1737) về vị trí tham số tùy chọn?",
    "options": [
      "static int Power(int b, int exp = 2)",
      "static void PrintBox(string title, int width = 30, char border = '*')",
      "static void Log(int level = 1, string message)",
      "static double CalcPrice(double price, double discount = 0, double vat = 0.08)"
    ],
    "correct": 2,
    "explanation": "Mọi tham số tùy chọn (= giá trị mặc định) BẮT BUỘC phải đặt ở cuối danh sách sau tất cả tham số bắt buộc (phương án C đặt level = 1 đứng trước string message)."
  },
  {
    "id": 14,
    "category": "CLO 7.3 • Đối số đặt tên (Named Arguments)",
    "bloom": "Apply",
    "question": "Với hàm static void PrintBox(string title, int width = 30, char border = '*'), làm sao gọi hàm mà giữ nguyên width = 30 nhưng đổi border thành '#'?",
    "options": [
      "PrintBox(\"IT26M\", '#');",
      "PrintBox(\"IT26M\", , '#');",
      "PrintBox(\"IT26M\", border: '#');",
      "PrintBox(width: 30, '#');"
    ],
    "correct": 2,
    "explanation": "Named Arguments (border: '#') cho phép chỉ định đích danh tham số cần truyền và bỏ qua các tham số tùy chọn đứng trước nó."
  },
  {
    "id": 15,
    "category": "CLO 7.3 • Expression-Bodied Methods",
    "bloom": "Understand",
    "question": "Khi nào lập trình viên nên sử dụng cú pháp rút gọn => (như static int Square(int x) => x * x;)?",
    "options": [
      "Khi thân hàm chỉ gồm duy nhất 1 biểu thức trả về hoặc 1 câu lệnh đơn.",
      "Khi thân hàm có nhiều vòng lặp lồng nhau.",
      "Bắt buộc cho mọi hàm có sử dụng từ khóa out.",
      "Chỉ dùng được trong hàm Generic."
    ],
    "correct": 0,
    "explanation": "Expression-bodied members (=>) giúp rút gọn cú pháp cho các hàm có thân gồm duy nhất 1 biểu thức hoặc câu lệnh đơn."
  },
  {
    "id": 16,
    "category": "CLO 7.3 • Mơ hồ cuộc gọi CS0121",
    "bloom": "Analyze",
    "question": "Cho hai hàm nạp chồng: static void Show(int a, long b) {} và static void Show(long a, int b) {}. Khi gọi Show(5, 10); điều gì xảy ra?",
    "options": [
      "Gọi hàm thứ nhất vì đứng trước.",
      "Gọi hàm thứ hai.",
      "Báo lỗi CS0121 (Ambiguous Call) vì cả hai hàm đều khớp ngang nhau khi cần thăng cấp 1 đối số int lên long.",
      "Tự động gọi lần lượt cả hai hàm."
    ],
    "correct": 2,
    "explanation": "Số 5 và 10 đều có thể thăng cấp ngầm sang long, nên cả hai overload đều ngang hạng nhau, trình biên dịch báo lỗi CS0121."
  },
  {
    "id": 17,
    "category": "CLO 7.3 • Động lực Generic <T>",
    "bloom": "Understand",
    "question": "Nhược điểm chính của việc dùng Method Overloading thay vì Generic <T> khi thuật toán bên trong các hàm là giống hệt nhau (ví dụ DisplayArray cho int[], double[], char[]) là gì?",
    "options": [
      "Overloading không biên dịch được với kiểu double.",
      "Gây lặp mã nguồn (vi phạm DRY), tốn công bảo trì sửa đổi ở nhiều hàm giống hệt nhau.",
      "Overloading không cho phép dùng vòng lặp foreach.",
      "Overloading luôn chậm hơn đệ quy."
    ],
    "correct": 1,
    "explanation": "Theo Deitel Fig. 20.1 & 20.3, khi logic giống hệt nhau và chỉ khác tên kiểu dữ liệu, Overloading gây trùng lặp code; Generic <T> giải quyết bằng đúng 1 khuôn mẫu."
  },
  {
    "id": 18,
    "category": "CLO 7.3 • Generic & Type Inference",
    "bloom": "Apply",
    "question": "Cho hàm static void Swap<T>(ref T a, ref T b). Lời gọi nào sau đây KHÔNG hợp lệ trong Main()?",
    "options": [
      "int x = 1, y = 2; Swap(ref x, ref y);",
      "string s1 = \"A\", s2 = \"B\"; Swap<string>(ref s1, ref s2);",
      "double d1 = 1.5, d2 = 2.5; Swap(ref d1, ref d2);",
      "int a = 5; double b = 9.0; Swap(ref a, ref b);"
    ],
    "correct": 3,
    "explanation": "Trình biên dịch cần suy diễn ĐÚNG MỘT kiểu T chung cho cả a và b; truyền đồng thời ref int và ref double không tìm được 1 kiểu T đồng nhất."
  },
  {
    "id": 19,
    "category": "CLO 7.3 • Ràng buộc IComparable<T>",
    "bloom": "Apply",
    "question": "Tại sao viết if (y > max) bên trong hàm Generic static T Maximum<T>(T x, T y) lại gây lỗi CS0019?",
    "options": [
      "Vì dấu '>' chỉ dùng cho chuỗi.",
      "Vì trình biên dịch không đảm bảo mọi kiểu T có thể truyền vào đều định nghĩa toán tử '>'.",
      "Vì hàm Generic không cho phép dùng câu lệnh if.",
      "Vì biến max chưa dùng từ khóa out."
    ],
    "correct": 1,
    "explanation": "Trình biên dịch không biết trước T có hỗ trợ toán tử '>' hay không; ta phải dùng ràng buộc where T : IComparable<T> kết hợp phương thức .CompareTo()."
  },
  {
    "id": 20,
    "category": "CLO 7.3 • Kết quả CompareTo()",
    "bloom": "Apply",
    "question": "Khi hàm Maximum<T> có ràng buộc where T : IComparable<T>, lệnh y.CompareTo(max) > 0 mang ý nghĩa gì?",
    "options": [
      "y lớn hơn (hoặc đứng sau theo thứ tự từ điển) so với max.",
      "y luôn nhỏ hơn max.",
      "y bằng với max.",
      "y và max khác kiểu dữ liệu."
    ],
    "correct": 0,
    "explanation": "a.CompareTo(b) trả về số dương (> 0) khi a lớn hơn b, bằng 0 khi a == b, và âm (< 0) khi a nhỏ hơn b."
  },
  {
    "id": 21,
    "category": "CLO 7.3 • Generic nhiều tham số kiểu",
    "bloom": "Remember",
    "question": "Trong khai báo hàm Generic có nhiều tham số kiểu như static void DisplayPair<TKey, TVal>(TKey k, TVal v), hai kiểu TKey và TVal:",
    "options": [
      "Bắt buộc lúc gọi phải cùng một kiểu dữ liệu.",
      "Có thể đại diện cho hai kiểu khác nhau hoàn toàn (ví dụ string và int).",
      "Phải đặt tên đúng là T1 và T2 mới biên dịch được.",
      "Chỉ dùng được với giá trị null."
    ],
    "correct": 1,
    "explanation": "Mỗi tham số kiểu (TKey, TVal) độc lập với nhau nên dễ dàng tiếp nhận các cặp khác kiểu như DisplayPair(\"IT26M\", 45)."
  },
  {
    "id": 22,
    "category": "CLO 7.3 • Chiến lược thiết kế",
    "bloom": "Analyze",
    "question": "Khi nào nên ưu tiên chọn Method Overloading thay vì hàm Generic <T>?",
    "options": [
      "Khi thuật toán bên trong giống hệt nhau hoàn toàn, chỉ khác tên kiểu.",
      "Khi thuật toán tính toán bên trong KHÁC NHAU cho mỗi kiểu (ví dụ CalcArea hình tròn vs hình chữ nhật) hoặc số lượng tham số thay đổi.",
      "Khi muốn dùng thêm where T : IComparable<T>.",
      "Khi muốn giảm hiệu năng Boxing."
    ],
    "correct": 1,
    "explanation": "Quy tắc thiết kế: Thuật toán giống hệt -> Generic <T>; Thuật toán hoặc số lượng đối số khác nhau -> Method Overloading."
  },
  {
    "id": 23,
    "category": "CLO 7.4 • 2 Điều kiện Đệ quy",
    "bloom": "Remember",
    "question": "Mọi hàm Đệ quy viết đúng chuẩn bắt buộc phải có đầy đủ hai thành phần nào?",
    "options": [
      "Từ khóa ref và từ khóa out.",
      "Vòng lặp for và câu lệnh switch-case.",
      "Điểm neo dừng (Base Case) và Bước thu nhỏ (Recursive Step tiến về Base Case).",
      "Ít nhất hai tham số kiểu <T1, T2>."
    ],
    "correct": 2,
    "explanation": "Thiếu Base Case hoặc Recursive Step không thu nhỏ tiến về điểm dừng sẽ gây đệ quy vô tận và làm tràn ngăn xếp."
  },
  {
    "id": 24,
    "category": "CLO 7.4 • Bẫy StackOverflowException",
    "bloom": "Understand",
    "question": "Nguyên nhân nào gây ra ngoại lệ StackOverflowException khi thực thi hàm Đệ quy?",
    "options": [
      "Hàm gọi quá nhanh vượt quá tốc độ CPU.",
      "Thiếu Base Case hoặc tham số thu nhỏ sai hướng khiến lời gọi tự lặp vô hạn, lấp đầy kín vùng nhớ Call Stack.",
      "Kiểu dữ liệu trả về là long thay vì int.",
      "Quên ghi using System; ở đầu tệp."
    ],
    "correct": 1,
    "explanation": "Mỗi lời gọi đệ quy đẩy thêm 1 Stack Frame lên vùng Stack hữu hạn (~1–4 MB); gọi vô hạn sẽ đẩy tràn Stack dẫn đến StackOverflowException."
  },
  {
    "id": 25,
    "category": "CLO 7.4 • Trace Call Stack 5!",
    "bloom": "Analyze",
    "question": "Khi thực thi Factorial(5) (với if (n <= 1) return 1; else return n * Factorial(n - 1);), câu khẳng định nào ĐÚNG về pha hồi quy (Unwinding)?",
    "options": [
      "Factorial(5) tính xong 120 đầu tiên trước khi gọi Factorial(4).",
      "Stack Frame của Factorial(1) trả về 1 trước tiên, rồi các khung 2!, 3!, 4!, 5! lần lượt rút ra theo thứ tự LIFO.",
      "Chỉ có duy nhất 1 Stack Frame tồn tại trong suốt thời gian chạy.",
      "Nếu n = 0 thì hàm bị lỗi StackOverflow."
    ],
    "correct": 1,
    "explanation": "Theo hình Deitel Fig. 7.16, chuỗi gọi đi xuống tới Base Case 1! rồi hồi quy từ đáy (LIFO): 1 -> 2 -> 6 -> 24 -> 120."
  },
  {
    "id": 26,
    "category": "CLO 7.4 • Hiệu năng Fibonacci(n)",
    "bloom": "Analyze",
    "question": "Vì sao hàm đệ quy Fibonacci(n) = Fibonacci(n - 1) + Fibonacci(n - 2) chạy rất chậm (O(2^n)) khi n = 45?",
    "options": [
      "Vì phép cộng hai số long mất nhiều thời gian.",
      "Vì đệ quy 2 nhánh không nhớ gây tính lặp đi lặp lại vô số bài toán con giống nhau trên cây gọi nhị phân.",
      "Vì hàm Fibonacci không có Base Case.",
      "Vì C# không hỗ trợ đệ quy với số lớn hơn 30."
    ],
    "correct": 1,
    "explanation": "Khi vẽ cây gọi F(4), F(2) bị tính lại 2 lần; với n = 45 tổng số lời gọi lên tới hơn 2 tỷ lần — dùng vòng lặp for chỉ mất O(n) bước."
  },
  {
    "id": 27,
    "category": "CLO 7.4 • Trace PrintBinary & Euclid GCD",
    "bloom": "Apply",
    "question": "Cho static void PrintBinary(int n) { if (n > 1) PrintBinary(n / 2); Console.Write(n % 2); }. Lời gọi PrintBinary(13); in ra kết quả gì?",
    "options": [
      "1011",
      "1101",
      "1110",
      "13"
    ],
    "correct": 1,
    "explanation": "Pha đi xuống: 13 -> 6 -> 3 -> 1. Lúc hồi quy LIFO in ngược phần dư từ đáy lên: 1 (1%2), 1 (3%2), 0 (6%2), 1 (13%2) => 1101."
  },
  {
    "id": 28,
    "category": "CLO 7.4 • Tháp Hà Nội",
    "bloom": "Remember",
    "question": "Số bước di chuyển tối thiểu để giải bài toán Tháp Hà Nội với n = 4 đĩa là bao nhiêu (công thức 2^n - 1)?",
    "options": [
      "7 bước",
      "8 bước",
      "15 bước",
      "31 bước"
    ],
    "correct": 2,
    "explanation": "Với n đĩa, số bước di chuyển tối thiểu là 2^n - 1. Khi n = 4: 2^4 - 1 = 16 - 1 = 15 bước."
  },
  {
    "id": 29,
    "category": "CLO 7.4 • Debug F11 & Call Stack",
    "bloom": "Apply",
    "question": "Trong Visual Studio 2022, khi đang dừng ở Breakpoint (F9) trước lời gọi hàm Đệ quy Factorial(5), tổ hợp phím/thao tác nào cho phép bước VÀO từng tầng gọi và xem các tầng đang xếp chồng?",
    "options": [
      "Nhấn F10 Step Over và mở cửa sổ Error List.",
      "Nhấn F11 (Step Into) liên tiếp và mở Debug -> Windows -> Call Stack (Ctrl+Alt+C).",
      "Nhấn Ctrl + F5 để chạy không debug.",
      "Xóa lệnh Console.WriteLine."
    ],
    "correct": 1,
    "explanation": "F11 (Step Into) giúp đi vào từng tầng hàm con và cửa sổ Call Stack (Ctrl+Alt+C) hiển thị từng Stack Frame từ Main() ở đáy lên đến lời gọi hiện tại ở đỉnh."
  },
  {
    "id": 30,
    "category": "CLO 7.2 & 7.3 • Mini-Lab SolveQuadratic",
    "bloom": "Analyze",
    "question": "Trong bài Mini-Lab Giải phương trình bậc 2 ax^2 + bx + c = 0 dùng out double x1, out double x2, nếu a = 1, b = 1, c = 1 (Delta < 0 vô nghiệm), hàm phải làm gì trước khi return 0?",
    "options": [
      "Không cần gán gì cho x1, x2 rồi return 0; luôn.",
      "Bắt buộc gán giá trị xác định (ví dụ x1 = x2 = double.NaN;) cho cả hai tham số out trước khi return 0; để tránh lỗi CS0177.",
      "Đổi out sang ref để khỏi gán.",
      "Gán a = 0 trước khi return."
    ],
    "correct": 1,
    "explanation": "Mọi nhánh thoát khỏi hàm (kể cả nhánh vô nghiệm hoặc a == 0) đều bắt buộc phải gán đủ giá trị cho tất cả biến out (x1, x2) để tránh CS0177."
  }
];

const QUIZ_BUOI_08 = [
  {
    "id": 1,
    "category": "CLO 8.1 • Thuật toán & 5 Đặc trưng",
    "bloom": "Remember",
    "question": "Theo giáo trình Deitel, thuật toán bắt buộc phải thỏa mãn đủ 5 đặc trưng nào sau đây?",
    "options": [
      "Tối ưu, Ngắn gọn, Có giao diện, Không tham số và Nhanh",
      "Đầu vào (Input), Đầu ra (Output), Tính xác định, Tính hữu hạn và Tính hiệu quả",
      "Đệ quy, Rẽ nhánh, Vòng lặp, Kiểu số thực và Mảng động",
      "Bản vẽ UML, Mã máy, Trình biên dịch, Con trỏ và Lưu trữ đĩa"
    ],
    "correct": 1,
    "explanation": "5 đặc trưng kinh điển của thuật toán là: Input, Output, Tính xác định (Definiteness - rõ ràng không mơ hồ), Tính hữu hạn (Finiteness - phải dừng sau hữu hạn bước) và Tính hiệu quả (Effectiveness)."
  },
  {
    "id": 2,
    "category": "CLO 8.1 • Ký hiệu Lưu đồ (Flowchart)",
    "bloom": "Understand",
    "question": "Trong chuẩn Lưu đồ thuật toán (ISO Flowchart), hình thoi (Diamond) được dùng để biểu diễn thao tác nào?",
    "options": [
      "Điểm Bắt đầu (Start) và Kết thúc (End) của chương trình",
      "Lệnh nhập dữ liệu từ bàn phím hoặc xuất kết quả ra màn hình",
      "Kiểm tra điều kiện rẽ nhánh với các luồng ra Đúng (True) / Sai (False)",
      "Phép gán giá trị và tính toán các biểu thức số học tuần tự"
    ],
    "correct": 2,
    "explanation": "Hình thoi (Decision/Diamond) biểu diễn điểm kiểm tra điều kiện Đúng/Sai; hình Oval là Start/End, hình bình hành là Nhập/Xuất, và hình chữ nhật là Xử lý/Tính toán."
  },
  {
    "id": 3,
    "category": "CLO 8.1 • Lỗi vẽ Lưu đồ CLO3",
    "bloom": "Analyze",
    "question": "Lỗi nào sau đây khiến bài vẽ Lưu đồ (Flowchart) trong đề thi CLO3 bị trừ nặng hoặc mất điểm luồng điều khiển?",
    "options": [
      "Đặt chữ BẮT ĐẦU bên trong hình bầu dục (Oval) ở trên cùng",
      "Gắn mũi tên rẽ ra khỏi hình thoi mà không ghi rõ nhãn Đúng / Sai và để nhánh bị cụt",
      "Dùng hình bình hành cho thao tác NHẬP số nguyên n từ người dùng",
      "Gom hai nhánh xử lý Đúng và Sai quy tụ về chung một hình Oval KẾT THÚC"
    ],
    "correct": 1,
    "explanation": "Mọi hình thoi kiểm tra điều kiện phải ghi rõ nhãn nhánh Đúng/Sai trên mũi tên thoát ra, và mọi nhánh xử lý bắt buộc đi tới điểm Kết thúc thay vì bỏ lửng."
  },
  {
    "id": 4,
    "category": "CLO 8.1 • UML Activity Diagram (Deitel)",
    "bloom": "Understand",
    "question": "Khi đối chiếu Flowchart truyền thống với UML Activity Diagram trong sách Deitel (Fig. 5.2–5.4), ký hiệu nào tương ứng với điểm Start?",
    "options": [
      "Chấm tròn đen đặc (Initial Node)",
      "Chấm tròn đen có vòng bao bên ngoài (Final Node)",
      "Hình chữ nhật bo góc (Action State)",
      "Hình thoi trắng kèm biểu thức bảo vệ trong ngoặc vuông [condition]"
    ],
    "correct": 0,
    "explanation": "Trong UML Activity Diagram của Deitel, Initial Node là chấm tròn đen đặc, Final Node là chấm đen có viền ngoài, Action State là hình chữ nhật bo góc và Decision/Merge là hình thoi trắng."
  },
  {
    "id": 5,
    "category": "CLO 8.1 • Mã giả (Pseudocode)",
    "bloom": "Understand",
    "question": "Phát biểu nào sau đây mô tả ĐÚNG nhất về bản chất và quy ước viết Mã giả (Pseudocode)?",
    "options": [
      "Phải viết đúng 100% cú pháp Console.WriteLine và dấu chấm phẩy của ngôn ngữ C#.",
      "Có thể biên dịch thẳng thành tập tin thực thi .exe bằng lệnh dotnet run.",
      "Là ngôn ngữ trung gian bán hình thức kết hợp tiếng Việt/Anh chuẩn hóa, tập trung hoàn toàn vào logic thuật toán.",
      "Chỉ được phép chứa các câu lệnh gán tuần tự, tuyệt đối không có rẽ nhánh hay lặp."
    ],
    "correct": 2,
    "explanation": "Mã giả độc lập với ngôn ngữ lập trình cụ thể, không cần khai báo kiểu phức tạp hay dấu ';' mà diễn đạt rõ cấu trúc BẮT ĐẦU, NHẬP, NẾU...THÌ, IN RA, KẾT THÚC."
  },
  {
    "id": 6,
    "category": "CLO 8.1 • Thuật toán Lính canh Max",
    "bloom": "Apply",
    "question": "Khi viết Mã giả tìm giá trị lớn nhất trong 3 số a, b, c bằng kỹ thuật biến lính canh (khởi tạo max <- a), cần tối thiểu bao nhiêu phép so sánh rời?",
    "options": [
      "2 phép so sánh: nếu b > max thì max <- b; nếu c > max thì max <- c",
      "6 phép so sánh lồng nhau đủ mọi hoán vị của a, b, c",
      "Chỉ 1 phép so sánh duy nhất a > b",
      "4 phép so sánh kèm vòng lặp while vô hạn"
    ],
    "correct": 0,
    "explanation": "Gán tạm max <- a, sau đó kiểm tra tuần tự độc lập 'NEU b > max THI max <- b' và 'NEU c > max THI max <- c' chỉ tốn đúng 2 phép so sánh và rất dễ mở rộng."
  },
  {
    "id": 7,
    "category": "CLO 8.1 • Định lý Bohm-Jacopini & Top-Down",
    "bloom": "Remember",
    "question": "Theo định lý cấu trúc Bohm–Jacopini (1966), MỌI thuật toán đều có thể biểu diễn bằng 3 cấu trúc điều khiển cơ bản nào?",
    "options": [
      "Con trỏ (Pointer), Hợp ngữ (Assembly) và Ngắt cứng (Interrupt)",
      "Lớp (Class), Giao diện (Interface) và Đa hình (Polymorphism)",
      "Goto nhảy cóc, Ngoại lệ (Exception) và Đa luồng (Thread)",
      "Tuần tự (Sequence), Rẽ nhánh (Selection) và Lặp (Iteration)"
    ],
    "correct": 3,
    "explanation": "Bất kỳ thuật toán có cấu trúc nào cũng được dựng nên từ 3 khối: Tuần tự (chạy từ trên xuống), Rẽ nhánh (if/switch) và Lặp (for/while/do-while), không cần goto."
  },
  {
    "id": 8,
    "category": "CLO 8.1 • Làm mịn từng bước (Stepwise Refinement)",
    "bloom": "Understand",
    "question": "Tư duy Top-Down, Stepwise Refinement trong Chương 5 sách Deitel có nghĩa là gì?",
    "options": [
      "Viết toàn bộ mã C# chi tiết nhất trong hàm Main() ngay từ phút đầu tiên.",
      "Xuất phát từ mô tả tổng quát nhất rồi chia nhỏ, cụ thể hóa từng bước cho tới khi ánh xạ trực tiếp sang code.",
      "Chỉ thiết kế phần giao diện Console trước rồi mới nghĩ ra đề bài sau.",
      "Dịch ngược mã nhị phân sang lưu đồ sau khi đã hoàn thành dự án."
    ],
    "correct": 1,
    "explanation": "Làm mịn từ trên xuống (Top-Down, Stepwise Refinement) giúp kiểm soát độ phức tạp bằng cách tách vấn đề lớn thành các bước nhỏ cụ thể dần."
  },
  {
    "id": 9,
    "category": "CLO 8.2 • Khối lệnh {} & Câu lệnh rỗng",
    "bloom": "Analyze",
    "question": "Đoạn code C# sau in ra màn hình kết quả gì khi chạy?\n```csharp\nint diem = 4;\nif (diem >= 5)\n    Console.WriteLine(\"Dau\");\n    Console.WriteLine(\"Chuc mung!\");\n```",
    "options": [
      "Không in gì cả vì biến diem = 4 nhỏ hơn 5",
      "Chỉ in mỗi chữ Dau rồi dừng lại",
      "Lỗi biên dịch CS1002 vì lệnh if thiếu ngoặc nhọn {}",
      "In ra đúng 1 dòng: Chuc mung!"
    ],
    "correct": 3,
    "explanation": "Không có {}, lệnh if (diem >= 5) chỉ bọc dòng liền kề đầu tiên (in Dau bị bỏ qua). Dòng 'Chuc mung!' dù thụt lề nhưng đứng ngoài if nên LUÔN chạy!"
  },
  {
    "id": 10,
    "category": "CLO 8.2 • Kiểu bool trong C#",
    "bloom": "Remember",
    "question": "Điều gì xảy ra nếu viết câu lệnh `int x = 1; if (x) Console.WriteLine(\"OK\");` trong C# (.NET 8)?",
    "options": [
      "Trình biên dịch báo lỗi kiểu (CS0029) vì biểu thức điều kiện trong if của C# bắt buộc phải là kiểu bool.",
      "Chương trình tự động ép số 1 thành true và in ra OK giống như ngôn ngữ C.",
      "Chương trình chỉ cảnh báo nhẹ ở lúc chạy RuntimeWarning rồi tiếp tục in OK.",
      "Biến x tự đổi sang giá trị null."
    ],
    "correct": 0,
    "explanation": "Khác với C/C++, C# chặt chẽ về kiểu dữ liệu: biểu thức bên trong if(...) bắt buộc phải trả về true/false (bool), không chấp nhận kiểu int."
  },
  {
    "id": 11,
    "category": "CLO 8.2 • Cơ chế Đoản mạch (Short-Circuit)",
    "bloom": "Analyze",
    "question": "Tại sao viết `if (b != 0 && a / b >= 2)` an toàn hơn hẳn `if (a / b >= 2 && b != 0)` khi b = 0?",
    "options": [
      "Vì toán tử && luôn đánh giá vế bên phải trước vế bên trái.",
      "Vì khi b == 0, điều kiện b != 0 là false nên cơ chế Short-Circuit của && bỏ qua ngay vế a / b, tránh lỗi DivideByZeroException.",
      "Vì phép chia hai số nguyên trong C# luôn trả về 0 khi chia cho 0.",
      "Vì toán tử && tự động đổi mẫu số 0 thành 1 để tránh crash."
    ],
    "correct": 1,
    "explanation": "Toán tử && thực hiện đánh giá ngắn mạch (Short-Circuit) từ trái sang phải: vế trái false thì vế phải KHÔNG được thực thi."
  },
  {
    "id": 12,
    "category": "CLO 8.2 • Phép phủ định & De Morgan",
    "bloom": "Apply",
    "question": "Điều kiện kiểm tra điểm x NẰM NGOÀI đoạn hợp lệ [0..10] nào sau đây viết ĐÚNG chuẩn logic C#?",
    "options": [
      "`x < 0 && x > 10`",
      "`!(0 <= x <= 10)`",
      "`x < 0 || x > 10`",
      "`x >= 0 || x <= 10`"
    ],
    "correct": 2,
    "explanation": "Một số nằm ngoài đoạn [0..10] khi nó nhỏ hơn 0 HOẶC lớn hơn 10 (`x < 0 || x > 10`). Không tồn tại số nào đồng thời vừa < 0 vừa > 10 (`&&`), còn `0 <= x <= 10` sai cú pháp C#."
  },
  {
    "id": 13,
    "category": "CLO 8.3 • Rẽ nhánh bậc thang if...else if",
    "bloom": "Apply",
    "question": "Đoạn code phân loại điểm sau cho kết quả gì khi `diem = 9.2`?\n```csharp\nif (diem >= 5.0) Console.Write(\"TB\");\nelse if (diem >= 8.5) Console.Write(\"Gioi\");\nelse Console.Write(\"Yeu\");\n```",
    "options": [
      "In ra Gioi",
      "In ra cả TB và Gioi liên tiếp nhau",
      "In ra Yeu",
      "In ra TB do nhánh đầu tiên diem >= 5.0 đã thỏa và nuốt mất các nhánh sau"
    ],
    "correct": 3,
    "explanation": "Với bậc thang if...else if từ cao xuống thấp, nhánh ngưỡng lớn (diem >= 8.5) phải đặt trên cùng; nếu đặt >= 5.0 lên đầu thì mọi điểm >= 8.5 đều dừng ngay ở nhánh TB!"
  },
  {
    "id": 14,
    "category": "CLO 8.3 • Lỗi dấu chấm phẩy sau if",
    "bloom": "Analyze",
    "question": "Quan sát đoạn code:\n```csharp\nint pin = 1234, input = 9999;\nif (input == pin);\n{\n    Console.WriteLine(\"MO KET!\");\n}\n```\nKết quả khi chạy là gì?",
    "options": [
      "Lỗi cú pháp tại dấu ngoặc nhọn mở { nên không biên dịch được.",
      "Vẫn in ra MO KET! dù input khác hoàn toàn pin, vì dấu ; biến thân if thành câu lệnh rỗng.",
      "Không in gì cả vì 9999 != 1234.",
      "Chương trình yêu cầu nhập lại pin."
    ],
    "correct": 1,
    "explanation": "Dấu chấm phẩy ';' ngay sau if (input == pin) chính là một Empty Statement. Khối { Console.WriteLine(\"MO KET!\"); } phía dưới trở thành khối lệnh độc lập luôn thực thi!"
  },
  {
    "id": 15,
    "category": "CLO 8.3 • Bẫy Dangling-Else (Deitel 5.6.2)",
    "bloom": "Analyze",
    "question": "Với x = 3, y = 10, đoạn code không dùng ngoặc nhọn sau xuất ra kết quả gì?\n```csharp\nif (x > 5)\n    if (y > 5)\n        Console.WriteLine(\"A\");\nelse\n    Console.WriteLine(\"B\");\n```",
    "options": [
      "Không in gì ra màn hình vì else được trình biên dịch ghép với if (y > 5) gần nhất.",
      "In ra B vì else được viết thụt lề thẳng hàng với if (x > 5).",
      "In ra cả A và B cùng lúc.",
      "Báo lỗi biên dịch CS0165."
    ],
    "correct": 0,
    "explanation": "Theo quy tắc Dangling-Else, trình biên dịch C# luôn ghép else với câu lệnh if gần nhất chưa có else (`if (y > 5)`). Khi x = 3, `x > 5` là false nên toàn bộ cụm trong (kể cả else) đều bị bỏ qua!"
  },
  {
    "id": 16,
    "category": "CLO 8.3 • Làm phẳng bằng Guard Clauses",
    "bloom": "Understand",
    "question": "Ưu điểm chính của kỹ thuật Guard Clauses (Return sớm khi gặp dữ liệu không hợp lệ) so với Nested if sâu nhiều cấp là gì?",
    "options": [
      "Cho phép bỏ qua toàn bộ việc kiểm tra dữ liệu đầu vào.",
      "Bắt buộc dùng câu lệnh goto để nhảy thẳng ra cuối hàm.",
      "Loại bỏ 'tháp nghiêng Hadouken', giữ phần logic chính ở mức lồng nông (độ sâu = 1) và dễ đọc từ trên xuống.",
      "Giúp tăng tốc độ CPU gấp 100 lần nhờ bỏ qua câu lệnh if."
    ],
    "correct": 2,
    "explanation": "Guard Clause xử lý và thoát sớm các ca lỗi ngay đầu hàm bằng return, nhờ đó logic nghiệp vụ chính không bị thụt lề lồng nhau quá sâu."
  },
  {
    "id": 17,
    "category": "CLO 8.3 • Nhầm phép gán = trên biến bool",
    "bloom": "Analyze",
    "question": "Lệnh `bool isAdmin = false; if (isAdmin = true) Console.Write(\"Admin\");` gây ra hậu quả gì?",
    "options": [
      "Báo lỗi biên dịch đỏ nên hoàn toàn vô hại.",
      "Không in gì vì isAdmin ban đầu là false.",
      "Làm chương trình lặp vô hạn.",
      "Không báo lỗi biên dịch mà gán trực tiếp true cho isAdmin và LUÔN in ra Admin!"
    ],
    "correct": 3,
    "explanation": "Với int thì `if (x = 5)` bị lỗi biên dịch CS0029, nhưng với biến bool thì phép gán `isAdmin = true` có giá trị trả về là true (kiểu bool) nên biên dịch lọt qua và tạo lỗ hổng nghiêm trọng! Hãy viết `if (isAdmin)` thay vì `== true`."
  },
  {
    "id": 18,
    "category": "CLO 8.3 • Toán tử 3 ngôi (?:)",
    "bloom": "Apply",
    "question": "Biểu thức nào dùng toán tử 3 ngôi ?: hợp lệ để gán `grade` là \"Passed\" nếu `score >= 60`, ngược lại là \"Failed\"?",
    "options": [
      "`string grade = score >= 60 ? \"Passed\" : \"Failed\";`",
      "`string grade = score >= 60 : \"Passed\" ? \"Failed\";`",
      "`score >= 60 ? string grade = \"Passed\" : string grade = \"Failed\";`",
      "`string grade = if (score >= 60) \"Passed\" else \"Failed\";`"
    ],
    "correct": 0,
    "explanation": "Cú pháp toán tử 3 ngôi trong C# là `condition ? valueIfTrue : valueIfFalse;` và hai biểu thức nhánh phải tương thích kiểu để trả về một giá trị gán cho biến."
  },
  {
    "id": 19,
    "category": "CLO 8.3 • Tinh gọn biểu thức bool",
    "bloom": "Apply",
    "question": "Đoạn code `if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) return true; else return false;` có thể rút gọn sạch đẹp nhất thành dòng nào?",
    "options": [
      "`return year % 4 == 0;`",
      "`return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);`",
      "`return true && false;`",
      "`return year % 100 != 0 ? true : true;`"
    ],
    "correct": 1,
    "explanation": "Biểu thức điều kiện đã mang sẵn giá trị bool true/false nên hàm chỉ cần `return (điềuKiện);` trực tiếp, bỏ hẳn khối if/else dư thừa."
  },
  {
    "id": 20,
    "category": "CLO 8.2 • Số thực IEEE-754 & EPSILON",
    "bloom": "Analyze",
    "question": "Vì sao trong C#, biểu thức `(0.1 + 0.2) == 0.3` (trên kiểu `double`) thường đánh giá là `false` và ta nên xử lý ra sao?",
    "options": [
      "Vì C# không hỗ trợ phép cộng hai số thực âm.",
      "Do lỗi tràn Stack khi tính 0.1 + 0.2.",
      "Do sai số biểu diễn nhị phân dấu phẩy động IEEE-754; phải kiểm tra `Math.Abs(sum - 0.3) < 1e-9` hoặc dùng `decimal`.",
      "Phải ép 0.1 và 0.2 về kiểu int trước khi cộng."
    ],
    "correct": 2,
    "explanation": "0.1 và 0.2 không biểu diễn chính xác tuyệt đối trong hệ nhị phân base-2 nên 0.1 + 0.2 = 0.30000000000000004. Dùng sai số EPSILON (`Math.Abs(a - b) < 1e-9`) hoặc `decimal` cho tính toán tài chính."
  },
  {
    "id": 21,
    "category": "CLO 8.4 • Thuế TNCN Lũy tiến (Case Study 1)",
    "bloom": "Apply",
    "question": "Với biểu thuế lũy tiến từng phần: Bậc 1 (0–10tr: 5%), Bậc 2 (10–18tr: 10%), Bậc 3 (18–32tr: 15%). Thu nhập `income = 25_000_000m` chịu tổng số thuế là bao nhiêu?",
    "options": [
      "3.750.000 đ (tính bằng 25tr × 15%)",
      "2.500.000 đ (tính bằng 25tr × 10%)",
      "1.250.000 đ (tính bằng 25tr × 5%)",
      "2.350.000 đ (10tr×5% + 8tr×10% + 7tr×15% = 500k + 800k + 1.050k)"
    ],
    "correct": 3,
    "explanation": "Thuế lũy tiến từng phần chia thu nhập theo từng nấc bậc: 10tr đầu × 5% = 0.5tr, 8tr tiếp (10–18tr) × 10% = 0.8tr, 7tr vượt trên 18tr × 15% = 1.05tr -> Tổng 2.350.000 đ."
  },
  {
    "id": 22,
    "category": "CLO 8.4 • Kiểu decimal cho tiền tệ",
    "bloom": "Remember",
    "question": "Khi viết công thức tính thuế hoặc lương thưởng bằng tiền Việt Nam Đồng (VNĐ) trong C#, kiểu dữ liệu và hậu tố literal nào được khuyến nghị sử dụng?",
    "options": [
      "Kiểu `decimal` với hậu tố `m` (ví dụ `10_000_000m * 0.05m`)",
      "Kiểu `float` với hậu tố `f` vì tiết kiệm RAM",
      "Kiểu `byte` để giới hạn số âm",
      "Kiểu `char` chứa mã tiền tệ"
    ],
    "correct": 0,
    "explanation": "Kiểu `decimal` (128-bit thập phân) loại bỏ hoàn toàn sai số làm tròn nhị phân của float/double trong các bài toán tiền tệ, tài chính và thuế."
  },
  {
    "id": 23,
    "category": "CLO 8.4 • Phân loại Tam giác (Thứ tự điều kiện)",
    "bloom": "Analyze",
    "question": "Cho 3 cạnh a = 5.0, b = 5.0, c = 5.0 đã thỏa bất đẳng thức tam giác. Vì sao hàm `ClassifyTriangle` BẮT BUỘC kiểm tra Tam giác đều TRƯỚC Tam giác cân?",
    "options": [
      "Vì Tam giác cân luôn có cạnh huyền dài nhất.",
      "Vì một tam giác đều có 3 cạnh bằng nhau nên cũng thỏa điều kiện 2 cạnh bằng nhau của tam giác cân; đặt Cân trước sẽ phân loại nhầm (5, 5, 5) thành Cân.",
      "Vì kiểm tra Tam giác đều chạy ít phép tính hơn.",
      "Vì C# không cho kiểm tra nhiều hơn 2 điều kiện trong một câu lệnh if."
    ],
    "correct": 1,
    "explanation": "Thứ tự phân cấp từ điều kiện đặc biệt (chặt) đến tổng quát: Không hợp lệ -> Đều -> Vuông cân -> Cân hoặc Vuông -> Thường."
  },
  {
    "id": 24,
    "category": "CLO 8.4 • Kiểm thử Biên (Boundary Testing)",
    "bloom": "Apply",
    "question": "Để kiểm thử hàm tính thuế hoặc tính giá bậc thang có mốc ranh giới tại `10_000_000`, bộ giá trị biên nào dưới đây đầy đủ nhất?",
    "options": [
      "Chỉ cần thử 1 giá trị duy nhất là 5_000_000",
      "Chỉ cần thử 2 giá trị là 1_000_000 và 50_000_000",
      "Thử bộ ba sát biên: 9_999_999 (ngay dưới biên), 10_000_000 (đúng biên) và 10_000_001 (ngay trên biên) cùng biên âm (-1)",
      "Thử ngẫu nhiên chuỗi chữ cái thay vì con số"
    ],
    "correct": 2,
    "explanation": "Bug hay ẩn nấp nhất tại chính ranh giới `<` với `<=`. Kiểm thử 3 điểm sát mốc ranh giới (biên - 1, đúng biên, biên + 1) giúp bắt trọn lỗi Off-by-One."
  },
  {
    "id": 25,
    "category": "CLO 8.4 • Công thức Năm nhuận (IsLeapYear)",
    "bloom": "Apply",
    "question": "Theo dương lịch Gregorian, đánh giá bộ ba năm `(1900, 2000, 2024)` trong hàm `IsLeapYear(int year)`: năm nào LÀ năm nhuận?",
    "options": [
      "Cả 3 năm 1900, 2000 và 2024 đều là năm nhuận vì đều chia hết cho 4.",
      "Chỉ có năm 1900 là năm nhuận.",
      "Cả 3 năm đều không nhuận.",
      "2000 và 2024 là năm nhuận; còn 1900 KHÔNG phải năm nhuận vì chia hết cho 100 nhưng không chia hết cho 400."
    ],
    "correct": 3,
    "explanation": "Quy tắc năm nhuận: `(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)`. Năm 1900 chia hết cho 100 mà không chia hết cho 400 nên tháng 2 năm 1900 chỉ có 28 ngày."
  },
  {
    "id": 26,
    "category": "CLO 8.4 • Mini-Lab IsValidDate",
    "bloom": "Apply",
    "question": "Trong Mini-Lab `IsValidDate(day, month, year)`, kết quả trả về cho ngày `31/04/2026` và `29/02/2023` lần lượt là gì?",
    "options": [
      "`false` và `false` (vì tháng 4 tối đa 30 ngày, còn năm 2023 không nhuận nên tháng 2 tối đa 28 ngày)",
      "`true` và `false`",
      "`false` và `true`",
      "`true` và `true`"
    ],
    "correct": 0,
    "explanation": "Tháng 4, 6, 9, 11 chỉ có 30 ngày nên ngày 31/04 không hợp lệ; năm 2023 không chia hết cho 4 nên tháng 2 chỉ có 28 ngày -> cả hai đều false."
  },
  {
    "id": 27,
    "category": "CLO 8.3 • Kiểm soát Đầu vào An toàn (TryParse)",
    "bloom": "Apply",
    "question": "Trong C#, kết hợp nào đúng chuẩn Guard Clause để đọc một số nguyên dương `year >= 1` từ người dùng mà không bị crash khi nhập chữ \"abc\"?",
    "options": [
      "`int year = int.Parse(Console.ReadLine());`",
      "`if (!int.TryParse(Console.ReadLine(), out int year) || year < 1) { Console.WriteLine(\"Loi\"); return; }`",
      "`if (int.TryParse(Console.ReadLine(), out int year) && year < 1) return;`",
      "`int year = Convert.ToInt32(Console.ReadLine());`"
    ],
    "correct": 1,
    "explanation": "`!int.TryParse(..., out int year) || year < 1` tận dụng Short-Circuit của `||`: nếu parse thất bại thì vế trái true và dừng ngay báo lỗi, không bao giờ gây FormatException."
  },
  {
    "id": 28,
    "category": "CLO 8.1 • Phân biệt Flowchart vs Pseudocode",
    "bloom": "Understand",
    "question": "Trong thực tế phát triển phần mềm và làm bài thi, khi nào nên ưu tiên chọn viết Mã giả (Pseudocode) thay vì vẽ Lưu đồ (Flowchart)?",
    "options": [
      "Khi cần vẽ biểu đồ cho học sinh tiểu học làm quen hình khối.",
      "Khi bài toán chỉ gồm 1 phép cộng hai số nguyên.",
      "Khi thuật toán dài, nhiều bước lồng nhau cần chỉnh sửa nhanh bằng bàn phím và dễ ánh xạ thẳng sang code C#.",
      "Khi chương trình không có dữ liệu đầu vào."
    ],
    "correct": 2,
    "explanation": "Flowchart trực quan với bài toán ngắn (nhưng vẽ cồng kềnh khi thuật toán dài); Pseudocode gõ bằng text nhanh, dễ sửa và dễ bước từng dòng sang hàm C#."
  },
  {
    "id": 29,
    "category": "CLO 8.4 • Tam giác Vuông Cân Số Thực",
    "bloom": "Analyze",
    "question": "Cho 3 cạnh `a = 1.0, b = 1.0, c = Math.Sqrt(2)`. Cách kiểm tra vuông `a*a + b*b == c*c` thất bại vì `Math.Sqrt(2) * Math.Sqrt(2)` bằng 2.0000000000000004. Cách viết nào nhận đúng tam giác vuông cân?",
    "options": [
      "Ép kiểu cả 3 cạnh về `int` trước khi kiểm tra",
      "Dùng toán tử `===` của JavaScript",
      "Không bao giờ cho phép nhập `Math.Sqrt(2)`",
      "Kiểm tra `Math.Abs(a*a + b*b - c*c) < 1e-6 || ...` (với 3 hoán vị cạnh) kết hợp `AlmostEqual(a, b)`"
    ],
    "correct": 3,
    "explanation": "So sánh bình phương cạnh trên số thực `double` phải dùng ngưỡng dung sai `EPSILON = 1e-6` qua `Math.Abs(...) < EPSILON` và xét đủ 3 hoán vị cạnh."
  },
  {
    "id": 30,
    "category": "CLO 8.2 • Chuẩn bị cho Switch-Case (Buổi 09)",
    "bloom": "Remember",
    "question": "Trong trường hợp nào chuỗi `if...else if...else` nên giữ nguyên chứ KHÔNG thay thế bằng `switch...case` ở Buổi 09?",
    "options": [
      "Khi điều kiện kiểm tra là miền giá trị liên tục / số thực có ngưỡng như `gpa >= 8.5` hoặc biểu thức nhiều biến `income > 18_000_000m && dependents > 0`.",
      "Khi chỉ kiểm tra một biến nguyên `choice` nhận giá trị rời rạc 1, 2, 3, 4.",
      "Khi kiểm tra ký tự `op` nhận '+', '-', '*', '/'.",
      "Khi kiểm tra giá trị cố định của một `enum`."
    ],
    "correct": 0,
    "explanation": "Rẽ nhánh `if...else if` tỏa sáng nhất với điều kiện khoảng giá trị liên tục, số thực và biểu thức logic kết hợp nhiều biến; ngược lại nhánh rời rạc cố định sẽ chuyển sang `switch` ở Buổi 09."
  }
];

const QUIZ_BUOI_09 = [
  {
    "id": 1,
    "category": "CLO 9.1 • Mục đích Cấu trúc Switch",
    "bloom": "Remember",
    "question": "Khi nào cấu trúc rẽ nhánh `switch...case` phát huy ưu thế vượt trội so với chuỗi `if...else if`?",
    "options": [
      "Khi đối chiếu một biểu thức đầu vào với tập các giá trị hằng rời rạc cố định (như Menu 1..10, mã tháng 1..12)",
      "Khi cần kiểm tra các khoảng số thực liên tục như điểm GPA trong [8.0..10.0]",
      "Khi biểu thức điều kiện kết hợp đồng thời 3 biến khác nhau bằng `&&` và `||`",
      "Khi so sánh xấp xỉ hai số thực `double` với sai số `EPSILON`"
    ],
    "correct": 0,
    "explanation": "`switch` chuyên dùng để đối chiếu 1 biểu thức với nhiều nhãn hằng rời rạc cố định, giúp code mạch lạc như bảng tra cứu thay vì lặp lại `else if (x == ...)`."
  },
  {
    "id": 2,
    "category": "CLO 9.1 • Giải phẫu Cú pháp Switch",
    "bloom": "Remember",
    "question": "Trong câu lệnh `switch (selectorExpression)` của C#, biểu thức selector được tính toán bao nhiêu lần?",
    "options": [
      "Tính lại trước mỗi nhãn `case`",
      "Tính đúng 1 lần duy nhất ở đầu khối `switch` rồi đem so khớp tuần tự/bảng nhảy với các nhãn `case`",
      "Chỉ tính khi rơi vào nhánh `default`",
      "Tính 2 lần: trước `switch` và sau `break`"
    ],
    "correct": 1,
    "explanation": "Biểu thức điều khiển trong `switch (expr)` được đánh giá đúng một lần ngay khi đi vào khối `switch`, sau đó kết quả được so khớp với từng nhãn `case`."
  },
  {
    "id": 3,
    "category": "CLO 9.1 • Sơ đồ UML (Deitel Fig. 6.10)",
    "bloom": "Understand",
    "question": "Theo sơ đồ UML Activity Diagram (Fig. 6.10 trong giáo trình Deitel), quy ước nào đúng cho cấu trúc `switch` và `Flowchart` tương đương?",
    "options": [
      "Mỗi nhánh `case` có điểm kết thúc riêng rẽ nằm rải rác không quy tụ lại",
      "Flowchart ISO có sẵn ký hiệu hình lục giác chuyên biệt cho riêng câu lệnh `switch`",
      "Mỗi luồng điều khiển tuân theo nguyên lý Single-Entry / Single-Exit: rẽ theo từng nhãn và quy tụ về đúng một điểm kết thúc",
      "Nhánh `default` bắt buộc đặt ở trên cùng trước `case 1:`"
    ],
    "correct": 2,
    "explanation": "Cả UML Activity Fig. 6.10 và Flowchart chuẩn đều tuân thủ Single-Entry / Single-Exit; khi vẽ Flowchart trên giấy thi CLO3, ta mô phỏng `switch` bằng chuỗi hình thoi kiểm tra có nhãn Đúng/Sai rồi hợp nhất về 1 Oval Kết thúc."
  },
  {
    "id": 4,
    "category": "CLO 9.1 • Kiểu dữ liệu & Bẫy Số Thực",
    "bloom": "Analyze",
    "question": "Vì sao không nên dùng biểu thức kiểu `double` (ví dụ `0.1 + 0.2`) làm giá trị đối chiếu trong `switch` cổ điển?",
    "options": [
      "C# không hỗ trợ phép cộng trên kiểu `double`",
      "Sai số dấu phẩy động IEEE-754 làm `0.1 + 0.2` khác `0.3` khiến phép khớp bằng bị trượt vào `default`",
      "Kiểu `double` không thể viết trong phương thức `static`",
      "Kiểu `double` luôn bị ép thành số nguyên `int` bên trong `switch`"
    ],
    "correct": 1,
    "explanation": "Trong chuẩn IEEE-754 nhị phân, `0.1 + 0.2` bằng `0.30000000000000004`, không khớp chính xác `0.3`. Nhãn hằng cổ điển ưu tiên `int`, `char`, `string`, `enum`."
  },
  {
    "id": 5,
    "category": "CLO 9.1 • Lỗi Biên dịch CS0150",
    "bloom": "Understand",
    "question": "Đoạn mã: `int limit = 10; switch (score) { case limit: Console.Write(\"OK\"); break; }` báo lỗi biên dịch CS0150 với lý do nào?",
    "options": [
      "Biến `score` chưa được gán bằng chuỗi",
      "Thiếu dấu ngoặc nhọn `{}` bao quanh lệnh `Console.Write`",
      "Nhãn sau `case` bắt buộc phải là hằng số lúc biên dịch (`literal` hoặc `const`), không được dùng biến thường `limit`",
      "Nhánh `case limit:` chưa có câu lệnh `return`"
    ],
    "correct": 2,
    "explanation": "Lỗi CS0150 ('A constant value is expected'): giá trị sau `case` phải xác định tĩnh ngay tại compile-time; chỉ cần đổi thành `const int LIMIT = 10;` là hợp lệ."
  },
  {
    "id": 6,
    "category": "CLO 9.1 • Lỗi Biên dịch CS0152",
    "bloom": "Analyze",
    "question": "Phát hiện lỗi biên dịch trong đoạn mã: `switch (n) { case 5: a = 1; break; case 2 + 3: a = 2; break; }`?",
    "options": [
      "CS0163: Thiếu `default` ở cuối khối",
      "CS0152: Trùng nhãn `case` vì biểu thức hằng `2 + 3` cũng có giá trị bằng `5`",
      "CS0150: Không được viết dấu cộng trong `switch`",
      "Không có lỗi vì `2 + 3` viết khác `5`"
    ],
    "correct": 1,
    "explanation": "Compiler tính `2 + 3` thành `5` ngay lúc biên dịch nên hai nhánh trùng giá trị `5` -> báo lỗi CS0152 ('The switch statement contains multiple cases with the label value 5')."
  },
  {
    "id": 7,
    "category": "CLO 9.1 • Luật Sắt CS0163",
    "bloom": "Remember",
    "question": "Quy tắc 'No Implicit Fall-Through' (Lỗi CS0163) trong C# quy định điều gì?",
    "options": [
      "Một nhánh `case` đã chứa ít nhất 1 câu lệnh thực thi thì BẮT BUỘC phải kết thúc bằng `break;`, `return`, `throw` hoặc `goto case`",
      "Không được viết quá 5 nhánh `case` trong một lệnh `switch`",
      "Mọi nhánh `case` đều phải có lệnh `Console.WriteLine` bên trong",
      "Bắt buộc cho phép chạy rơi tự do từ `case 1` sang `case 2` giống C/C++"
    ],
    "correct": 0,
    "explanation": "Khác với C/C++, C# cấm tuyệt đối hành vi rơi xuyên ngầm qua một nhánh `case` đã có câu lệnh để ngăn bug vô tình quên `break;`."
  },
  {
    "id": 8,
    "category": "CLO 9.1 • Case Stacking Hợp lệ vs CS0163",
    "bloom": "Analyze",
    "question": "Xét đoạn mã: `switch (m) { case 4: case 6: Console.Write(\"30 ngay\"); break; }`. Điều nào sau đây ĐÚNG?",
    "options": [
      "Lỗi CS0163 vì `case 4:` thiếu `break;`",
      "Hoàn toàn hợp lệ (Case Stacking) vì `case 4:` rỗng, không chứa câu lệnh nào xen giữa nó và `case 6:`",
      "Chỉ in \"30 ngay\" khi `m == 6`, còn `m == 4` không in gì",
      "Lỗi CS0152 vì viết 2 nhãn liên tiếp"
    ],
    "correct": 1,
    "explanation": "Case Stacking cho phép xếp chồng nhiều nhãn rỗng liên tiếp để dùng chung 1 thân xử lý. Chỉ khi đặt lệnh giữa `case 4:` và `case 6:` mới bị lỗi CS0163."
  },
  {
    "id": 9,
    "category": "CLO 9.1 • Vai trò Nhánh default",
    "bloom": "Understand",
    "question": "Theo Deitel Good Programming Practice 6.1, điều gì ĐÚNG khi viết nhánh `default:` trong C#?",
    "options": [
      "Nhánh `default:` đặt ở cuối khối không cần câu lệnh `break;` hay `return;`",
      "Luôn đặt `default:` ở cuối khối để xử lý phòng thủ các giá trị sai/ngoại lệ, VÀ nhánh `default:` vẫn bắt buộc kết thúc bằng `break;` hoặc `return;`",
      "Nhánh `default:` chỉ chạy một lần ngay cả khi có `case` khác đã khớp",
      "C# tự động sinh nhánh `default:` in thông báo lỗi khi thiếu"
    ],
    "correct": 1,
    "explanation": "Ngay cả nhánh cuối cùng (`default:` hay `case` cuối) có câu lệnh trong C# vẫn bắt buộc khép bằng `break;` / `return;` để tránh CS0163."
  },
  {
    "id": 10,
    "category": "CLO 9.1 • break vs return vs goto case",
    "bloom": "Understand",
    "question": "Sự khác biệt chính giữa dùng `break;` và `return;` bên trong một nhánh `case` của phương thức là gì?",
    "options": [
      "`break;` chỉ thoát khỏi khối `switch` để tiếp tục chạy code sau dấu `}` của `switch`; còn `return;` thoát hẳn khỏi cả phương thức hiện tại",
      "`return;` chỉ dùng được khi switch kiểu `int`, còn `break;` dùng cho `string`",
      "`break;` làm sập chương trình ngay lập tức giống `Environment.Exit`",
      "Hai từ khóa hoàn toàn giống nhau trong mọi hàm"
    ],
    "correct": 0,
    "explanation": "Nếu sau khối `switch` vẫn còn lệnh in chung (vd `Console.WriteLine(rank);`), ta dùng `break;`. Ngược lại, trong hàm helper tính toán, `return value;` giúp code gọn hơn nhiều."
  },
  {
    "id": 11,
    "category": "CLO 9.1 • Mẹo Chia Nguyên score / 10 (Deitel Fig. 6.9)",
    "bloom": "Apply",
    "question": "Khi dùng kỹ thuật `switch (score / 10)` trong bài toán xếp loại `score` thuộc `[0..100]`, vì sao BẮT BUỘC phải đặt Guard Clause `if (score < 0 || score > 100)` trước `switch`?",
    "options": [
      "Vì phép chia cho `10` trong C# không chạy được với số âm",
      "Nếu không rào, `score = 105` sẽ cho `105 / 10 == 10` và rơi nhầm vào `case 10:` (điểm A); còn `-5 / 10 == 0` rơi nhầm vào điểm F",
      "Để trình biên dịch không báo lỗi CS0163",
      "Vì biến `score` kiểu `int` tự động đổi thành `double` khi chia `10`"
    ],
    "correct": 1,
    "explanation": "Chia nguyên chỉ thu hẹp miền `0..100` về `0..10`; mọi giá trị nằm ngoài biên hợp lệ như `105` hoặc `-5` phải bị chặn bằng Guard Clause trước khi chia."
  },
  {
    "id": 12,
    "category": "CLO 9.1 • Lỗi Biên dịch CS0128 (Phạm vi khối Switch)",
    "bloom": "Analyze",
    "question": "Tại sao viết `case 1: int fee = 10; break; case 2: int fee = 20; break;` trong cùng một `switch` lại báo lỗi CS0128?",
    "options": [
      "Biến `fee` chưa gán kiểu `decimal`",
      "Tất cả các nhánh `case` trong cùng một `switch` dùng chung một phạm vi khối `{ }`, nên khai báo trùng tên `fee` gây xung đột biến cục bộ",
      "Cấm khai báo biến kiểu `int` bên trong `switch`",
      "Số `10` và `20` không phải hằng `const`"
    ],
    "correct": 1,
    "explanation": "Các `case` nằm chung trong 1 cặp `{ }` của `switch`. Khắc phục lỗi CS0128 bằng cách khai báo `int fee;` phía trên `switch` hoặc bọc mỗi `case` trong cặp `{ ... }` riêng."
  },
  {
    "id": 13,
    "category": "CLO 9.1 • Kiểm chứng Output",
    "bloom": "Apply",
    "question": "Đoạn mã sau in ra gì? `int x = 1; switch (x) { case 1: x += 2; goto case 3; case 2: x += 10; break; case 3: x *= 2; break; } Console.Write(x);`",
    "options": [
      "3",
      "6",
      "16",
      "Lỗi biên dịch CS0163"
    ],
    "correct": 1,
    "explanation": "`x = 1` khớp `case 1` -> `x = 1 + 2 = 3`, gặp lệnh `goto case 3;` hợp lệ nhảy thẳng sang `case 3` -> `x = 3 * 2 = 6` rồi gặp `break;` -> in `6`."
  },
  {
    "id": 14,
    "category": "CLO 9.2 • Switch trên Ký tự char",
    "bloom": "Apply",
    "question": "Trong máy tính 4 phép toán `switch (op)` với `char op`, cách viết nào đúng chuẩn để chuẩn hóa ký tự Size `'s'`, `'m'`, `'l'` hoặc bảo vệ chia cho `0`?",
    "options": [
      "Dùng nháy kép `case \"+\":` và không cần kiểm tra mẫu số",
      "Dùng nháy đơn `case '+':`, dùng `char.ToUpperInvariant(size)` trước `switch`, và kiểm tra `Math.Abs(b) < 1e-12` trong `case '/':`",
      "Đưa thẳng `double b == 0` vào nhãn `case b:`",
      "Dùng `op.Trim()` trên biến kiểu `char`"
    ],
    "correct": 1,
    "explanation": "Hằng `char` luôn đặt trong dấu nháy đơn `''`; chuẩn hóa chữ cái dùng `char.ToUpperInvariant(ch)` (kiểu `char` không có `.Trim()`); và phép chia cần Guard `Math.Abs(b) < 1e-12`."
  },
  {
    "id": 15,
    "category": "CLO 9.2 • Chuẩn hóa string & Chống Null",
    "bloom": "Apply",
    "question": "Điều gì xảy ra nếu người dùng nhập chuỗi có dấu cách thừa `\" ts01 \"` hoặc nhận giá trị `null` khi gọi trực tiếp `code.Trim().ToUpper()`?",
    "options": [
      "`switch (code)` vẫn khớp đúng `\"TS01\"` nhờ cơ chế tự chuẩn hóa của C#",
      "Nếu chuỗi là `\" ts01 \"` sẽ trượt vào `default`; còn nếu `code == null` sẽ văng ngoại lệ `NullReferenceException` ngay tại `.Trim()`",
      "C# tự bỏ qua khoảng trắng khi so sánh chuỗi trong `switch`",
      "Chuỗi tự động biến thành chữ hoa"
    ],
    "correct": 1,
    "explanation": "Công thức chuẩn phòng thủ luôn là `(raw ?? \"\").Trim().ToUpperInvariant()` để chống sập khi `null`, cắt khoảng trắng và đồng nhất chữ hoa."
  },
  {
    "id": 16,
    "category": "CLO 9.2 • Case Study AutoPolicy (Deitel Fig. 6.11)",
    "bloom": "Understand",
    "question": "Trong ví dụ `AutoPolicy` (Deitel Fig. 6.11) với hàm `IsNoFaultState(string state)`, điểm mạnh của `switch` trên `string` trong C# là gì?",
    "options": [
      "Có thể so khớp trực tiếp nhiều nhãn bang `case \"MA\": case \"NJ\": case \"NY\": case \"PA\":` gọn sạch, thậm chí khớp an toàn cả `case null:` hoặc `\"\"`",
      "Không cần chuẩn hóa chữ hoa/thường dù người dùng nhập `\"ny\"`",
      "Tự động kết nối cơ sở dữ liệu bản đồ các bang Mỹ",
      "Ép mọi tên bang thành kiểu `int` trước khi so sánh"
    ],
    "correct": 0,
    "explanation": "C# cho phép `switch` trực tiếp trên hằng `string` (và hỗ trợ cả `case null:` an toàn); khi kết hợp `.Trim().ToUpperInvariant()` sẽ xử lý mọi cách gõ thường/cách."
  },
  {
    "id": 17,
    "category": "CLO 9.2 • Kết hợp enum + switch",
    "bloom": "Understand",
    "question": "Lợi ích lớn nhất khi dùng `enum OrderStatus` làm biểu thức kiểm soát của `switch` thay cho các con số `0, 1, 2, 3` là gì?",
    "options": [
      "Giúp bỏ hẳn nhánh `default` ở mọi nơi",
      "Xóa bỏ Magic Numbers, tăng tính tự giải thích của code, an toàn kiểu ở lúc biên dịch và IDE có thể tự sinh đủ mọi nhánh `case`",
      "Giúp biến `enum` nhận được số thực thập phân",
      "Làm chương trình không cần hàm `Main()`"
    ],
    "correct": 1,
    "explanation": "`enum` giúp định danh tường minh các trạng thái hữu hạn như `OrderStatus.Shipped`, ngăn truyền nhầm số hay sai chính tả chuỗi."
  },
  {
    "id": 18,
    "category": "CLO 9.2 • Biểu thức switch Expression (C# 8+)",
    "bloom": "Understand",
    "question": "Trong biểu thức `switch Expression` (`string msg = status switch { ... };`), hai ký hiệu mới nào thay thế lần lượt cho `case value:` và `default:`?",
    "options": [
      "`->` và `else`",
      "`=>` và ký tự discard `_`",
      "`::` và `others`",
      "`==` và `null`"
    ],
    "correct": 1,
    "explanation": "`switch Expression` đặt biến trước từ khóa `switch`, dùng mũi tên `=>` cho từng nhánh ánh xạ (ngăn cách bằng dấu phẩy `,`) và dùng `_` thay thế `default`."
  },
  {
    "id": 19,
    "category": "CLO 9.2 • or Pattern & Relational Patterns (C# 9+)",
    "bloom": "Apply",
    "question": "Trong C# 9+ (.NET 8), biểu thức nào sau đây viết ĐÚNG cú pháp Relational Pattern + `or` Pattern để xếp loại điểm `double gpa`?",
    "options": [
      "`gpa switch { < 0.0 || > 10.0 => \"Loi\", >= 9.0 => \"A+\", _ => \"Dat\" }`",
      "`gpa switch { < 0.0 or > 10.0 => \"Loi\", >= 9.0 => \"A+\", >= 8.0 => \"A\", _ => \"Con lai\" }`",
      "`gpa switch { >= 5.0 => \"TB\", >= 9.0 => \"A+\", _ => \"Yeu\" }`",
      "`switch (gpa) { case 9.0..10.0: return \"A+\"; }`"
    ],
    "correct": 1,
    "explanation": "Trong Pattern Matching C# 9+, kết hợp điều kiện dùng từ khóa chữ `or` / `and` (không dùng `||` / `&&`), và thứ tự Relational Pattern phải đặt nhánh hẹp/cao `>= 9.0` trước `>= 8.0` để tránh lỗi compiler chặn mẫu bị che khuất!"
  },
  {
    "id": 20,
    "category": "CLO 9.2 • Case Guard (when) & Thứ tự Pattern",
    "bloom": "Analyze",
    "question": "Cho `switch` dùng từ khóa `when`: nếu đặt `case \"VIP\":` TRƯỚC `case \"VIP\" when bill >= 1_000_000m:`, chuyện gì sẽ xảy ra?",
    "options": [
      "Chương trình tự ưu tiên nhánh có `when` trước dù viết ở dưới",
      "Trình biên dịch C# báo lỗi (CS8120 / Unreachable pattern) vì nhãn `\"VIP\"` chung phía trên đã nuốt trọn mọi đơn VIP khiến nhánh `when` không bao giờ chạm tới",
      "Hai nhánh cùng chạy nối tiếp nhau",
      "Hệ thống giảm giá cả hai lần thành 30%"
    ],
    "correct": 1,
    "explanation": "Nhánh có điều kiện cụ thể (`when bill >= 1_000_000m`) BẮT BUỘC phải đặt TRƯỚC nhánh tổng quát cùng mẫu (`\"VIP\"`)."
  },
  {
    "id": 21,
    "category": "CLO 9.3 • Mục 4.6 Jump Table O(1) vs Tuần tự O(n)",
    "bloom": "Understand",
    "question": "Theo nội dung Mục 4.6 (Hậu trường Compiler), khi có 15 nhánh giá trị số nguyên dày đặc, vì sao `switch` thường thực thi nhanh hơn `if...else if`?",
    "options": [
      "Vì `switch` bỏ qua kiểm tra bộ nhớ RAM",
      "Chuỗi `else if` phải kiểm tra tuần tự từng điều kiện O(n), còn trình biên dịch C# tối ưu `switch` thành Bảng nhảy (Jump Table / Hash Lookup) truy cập trực tiếp O(1)",
      "Vì `switch` tự động chạy song song đa luồng trên CPU",
      "Vì `if...else if` không được JIT biên dịch sang mã máy"
    ],
    "correct": 1,
    "explanation": "Jump Table (cho số nguyên dày đặc) và Hash/Binary Search (cho nhiều chuỗi `string`) giúp `switch` định vị nhánh đích với độ phức tạp O(1) thay vì O(n)."
  },
  {
    "id": 22,
    "category": "CLO 9.3 • Mục 4.6 Đề thi CLO2 #1",
    "bloom": "Analyze",
    "question": "Tiêu chí nào KHÔNG ĐÚNG khi so sánh `if–else if` và `switch–case` trong Câu 1 Ngân hàng Đề thi CLO2?",
    "options": [
      "`if–else if` hỗ trợ điều kiện nhiều biến khác nhau (`&&`, `||`) và khoảng liên tục một cách tự nhiên nhất",
      "`switch–case` đọc rất mạch lạc khi đối chiếu >= 4 nhãn rời rạc của cùng 1 biến đầu vào",
      "`if–else if` cũng bắt buộc phải viết từ khóa `break;` cuối mỗi khối `{}` như `switch` để tránh CS0163",
      "Trong `switch` cổ điển không dùng để so sánh khoảng số thực liên tục như bảng thuế lũy tiến"
    ],
    "correct": 2,
    "explanation": "`if...else if` dùng khối `{}` và tự thoát sau khi chạy xong nhánh đúng — tuyệt đối không dùng `break;` cho `if`!"
  },
  {
    "id": 23,
    "category": "CLO 9.3 • Chọn Cấu trúc Thực tế",
    "bloom": "Evaluate",
    "question": "Trong 4 bài toán sau, bài toán nào NÊN dùng `switch` (hoặc `switch Expression`) thay vì `if...else if`?",
    "options": [
      "Tính tiền điện sinh hoạt 4 bậc lũy tiến theo số `double kwh`",
      "Xét điều kiện học bổng dựa trên 3 biến `gpa >= 3.6 && drl >= 90 && !hasDebt`",
      "Giải mã HTTP Status Code (`200, 201, 400, 401, 404, 500`) sang thông báo mô tả",
      "Phân loại tam giác Đều / Vuông cân / Vuông dựa vào 3 cạnh `double` và sai số `EPSILON`"
    ],
    "correct": 2,
    "explanation": "Mã HTTP là tập các hằng số nguyên rời rạc cố định -> lý tưởng nhất cho `switch` hoặc `switch Expression`; 3 bài còn lại đều kiểm tra khoảng liên tục hoặc nhiều biến."
  },
  {
    "id": 24,
    "category": "CLO 9.3 • Bẫy Syntax Pattern",
    "bloom": "Analyze",
    "question": "Vì sao câu lệnh `case \"HN\" || \"HP\":` trong C# gây lỗi biên dịch ngay lập tức?",
    "options": [
      "Toán tử `||` là toán tử logic dùng cho `bool`, không áp dụng được giữa hai chuỗi `string` trong nhãn `case`; phải viết `case \"HN\": case \"HP\":` hoặc `case \"HN\" or \"HP\":`",
      "Vì thiếu dấu chấm phẩy sau \"HP\"",
      "Vì chuỗi phải viết bằng chữ thường",
      "Vì chỉ được so sánh tối đa 1 thành phố trong `case`"
    ],
    "correct": 0,
    "explanation": "Đây là lỗi rất hay gặp khi chuyển từ câu `if (city == \"HN\" || city == \"HP\")` sang `switch`. Hãy dùng Case Stacking hoặc từ khóa `or` (C# 9+)."
  },
  {
    "id": 25,
    "category": "CLO 9.4 • Kiến trúc Menu-Driven 3 Lớp",
    "bloom": "Understand",
    "question": "Trong kiến trúc Menu-Driven sạch sẽ ở Tiết 3 (Case Study 1), vì sao không nên nhồi 50 dòng logic tính toán vào thẳng bên trong mỗi `case` của `Main()`?",
    "options": [
      "Trình biên dịch C# giới hạn tối đa 10 dòng cho mỗi nhánh `case`",
      "Dồn code vào `case` làm `Main()` phình to rối mắt, dễ đụng lỗi CS0128 trùng biến cục bộ và không tái sử dụng/kiểm thử độc lập được từng chức năng",
      "Vì hàm `static` Worker không thể gọi từ bên trong `switch`",
      "Vì `switch` không hỗ trợ gọi phương thức khác"
    ],
    "correct": 1,
    "explanation": "Mỗi nhánh `case` trong `Dispatcher` chỉ nên làm 1 dòng gọi sang hàm Worker riêng (`RunCurrencyConverter()`, `GetTollFee(...)`), vừa sạch 15–20 dòng vừa dễ unit test."
  },
  {
    "id": 26,
    "category": "CLO 9.4 • Đọc lựa chọn Menu An toàn",
    "bloom": "Apply",
    "question": "Xét hàm đọc menu: `return int.TryParse(Console.ReadLine(), out int ch) ? ch : -1;`. Điều gì xảy ra nếu sinh viên gõ nhầm chữ `\"abc\"`?",
    "options": [
      "Chương trình văng lỗi `FormatException` và sập ngay",
      "Hàm trả về `-1`, sau đó khối `switch (choice)` đẩy êm ái vào nhánh `default:` in thông báo sai lựa chọn",
      "`int.TryParse` tự động sửa `\"abc\"` thành `1`",
      "Hàm trả về `0` làm thoát nhầm chương trình ngay lập tức"
    ],
    "correct": 1,
    "explanation": "Dùng sentinel `-1` khi `TryParse` thất bại bảo đảm phân biệt rạch ròi với tùy chọn `0` (Thoát) và hướng mượt về nhánh `default:`."
  },
  {
    "id": 27,
    "category": "CLO 9.4 • Case Study BOT Toll Fee",
    "bloom": "Apply",
    "question": "Trong hàm `GetTollFee(string vehicleType, bool isPeakHour)` (XEMAY=5k, OTO4=35k, OTOTAI=75k, CONTAINER=140k, giờ cao điểm +15%), đầu ra của `GetTollFee(\" oto4 \", true)` là bao nhiêu?",
    "options": [
      "35,000 VND",
      "40,250 VND",
      "-1 VND (vì có khoảng trắng và chữ thường)",
      "52,500 VND"
    ],
    "correct": 1,
    "explanation": "`\" oto4 \".Trim().ToUpperInvariant()` chuẩn hóa thành `\"OTO4\"` -> phí cơ bản `35,000m`, giờ cao điểm nhân `1.15m` -> `40,250m` chính xác bằng kiểu `decimal`."
  },
  {
    "id": 28,
    "category": "CLO 9.4 • Refactor Chống Switch Lồng Sâu",
    "bloom": "Analyze",
    "question": "Để tránh viết 'Mê cung `switch` lồng `switch`' (lồng `switch (size)` bên trong 5 nhánh `case` đồ uống), giải pháp chuẩn mực nhất là gì?",
    "options": [
      "Gộp tên món và size thành 15 nhãn `case \"TS01_S\":` ... `case \"TR01_L\":`",
      "Tách 2 trách nhiệm thành 2 hàm Worker độc lập: `GetDrinkPrice(code, out name)` và `GetSizeSurcharge(size)`, rồi cộng lại theo công thức phẳng",
      "Đổi toàn bộ sang dùng `goto case` 15 lần",
      "Tạo 5 hàm khác nhau cho 5 loại nước"
    ],
    "correct": 1,
    "explanation": "Nguyên lý Single Responsibility & DRY: thay vì `5 x 3 = 15` nhánh nhân bản, tách 2 hàm phẳng chỉ có `5 + 3 = 8` nhánh và sửa giá size M ở đúng 1 chỗ duy nhất."
  },
  {
    "id": 29,
    "category": "CLO 9.4 • Mini-Lab Quầy Đồ Uống IT26M",
    "bloom": "Apply",
    "question": "Trong Mini-Lab Quầy Order Đồ Uống IT26M (TS01=25k, TS02=32k, CF01=22k, CF02=26k, TR01=30k; Size S=0, M=+5k, L=+10k; VIP giảm 10%), giá trị trả về của `CalcOrderTotal(\"ts01\", 'l', 2, true)` là bao nhiêu?",
    "options": [
      "70,000 VND",
      "63,000 VND",
      "54,000 VND",
      "-1 (lỗi chữ thường)"
    ],
    "correct": 1,
    "explanation": "Chuẩn hóa `'ts01'` -> `25,000đ` và `'l'` -> phụ thu `10,000đ`. Đơn giá 1 ly = `35,000đ` × `2` ly = `70,000đ`. Giảm 10% thành viên (`* 0.90m`) = `63,000 VND`."
  },
  {
    "id": 30,
    "category": "CLO 9.4 • Kiểm thử Biên & Cầu nối Buổi 10",
    "bloom": "Evaluate",
    "question": "Trong Mini-Lab 09, bộ Test Case (`\"XX99\", 'M', 1`), (`\"TS02\", 'X', 1`), (`\"CF01\", 'S', 0`) lần lượt kiểm chứng điều gì, và kỹ thuật nào ở Buổi 10 sẽ giúp quầy thu ngân nhận nhiều đơn liên tiếp?",
    "options": [
      "Kiểm chứng nhánh `default` mã món, nhánh `_` của Size, và Guard Clause `qty` ngoài `[1..50]`; Buổi 10 dùng Vòng lặp (`do...while`, `while`, `for`)",
      "Cả 3 test case đều phải ném ngoại lệ crash app; Buổi 10 học mảng 2 chiều",
      "Kiểm chứng ép kiểu `double`; Buổi 10 học đọc ghi file JSON",
      "Cả 3 test case đều trả về `0` đồng miễn phí; Buổi 10 học OOP"
    ],
    "correct": 0,
    "explanation": "Kiểm thử CLO5 luôn kiểm tra 3 nhóm: hợp lệ, biên, và đầu vào sai (phải trả `-1m` thay vì crash). Vòng lặp `do...while` / `while` ở Buổi 10 sẽ giữ menu chạy liên tục phục vụ nhiều lượt khách."
  }
];

if (typeof window !== 'undefined') {
  window.QUIZ_CHAPTER_01 = (typeof QUIZ_CHAPTER_01 !== 'undefined') ? QUIZ_CHAPTER_01 : [];
  window.QUIZ_CHAPTER_02 = (typeof QUIZ_CHAPTER_02 !== 'undefined') ? QUIZ_CHAPTER_02 : [];
  window.QUIZ_CHAPTER_03 = (typeof QUIZ_CHAPTER_03 !== 'undefined') ? QUIZ_CHAPTER_03 : [];
  window.QUIZ_CHAPTER_04 = (typeof QUIZ_CHAPTER_04 !== 'undefined') ? QUIZ_CHAPTER_04 : [];
  window.QUIZ_CHAPTER_04_LAB = (typeof QUIZ_CHAPTER_04_LAB !== 'undefined') ? QUIZ_CHAPTER_04_LAB : [];
  window.QUIZ_CHAPTER_05 = (typeof QUIZ_CHAPTER_05 !== 'undefined') ? QUIZ_CHAPTER_05 : [];
  window.QUIZ_BUOI_06 = (typeof QUIZ_BUOI_06 !== 'undefined') ? QUIZ_BUOI_06 : [];
  window.QUIZ_BUOI_07 = (typeof QUIZ_BUOI_07 !== 'undefined') ? QUIZ_BUOI_07 : [];
  window.QUIZ_BUOI_08 = (typeof QUIZ_BUOI_08 !== 'undefined') ? QUIZ_BUOI_08 : [];
  window.QUIZ_BUOI_09 = (typeof QUIZ_BUOI_09 !== 'undefined') ? QUIZ_BUOI_09 : [];
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUIZ_CHAPTER_01, QUIZ_CHAPTER_02, QUIZ_CHAPTER_03, QUIZ_CHAPTER_04, QUIZ_CHAPTER_04_LAB, QUIZ_CHAPTER_05, QUIZ_BUOI_06, QUIZ_BUOI_07, QUIZ_BUOI_08, QUIZ_BUOI_09 };
}


const QUIZ_BUOI_10 = [
  {
    "id": "b10-q1",
    "question": "Vòng lặp nào kiểm tra điều kiện TRƯỚC khi chạy thân vòng lặp?",
    "options": [
      "while",
      "do...while",
      "switch",
      "goto"
    ],
    "correct": 0,
    "explanation": "while kiểm tra điều kiện trước; nếu sai ngay từ đầu thì chạy 0 lần."
  },
  {
    "id": "b10-q2",
    "question": "Vòng lặp nào đảm bảo thân vòng lặp chạy ÍT NHẤT 1 LẦN?",
    "options": [
      "for",
      "while",
      "do...while",
      "foreach"
    ],
    "correct": 2,
    "explanation": "do...while kiểm tra điều kiện ở cuối nên luôn chạy tối thiểu 1 lần."
  },
  {
    "id": "b10-q3",
    "question": "Sau `while (dieu_kien)` trong cấu trúc `do...while` bắt buộc phải có ký tự gì?",
    "options": [
      "Dấu hai chấm (:)",
      "Dấu chấm phẩy (;)",
      "Dấu phẩy (,)",
      "Không cần gì"
    ],
    "correct": 1,
    "explanation": "Cú pháp chuẩn: do { ... } while (dieu_kien);"
  },
  {
    "id": "b10-q4",
    "question": "Vòng lặp `for (int i = 1; i <= 5; i++)` chạy bao nhiêu lần?",
    "options": [
      "4",
      "5",
      "6",
      "Vô tận"
    ],
    "correct": 1,
    "explanation": "i nhận các giá trị 1, 2, 3, 4, 5 -> 5 lần."
  },
  {
    "id": "b10-q5",
    "question": "Lệnh `break` bên trong vòng lặp có tác dụng gì?",
    "options": [
      "Bỏ qua lượt hiện tại",
      "Thoát ngay khỏi vòng lặp chứa nó",
      "Thoát toàn bộ chương trình",
      "Quay lại đầu hàm Main"
    ],
    "correct": 1,
    "explanation": "break kết thúc ngay vòng lặp gần nhất chứa nó."
  },
  {
    "id": "b10-q6",
    "question": "Lệnh `continue` bên trong vòng lặp có tác dụng gì?",
    "options": [
      "Thoát vòng lặp",
      "Bỏ qua phần còn lại của lượt hiện tại và sang lượt mới",
      "Dừng chương trình",
      "Khởi tạo lại biến đếm"
    ],
    "correct": 1,
    "explanation": "continue nhảy tới bước cập nhật/kiểm tra điều kiện cho lượt kế tiếp."
  },
  {
    "id": "b10-q7",
    "question": "Giá trị canh (Sentinel) thường được dùng trong bài toán nào?",
    "options": [
      "Biết trước chính xác 10 lần lặp",
      "Đọc dữ liệu liên tiếp đến khi gặp giá trị báo hiệu dừng (như -1)",
      "Chỉ dùng để in bảng cửu chương",
      "Thay thế cho kiểu bool"
    ],
    "correct": 1,
    "explanation": "Sentinel là giá trị đặc biệt báo hiệu kết thúc nhập liệu."
  },
  {
    "id": "b10-q8",
    "question": "Lỗi nào xảy ra khi viết `for (int i = 0; i < 5; i++);` (có dấu `;` cuối dòng)?",
    "options": [
      "Lỗi biên dịch",
      "Thân vòng lặp thực tế bị rỗng",
      "Chạy 6 lần",
      "Không có ảnh hưởng"
    ],
    "correct": 1,
    "explanation": "Dấu ; biến thân for thành câu lệnh rỗng."
  },
  {
    "id": "b10-q9",
    "question": "Vòng lặp `for(int i=0; i<3; i++) for(int j=0; j<4; j++)` thực hiện thân trong bao nhiêu lần?",
    "options": [
      "7",
      "12",
      "3",
      "4"
    ],
    "correct": 1,
    "explanation": "3 x 4 = 12 lần."
  },
  {
    "id": "b10-q10",
    "question": "Khi tính tổng tích lũy `sum`, giá trị khởi tạo ban đầu thường là:",
    "options": [
      "1",
      "0",
      "-1",
      "null"
    ],
    "correct": 1,
    "explanation": "Tổng khởi tạo từ 0, tích (giai thừa) khởi tạo từ 1."
  },
  {
    "id": "b10-q11",
    "question": "[Câu 11] Vòng lặp nào kiểm tra điều kiện TRƯỚC khi chạy thân vòng lặp?",
    "options": [
      "while",
      "do...while",
      "switch",
      "goto"
    ],
    "correct": 0,
    "explanation": "while kiểm tra điều kiện trước; nếu sai ngay từ đầu thì chạy 0 lần."
  },
  {
    "id": "b10-q12",
    "question": "[Câu 12] Vòng lặp nào đảm bảo thân vòng lặp chạy ÍT NHẤT 1 LẦN?",
    "options": [
      "for",
      "while",
      "do...while",
      "foreach"
    ],
    "correct": 2,
    "explanation": "do...while kiểm tra điều kiện ở cuối nên luôn chạy tối thiểu 1 lần."
  },
  {
    "id": "b10-q13",
    "question": "[Câu 13] Sau `while (dieu_kien)` trong cấu trúc `do...while` bắt buộc phải có ký tự gì?",
    "options": [
      "Dấu hai chấm (:)",
      "Dấu chấm phẩy (;)",
      "Dấu phẩy (,)",
      "Không cần gì"
    ],
    "correct": 1,
    "explanation": "Cú pháp chuẩn: do { ... } while (dieu_kien);"
  },
  {
    "id": "b10-q14",
    "question": "[Câu 14] Vòng lặp `for (int i = 1; i <= 5; i++)` chạy bao nhiêu lần?",
    "options": [
      "4",
      "5",
      "6",
      "Vô tận"
    ],
    "correct": 1,
    "explanation": "i nhận các giá trị 1, 2, 3, 4, 5 -> 5 lần."
  },
  {
    "id": "b10-q15",
    "question": "[Câu 15] Lệnh `break` bên trong vòng lặp có tác dụng gì?",
    "options": [
      "Bỏ qua lượt hiện tại",
      "Thoát ngay khỏi vòng lặp chứa nó",
      "Thoát toàn bộ chương trình",
      "Quay lại đầu hàm Main"
    ],
    "correct": 1,
    "explanation": "break kết thúc ngay vòng lặp gần nhất chứa nó."
  },
  {
    "id": "b10-q16",
    "question": "[Câu 16] Lệnh `continue` bên trong vòng lặp có tác dụng gì?",
    "options": [
      "Thoát vòng lặp",
      "Bỏ qua phần còn lại của lượt hiện tại và sang lượt mới",
      "Dừng chương trình",
      "Khởi tạo lại biến đếm"
    ],
    "correct": 1,
    "explanation": "continue nhảy tới bước cập nhật/kiểm tra điều kiện cho lượt kế tiếp."
  },
  {
    "id": "b10-q17",
    "question": "[Câu 17] Giá trị canh (Sentinel) thường được dùng trong bài toán nào?",
    "options": [
      "Biết trước chính xác 10 lần lặp",
      "Đọc dữ liệu liên tiếp đến khi gặp giá trị báo hiệu dừng (như -1)",
      "Chỉ dùng để in bảng cửu chương",
      "Thay thế cho kiểu bool"
    ],
    "correct": 1,
    "explanation": "Sentinel là giá trị đặc biệt báo hiệu kết thúc nhập liệu."
  },
  {
    "id": "b10-q18",
    "question": "[Câu 18] Lỗi nào xảy ra khi viết `for (int i = 0; i < 5; i++);` (có dấu `;` cuối dòng)?",
    "options": [
      "Lỗi biên dịch",
      "Thân vòng lặp thực tế bị rỗng",
      "Chạy 6 lần",
      "Không có ảnh hưởng"
    ],
    "correct": 1,
    "explanation": "Dấu ; biến thân for thành câu lệnh rỗng."
  },
  {
    "id": "b10-q19",
    "question": "[Câu 19] Vòng lặp `for(int i=0; i<3; i++) for(int j=0; j<4; j++)` thực hiện thân trong bao nhiêu lần?",
    "options": [
      "7",
      "12",
      "3",
      "4"
    ],
    "correct": 1,
    "explanation": "3 x 4 = 12 lần."
  },
  {
    "id": "b10-q20",
    "question": "[Câu 20] Khi tính tổng tích lũy `sum`, giá trị khởi tạo ban đầu thường là:",
    "options": [
      "1",
      "0",
      "-1",
      "null"
    ],
    "correct": 1,
    "explanation": "Tổng khởi tạo từ 0, tích (giai thừa) khởi tạo từ 1."
  },
  {
    "id": "b10-q21",
    "question": "[Câu 21] Vòng lặp nào kiểm tra điều kiện TRƯỚC khi chạy thân vòng lặp?",
    "options": [
      "while",
      "do...while",
      "switch",
      "goto"
    ],
    "correct": 0,
    "explanation": "while kiểm tra điều kiện trước; nếu sai ngay từ đầu thì chạy 0 lần."
  },
  {
    "id": "b10-q22",
    "question": "[Câu 22] Vòng lặp nào đảm bảo thân vòng lặp chạy ÍT NHẤT 1 LẦN?",
    "options": [
      "for",
      "while",
      "do...while",
      "foreach"
    ],
    "correct": 2,
    "explanation": "do...while kiểm tra điều kiện ở cuối nên luôn chạy tối thiểu 1 lần."
  },
  {
    "id": "b10-q23",
    "question": "[Câu 23] Sau `while (dieu_kien)` trong cấu trúc `do...while` bắt buộc phải có ký tự gì?",
    "options": [
      "Dấu hai chấm (:)",
      "Dấu chấm phẩy (;)",
      "Dấu phẩy (,)",
      "Không cần gì"
    ],
    "correct": 1,
    "explanation": "Cú pháp chuẩn: do { ... } while (dieu_kien);"
  },
  {
    "id": "b10-q24",
    "question": "[Câu 24] Vòng lặp `for (int i = 1; i <= 5; i++)` chạy bao nhiêu lần?",
    "options": [
      "4",
      "5",
      "6",
      "Vô tận"
    ],
    "correct": 1,
    "explanation": "i nhận các giá trị 1, 2, 3, 4, 5 -> 5 lần."
  },
  {
    "id": "b10-q25",
    "question": "[Câu 25] Lệnh `break` bên trong vòng lặp có tác dụng gì?",
    "options": [
      "Bỏ qua lượt hiện tại",
      "Thoát ngay khỏi vòng lặp chứa nó",
      "Thoát toàn bộ chương trình",
      "Quay lại đầu hàm Main"
    ],
    "correct": 1,
    "explanation": "break kết thúc ngay vòng lặp gần nhất chứa nó."
  },
  {
    "id": "b10-q26",
    "question": "[Câu 26] Lệnh `continue` bên trong vòng lặp có tác dụng gì?",
    "options": [
      "Thoát vòng lặp",
      "Bỏ qua phần còn lại của lượt hiện tại và sang lượt mới",
      "Dừng chương trình",
      "Khởi tạo lại biến đếm"
    ],
    "correct": 1,
    "explanation": "continue nhảy tới bước cập nhật/kiểm tra điều kiện cho lượt kế tiếp."
  },
  {
    "id": "b10-q27",
    "question": "[Câu 27] Giá trị canh (Sentinel) thường được dùng trong bài toán nào?",
    "options": [
      "Biết trước chính xác 10 lần lặp",
      "Đọc dữ liệu liên tiếp đến khi gặp giá trị báo hiệu dừng (như -1)",
      "Chỉ dùng để in bảng cửu chương",
      "Thay thế cho kiểu bool"
    ],
    "correct": 1,
    "explanation": "Sentinel là giá trị đặc biệt báo hiệu kết thúc nhập liệu."
  },
  {
    "id": "b10-q28",
    "question": "[Câu 28] Lỗi nào xảy ra khi viết `for (int i = 0; i < 5; i++);` (có dấu `;` cuối dòng)?",
    "options": [
      "Lỗi biên dịch",
      "Thân vòng lặp thực tế bị rỗng",
      "Chạy 6 lần",
      "Không có ảnh hưởng"
    ],
    "correct": 1,
    "explanation": "Dấu ; biến thân for thành câu lệnh rỗng."
  },
  {
    "id": "b10-q29",
    "question": "[Câu 29] Vòng lặp `for(int i=0; i<3; i++) for(int j=0; j<4; j++)` thực hiện thân trong bao nhiêu lần?",
    "options": [
      "7",
      "12",
      "3",
      "4"
    ],
    "correct": 1,
    "explanation": "3 x 4 = 12 lần."
  },
  {
    "id": "b10-q30",
    "question": "[Câu 30] Khi tính tổng tích lũy `sum`, giá trị khởi tạo ban đầu thường là:",
    "options": [
      "1",
      "0",
      "-1",
      "null"
    ],
    "correct": 1,
    "explanation": "Tổng khởi tạo từ 0, tích (giai thừa) khởi tạo từ 1."
  }
];


const QUIZ_BUOI_11 = [
  {
    "id": "b11-q1",
    "question": "Phím tắt nào trong Visual Studio dùng để đặt/gỡ Breakpoint?",
    "options": [
      "F5",
      "F9",
      "F10",
      "F11"
    ],
    "correct": 1,
    "explanation": "F9 dùng để đặt/bỏ Breakpoint (điểm dừng màu đỏ)."
  },
  {
    "id": "b11-q2",
    "question": "Phím F10 (Step Over) khác F11 (Step Into) ở điểm nào?",
    "options": [
      "F10 chạy qua lời gọi hàm, F11 chui vào bên trong hàm",
      "F10 thoát hàm, F11 dừng chương trình",
      "Giống hệt nhau",
      "F10 chỉ dùng cho vòng lặp"
    ],
    "correct": 0,
    "explanation": "Step Over (F10) đi qua hàm, Step Into (F11) đi vào từng dòng bên trong hàm."
  },
  {
    "id": "b11-q3",
    "question": "Cửa sổ nào trong VS Debugger hiển thị chuỗi các hàm đang gọi nhau từ Main()?",
    "options": [
      "Watch",
      "Call Stack",
      "Output",
      "Error List"
    ],
    "correct": 1,
    "explanation": "Call Stack hiển thị ngăn xếp lời gọi hàm hiện tại."
  },
  {
    "id": "b11-q4",
    "question": "Tham số `out` trong C# bắt buộc điều gì bên trong hàm được gọi?",
    "options": [
      "Không cần gán giá trị",
      "Phải gán giá trị trước khi thoát khỏi hàm",
      "Chỉ dùng cho kiểu string",
      "Phải khởi tạo trước khi truyền vào"
    ],
    "correct": 1,
    "explanation": "Tham số out bắt buộc phải được gán giá trị bên trong hàm trước khi return."
  },
  {
    "id": "b11-q5",
    "question": "Tham số `ref` trong C# yêu cầu biến truyền vào phải:",
    "options": [
      "Chưa được khởi tạo",
      "Đã được khởi tạo giá trị trước khi truyền",
      "Là hằng số const",
      "Là kiểu void"
    ],
    "correct": 1,
    "explanation": "Biến truyền cho ref phải được gán giá trị trước khi gọi hàm."
  },
  {
    "id": "b11-q6",
    "question": "Kiểu dữ liệu nào nên dùng cho bài toán Lịch trả nợ vay ngân hàng (tiền tệ VNĐ)?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal (128-bit) tránh sai số nhị phân của dấu phẩy động."
  },
  {
    "id": "b11-q7",
    "question": "Trong tam giác cân đặc chiều cao h, dòng thứ i (1 <= i <= h) có bao nhiêu dấu sao?",
    "options": [
      "i",
      "2 * i",
      "2 * i - 1",
      "h - i"
    ],
    "correct": 2,
    "explanation": "Dòng i có (h - i) khoảng trắng và (2 * i - 1) dấu sao."
  },
  {
    "id": "b11-q8",
    "question": "Hàm Generic `Swap<T>(ref T a, ref T b)` mang lại lợi ích gì?",
    "options": [
      "Chỉ chạy nhanh hơn với int",
      "Hoán đổi được mọi kiểu dữ liệu mà không cần viết lại hàm",
      "Tự động sắp xếp mảng",
      "Thay thế cho vòng lặp"
    ],
    "correct": 1,
    "explanation": "Generic <T> giúp tái sử dụng logic cho nhiều kiểu dữ liệu khác nhau."
  },
  {
    "id": "b11-q9",
    "question": "Trong trò chơi Craps (Deitel Fig. 7.8), tổng 2 xúc xắc bằng 7 ở lượt ĐẦU TIÊN thì:",
    "options": [
      "Thua ngay",
      "Thắng ngay (Won)",
      "Tiếp tục tung",
      "Hòa"
    ],
    "correct": 1,
    "explanation": "Lượt đầu tung được 7 hoặc 11 là thắng ngay."
  },
  {
    "id": "b11-q10",
    "question": "Lỗi Off-by-One trong vòng lặp lồng nhau thường do:",
    "options": [
      "Quên dấu ;",
      "Nhầm lẫn giữa < và <= ở điều kiện biên",
      "Dùng sai kiểu bool",
      "Thiếu using System"
    ],
    "correct": 1,
    "explanation": "Nhầm < và <= làm vòng lặp chạy thiếu hoặc thừa 1 lượt."
  },
  {
    "id": "b11-q11",
    "question": "[Câu 11] Phím tắt nào trong Visual Studio dùng để đặt/gỡ Breakpoint?",
    "options": [
      "F5",
      "F9",
      "F10",
      "F11"
    ],
    "correct": 1,
    "explanation": "F9 dùng để đặt/bỏ Breakpoint (điểm dừng màu đỏ)."
  },
  {
    "id": "b11-q12",
    "question": "[Câu 12] Phím F10 (Step Over) khác F11 (Step Into) ở điểm nào?",
    "options": [
      "F10 chạy qua lời gọi hàm, F11 chui vào bên trong hàm",
      "F10 thoát hàm, F11 dừng chương trình",
      "Giống hệt nhau",
      "F10 chỉ dùng cho vòng lặp"
    ],
    "correct": 0,
    "explanation": "Step Over (F10) đi qua hàm, Step Into (F11) đi vào từng dòng bên trong hàm."
  },
  {
    "id": "b11-q13",
    "question": "[Câu 13] Cửa sổ nào trong VS Debugger hiển thị chuỗi các hàm đang gọi nhau từ Main()?",
    "options": [
      "Watch",
      "Call Stack",
      "Output",
      "Error List"
    ],
    "correct": 1,
    "explanation": "Call Stack hiển thị ngăn xếp lời gọi hàm hiện tại."
  },
  {
    "id": "b11-q14",
    "question": "[Câu 14] Tham số `out` trong C# bắt buộc điều gì bên trong hàm được gọi?",
    "options": [
      "Không cần gán giá trị",
      "Phải gán giá trị trước khi thoát khỏi hàm",
      "Chỉ dùng cho kiểu string",
      "Phải khởi tạo trước khi truyền vào"
    ],
    "correct": 1,
    "explanation": "Tham số out bắt buộc phải được gán giá trị bên trong hàm trước khi return."
  },
  {
    "id": "b11-q15",
    "question": "[Câu 15] Tham số `ref` trong C# yêu cầu biến truyền vào phải:",
    "options": [
      "Chưa được khởi tạo",
      "Đã được khởi tạo giá trị trước khi truyền",
      "Là hằng số const",
      "Là kiểu void"
    ],
    "correct": 1,
    "explanation": "Biến truyền cho ref phải được gán giá trị trước khi gọi hàm."
  },
  {
    "id": "b11-q16",
    "question": "[Câu 16] Kiểu dữ liệu nào nên dùng cho bài toán Lịch trả nợ vay ngân hàng (tiền tệ VNĐ)?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal (128-bit) tránh sai số nhị phân của dấu phẩy động."
  },
  {
    "id": "b11-q17",
    "question": "[Câu 17] Trong tam giác cân đặc chiều cao h, dòng thứ i (1 <= i <= h) có bao nhiêu dấu sao?",
    "options": [
      "i",
      "2 * i",
      "2 * i - 1",
      "h - i"
    ],
    "correct": 2,
    "explanation": "Dòng i có (h - i) khoảng trắng và (2 * i - 1) dấu sao."
  },
  {
    "id": "b11-q18",
    "question": "[Câu 18] Hàm Generic `Swap<T>(ref T a, ref T b)` mang lại lợi ích gì?",
    "options": [
      "Chỉ chạy nhanh hơn với int",
      "Hoán đổi được mọi kiểu dữ liệu mà không cần viết lại hàm",
      "Tự động sắp xếp mảng",
      "Thay thế cho vòng lặp"
    ],
    "correct": 1,
    "explanation": "Generic <T> giúp tái sử dụng logic cho nhiều kiểu dữ liệu khác nhau."
  },
  {
    "id": "b11-q19",
    "question": "[Câu 19] Trong trò chơi Craps (Deitel Fig. 7.8), tổng 2 xúc xắc bằng 7 ở lượt ĐẦU TIÊN thì:",
    "options": [
      "Thua ngay",
      "Thắng ngay (Won)",
      "Tiếp tục tung",
      "Hòa"
    ],
    "correct": 1,
    "explanation": "Lượt đầu tung được 7 hoặc 11 là thắng ngay."
  },
  {
    "id": "b11-q20",
    "question": "[Câu 20] Lỗi Off-by-One trong vòng lặp lồng nhau thường do:",
    "options": [
      "Quên dấu ;",
      "Nhầm lẫn giữa < và <= ở điều kiện biên",
      "Dùng sai kiểu bool",
      "Thiếu using System"
    ],
    "correct": 1,
    "explanation": "Nhầm < và <= làm vòng lặp chạy thiếu hoặc thừa 1 lượt."
  },
  {
    "id": "b11-q21",
    "question": "[Câu 21] Phím tắt nào trong Visual Studio dùng để đặt/gỡ Breakpoint?",
    "options": [
      "F5",
      "F9",
      "F10",
      "F11"
    ],
    "correct": 1,
    "explanation": "F9 dùng để đặt/bỏ Breakpoint (điểm dừng màu đỏ)."
  },
  {
    "id": "b11-q22",
    "question": "[Câu 22] Phím F10 (Step Over) khác F11 (Step Into) ở điểm nào?",
    "options": [
      "F10 chạy qua lời gọi hàm, F11 chui vào bên trong hàm",
      "F10 thoát hàm, F11 dừng chương trình",
      "Giống hệt nhau",
      "F10 chỉ dùng cho vòng lặp"
    ],
    "correct": 0,
    "explanation": "Step Over (F10) đi qua hàm, Step Into (F11) đi vào từng dòng bên trong hàm."
  },
  {
    "id": "b11-q23",
    "question": "[Câu 23] Cửa sổ nào trong VS Debugger hiển thị chuỗi các hàm đang gọi nhau từ Main()?",
    "options": [
      "Watch",
      "Call Stack",
      "Output",
      "Error List"
    ],
    "correct": 1,
    "explanation": "Call Stack hiển thị ngăn xếp lời gọi hàm hiện tại."
  },
  {
    "id": "b11-q24",
    "question": "[Câu 24] Tham số `out` trong C# bắt buộc điều gì bên trong hàm được gọi?",
    "options": [
      "Không cần gán giá trị",
      "Phải gán giá trị trước khi thoát khỏi hàm",
      "Chỉ dùng cho kiểu string",
      "Phải khởi tạo trước khi truyền vào"
    ],
    "correct": 1,
    "explanation": "Tham số out bắt buộc phải được gán giá trị bên trong hàm trước khi return."
  },
  {
    "id": "b11-q25",
    "question": "[Câu 25] Tham số `ref` trong C# yêu cầu biến truyền vào phải:",
    "options": [
      "Chưa được khởi tạo",
      "Đã được khởi tạo giá trị trước khi truyền",
      "Là hằng số const",
      "Là kiểu void"
    ],
    "correct": 1,
    "explanation": "Biến truyền cho ref phải được gán giá trị trước khi gọi hàm."
  },
  {
    "id": "b11-q26",
    "question": "[Câu 26] Kiểu dữ liệu nào nên dùng cho bài toán Lịch trả nợ vay ngân hàng (tiền tệ VNĐ)?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal (128-bit) tránh sai số nhị phân của dấu phẩy động."
  },
  {
    "id": "b11-q27",
    "question": "[Câu 27] Trong tam giác cân đặc chiều cao h, dòng thứ i (1 <= i <= h) có bao nhiêu dấu sao?",
    "options": [
      "i",
      "2 * i",
      "2 * i - 1",
      "h - i"
    ],
    "correct": 2,
    "explanation": "Dòng i có (h - i) khoảng trắng và (2 * i - 1) dấu sao."
  },
  {
    "id": "b11-q28",
    "question": "[Câu 28] Hàm Generic `Swap<T>(ref T a, ref T b)` mang lại lợi ích gì?",
    "options": [
      "Chỉ chạy nhanh hơn với int",
      "Hoán đổi được mọi kiểu dữ liệu mà không cần viết lại hàm",
      "Tự động sắp xếp mảng",
      "Thay thế cho vòng lặp"
    ],
    "correct": 1,
    "explanation": "Generic <T> giúp tái sử dụng logic cho nhiều kiểu dữ liệu khác nhau."
  },
  {
    "id": "b11-q29",
    "question": "[Câu 29] Trong trò chơi Craps (Deitel Fig. 7.8), tổng 2 xúc xắc bằng 7 ở lượt ĐẦU TIÊN thì:",
    "options": [
      "Thua ngay",
      "Thắng ngay (Won)",
      "Tiếp tục tung",
      "Hòa"
    ],
    "correct": 1,
    "explanation": "Lượt đầu tung được 7 hoặc 11 là thắng ngay."
  },
  {
    "id": "b11-q30",
    "question": "[Câu 30] Lỗi Off-by-One trong vòng lặp lồng nhau thường do:",
    "options": [
      "Quên dấu ;",
      "Nhầm lẫn giữa < và <= ở điều kiện biên",
      "Dùng sai kiểu bool",
      "Thiếu using System"
    ],
    "correct": 1,
    "explanation": "Nhầm < và <= làm vòng lặp chạy thiếu hoặc thừa 1 lượt."
  }
];


const QUIZ_BUOI_13 = [
  {
    "id": "b13-q1",
    "question": "Trong C#, chỉ số của phần tử đầu tiên và cuối cùng trong mảng `arr` lần lượt là:",
    "options": [
      "1 và arr.Length",
      "0 và arr.Length - 1",
      "0 và arr.Length",
      "1 và arr.Length - 1"
    ],
    "correct": 1,
    "explanation": "C# đánh chỉ số mảng 0-based từ 0 đến Length - 1."
  },
  {
    "id": "b13-q2",
    "question": "Truy cập phần tử nằm ngoài phạm vi `[0, arr.Length - 1]` sẽ gây ra ngoại lệ nào?",
    "options": [
      "NullReferenceException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "FormatException"
    ],
    "correct": 1,
    "explanation": "Vượt biên chỉ số mảng ném IndexOutOfRangeException."
  },
  {
    "id": "b13-q3",
    "question": "Điểm khác biệt chính giữa `for` và `foreach` khi duyệt mảng là:",
    "options": [
      "foreach sửa được phần tử gốc, for thì không",
      "for có chỉ số i và sửa được phần tử gốc, foreach chỉ đọc (read-only)",
      "foreach chạy chậm hơn O(n^2)",
      "Không có sự khác biệt"
    ],
    "correct": 1,
    "explanation": "Biến lặp trong foreach chỉ đọc; muốn gán arr[i] = ... phải dùng for."
  },
  {
    "id": "b13-q4",
    "question": "Khi truyền một mảng `int[] a` vào hàm `static void F(int[] b)`, việc thay đổi `b[0] = 99` sẽ:",
    "options": [
      "Không ảnh hưởng mảng gốc",
      "Làm thay đổi trực tiếp a[0] của mảng gốc trên Heap",
      "Gây lỗi biên dịch",
      "Chỉ đổi khi thêm từ khóa out"
    ],
    "correct": 1,
    "explanation": "Biến tham chiếu b trỏ cùng tới vùng nhớ mảng trên Heap của a."
  },
  {
    "id": "b13-q5",
    "question": "Từ khóa `params` trong khai báo hàm `static double Avg(params double[] a)` có tác dụng gì?",
    "options": [
      "Cho phép truyền số lượng đối số tùy ý",
      "Bắt buộc truyền đúng 2 phần tử",
      "Tự động sắp xếp mảng",
      "Chuyển mảng sang kiểu string"
    ],
    "correct": 0,
    "explanation": "params cho phép truyền 0, 1 hoặc nhiều đối số rời rạc hay cả mảng."
  },
  {
    "id": "b13-q6",
    "question": "Điều kiện tiên quyết để chạy thuật toán Tìm kiếm Nhị phân (Binary Search) là:",
    "options": [
      "Mảng có độ dài chẵn",
      "Mảng đã được sắp xếp theo thứ tự",
      "Mảng chỉ chứa số dương",
      "Mảng phải là mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Binary Search chỉ hoạt động đúng trên mảng đã sắp xếp."
  },
  {
    "id": "b13-q7",
    "question": "Độ phức tạp thời gian của Tìm kiếm Nhị phân (Binary Search) là:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 1,
    "explanation": "Mỗi bước chia đôi phạm vi tìm kiếm nên độ phức tạp là O(log n)."
  },
  {
    "id": "b13-q8",
    "question": "Thuật toán Selection Sort (Sắp xếp Chọn) và Bubble Sort có độ phức tạp trung bình là:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 3,
    "explanation": "Cả hai đều dùng 2 vòng lặp lồng nhau nên có độ phức tạp O(n^2)."
  },
  {
    "id": "b13-q9",
    "question": "Để lấy SỐ DÒNG và SỐ CỘT của mảng 2 chiều chữ nhật `int[,] m`, ta dùng:",
    "options": [
      "m.Length và m.Rank",
      "m.GetLength(0) và m.GetLength(1)",
      "m.Rows và m.Cols",
      "m[0].Length và m.Length"
    ],
    "correct": 1,
    "explanation": "GetLength(0) trả về số dòng, GetLength(1) trả về số cột."
  },
  {
    "id": "b13-q10",
    "question": "Sự khác nhau giữa `int[,]` (Rectangular) và `int[][]` (Jagged Array) là:",
    "options": [
      "int[][] là mảng các mảng, mỗi hàng có thể dài ngắn khác nhau",
      "int[,] mỗi hàng dài ngắn khác nhau",
      "int[][] chỉ chứa được 2 phần tử",
      "Không khác nhau"
    ],
    "correct": 0,
    "explanation": "Jagged Array là mảng răng cưa cho phép độ dài từng hàng khác nhau."
  },
  {
    "id": "b13-q11",
    "question": "[Câu 11] Trong C#, chỉ số của phần tử đầu tiên và cuối cùng trong mảng `arr` lần lượt là:",
    "options": [
      "1 và arr.Length",
      "0 và arr.Length - 1",
      "0 và arr.Length",
      "1 và arr.Length - 1"
    ],
    "correct": 1,
    "explanation": "C# đánh chỉ số mảng 0-based từ 0 đến Length - 1."
  },
  {
    "id": "b13-q12",
    "question": "[Câu 12] Truy cập phần tử nằm ngoài phạm vi `[0, arr.Length - 1]` sẽ gây ra ngoại lệ nào?",
    "options": [
      "NullReferenceException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "FormatException"
    ],
    "correct": 1,
    "explanation": "Vượt biên chỉ số mảng ném IndexOutOfRangeException."
  },
  {
    "id": "b13-q13",
    "question": "[Câu 13] Điểm khác biệt chính giữa `for` và `foreach` khi duyệt mảng là:",
    "options": [
      "foreach sửa được phần tử gốc, for thì không",
      "for có chỉ số i và sửa được phần tử gốc, foreach chỉ đọc (read-only)",
      "foreach chạy chậm hơn O(n^2)",
      "Không có sự khác biệt"
    ],
    "correct": 1,
    "explanation": "Biến lặp trong foreach chỉ đọc; muốn gán arr[i] = ... phải dùng for."
  },
  {
    "id": "b13-q14",
    "question": "[Câu 14] Khi truyền một mảng `int[] a` vào hàm `static void F(int[] b)`, việc thay đổi `b[0] = 99` sẽ:",
    "options": [
      "Không ảnh hưởng mảng gốc",
      "Làm thay đổi trực tiếp a[0] của mảng gốc trên Heap",
      "Gây lỗi biên dịch",
      "Chỉ đổi khi thêm từ khóa out"
    ],
    "correct": 1,
    "explanation": "Biến tham chiếu b trỏ cùng tới vùng nhớ mảng trên Heap của a."
  },
  {
    "id": "b13-q15",
    "question": "[Câu 15] Từ khóa `params` trong khai báo hàm `static double Avg(params double[] a)` có tác dụng gì?",
    "options": [
      "Cho phép truyền số lượng đối số tùy ý",
      "Bắt buộc truyền đúng 2 phần tử",
      "Tự động sắp xếp mảng",
      "Chuyển mảng sang kiểu string"
    ],
    "correct": 0,
    "explanation": "params cho phép truyền 0, 1 hoặc nhiều đối số rời rạc hay cả mảng."
  },
  {
    "id": "b13-q16",
    "question": "[Câu 16] Điều kiện tiên quyết để chạy thuật toán Tìm kiếm Nhị phân (Binary Search) là:",
    "options": [
      "Mảng có độ dài chẵn",
      "Mảng đã được sắp xếp theo thứ tự",
      "Mảng chỉ chứa số dương",
      "Mảng phải là mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Binary Search chỉ hoạt động đúng trên mảng đã sắp xếp."
  },
  {
    "id": "b13-q17",
    "question": "[Câu 17] Độ phức tạp thời gian của Tìm kiếm Nhị phân (Binary Search) là:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 1,
    "explanation": "Mỗi bước chia đôi phạm vi tìm kiếm nên độ phức tạp là O(log n)."
  },
  {
    "id": "b13-q18",
    "question": "[Câu 18] Thuật toán Selection Sort (Sắp xếp Chọn) và Bubble Sort có độ phức tạp trung bình là:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 3,
    "explanation": "Cả hai đều dùng 2 vòng lặp lồng nhau nên có độ phức tạp O(n^2)."
  },
  {
    "id": "b13-q19",
    "question": "[Câu 19] Để lấy SỐ DÒNG và SỐ CỘT của mảng 2 chiều chữ nhật `int[,] m`, ta dùng:",
    "options": [
      "m.Length và m.Rank",
      "m.GetLength(0) và m.GetLength(1)",
      "m.Rows và m.Cols",
      "m[0].Length và m.Length"
    ],
    "correct": 1,
    "explanation": "GetLength(0) trả về số dòng, GetLength(1) trả về số cột."
  },
  {
    "id": "b13-q20",
    "question": "[Câu 20] Sự khác nhau giữa `int[,]` (Rectangular) và `int[][]` (Jagged Array) là:",
    "options": [
      "int[][] là mảng các mảng, mỗi hàng có thể dài ngắn khác nhau",
      "int[,] mỗi hàng dài ngắn khác nhau",
      "int[][] chỉ chứa được 2 phần tử",
      "Không khác nhau"
    ],
    "correct": 0,
    "explanation": "Jagged Array là mảng răng cưa cho phép độ dài từng hàng khác nhau."
  },
  {
    "id": "b13-q21",
    "question": "[Câu 21] Trong C#, chỉ số của phần tử đầu tiên và cuối cùng trong mảng `arr` lần lượt là:",
    "options": [
      "1 và arr.Length",
      "0 và arr.Length - 1",
      "0 và arr.Length",
      "1 và arr.Length - 1"
    ],
    "correct": 1,
    "explanation": "C# đánh chỉ số mảng 0-based từ 0 đến Length - 1."
  },
  {
    "id": "b13-q22",
    "question": "[Câu 22] Truy cập phần tử nằm ngoài phạm vi `[0, arr.Length - 1]` sẽ gây ra ngoại lệ nào?",
    "options": [
      "NullReferenceException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "FormatException"
    ],
    "correct": 1,
    "explanation": "Vượt biên chỉ số mảng ném IndexOutOfRangeException."
  },
  {
    "id": "b13-q23",
    "question": "[Câu 23] Điểm khác biệt chính giữa `for` và `foreach` khi duyệt mảng là:",
    "options": [
      "foreach sửa được phần tử gốc, for thì không",
      "for có chỉ số i và sửa được phần tử gốc, foreach chỉ đọc (read-only)",
      "foreach chạy chậm hơn O(n^2)",
      "Không có sự khác biệt"
    ],
    "correct": 1,
    "explanation": "Biến lặp trong foreach chỉ đọc; muốn gán arr[i] = ... phải dùng for."
  },
  {
    "id": "b13-q24",
    "question": "[Câu 24] Khi truyền một mảng `int[] a` vào hàm `static void F(int[] b)`, việc thay đổi `b[0] = 99` sẽ:",
    "options": [
      "Không ảnh hưởng mảng gốc",
      "Làm thay đổi trực tiếp a[0] của mảng gốc trên Heap",
      "Gây lỗi biên dịch",
      "Chỉ đổi khi thêm từ khóa out"
    ],
    "correct": 1,
    "explanation": "Biến tham chiếu b trỏ cùng tới vùng nhớ mảng trên Heap của a."
  },
  {
    "id": "b13-q25",
    "question": "[Câu 25] Từ khóa `params` trong khai báo hàm `static double Avg(params double[] a)` có tác dụng gì?",
    "options": [
      "Cho phép truyền số lượng đối số tùy ý",
      "Bắt buộc truyền đúng 2 phần tử",
      "Tự động sắp xếp mảng",
      "Chuyển mảng sang kiểu string"
    ],
    "correct": 0,
    "explanation": "params cho phép truyền 0, 1 hoặc nhiều đối số rời rạc hay cả mảng."
  },
  {
    "id": "b13-q26",
    "question": "[Câu 26] Điều kiện tiên quyết để chạy thuật toán Tìm kiếm Nhị phân (Binary Search) là:",
    "options": [
      "Mảng có độ dài chẵn",
      "Mảng đã được sắp xếp theo thứ tự",
      "Mảng chỉ chứa số dương",
      "Mảng phải là mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Binary Search chỉ hoạt động đúng trên mảng đã sắp xếp."
  },
  {
    "id": "b13-q27",
    "question": "[Câu 27] Độ phức tạp thời gian của Tìm kiếm Nhị phân (Binary Search) là:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 1,
    "explanation": "Mỗi bước chia đôi phạm vi tìm kiếm nên độ phức tạp là O(log n)."
  },
  {
    "id": "b13-q28",
    "question": "[Câu 28] Thuật toán Selection Sort (Sắp xếp Chọn) và Bubble Sort có độ phức tạp trung bình là:",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 3,
    "explanation": "Cả hai đều dùng 2 vòng lặp lồng nhau nên có độ phức tạp O(n^2)."
  },
  {
    "id": "b13-q29",
    "question": "[Câu 29] Để lấy SỐ DÒNG và SỐ CỘT của mảng 2 chiều chữ nhật `int[,] m`, ta dùng:",
    "options": [
      "m.Length và m.Rank",
      "m.GetLength(0) và m.GetLength(1)",
      "m.Rows và m.Cols",
      "m[0].Length và m.Length"
    ],
    "correct": 1,
    "explanation": "GetLength(0) trả về số dòng, GetLength(1) trả về số cột."
  },
  {
    "id": "b13-q30",
    "question": "[Câu 30] Sự khác nhau giữa `int[,]` (Rectangular) và `int[][]` (Jagged Array) là:",
    "options": [
      "int[][] là mảng các mảng, mỗi hàng có thể dài ngắn khác nhau",
      "int[,] mỗi hàng dài ngắn khác nhau",
      "int[][] chỉ chứa được 2 phần tử",
      "Không khác nhau"
    ],
    "correct": 0,
    "explanation": "Jagged Array là mảng răng cưa cho phép độ dài từng hàng khác nhau."
  }
];


const QUIZ_BUOI_14 = [
  {
    "id": "b14-q1",
    "question": "Điểm khác biệt cốt lõi giữa `string` và `char[]` trong C# là:",
    "options": [
      "string là mutable, char[] là immutable",
      "string là bất biến (immutable), char[] có thể sửa từng phần tử tại chỗ",
      "char[] không dùng được vòng lặp for",
      "Không khác nhau"
    ],
    "correct": 1,
    "explanation": "string không thể gán s[0] = 'A', còn char[] sửa trực tiếp được."
  },
  {
    "id": "b14-q2",
    "question": "Vì sao nên dùng `StringBuilder` khi nối chuỗi nhiều lần trong vòng lặp?",
    "options": [
      "StringBuilder tạo bản sao mới mỗi lần nối",
      "StringBuilder dùng vùng đệm mutable trên Heap, tránh tạo rác bộ nhớ O(n^2)",
      "StringBuilder tự động mã hóa chuỗi",
      "Vì string không hỗ trợ toán tử +"
    ],
    "correct": 1,
    "explanation": "StringBuilder chỉnh sửa trực tiếp trên buffer nên nhanh hơn rất nhiều."
  },
  {
    "id": "b14-q3",
    "question": "Phương thức nào kiểm tra chuỗi null, rỗng \"\" hoặc chỉ gồm toàn khoảng trắng \"   \"?",
    "options": [
      "string.IsEmpty()",
      "string.IsNullOrEmpty()",
      "string.IsNullOrWhiteSpace()",
      "string.IsBlank()"
    ],
    "correct": 2,
    "explanation": "IsNullOrWhiteSpace kiểm tra cả null, \"\" và chuỗi chỉ chứa whitespace."
  },
  {
    "id": "b14-q4",
    "question": "Trong cấu trúc `try - catch - finally`, khối `finally` được thực thi khi nào?",
    "options": [
      "Chỉ khi không có lỗi",
      "Chỉ khi có ngoại lệ xảy ra",
      "Luôn luôn chạy dù có ngoại lệ hay không",
      "Chỉ chạy khi dùng return"
    ],
    "correct": 2,
    "explanation": "Khối finally luôn chạy để dọn dẹp tài nguyên."
  },
  {
    "id": "b14-q5",
    "question": "Thứ tự đặt nhiều khối `catch` trong C# phải tuân theo quy tắc:",
    "options": [
      "Đặt catch (Exception) tổng quát lên đầu tiên",
      "Đặt các lớp Exception cụ thể (con) lên trước, Exception tổng quát ở cuối",
      "Thứ tự nào cũng được",
      "Chỉ được phép có 1 khối catch"
    ],
    "correct": 1,
    "explanation": "Nếu đặt catch (Exception) lên đầu sẽ gây lỗi biên dịch vì che khuất các lớp con."
  },
  {
    "id": "b14-q6",
    "question": "[Câu 6] Điểm khác biệt cốt lõi giữa `string` và `char[]` trong C# là:",
    "options": [
      "string là mutable, char[] là immutable",
      "string là bất biến (immutable), char[] có thể sửa từng phần tử tại chỗ",
      "char[] không dùng được vòng lặp for",
      "Không khác nhau"
    ],
    "correct": 1,
    "explanation": "string không thể gán s[0] = 'A', còn char[] sửa trực tiếp được."
  },
  {
    "id": "b14-q7",
    "question": "[Câu 7] Vì sao nên dùng `StringBuilder` khi nối chuỗi nhiều lần trong vòng lặp?",
    "options": [
      "StringBuilder tạo bản sao mới mỗi lần nối",
      "StringBuilder dùng vùng đệm mutable trên Heap, tránh tạo rác bộ nhớ O(n^2)",
      "StringBuilder tự động mã hóa chuỗi",
      "Vì string không hỗ trợ toán tử +"
    ],
    "correct": 1,
    "explanation": "StringBuilder chỉnh sửa trực tiếp trên buffer nên nhanh hơn rất nhiều."
  },
  {
    "id": "b14-q8",
    "question": "[Câu 8] Phương thức nào kiểm tra chuỗi null, rỗng \"\" hoặc chỉ gồm toàn khoảng trắng \"   \"?",
    "options": [
      "string.IsEmpty()",
      "string.IsNullOrEmpty()",
      "string.IsNullOrWhiteSpace()",
      "string.IsBlank()"
    ],
    "correct": 2,
    "explanation": "IsNullOrWhiteSpace kiểm tra cả null, \"\" và chuỗi chỉ chứa whitespace."
  },
  {
    "id": "b14-q9",
    "question": "[Câu 9] Trong cấu trúc `try - catch - finally`, khối `finally` được thực thi khi nào?",
    "options": [
      "Chỉ khi không có lỗi",
      "Chỉ khi có ngoại lệ xảy ra",
      "Luôn luôn chạy dù có ngoại lệ hay không",
      "Chỉ chạy khi dùng return"
    ],
    "correct": 2,
    "explanation": "Khối finally luôn chạy để dọn dẹp tài nguyên."
  },
  {
    "id": "b14-q10",
    "question": "[Câu 10] Thứ tự đặt nhiều khối `catch` trong C# phải tuân theo quy tắc:",
    "options": [
      "Đặt catch (Exception) tổng quát lên đầu tiên",
      "Đặt các lớp Exception cụ thể (con) lên trước, Exception tổng quát ở cuối",
      "Thứ tự nào cũng được",
      "Chỉ được phép có 1 khối catch"
    ],
    "correct": 1,
    "explanation": "Nếu đặt catch (Exception) lên đầu sẽ gây lỗi biên dịch vì che khuất các lớp con."
  },
  {
    "id": "b14-q11",
    "question": "[Câu 11] Điểm khác biệt cốt lõi giữa `string` và `char[]` trong C# là:",
    "options": [
      "string là mutable, char[] là immutable",
      "string là bất biến (immutable), char[] có thể sửa từng phần tử tại chỗ",
      "char[] không dùng được vòng lặp for",
      "Không khác nhau"
    ],
    "correct": 1,
    "explanation": "string không thể gán s[0] = 'A', còn char[] sửa trực tiếp được."
  },
  {
    "id": "b14-q12",
    "question": "[Câu 12] Vì sao nên dùng `StringBuilder` khi nối chuỗi nhiều lần trong vòng lặp?",
    "options": [
      "StringBuilder tạo bản sao mới mỗi lần nối",
      "StringBuilder dùng vùng đệm mutable trên Heap, tránh tạo rác bộ nhớ O(n^2)",
      "StringBuilder tự động mã hóa chuỗi",
      "Vì string không hỗ trợ toán tử +"
    ],
    "correct": 1,
    "explanation": "StringBuilder chỉnh sửa trực tiếp trên buffer nên nhanh hơn rất nhiều."
  },
  {
    "id": "b14-q13",
    "question": "[Câu 13] Phương thức nào kiểm tra chuỗi null, rỗng \"\" hoặc chỉ gồm toàn khoảng trắng \"   \"?",
    "options": [
      "string.IsEmpty()",
      "string.IsNullOrEmpty()",
      "string.IsNullOrWhiteSpace()",
      "string.IsBlank()"
    ],
    "correct": 2,
    "explanation": "IsNullOrWhiteSpace kiểm tra cả null, \"\" và chuỗi chỉ chứa whitespace."
  },
  {
    "id": "b14-q14",
    "question": "[Câu 14] Trong cấu trúc `try - catch - finally`, khối `finally` được thực thi khi nào?",
    "options": [
      "Chỉ khi không có lỗi",
      "Chỉ khi có ngoại lệ xảy ra",
      "Luôn luôn chạy dù có ngoại lệ hay không",
      "Chỉ chạy khi dùng return"
    ],
    "correct": 2,
    "explanation": "Khối finally luôn chạy để dọn dẹp tài nguyên."
  },
  {
    "id": "b14-q15",
    "question": "[Câu 15] Thứ tự đặt nhiều khối `catch` trong C# phải tuân theo quy tắc:",
    "options": [
      "Đặt catch (Exception) tổng quát lên đầu tiên",
      "Đặt các lớp Exception cụ thể (con) lên trước, Exception tổng quát ở cuối",
      "Thứ tự nào cũng được",
      "Chỉ được phép có 1 khối catch"
    ],
    "correct": 1,
    "explanation": "Nếu đặt catch (Exception) lên đầu sẽ gây lỗi biên dịch vì che khuất các lớp con."
  },
  {
    "id": "b14-q16",
    "question": "[Câu 16] Điểm khác biệt cốt lõi giữa `string` và `char[]` trong C# là:",
    "options": [
      "string là mutable, char[] là immutable",
      "string là bất biến (immutable), char[] có thể sửa từng phần tử tại chỗ",
      "char[] không dùng được vòng lặp for",
      "Không khác nhau"
    ],
    "correct": 1,
    "explanation": "string không thể gán s[0] = 'A', còn char[] sửa trực tiếp được."
  },
  {
    "id": "b14-q17",
    "question": "[Câu 17] Vì sao nên dùng `StringBuilder` khi nối chuỗi nhiều lần trong vòng lặp?",
    "options": [
      "StringBuilder tạo bản sao mới mỗi lần nối",
      "StringBuilder dùng vùng đệm mutable trên Heap, tránh tạo rác bộ nhớ O(n^2)",
      "StringBuilder tự động mã hóa chuỗi",
      "Vì string không hỗ trợ toán tử +"
    ],
    "correct": 1,
    "explanation": "StringBuilder chỉnh sửa trực tiếp trên buffer nên nhanh hơn rất nhiều."
  },
  {
    "id": "b14-q18",
    "question": "[Câu 18] Phương thức nào kiểm tra chuỗi null, rỗng \"\" hoặc chỉ gồm toàn khoảng trắng \"   \"?",
    "options": [
      "string.IsEmpty()",
      "string.IsNullOrEmpty()",
      "string.IsNullOrWhiteSpace()",
      "string.IsBlank()"
    ],
    "correct": 2,
    "explanation": "IsNullOrWhiteSpace kiểm tra cả null, \"\" và chuỗi chỉ chứa whitespace."
  },
  {
    "id": "b14-q19",
    "question": "[Câu 19] Trong cấu trúc `try - catch - finally`, khối `finally` được thực thi khi nào?",
    "options": [
      "Chỉ khi không có lỗi",
      "Chỉ khi có ngoại lệ xảy ra",
      "Luôn luôn chạy dù có ngoại lệ hay không",
      "Chỉ chạy khi dùng return"
    ],
    "correct": 2,
    "explanation": "Khối finally luôn chạy để dọn dẹp tài nguyên."
  },
  {
    "id": "b14-q20",
    "question": "[Câu 20] Thứ tự đặt nhiều khối `catch` trong C# phải tuân theo quy tắc:",
    "options": [
      "Đặt catch (Exception) tổng quát lên đầu tiên",
      "Đặt các lớp Exception cụ thể (con) lên trước, Exception tổng quát ở cuối",
      "Thứ tự nào cũng được",
      "Chỉ được phép có 1 khối catch"
    ],
    "correct": 1,
    "explanation": "Nếu đặt catch (Exception) lên đầu sẽ gây lỗi biên dịch vì che khuất các lớp con."
  },
  {
    "id": "b14-q21",
    "question": "[Câu 21] Điểm khác biệt cốt lõi giữa `string` và `char[]` trong C# là:",
    "options": [
      "string là mutable, char[] là immutable",
      "string là bất biến (immutable), char[] có thể sửa từng phần tử tại chỗ",
      "char[] không dùng được vòng lặp for",
      "Không khác nhau"
    ],
    "correct": 1,
    "explanation": "string không thể gán s[0] = 'A', còn char[] sửa trực tiếp được."
  },
  {
    "id": "b14-q22",
    "question": "[Câu 22] Vì sao nên dùng `StringBuilder` khi nối chuỗi nhiều lần trong vòng lặp?",
    "options": [
      "StringBuilder tạo bản sao mới mỗi lần nối",
      "StringBuilder dùng vùng đệm mutable trên Heap, tránh tạo rác bộ nhớ O(n^2)",
      "StringBuilder tự động mã hóa chuỗi",
      "Vì string không hỗ trợ toán tử +"
    ],
    "correct": 1,
    "explanation": "StringBuilder chỉnh sửa trực tiếp trên buffer nên nhanh hơn rất nhiều."
  },
  {
    "id": "b14-q23",
    "question": "[Câu 23] Phương thức nào kiểm tra chuỗi null, rỗng \"\" hoặc chỉ gồm toàn khoảng trắng \"   \"?",
    "options": [
      "string.IsEmpty()",
      "string.IsNullOrEmpty()",
      "string.IsNullOrWhiteSpace()",
      "string.IsBlank()"
    ],
    "correct": 2,
    "explanation": "IsNullOrWhiteSpace kiểm tra cả null, \"\" và chuỗi chỉ chứa whitespace."
  },
  {
    "id": "b14-q24",
    "question": "[Câu 24] Trong cấu trúc `try - catch - finally`, khối `finally` được thực thi khi nào?",
    "options": [
      "Chỉ khi không có lỗi",
      "Chỉ khi có ngoại lệ xảy ra",
      "Luôn luôn chạy dù có ngoại lệ hay không",
      "Chỉ chạy khi dùng return"
    ],
    "correct": 2,
    "explanation": "Khối finally luôn chạy để dọn dẹp tài nguyên."
  },
  {
    "id": "b14-q25",
    "question": "[Câu 25] Thứ tự đặt nhiều khối `catch` trong C# phải tuân theo quy tắc:",
    "options": [
      "Đặt catch (Exception) tổng quát lên đầu tiên",
      "Đặt các lớp Exception cụ thể (con) lên trước, Exception tổng quát ở cuối",
      "Thứ tự nào cũng được",
      "Chỉ được phép có 1 khối catch"
    ],
    "correct": 1,
    "explanation": "Nếu đặt catch (Exception) lên đầu sẽ gây lỗi biên dịch vì che khuất các lớp con."
  },
  {
    "id": "b14-q26",
    "question": "[Câu 26] Điểm khác biệt cốt lõi giữa `string` và `char[]` trong C# là:",
    "options": [
      "string là mutable, char[] là immutable",
      "string là bất biến (immutable), char[] có thể sửa từng phần tử tại chỗ",
      "char[] không dùng được vòng lặp for",
      "Không khác nhau"
    ],
    "correct": 1,
    "explanation": "string không thể gán s[0] = 'A', còn char[] sửa trực tiếp được."
  },
  {
    "id": "b14-q27",
    "question": "[Câu 27] Vì sao nên dùng `StringBuilder` khi nối chuỗi nhiều lần trong vòng lặp?",
    "options": [
      "StringBuilder tạo bản sao mới mỗi lần nối",
      "StringBuilder dùng vùng đệm mutable trên Heap, tránh tạo rác bộ nhớ O(n^2)",
      "StringBuilder tự động mã hóa chuỗi",
      "Vì string không hỗ trợ toán tử +"
    ],
    "correct": 1,
    "explanation": "StringBuilder chỉnh sửa trực tiếp trên buffer nên nhanh hơn rất nhiều."
  },
  {
    "id": "b14-q28",
    "question": "[Câu 28] Phương thức nào kiểm tra chuỗi null, rỗng \"\" hoặc chỉ gồm toàn khoảng trắng \"   \"?",
    "options": [
      "string.IsEmpty()",
      "string.IsNullOrEmpty()",
      "string.IsNullOrWhiteSpace()",
      "string.IsBlank()"
    ],
    "correct": 2,
    "explanation": "IsNullOrWhiteSpace kiểm tra cả null, \"\" và chuỗi chỉ chứa whitespace."
  },
  {
    "id": "b14-q29",
    "question": "[Câu 29] Trong cấu trúc `try - catch - finally`, khối `finally` được thực thi khi nào?",
    "options": [
      "Chỉ khi không có lỗi",
      "Chỉ khi có ngoại lệ xảy ra",
      "Luôn luôn chạy dù có ngoại lệ hay không",
      "Chỉ chạy khi dùng return"
    ],
    "correct": 2,
    "explanation": "Khối finally luôn chạy để dọn dẹp tài nguyên."
  },
  {
    "id": "b14-q30",
    "question": "[Câu 30] Thứ tự đặt nhiều khối `catch` trong C# phải tuân theo quy tắc:",
    "options": [
      "Đặt catch (Exception) tổng quát lên đầu tiên",
      "Đặt các lớp Exception cụ thể (con) lên trước, Exception tổng quát ở cuối",
      "Thứ tự nào cũng được",
      "Chỉ được phép có 1 khối catch"
    ],
    "correct": 1,
    "explanation": "Nếu đặt catch (Exception) lên đầu sẽ gây lỗi biên dịch vì che khuất các lớp con."
  }
];


const QUIZ_BUOI_15 = [
  {
    "id": "b15-q1",
    "question": "Khi sắp xếp Mảng Song Song (`names[]` và `scores[]`) theo điểm giảm dần, ta phải:",
    "options": [
      "Chỉ hoán đổi scores[i] và scores[j]",
      "Hoán đổi đồng bộ cả scores[i]<->scores[j] lẫn names[i]<->names[j]",
      "Xóa mảng names[] trước khi sắp xếp",
      "Chuyển sang dùng mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Phải hoán đổi đồng bộ để giữ đúng cặp (Tên, Điểm)."
  },
  {
    "id": "b15-q2",
    "question": "Trong bài toán đặt vé rạp chiếu phim `char[5, 8]`, nhập tọa độ `(9, 9)` sẽ phát sinh ngoại lệ nào?",
    "options": [
      "FormatException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "NullReferenceException"
    ],
    "correct": 1,
    "explanation": "Chỉ số 9 vượt quá kích thước 5x8 gây IndexOutOfRangeException."
  },
  {
    "id": "b15-q3",
    "question": "Khi tách các trường dữ liệu từ dòng `\"SP01 | Ban phim | 1500000 | 2\"`, ta dùng:",
    "options": [
      "line.Substring(\"|\")",
      "line.Split('|') kết hợp Trim()",
      "line.Replace('|', ' ')",
      "line.IndexOf('|')"
    ],
    "correct": 1,
    "explanation": "Split('|') tách thành mảng các trường và Trim() làm sạch khoảng trắng hai đầu."
  },
  {
    "id": "b15-q4",
    "question": "Để tránh 1 dòng CSV bị lỗi làm dừng toàn bộ chương trình xử lý lô đơn hàng, ta nên:",
    "options": [
      "Bỏ qua không kiểm tra",
      "Bọc logic parse từng dòng trong khối try-catch bên trong vòng lặp",
      "Dùng goto nhảy ra ngoài Main",
      "Đặt try-catch bên ngoài vòng lặp"
    ],
    "correct": 1,
    "explanation": "Đặt try-catch cho từng dòng giúp ghi nhận lỗi dòng đó rồi tiếp tục dòng kế tiếp."
  },
  {
    "id": "b15-q5",
    "question": "Kiểu dữ liệu nào chuẩn nhất để cộng dồn doanh thu tiền tệ VNĐ?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal tránh sai số nhị phân cho các phép tính tài chính."
  },
  {
    "id": "b15-q6",
    "question": "[Câu 6] Khi sắp xếp Mảng Song Song (`names[]` và `scores[]`) theo điểm giảm dần, ta phải:",
    "options": [
      "Chỉ hoán đổi scores[i] và scores[j]",
      "Hoán đổi đồng bộ cả scores[i]<->scores[j] lẫn names[i]<->names[j]",
      "Xóa mảng names[] trước khi sắp xếp",
      "Chuyển sang dùng mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Phải hoán đổi đồng bộ để giữ đúng cặp (Tên, Điểm)."
  },
  {
    "id": "b15-q7",
    "question": "[Câu 7] Trong bài toán đặt vé rạp chiếu phim `char[5, 8]`, nhập tọa độ `(9, 9)` sẽ phát sinh ngoại lệ nào?",
    "options": [
      "FormatException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "NullReferenceException"
    ],
    "correct": 1,
    "explanation": "Chỉ số 9 vượt quá kích thước 5x8 gây IndexOutOfRangeException."
  },
  {
    "id": "b15-q8",
    "question": "[Câu 8] Khi tách các trường dữ liệu từ dòng `\"SP01 | Ban phim | 1500000 | 2\"`, ta dùng:",
    "options": [
      "line.Substring(\"|\")",
      "line.Split('|') kết hợp Trim()",
      "line.Replace('|', ' ')",
      "line.IndexOf('|')"
    ],
    "correct": 1,
    "explanation": "Split('|') tách thành mảng các trường và Trim() làm sạch khoảng trắng hai đầu."
  },
  {
    "id": "b15-q9",
    "question": "[Câu 9] Để tránh 1 dòng CSV bị lỗi làm dừng toàn bộ chương trình xử lý lô đơn hàng, ta nên:",
    "options": [
      "Bỏ qua không kiểm tra",
      "Bọc logic parse từng dòng trong khối try-catch bên trong vòng lặp",
      "Dùng goto nhảy ra ngoài Main",
      "Đặt try-catch bên ngoài vòng lặp"
    ],
    "correct": 1,
    "explanation": "Đặt try-catch cho từng dòng giúp ghi nhận lỗi dòng đó rồi tiếp tục dòng kế tiếp."
  },
  {
    "id": "b15-q10",
    "question": "[Câu 10] Kiểu dữ liệu nào chuẩn nhất để cộng dồn doanh thu tiền tệ VNĐ?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal tránh sai số nhị phân cho các phép tính tài chính."
  },
  {
    "id": "b15-q11",
    "question": "[Câu 11] Khi sắp xếp Mảng Song Song (`names[]` và `scores[]`) theo điểm giảm dần, ta phải:",
    "options": [
      "Chỉ hoán đổi scores[i] và scores[j]",
      "Hoán đổi đồng bộ cả scores[i]<->scores[j] lẫn names[i]<->names[j]",
      "Xóa mảng names[] trước khi sắp xếp",
      "Chuyển sang dùng mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Phải hoán đổi đồng bộ để giữ đúng cặp (Tên, Điểm)."
  },
  {
    "id": "b15-q12",
    "question": "[Câu 12] Trong bài toán đặt vé rạp chiếu phim `char[5, 8]`, nhập tọa độ `(9, 9)` sẽ phát sinh ngoại lệ nào?",
    "options": [
      "FormatException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "NullReferenceException"
    ],
    "correct": 1,
    "explanation": "Chỉ số 9 vượt quá kích thước 5x8 gây IndexOutOfRangeException."
  },
  {
    "id": "b15-q13",
    "question": "[Câu 13] Khi tách các trường dữ liệu từ dòng `\"SP01 | Ban phim | 1500000 | 2\"`, ta dùng:",
    "options": [
      "line.Substring(\"|\")",
      "line.Split('|') kết hợp Trim()",
      "line.Replace('|', ' ')",
      "line.IndexOf('|')"
    ],
    "correct": 1,
    "explanation": "Split('|') tách thành mảng các trường và Trim() làm sạch khoảng trắng hai đầu."
  },
  {
    "id": "b15-q14",
    "question": "[Câu 14] Để tránh 1 dòng CSV bị lỗi làm dừng toàn bộ chương trình xử lý lô đơn hàng, ta nên:",
    "options": [
      "Bỏ qua không kiểm tra",
      "Bọc logic parse từng dòng trong khối try-catch bên trong vòng lặp",
      "Dùng goto nhảy ra ngoài Main",
      "Đặt try-catch bên ngoài vòng lặp"
    ],
    "correct": 1,
    "explanation": "Đặt try-catch cho từng dòng giúp ghi nhận lỗi dòng đó rồi tiếp tục dòng kế tiếp."
  },
  {
    "id": "b15-q15",
    "question": "[Câu 15] Kiểu dữ liệu nào chuẩn nhất để cộng dồn doanh thu tiền tệ VNĐ?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal tránh sai số nhị phân cho các phép tính tài chính."
  },
  {
    "id": "b15-q16",
    "question": "[Câu 16] Khi sắp xếp Mảng Song Song (`names[]` và `scores[]`) theo điểm giảm dần, ta phải:",
    "options": [
      "Chỉ hoán đổi scores[i] và scores[j]",
      "Hoán đổi đồng bộ cả scores[i]<->scores[j] lẫn names[i]<->names[j]",
      "Xóa mảng names[] trước khi sắp xếp",
      "Chuyển sang dùng mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Phải hoán đổi đồng bộ để giữ đúng cặp (Tên, Điểm)."
  },
  {
    "id": "b15-q17",
    "question": "[Câu 17] Trong bài toán đặt vé rạp chiếu phim `char[5, 8]`, nhập tọa độ `(9, 9)` sẽ phát sinh ngoại lệ nào?",
    "options": [
      "FormatException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "NullReferenceException"
    ],
    "correct": 1,
    "explanation": "Chỉ số 9 vượt quá kích thước 5x8 gây IndexOutOfRangeException."
  },
  {
    "id": "b15-q18",
    "question": "[Câu 18] Khi tách các trường dữ liệu từ dòng `\"SP01 | Ban phim | 1500000 | 2\"`, ta dùng:",
    "options": [
      "line.Substring(\"|\")",
      "line.Split('|') kết hợp Trim()",
      "line.Replace('|', ' ')",
      "line.IndexOf('|')"
    ],
    "correct": 1,
    "explanation": "Split('|') tách thành mảng các trường và Trim() làm sạch khoảng trắng hai đầu."
  },
  {
    "id": "b15-q19",
    "question": "[Câu 19] Để tránh 1 dòng CSV bị lỗi làm dừng toàn bộ chương trình xử lý lô đơn hàng, ta nên:",
    "options": [
      "Bỏ qua không kiểm tra",
      "Bọc logic parse từng dòng trong khối try-catch bên trong vòng lặp",
      "Dùng goto nhảy ra ngoài Main",
      "Đặt try-catch bên ngoài vòng lặp"
    ],
    "correct": 1,
    "explanation": "Đặt try-catch cho từng dòng giúp ghi nhận lỗi dòng đó rồi tiếp tục dòng kế tiếp."
  },
  {
    "id": "b15-q20",
    "question": "[Câu 20] Kiểu dữ liệu nào chuẩn nhất để cộng dồn doanh thu tiền tệ VNĐ?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal tránh sai số nhị phân cho các phép tính tài chính."
  },
  {
    "id": "b15-q21",
    "question": "[Câu 21] Khi sắp xếp Mảng Song Song (`names[]` và `scores[]`) theo điểm giảm dần, ta phải:",
    "options": [
      "Chỉ hoán đổi scores[i] và scores[j]",
      "Hoán đổi đồng bộ cả scores[i]<->scores[j] lẫn names[i]<->names[j]",
      "Xóa mảng names[] trước khi sắp xếp",
      "Chuyển sang dùng mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Phải hoán đổi đồng bộ để giữ đúng cặp (Tên, Điểm)."
  },
  {
    "id": "b15-q22",
    "question": "[Câu 22] Trong bài toán đặt vé rạp chiếu phim `char[5, 8]`, nhập tọa độ `(9, 9)` sẽ phát sinh ngoại lệ nào?",
    "options": [
      "FormatException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "NullReferenceException"
    ],
    "correct": 1,
    "explanation": "Chỉ số 9 vượt quá kích thước 5x8 gây IndexOutOfRangeException."
  },
  {
    "id": "b15-q23",
    "question": "[Câu 23] Khi tách các trường dữ liệu từ dòng `\"SP01 | Ban phim | 1500000 | 2\"`, ta dùng:",
    "options": [
      "line.Substring(\"|\")",
      "line.Split('|') kết hợp Trim()",
      "line.Replace('|', ' ')",
      "line.IndexOf('|')"
    ],
    "correct": 1,
    "explanation": "Split('|') tách thành mảng các trường và Trim() làm sạch khoảng trắng hai đầu."
  },
  {
    "id": "b15-q24",
    "question": "[Câu 24] Để tránh 1 dòng CSV bị lỗi làm dừng toàn bộ chương trình xử lý lô đơn hàng, ta nên:",
    "options": [
      "Bỏ qua không kiểm tra",
      "Bọc logic parse từng dòng trong khối try-catch bên trong vòng lặp",
      "Dùng goto nhảy ra ngoài Main",
      "Đặt try-catch bên ngoài vòng lặp"
    ],
    "correct": 1,
    "explanation": "Đặt try-catch cho từng dòng giúp ghi nhận lỗi dòng đó rồi tiếp tục dòng kế tiếp."
  },
  {
    "id": "b15-q25",
    "question": "[Câu 25] Kiểu dữ liệu nào chuẩn nhất để cộng dồn doanh thu tiền tệ VNĐ?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal tránh sai số nhị phân cho các phép tính tài chính."
  },
  {
    "id": "b15-q26",
    "question": "[Câu 26] Khi sắp xếp Mảng Song Song (`names[]` và `scores[]`) theo điểm giảm dần, ta phải:",
    "options": [
      "Chỉ hoán đổi scores[i] và scores[j]",
      "Hoán đổi đồng bộ cả scores[i]<->scores[j] lẫn names[i]<->names[j]",
      "Xóa mảng names[] trước khi sắp xếp",
      "Chuyển sang dùng mảng 2 chiều"
    ],
    "correct": 1,
    "explanation": "Phải hoán đổi đồng bộ để giữ đúng cặp (Tên, Điểm)."
  },
  {
    "id": "b15-q27",
    "question": "[Câu 27] Trong bài toán đặt vé rạp chiếu phim `char[5, 8]`, nhập tọa độ `(9, 9)` sẽ phát sinh ngoại lệ nào?",
    "options": [
      "FormatException",
      "IndexOutOfRangeException",
      "DivideByZeroException",
      "NullReferenceException"
    ],
    "correct": 1,
    "explanation": "Chỉ số 9 vượt quá kích thước 5x8 gây IndexOutOfRangeException."
  },
  {
    "id": "b15-q28",
    "question": "[Câu 28] Khi tách các trường dữ liệu từ dòng `\"SP01 | Ban phim | 1500000 | 2\"`, ta dùng:",
    "options": [
      "line.Substring(\"|\")",
      "line.Split('|') kết hợp Trim()",
      "line.Replace('|', ' ')",
      "line.IndexOf('|')"
    ],
    "correct": 1,
    "explanation": "Split('|') tách thành mảng các trường và Trim() làm sạch khoảng trắng hai đầu."
  },
  {
    "id": "b15-q29",
    "question": "[Câu 29] Để tránh 1 dòng CSV bị lỗi làm dừng toàn bộ chương trình xử lý lô đơn hàng, ta nên:",
    "options": [
      "Bỏ qua không kiểm tra",
      "Bọc logic parse từng dòng trong khối try-catch bên trong vòng lặp",
      "Dùng goto nhảy ra ngoài Main",
      "Đặt try-catch bên ngoài vòng lặp"
    ],
    "correct": 1,
    "explanation": "Đặt try-catch cho từng dòng giúp ghi nhận lỗi dòng đó rồi tiếp tục dòng kế tiếp."
  },
  {
    "id": "b15-q30",
    "question": "[Câu 30] Kiểu dữ liệu nào chuẩn nhất để cộng dồn doanh thu tiền tệ VNĐ?",
    "options": [
      "float",
      "double",
      "decimal",
      "byte"
    ],
    "correct": 2,
    "explanation": "decimal tránh sai số nhị phân cho các phép tính tài chính."
  }
];


const QUIZ_BUOI_20 = [
  {
    "id": "b20-q1",
    "question": "Trong Lưu đồ thuật toán (Câu 1), hình nào dùng để biểu diễn lệnh Nhập/Xuất dữ liệu?",
    "options": [
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thoi",
      "Hình Oval"
    ],
    "correct": 1,
    "explanation": "Hình bình hành dùng cho Nhập/Xuất (Input/Output), Hình thoi cho Điều kiện, Hình Oval cho Bắt đầu/Kết thúc."
  },
  {
    "id": "b20-q2",
    "question": "Khi ép người dùng nhập số nguyên dương `n > 0` (Câu 2), vòng lặp nào chuẩn nhất?",
    "options": [
      "for",
      "while",
      "do...while (kiểm tra n <= 0 thì nhập lại)",
      "switch"
    ],
    "correct": 2,
    "explanation": "do...while chạy ít nhất 1 lần và lặp lại nếu n <= 0."
  },
  {
    "id": "b20-q3",
    "question": "Để dùng `ArrayList` và `Stack` ở Câu 3, bắt buộc phải khai báo thư viện nào?",
    "options": [
      "using System.Text;",
      "using System.Collections;",
      "using System.IO;",
      "using System.Linq;"
    ],
    "correct": 1,
    "explanation": "ArrayList và Stack (non-generic) nằm trong System.Collections."
  },
  {
    "id": "b20-q4",
    "question": "Trong `Stack`, phương thức nào kiểm tra phần tử đã tồn tại chưa trước khi `Push()`?",
    "options": [
      "st.Has()",
      "st.Exists()",
      "st.Contains()",
      "st.IndexOf()"
    ],
    "correct": 2,
    "explanation": "st.Contains(x) trả về true nếu x đã có trong Stack."
  },
  {
    "id": "b20-q5",
    "question": "Trong Câu 4 (4.0 điểm), lỗi phổ biến nhất khiến sinh viên mất tới 3.0 điểm là:",
    "options": [
      "Quên ghi comment",
      "Viết toàn bộ code vào Main() mà không tách thành các hàm static",
      "Dùng biến double thay vì float",
      "In thiếu dấu cách"
    ],
    "correct": 1,
    "explanation": "Phải tách đúng các hàm static theo từng ý a, b, c rồi gọi trong Main() ở ý d."
  },
  {
    "id": "b20-q6",
    "question": "[Câu 6] Trong Lưu đồ thuật toán (Câu 1), hình nào dùng để biểu diễn lệnh Nhập/Xuất dữ liệu?",
    "options": [
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thoi",
      "Hình Oval"
    ],
    "correct": 1,
    "explanation": "Hình bình hành dùng cho Nhập/Xuất (Input/Output), Hình thoi cho Điều kiện, Hình Oval cho Bắt đầu/Kết thúc."
  },
  {
    "id": "b20-q7",
    "question": "[Câu 7] Khi ép người dùng nhập số nguyên dương `n > 0` (Câu 2), vòng lặp nào chuẩn nhất?",
    "options": [
      "for",
      "while",
      "do...while (kiểm tra n <= 0 thì nhập lại)",
      "switch"
    ],
    "correct": 2,
    "explanation": "do...while chạy ít nhất 1 lần và lặp lại nếu n <= 0."
  },
  {
    "id": "b20-q8",
    "question": "[Câu 8] Để dùng `ArrayList` và `Stack` ở Câu 3, bắt buộc phải khai báo thư viện nào?",
    "options": [
      "using System.Text;",
      "using System.Collections;",
      "using System.IO;",
      "using System.Linq;"
    ],
    "correct": 1,
    "explanation": "ArrayList và Stack (non-generic) nằm trong System.Collections."
  },
  {
    "id": "b20-q9",
    "question": "[Câu 9] Trong `Stack`, phương thức nào kiểm tra phần tử đã tồn tại chưa trước khi `Push()`?",
    "options": [
      "st.Has()",
      "st.Exists()",
      "st.Contains()",
      "st.IndexOf()"
    ],
    "correct": 2,
    "explanation": "st.Contains(x) trả về true nếu x đã có trong Stack."
  },
  {
    "id": "b20-q10",
    "question": "[Câu 10] Trong Câu 4 (4.0 điểm), lỗi phổ biến nhất khiến sinh viên mất tới 3.0 điểm là:",
    "options": [
      "Quên ghi comment",
      "Viết toàn bộ code vào Main() mà không tách thành các hàm static",
      "Dùng biến double thay vì float",
      "In thiếu dấu cách"
    ],
    "correct": 1,
    "explanation": "Phải tách đúng các hàm static theo từng ý a, b, c rồi gọi trong Main() ở ý d."
  },
  {
    "id": "b20-q11",
    "question": "[Câu 11] Trong Lưu đồ thuật toán (Câu 1), hình nào dùng để biểu diễn lệnh Nhập/Xuất dữ liệu?",
    "options": [
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thoi",
      "Hình Oval"
    ],
    "correct": 1,
    "explanation": "Hình bình hành dùng cho Nhập/Xuất (Input/Output), Hình thoi cho Điều kiện, Hình Oval cho Bắt đầu/Kết thúc."
  },
  {
    "id": "b20-q12",
    "question": "[Câu 12] Khi ép người dùng nhập số nguyên dương `n > 0` (Câu 2), vòng lặp nào chuẩn nhất?",
    "options": [
      "for",
      "while",
      "do...while (kiểm tra n <= 0 thì nhập lại)",
      "switch"
    ],
    "correct": 2,
    "explanation": "do...while chạy ít nhất 1 lần và lặp lại nếu n <= 0."
  },
  {
    "id": "b20-q13",
    "question": "[Câu 13] Để dùng `ArrayList` và `Stack` ở Câu 3, bắt buộc phải khai báo thư viện nào?",
    "options": [
      "using System.Text;",
      "using System.Collections;",
      "using System.IO;",
      "using System.Linq;"
    ],
    "correct": 1,
    "explanation": "ArrayList và Stack (non-generic) nằm trong System.Collections."
  },
  {
    "id": "b20-q14",
    "question": "[Câu 14] Trong `Stack`, phương thức nào kiểm tra phần tử đã tồn tại chưa trước khi `Push()`?",
    "options": [
      "st.Has()",
      "st.Exists()",
      "st.Contains()",
      "st.IndexOf()"
    ],
    "correct": 2,
    "explanation": "st.Contains(x) trả về true nếu x đã có trong Stack."
  },
  {
    "id": "b20-q15",
    "question": "[Câu 15] Trong Câu 4 (4.0 điểm), lỗi phổ biến nhất khiến sinh viên mất tới 3.0 điểm là:",
    "options": [
      "Quên ghi comment",
      "Viết toàn bộ code vào Main() mà không tách thành các hàm static",
      "Dùng biến double thay vì float",
      "In thiếu dấu cách"
    ],
    "correct": 1,
    "explanation": "Phải tách đúng các hàm static theo từng ý a, b, c rồi gọi trong Main() ở ý d."
  },
  {
    "id": "b20-q16",
    "question": "[Câu 16] Trong Lưu đồ thuật toán (Câu 1), hình nào dùng để biểu diễn lệnh Nhập/Xuất dữ liệu?",
    "options": [
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thoi",
      "Hình Oval"
    ],
    "correct": 1,
    "explanation": "Hình bình hành dùng cho Nhập/Xuất (Input/Output), Hình thoi cho Điều kiện, Hình Oval cho Bắt đầu/Kết thúc."
  },
  {
    "id": "b20-q17",
    "question": "[Câu 17] Khi ép người dùng nhập số nguyên dương `n > 0` (Câu 2), vòng lặp nào chuẩn nhất?",
    "options": [
      "for",
      "while",
      "do...while (kiểm tra n <= 0 thì nhập lại)",
      "switch"
    ],
    "correct": 2,
    "explanation": "do...while chạy ít nhất 1 lần và lặp lại nếu n <= 0."
  },
  {
    "id": "b20-q18",
    "question": "[Câu 18] Để dùng `ArrayList` và `Stack` ở Câu 3, bắt buộc phải khai báo thư viện nào?",
    "options": [
      "using System.Text;",
      "using System.Collections;",
      "using System.IO;",
      "using System.Linq;"
    ],
    "correct": 1,
    "explanation": "ArrayList và Stack (non-generic) nằm trong System.Collections."
  },
  {
    "id": "b20-q19",
    "question": "[Câu 19] Trong `Stack`, phương thức nào kiểm tra phần tử đã tồn tại chưa trước khi `Push()`?",
    "options": [
      "st.Has()",
      "st.Exists()",
      "st.Contains()",
      "st.IndexOf()"
    ],
    "correct": 2,
    "explanation": "st.Contains(x) trả về true nếu x đã có trong Stack."
  },
  {
    "id": "b20-q20",
    "question": "[Câu 20] Trong Câu 4 (4.0 điểm), lỗi phổ biến nhất khiến sinh viên mất tới 3.0 điểm là:",
    "options": [
      "Quên ghi comment",
      "Viết toàn bộ code vào Main() mà không tách thành các hàm static",
      "Dùng biến double thay vì float",
      "In thiếu dấu cách"
    ],
    "correct": 1,
    "explanation": "Phải tách đúng các hàm static theo từng ý a, b, c rồi gọi trong Main() ở ý d."
  },
  {
    "id": "b20-q21",
    "question": "[Câu 21] Trong Lưu đồ thuật toán (Câu 1), hình nào dùng để biểu diễn lệnh Nhập/Xuất dữ liệu?",
    "options": [
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thoi",
      "Hình Oval"
    ],
    "correct": 1,
    "explanation": "Hình bình hành dùng cho Nhập/Xuất (Input/Output), Hình thoi cho Điều kiện, Hình Oval cho Bắt đầu/Kết thúc."
  },
  {
    "id": "b20-q22",
    "question": "[Câu 22] Khi ép người dùng nhập số nguyên dương `n > 0` (Câu 2), vòng lặp nào chuẩn nhất?",
    "options": [
      "for",
      "while",
      "do...while (kiểm tra n <= 0 thì nhập lại)",
      "switch"
    ],
    "correct": 2,
    "explanation": "do...while chạy ít nhất 1 lần và lặp lại nếu n <= 0."
  },
  {
    "id": "b20-q23",
    "question": "[Câu 23] Để dùng `ArrayList` và `Stack` ở Câu 3, bắt buộc phải khai báo thư viện nào?",
    "options": [
      "using System.Text;",
      "using System.Collections;",
      "using System.IO;",
      "using System.Linq;"
    ],
    "correct": 1,
    "explanation": "ArrayList và Stack (non-generic) nằm trong System.Collections."
  },
  {
    "id": "b20-q24",
    "question": "[Câu 24] Trong `Stack`, phương thức nào kiểm tra phần tử đã tồn tại chưa trước khi `Push()`?",
    "options": [
      "st.Has()",
      "st.Exists()",
      "st.Contains()",
      "st.IndexOf()"
    ],
    "correct": 2,
    "explanation": "st.Contains(x) trả về true nếu x đã có trong Stack."
  },
  {
    "id": "b20-q25",
    "question": "[Câu 25] Trong Câu 4 (4.0 điểm), lỗi phổ biến nhất khiến sinh viên mất tới 3.0 điểm là:",
    "options": [
      "Quên ghi comment",
      "Viết toàn bộ code vào Main() mà không tách thành các hàm static",
      "Dùng biến double thay vì float",
      "In thiếu dấu cách"
    ],
    "correct": 1,
    "explanation": "Phải tách đúng các hàm static theo từng ý a, b, c rồi gọi trong Main() ở ý d."
  },
  {
    "id": "b20-q26",
    "question": "[Câu 26] Trong Lưu đồ thuật toán (Câu 1), hình nào dùng để biểu diễn lệnh Nhập/Xuất dữ liệu?",
    "options": [
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thoi",
      "Hình Oval"
    ],
    "correct": 1,
    "explanation": "Hình bình hành dùng cho Nhập/Xuất (Input/Output), Hình thoi cho Điều kiện, Hình Oval cho Bắt đầu/Kết thúc."
  },
  {
    "id": "b20-q27",
    "question": "[Câu 27] Khi ép người dùng nhập số nguyên dương `n > 0` (Câu 2), vòng lặp nào chuẩn nhất?",
    "options": [
      "for",
      "while",
      "do...while (kiểm tra n <= 0 thì nhập lại)",
      "switch"
    ],
    "correct": 2,
    "explanation": "do...while chạy ít nhất 1 lần và lặp lại nếu n <= 0."
  },
  {
    "id": "b20-q28",
    "question": "[Câu 28] Để dùng `ArrayList` và `Stack` ở Câu 3, bắt buộc phải khai báo thư viện nào?",
    "options": [
      "using System.Text;",
      "using System.Collections;",
      "using System.IO;",
      "using System.Linq;"
    ],
    "correct": 1,
    "explanation": "ArrayList và Stack (non-generic) nằm trong System.Collections."
  },
  {
    "id": "b20-q29",
    "question": "[Câu 29] Trong `Stack`, phương thức nào kiểm tra phần tử đã tồn tại chưa trước khi `Push()`?",
    "options": [
      "st.Has()",
      "st.Exists()",
      "st.Contains()",
      "st.IndexOf()"
    ],
    "correct": 2,
    "explanation": "st.Contains(x) trả về true nếu x đã có trong Stack."
  },
  {
    "id": "b20-q30",
    "question": "[Câu 30] Trong Câu 4 (4.0 điểm), lỗi phổ biến nhất khiến sinh viên mất tới 3.0 điểm là:",
    "options": [
      "Quên ghi comment",
      "Viết toàn bộ code vào Main() mà không tách thành các hàm static",
      "Dùng biến double thay vì float",
      "In thiếu dấu cách"
    ],
    "correct": 1,
    "explanation": "Phải tách đúng các hàm static theo từng ý a, b, c rồi gọi trong Main() ở ý d."
  }
];
