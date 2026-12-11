// Auto-generated slide transcripts for Buoi 09 (44 slides from slide_Buoi09.pdf)
const SLIDE_TRANSCRIPTS_BUOI_09 = {
  "1": {
    "title": "Chương 4: Cấu Trúc Điều Khiển (Phần 2) — Cơn Ác Mộng Menu If–Else If",
    "speaker1": "Chào mừng lớp IT26M quay lại môn Kỹ thuật Lập trình C#! Ở Buổi 8 ta đã nắm vững lưu đồ, mã giả và rẽ nhánh If–Else. Sang Buổi 9, hãy nhìn ngay bài toán mở đầu trên slide: khi phải xử lý 12 tháng hay menu 10 lựa chọn mà viết lặp lại chuỗi else if dài ngoằng thì code vừa rối mắt, vừa dễ gõ nhầm điều kiện.",
    "speaker2": "Dạ chào Thầy! Nhìn hai khung so sánh trên slide thấy rõ sự khác biệt luôn ạ: bên trái lặp lại else if tới 12 lần, còn bên phải gom bằng switch–case đọc một lượt là hiểu ngay bảng ánh xạ!"
  },
  "2": {
    "title": "Mục Tiêu Bài Học & 4 Chuẩn Đầu Ra Buổi 09 (CLOs 9.1 – 9.4)",
    "speaker1": "Buổi học 9 tập trung vào 4 chuẩn đầu ra cốt lõi: CLO 9.1 trình bày cú pháp, sơ đồ UML Fig. 6.10 và cơ chế điều phối switch–case–break–default; CLO 9.2 làm chủ switch trên int, char, string, enum cùng Case Stacking và luật cấm fall-through CS0163; CLO 9.3 thuộc làu 6 tiêu chí so sánh If–Else If vs Switch; và CLO 9.4 viết được Menu kết hợp switch Expression hiện đại.",
    "speaker2": "Em thấy khung cúp vàng bên dưới nhắc luôn: đây chính là câu hỏi tự luận kinh điển trong Ngân hàng Đề thi Cuối kỳ CLO2 đúng không Thầy?"
  },
  "3": {
    "title": "Tiến Trình Giảng Dạy 3 Tiết Tích Hợp (135 Phút)",
    "speaker1": "Đúng vậy! Ta phân bổ 135 phút làm 3 tiết rõ ràng: Tiết 1 học giải phẫu cú pháp switch, luật CS0150, CS0152, CS0163 và Case Stacking; Tiết 2 xử lý char, string, enum, switch Expression C# 8–12 cùng bảng 6 tiêu chí CLO2 và 4 bẫy lỗi; Tiết 3 thiết kế Menu-Driven App, tính phí trạm BOT và giải Mini-Lab Quầy Order Đồ Uống IT26M.",
    "speaker2": "Và lưu ý ở cuối slide vẫn nhắc vòng lặp while hay for để lặp lại menu sẽ học chuyên sâu ở Buổi 10, còn buổi này mình tập trung thiết kế xử lý trọn vẹn từng lựa chọn trước ạ!"
  },
  "4": {
    "title": "Mục 4.5 — Giải Phẫu Cú Pháp Cấu Trúc Điều Khiển switch–case",
    "speaker1": "Nhìn cấu trúc tổng quát trên slide: từ khóa switch đặt biểu thức selector trong ngoặc tròn để tính giá trị đúng một lần ở đầu khối, rồi đem so khớp bằng với các nhãn case. Sau giá trị hằng ở case là dấu hai chấm, thân lệnh kết thúc bằng break hoặc return, và cuối cùng là nhánh default dự phòng.",
    "speaker2": "Thầy ơi, em chú ý phần giải thích break ghi là thân case không bắt buộc ngoặc nhọn nhưng cần đóng bằng break hoặc return, còn default thì tùy chọn nhưng nên luôn đặt ở cuối khối để an toàn đúng không ạ?"
  },
  "5": {
    "title": "Sơ Đồ Hoạt Động UML (Fig. 6.10) & Flowchart Chuẩn",
    "speaker1": "Theo hình Fig. 6.10 giáo trình Deitel bên trái, switch thực chất kiểm tra tuần tự nhãn a, nhãn b đến nhãn z; hễ khớp nhánh nào thì thực hiện hành động rồi gặp break nhảy thẳng xuống điểm hợp nhất cuối khối. Còn theo nguyên lý Single-Entry Single-Exit khi vẽ Flowchart CLO3, ta nối chuỗi hình thoi kiểm tra x bằng c1, c2 dọc xuống và gom hết về một khối Oval Kết thúc.",
    "speaker2": "Nhờ đối chiếu hai sơ đồ này mà tụi em không còn vẽ nhầm ký hiệu khi gặp câu hỏi vẽ lưu đồ cho cấu trúc lựa chọn đa nhánh trên giấy thi nữa ạ!"
  },
  "6": {
    "title": "Kiểu Dữ Liệu Của Biểu Thức Selector: Chuẩn & Bẫy Số Thực",
    "speaker1": "Trong switch cổ điển, 4 nhóm kiểu dùng chuẩn nhất gồm: số nguyên int hoặc byte, ký tự char đặt trong nháy đơn, chuỗi string, và kiểu liệt kê enum. Đặc biệt cảnh giác bẫy số thực bên phải: đừng bao giờ đem double gpa hay phép cộng 0.1 cộng 0.2 đi khớp nhãn case 0.3 vì sai số dấu phẩy động IEEE-754 sẽ làm điều kiện bị trượt sang nhánh False.",
    "speaker2": "À, thảo nào trong C# kiểu char thực chất so sánh theo mã Unicode nên chạy rất nhanh và chuẩn, còn tiền tệ hoặc điểm số thực thì tuyệt đối tránh khớp bằng chính xác kiểu double ạ!"
  },
  "7": {
    "title": "Quy Tắc Nhãn case: Hằng Biên Dịch & Không Trùng Lặp (CS0150, CS0152)",
    "speaker1": "Khung màu đỏ bên trái chỉ ra hai lỗi biên dịch kinh điển: thứ nhất, đưa biến thường threshold vào sau case sẽ báo lỗi CS0150 vì mọi nhãn case phải tính ra hằng số ngay lúc Build bằng literal, const hoặc enum. Thứ hai, viết case 5 rồi dưới lại viết case 2 cộng 3 thì cùng bằng 5 nên dính lỗi CS0152 trùng nhãn!",
    "speaker2": "Vậy bên khung xanh lá, ta khai báo const int PASS_SCORE bằng 5 và MAX_SCORE bằng 10 trước khối switch thì vừa tường minh ý nghĩa, vừa đạt chuẩn 100% lúc biên dịch ạ!"
  },
  "8": {
    "title": "Quy Tắc Sắt C#: 'No Implicit Fall-Through' (CS0163)",
    "speaker1": "Đây là điểm khác biệt sống còn giữa C# và C/C++: ở C/C++, quên chữ break sẽ bị chạy trôi xuyên xuống nhánh dưới âm thầm. C# cấm tiệt điều đó bằng luật No Implicit Fall-Through — nếu một case đã có ít nhất 1 lệnh mà thiếu lệnh đóng thì compiler chặn ngay với mã lỗi CS0163.",
    "speaker2": "Em thấy dưới slide liệt kê đủ 4 cách đóng hợp lệ là break, return, throw ném ngoại lệ, hoặc goto case nhảy tường minh — ngoại lệ duy nhất chỉ là khi nhãn case phía trên hoàn toàn rỗng ạ."
  },
  "9": {
    "title": "Kỹ Thuật Hay: Xếp Chồng Nhãn Rỗng (Case Stacking)",
    "speaker1": "Vận dụng ngay ngoại lệ đó, ta có kỹ thuật Case Stacking trong hàm GetDaysInMonth: viết nối tiếp case 1: case 3: case 5: đến case 12: hoàn toàn không chứa lệnh xen giữa để dùng chung return 31; và tương tự nhóm tháng 4, 6, 9, 11 trả về 30. Code rút ngắn hẳn ba phần tư mà cực kỳ dễ hiểu.",
    "speaker2": "Còn ghi chú cảnh báo bên dưới rất thấm Thầy ạ: nếu mình lỡ chèn một dòng x++ vào giữa case 1 và case 3 mà không đóng break là lỗi CS0163 quay lại liền!"
  },
  "10": {
    "title": "Vai Trò Nhánh default & Tư Duy Lập Trình Phòng Thủ",
    "speaker1": "Thực hành tốt theo Deitel Good Programming Practice 6.1: hãy luôn đặt nhánh default ở cuối cùng khối switch để đón mọi dữ liệu bất thường từ bàn phím, ví dụ người dùng nhập ngày bằng 9 thì báo lỗi rõ ràng hoặc trả về -1. Đặc biệt trong C#, dù default nằm cuối cùng thì vẫn BẮT BUỘC phải khép bằng break hoặc return.",
    "speaker2": "Em từng nghĩ nhánh cuối cùng trong switch thì không cần break giống else, giờ mới biết C# vẫn bắt CS0163 ngay cả ở nhánh default nếu không có break hoặc return!"
  },
  "11": {
    "title": "Phân Biệt break vs return & Ngoại Lệ goto case",
    "speaker1": "Khi viết switch bên trong hàm void hay cuối vòng xử lý chung, dùng break chỉ thoát khỏi khối switch để chạy tiếp các lệnh chung phía dưới như Console.WriteLine(rank). Ngược lại, dùng return trong hàm trả giá trị giúp thoát ngay khỏi cả phương thức mà chẳng cần khai báo biến rank tạm thời.",
    "speaker2": "Còn goto case thì rất hiếm dùng trong thực tế, chủ yếu chỉ dùng khi thật sự cần nối từ một nhánh đã có lệnh sang một nhãn khác một cách có chủ đích ạ."
  },
  "12": {
    "title": "Case Study Giáo Trình (Fig. 6.9): Mẹo Chia Nguyên grade / 10",
    "speaker1": "Nhìn trích đoạn Fig. 6.9 của sách Deitel bên trái: để xếp loại thang điểm từ 0 đến 100 mà không phải viết 101 nhãn case, ta dùng mẹo toán học chia nguyên grade / 10 để thu hẹp không gian mẫu về vỏn vẹn 11 giá trị 0 đến 10. Khi đó case 9 và case 10 gom chung vào điểm A rất gọn!",
    "speaker2": "Nhưng khung đỏ bên phải cảnh báo bẫy cực hay ạ: BẮT BUỘC phải có Guard chặn điểm âm hoặc trên 100 trước khi vào switch, nếu không điểm 105 chia nguyên 10 ra 10 sẽ được chấm nhầm thành điểm A!"
  },
  "13": {
    "title": "Checkpoint Tiết 1 (10 Phút): Truy Tìm Lỗi & Viết Hàm GetSeason",
    "speaker1": "Trước khi hết Tiết 1, cả lớp thử giải 2 bài tập nhanh trên slide: Bài 1 soi đoạn switch(level) đang ẩn 3 lỗi CS0163, CS0150 và CS0152; Bài 2 viết hàm GetSeason(int month) bằng Case Stacking chia 4 mùa Xuân, Hạ, Thu, Đông và nhớ kiểm thử biên 0, 1, 3, 6, 12, 13.",
    "speaker2": "Bài 1 nhìn ra ngay: case 1 thiếu break nên bị CS0163, case bonus dùng biến thường nên dính CS0150, còn dòng dưới lặp lại case 1 nên dính CS0152. Xong Checkpoint này là tụi em chắc tay phần cú pháp nền tảng rồi ạ!"
  },
  "14": {
    "title": "Tổng Kết Tiết 1 & Thử Thách Bước Sang Tiết 2",
    "speaker1": "Tổng kết Tiết 1 với 3 điểm chốt của Mục 4.5: hiểu giải phẫu cú pháp và UML Fig. 6.10, thuộc luật thép cấm fall-through CS0163, và biết gom nhãn rỗng Case Stacking. Sang Tiết 2, ta đối mặt thử thách thực tế hơn: xử lý chuỗi nhập cẩu thả nhiều dấu cách hay chữ thường, dùng enum và viết gọn 20 dòng switch xuống còn 6 dòng.",
    "speaker2": "Nghe tới rút 20 dòng code xuống còn 6 dòng bằng C# 8–12 là thấy háo hức liền ạ! Mình sang Tiết 2 luôn Thầy nhé."
  },
  "15": {
    "title": "Mở Đầu Tiết 2: Năng Lực Thực Sự Của Switch Trong C# Hiện Đại",
    "speaker1": "Mở đầu Tiết 2, hãy nhìn toàn cảnh sức mạnh của switch trong .NET 8: hỗ trợ trực tiếp char, string, enum, và kể từ C# 8 đến C# 12 bổ sung thêm switch Expression, toán tử or, Relational Patterns và điều kiện phụ when. Khung bên phải là trọng tâm Mục 4.6 dẫn thẳng vào Câu 1 Đề thi CLO2.",
    "speaker2": "Vậy Tiết 2 này vừa giúp tụi em viết code C# cực hiện đại, vừa tích lũy trọn vẹn lý thuyết so sánh If–Else vs Switch để làm bài thi cuối kỳ ạ!"
  },
  "16": {
    "title": "Switch Với Ký Tự char: Máy Tính 4 Phép Toán An Toàn",
    "speaker1": "Ở ví dụ CalcSwitch, biểu thức đầu vào là ký tự char op được đặt trong cặp dấu nháy đơn '+', '-', '*', '/'. Đặc biệt ở nhánh chia '/', ta vẫn phải kết hợp câu lệnh if kiểm tra Math.Abs(b) nhỏ hơn 1e-12 để trả về thông báo lỗi chia cho 0 thay vì làm sập hoặc ra vô cực.",
    "speaker2": "Và lưu ý 3 ghim nhớ phía dưới slide: phân biệt dấu nháy đơn cho char với nháy kép cho string, dùng char.ToUpper khi nhận chữ cái như size S/M/L để đỡ trượt nhánh ạ!"
  },
  "17": {
    "title": "Case Study string Trong Switch — AutoPolicy (Deitel Fig. 6.11)",
    "speaker1": "Theo Fig. 6.11 giáo trình Deitel, thuộc tính IsNoFaultState của lớp AutoPolicy chứng minh C# cho phép so khớp trực tiếp chuỗi string với các nhãn 'MA', 'NJ', 'NY', 'PA' ngay trên một dòng Case Stacking. Rất an toàn ngay cả khi chuỗi bằng rỗng hoặc null nhờ nhánh default.",
    "speaker2": "Trong C/C++ hồi xưa không thể đưa chuỗi ký tự thẳng vào switch như thế này được — tính năng switch trực tiếp trên string của C# thực sự tiện hơn hẳn ạ!"
  },
  "18": {
    "title": "Bẫy Chuỗi Trong Switch: HOA/Thường, Dấu Cách & null",
    "speaker1": "Tuy nhiên, đừng vội chủ quan với string! Trong C#, chữ thường 'vn' khác hoàn toàn 'VN' và chỉ cần dư một khoảng trắng đầu cuối là dữ liệu rơi thẳng vào default, thậm chí gọi code.Trim() khi chuỗi bị null sẽ văng ngay lỗi NullReferenceException. Công thức vàng cho mọi kỹ sư là: raw ?? \"\" rồi gọi .Trim().ToUpper().",
    "speaker2": "Ghi nhớ nằm lòng 3 bước phòng thủ chuỗi luôn ạ: chống null bằng toán tử ??, cắt khoảng trắng thừa bằng Trim, và đồng nhất chữ HOA bằng ToUpper trước khi đưa vào switch!"
  },
  "19": {
    "title": "Kết Hợp enum + switch: Code Chuyên Nghiệp & Chống Gõ Nhầm",
    "speaker1": "Thay vì nhớ các con số vô nghĩa 0, 1, 2, 3 gọi là Magic Numbers, ta kết hợp kiểu liệt kê enum OrderStatus đã học ở Buổi 6 vào lệnh switch. Ba lợi ích thấy rõ: tên trạng thái tự giải thích nghiệp vụ, Visual Studio tự sinh đủ các nhánh case khi nhấn Tab, và an toàn kiểu tuyệt đối tránh gõ nhầm chính tả chuỗi.",
    "speaker2": "Thật sự gọn và chuyên nghiệp hẳn so với việc truyền chuỗi hay số nguyên rời rạc dễ sai chính tả ạ!"
  },
  "20": {
    "title": "C# 8–12 Hiện Đại (1/3): Biểu Thức Switch Expression (=>, _)",
    "speaker1": "Từ C# 8 trở đi, ta lột xác cách viết cổ điển 15 dòng sang switch Expression chỉ 6 dòng: đưa biến day ra đứng trước từ khóa switch, bỏ hết từ khóa case, break và return; thay dấu hai chấm bằng mũi tên suy ra =>, và dùng ký tự gạch dưới _ gọi là Discard Pattern thay thế cho default.",
    "speaker2": "Nhìn mũi tên chuyển đổi trên slide thấy code sạch và súc tích gấp đôi luôn ạ, cực kỳ hợp khi viết các hàm ánh xạ trực tiếp từ giá trị vào kết quả!"
  },
  "21": {
    "title": "C# 9+ Hiện Đại (2/3): or Pattern & Relational Patterns",
    "speaker1": "Từ C# 9, sức mạnh tăng thêm hai bậc: thứ nhất, toán tử chữ 'or' cho phép gộp \"DN\" or \"HUE\" thanh lịch hơn lặp chữ case nhiều lần; thứ hai, Relational Pattern phá bỏ giới hạn cũ khi cho phép viết thẳng < 0.0 or > 10.0, >= 9.0, >= 8.0 ngay trong nhánh switch mà không cần mẹo chia nguyên!",
    "speaker2": "Nhưng chú ý quy tắc thứ tự từ trên xuống ở Relational Pattern vẫn giống else if: phải xếp nhánh rộng hoặc nhánh cao đúng trật tự để không bị compiler báo lỗi nuốt nhánh ạ!"
  },
  "22": {
    "title": "C# Hiện Đại (3/3): Case Guards Với Từ Khóa when",
    "speaker1": "Khi rẽ nhánh phụ thuộc thêm biến khác — như hạng \"VIP\" nhưng đơn hàng trên 1 triệu giảm 20% còn dưới 1 triệu giảm 10% — ta gắn thêm Case Guard bằng từ khóa when ngay sau mẫu. Nhớ nguyên tắc sống còn tránh lỗi CS8120: nhánh có điều kiện cụ thể when PHẢI đặt trước nhánh chung không có when!",
    "speaker2": "Đúng rồi ạ! Nếu đặt case \"VIP\" lên trước \"VIP\" when bill >= 1M thì trình biên dịch báo lỗi unreachable pattern ngay lập tức."
  },
  "23": {
    "title": "Mục 4.6 — So Sánh if–else if vs switch (Tiêu Chí 1 & 2)",
    "speaker1": "Bắt đầu Mục 4.6 trọng tâm thi cử với 2 tiêu chí đầu tiên. Tiêu chí 1 về miền giá trị: if–else if tỏa sáng ở khoảng liên tục và bất đẳng thức, còn switch chuyên trị các giá trị rời rạc đếm được. Tiêu chí 2 về số biến: if đánh giá được nhiều biến độc lập qua &&/||, còn switch chỉ xoay quanh 1 biểu thức mục tiêu duy nhất.",
    "speaker2": "Tóm gọn hai câu để nhớ vào phòng thi: hễ có nhiều biến hoặc khoảng số thực liên tục thì chọn if–else if, còn kiểm tra nhiều giá trị cố định của một biến thì chọn switch!"
  },
  "24": {
    "title": "So Sánh if–else if vs switch (Tiêu Chí 3 & 4)",
    "speaker1": "Tiếp theo là Tiêu chí 3 và 4. Về kiểu dữ liệu, if–else if chấp nhận mọi biểu thức bool kể cả hàm gọi động và sai số EPSILON, trong khi switch cổ điển chỉ tập trung vào int, char, string, enum. Về độ dễ đọc và bảo trì: dưới 3 nhánh dùng if gọn hơn, nhưng từ 4–5 nhánh trở lên switch thẳng cột và dễ thêm bớt hơn hẳn.",
    "speaker2": "Cộng thêm nữa là khi thêm một lựa chọn mới trong switch, ta gần như không sợ làm xô lệch logic của các nhánh khác như trong chuỗi bậc thang ạ!"
  },
  "25": {
    "title": "Hậu Trường Compiler: Bảng Nhảy Jump Table vs Kiểm Tra Tuần Tự",
    "speaker1": "Tiêu chí 5 nhìn thẳng vào cách trình biên dịch thực thi: chuỗi else if buộc CPU kiểm tra tuần tự từng bậc từ trên xuống với độ phức tạp trung bình O(n). Ngược lại, với tập nhãn số dày đặc hoặc nhiều chuỗi, compiler C# thông minh dựng ra Bảng nhảy Jump Table hoặc Hash Lookup để nhảy thẳng tới đích chỉ trong 1 bước O(1)!",
    "speaker2": "Hèn gì menu dài 10 hay 20 chức năng dùng switch vừa dễ đọc vừa tối ưu hiệu năng cho CPU hơn chuỗi else if rất nhiều!"
  },
  "26": {
    "title": "Đáp Án Chuẩn Thi CLO2: Bảng 6 Tiêu Chí So Sánh If–Else If vs Switch",
    "speaker1": "Đây là slide đinh của Buổi 9 tổng hợp trọn vẹn Bảng 6 tiêu chí Đáp án Chuẩn Thi CLO2: (1) Kiểu điều kiện, (2) Phạm vi liên tục vs rời rạc, (3) Số lượng biến, (4) Đọc hiểu & bảo trì, (5) Cơ chế tuần tự O(n) vs Jump Table O(1), và (6) Quy tắc thoát khối {} vs bắt buộc break để tránh CS0163.",
    "speaker2": "Cả lớp lưu kỹ bảng này vào sổ tay ôn thi! Khi làm bài tự luận CLO2, chỉ cần trình bày mạch lạc bảng 6 tiêu chí này kèm cặp ví dụ minh họa là nắm chắc điểm tối đa ạ."
  },
  "27": {
    "title": "Thảo Luận Nhóm: 5 Tình Huống Thực Tế — Chọn Gì?",
    "speaker1": "Áp dụng ngay bảng 6 tiêu chí cho 5 tình huống: (1) Thuế TNCN 4 bậc -> chọn if–else if vì ngưỡng số thực liên tục; (2) Menu Console 5 chức năng -> chọn switch; (3) Xét học bổng ghép GPA, ĐRL, Kỷ luật -> if–else vì đa biến; (4) Mã HTTP 200, 404, 500 -> switch Case Stacking; (5) Tam giác EPSILON -> if–else.",
    "speaker2": "Phân tích từng tình huống theo đúng lý do kỹ thuật giúp tụi em không còn chọn cấu trúc theo cảm tính nữa ạ!"
  },
  "28": {
    "title": "Tổng Hợp 4 Bẫy Lỗi Kinh Điển Với switch–case",
    "speaker1": "Chốt lại 4 cái bẫy sinh viên hay dính nhất khi thi Lab và thi giấy: Bẫy 1 quên break báo CS0163; Bẫy 2 trùng nhãn báo CS0152; Bẫy 3 dùng biến thường không phải const sau case báo CS0150; và Bẫy 4 đưa chuỗi thô hoặc số thực double vào khiến rẽ nhầm sang default.",
    "speaker2": "Chỉ cần rà đúng 4 gạch đầu dòng checklist này trước khi nộp bài là giảm tới 90% lỗi ngớ ngẩn khi viết switch–case luôn ạ!"
  },
  "29": {
    "title": "Checkpoint Tiết 2 (8 Phút): Refactor Code C# Hiện Đại",
    "speaker1": "Đến Checkpoint Tiết 2: chuyển hàm if (city == \"HN\" || city == \"HP\") dài dòng bên trái sang một switch Expression chống null bên phải với .Trim().ToUpper(), dùng mẫu \"HN\" or \"HP\" => 20000 và nhánh _ => 35000. Chỉ còn một câu lệnh cực kỳ gọn gàng!",
    "speaker2": "Dạ với bạn nào chọn viết switch cổ điển thì cũng có thể dùng Case Stacking 'case \"HN\": case \"HP\": return 20000;' và vẫn nhớ rào null ở đầu hàm ạ."
  },
  "30": {
    "title": "Mở Đầu Tiết 3: Kiến Trúc Ứng Dụng Điều Hướng Menu (Menu-Driven)",
    "speaker1": "Bước sang Tiết 3 thực chiến: một ứng dụng Menu chuyên nghiệp tách rạch ròi 3 khối: ShowMenu() lo in giao diện, ReadChoice() dùng TryParse nhập lựa chọn an toàn, và switch (choice) chỉ đóng vai trò Điều phối gọi sang các hàm Worker static — tuyệt đối không nhồi hàng trăm dòng tính toán vào trong case.",
    "speaker2": "Làm như vậy giúp khối switch chỉ ngắn gọn khoảng 15–20 dòng, nhìn phát thấy toàn bộ bản đồ tính năng và tránh đụng độ biến cục bộ CS0128 ạ!"
  },
  "31": {
    "title": "Vẽ Lưu Đồ Thuật Toán (Flowchart) Chuẩn Cho Menu switch–case",
    "speaker1": "Một lưu ý quan trọng khi vẽ bài thi giấy: trong chuẩn Flowchart ISO không có ký hiệu hình lục giác riêng cho switch, mà ta mô phỏng bằng chuỗi hình thoi kiểm tra ch == 1?, ch == 2?, ..., nối theo trục dọc nhánh Sai xuống default, và quy tụ tất cả các nhánh về đúng một khối Oval Kết thúc.",
    "speaker2": "Nhớ luôn gắn chữ Đúng / Sai rõ ràng ở mỗi mũi tên thoát ra khỏi hình thoi để giữ chuẩn Single-Entry Single-Exit CLO3 ạ!"
  },
  "32": {
    "title": "Case Study 1 (P1): Menu Công Cụ Toán Học & Quy Đổi Tiền Tệ",
    "speaker1": "Trong phần đầu Case Study 1, hàm ShowToolMenu() chỉ thuần túy in danh sách 1, 2, 3, 0, còn hàm ReadMenuChoice() đọc Console.ReadLine bằng int.TryParse. Mẹo thông minh ở đây là nếu người dùng gõ chữ 'abc', toán tử ba ngôi trả ngay về -1 để khối switch đẩy thẳng vào nhánh default báo lỗi êm ái chứ không crash.",
    "speaker2": "Cách kết hợp TryParse từ Buổi 7–8 với giá trị sentinel -1 làm chương trình chống chịu đầu vào rác cực kỳ tốt ạ!"
  },
  "33": {
    "title": "Case Study 1 (P2): Điều Phối switch (choice) Gọi Worker static",
    "speaker1": "Khi ReadMenuChoice trả về biến choice, hàm Main() dùng switch điều phối mỗi nhánh đúng 1 dòng gọi Worker như RunCurrencyConverter() rồi break. Các Worker tự dùng TryParse kiểm tra số âm và tính toán bằng kiểu decimal rồi mới in kết quả.",
    "speaker2": "Phân tách rạch ròi Giao diện, Điều phối và Nghiệp vụ đúng chuẩn kỹ sư phần mềm luôn ạ!"
  },
  "34": {
    "title": "Case Study 2: Hệ Thống Tính Phí Trạm Thu Phí BOT (GetTollFee)",
    "speaker1": "Ở Case Study 2 tính phí trạm BOT, ta chuẩn hóa loại xe vehicleType và dùng switch Expression tra bảng phí cơ bản bằng decimal: XEMAY 5 nghìn, OTO4 35 nghìn, OTOTAI 75 nghìn, CONTAINER 140 nghìn, khác trả -1m. Sau đó kiểm tra Guard baseFee âm rồi mới nhân hệ số giờ cao điểm 1.15m.",
    "speaker2": "Nhờ dùng kiểu decimal mà OTO4 giờ cao điểm tính ra chính xác 40,250 đồng và CONTAINER ra 161,000 đồng không hề bị sai số lẻ dấu phẩy động, còn mã sai 'TANK' trả về -1 ngay lập tức!"
  },
  "35": {
    "title": "Kỹ Thuật Refactor: Tránh Mê Cung switch Lồng switch",
    "speaker1": "Nhìn khung Thiết kế Kém bên trái: lồng switch (size) bên trong từng case của 5 mã đồ uống làm code phình to, lặp lại 5 lần và vi phạm nguyên lý DRY. Thiết kế Chuẩn bên phải tách riêng GetDrinkPrice và GetSizeSurcharge thành 2 hàm phẳng — muốn sửa giá size M chỉ cần sửa đúng 1 chỗ duy nhất!",
    "speaker2": "Nguyên lý Single Responsibility áp dụng thực tế quá rõ ràng luôn ạ: thay vì lồng 5 nhân 3 bằng 15 nhánh, mình chỉ cần 5 cộng 3 bằng 8 nhánh phẳng!"
  },
  "36": {
    "title": "Mini-Lab Tại Lớp (20 Phút): Quầy Order Đồ Uống IT26M",
    "speaker1": "Bây giờ là Mini-Lab trọng tâm 20 phút của Buổi 9: xây dựng Quầy Order Đồ Uống IT26M trên .NET 8 với đúng 3 hàm bắt buộc: GetDrinkPrice trả giá và out tên món, GetSizeSurcharge tính phụ thu size S/M/L, và CalcOrderTotal áp dụng Guard Clauses và giảm 10% thành viên VIP.",
    "speaker2": "Tụi em chia 5 phút đầu lập bảng mã + phác luồng Guard Clauses, rồi 15 phút code C# và kiểm chứng đủ 6 Test Cases chuẩn luôn ạ!"
  },
  "37": {
    "title": "Mini-Lab — Đặc Tả Nghiệp Vụ: Bảng Giá 5 Mã Món & Phụ Thu Size",
    "speaker1": "Chi tiết thực đơn 5 món chuẩn: TS01 Trà sữa Truyền thống 25 nghìn; TS02 Trà sữa Matcha 32 nghìn; CF01 Cà phê Sữa đá 22 nghìn; CF02 Bạc xỉu 26 nghìn; TR01 Trà đào Cam sả 30 nghìn. Phụ thu size S 0đ, M +5 nghìn, L +10 nghìn. Số lượng giới hạn trong đoạn 1 đến 50 và thẻ VIP giảm 10% tổng tiền.",
    "speaker2": "Mọi số liệu giá tiền và chiết khấu đều tính bằng kiểu decimal hậu tố m để khớp tuyệt đối từng đồng khi in hóa đơn ạ!"
  },
  "38": {
    "title": "Mini-Lab — Cây Phân Rã Chức Năng Boss–Worker",
    "speaker1": "Sơ đồ Boss–Worker chỉ rõ phân quyền: Main chỉ nhập xuất Console và in hóa đơn; CalcOrderTotal điều phối kiểm tra hợp lệ và gọi xuống hai Worker là GetDrinkPrice và GetSizeSurcharge. Luật thép nhắc lại: các hàm Worker và CalcOrderTotal tuyệt đối KHÔNG chứa Console.ReadLine.",
    "speaker2": "Nhờ tách biệt hoàn toàn I/O ra khỏi hàm nghiệp vụ nên tụi em viết hàm Assert chạy tự động cả 6 Test Cases cùng lúc siêu nhanh ạ!"
  },
  "39": {
    "title": "Mini-Lab — Bảng 6 Test Cases Kiểm Thử Bắt Buộc",
    "speaker1": "Kiểm tra bảng 6 Test Cases trên slide: TC1 ('ts01', 'l', 2, VIP) phải ra đúng 63,000 đồng; TC2 ('CF02', 'M', 1, thường) ra 31,000 đồng; TC3 ('TR01', 'S', 3, VIP) ra 81,000 đồng; và đặc biệt TC4 sai mã, TC5 sai size 'X', TC6 số lượng bằng 0 đều phải trả về -1 báo lỗi an toàn!",
    "speaker2": "Nếu thiếu chuẩn hóa chữ hoa hay thiếu Guard Clause chặn qty bằng 0 là chắc chắn trượt ngay các test case biên này!"
  },
  "40": {
    "title": "Mini-Lab — Lời Giải Mẫu (P1): Hai Hàm Worker switch",
    "speaker1": "Xem lời giải mẫu phần 1 cho hai hàm Worker: bên trái GetDrinkPrice dùng switch statement cổ điển để vừa gán biến out name vừa return giá bán (lưu ý TR01 là Tra dao Cam sa 30,000m); bên phải GetSizeSurcharge dùng switch Expression gọn chỉ 5 dòng. Hai phong cách bổ trợ rất ăn ý.",
    "speaker2": "Và nhớ tránh lỗi CS0177 khi dùng tham số out name: nhánh default cũng bắt buộc phải gán một chuỗi cụ thể cho name trước khi return -1m ạ!"
  },
  "41": {
    "title": "Mini-Lab — Lời Giải Mẫu (P2): CalcOrderTotal & Guard Clauses",
    "speaker1": "Sang phần 2, hàm CalcOrderTotal mở đầu bằng đúng 3 dòng Guard Clauses thẳng hàng: kiểm tra unit âm, kiểm tra extra âm, và kiểm tra qty ngoài đoạn 1 đến 50 — vi phạm bất kỳ điều kiện nào là gán thông báo lỗi vào biến out msg và return -1m ngay lập tức. Nhờ vậy công thức tính tổng bên dưới sạch sẽ không cần lồng if!",
    "speaker2": "Đoạn tổng hợp lại cả Guard Clauses của Buổi 8, out của Buổi 7, và switch statement kết hợp switch Expression của Buổi 9 cực kỳ mãn nhãn ạ!"
  },
  "42": {
    "title": "Ngân Hàng Đề Thi Cuối Kỳ (CLO2 #1 & CLO3/CLO5) & Mẹo Ăn Trọn Điểm",
    "speaker1": "Nhìn lại trọng tâm Đề thi cuối kỳ trên slide: CLO2 Câu 1 hỏi so sánh 6 tiêu chí if–else và switch kèm 2 ví dụ; CLO3 Câu 5 chuyển Mã giả sang switch; CLO5 kiểm thử đủ 3 nhóm input hợp lệ, biên và sai. Nhớ 3 mẹo tránh mất điểm oan: soi kỹ break từng case, không quên default, và kiểm thử đủ biên.",
    "speaker2": "Làm chắc bộ đề cương này cùng với tài liệu Lab thực hành Buổi 9 là tụi em tự tin 100% khi vào phòng thi cuối kỳ ạ!"
  },
  "43": {
    "title": "Bài Tập Về Nhà (3 Cấp Độ) & Checklist Tự Đánh Giá Buổi 09",
    "speaker1": "Về nhà các bạn rèn thêm 3 cấp độ bài tập: mức Dễ tra cứu điểm chữ sang hệ 4.0; mức Trung bình kết hợp IsValidDate từ Buổi 8 để tra Cung Hoàng Đạo và Con Giáp; mức Khó xây dựng Máy tính Tài chính Menu 4 chức năng. Đối chiếu Checklist 4 CLOs để tự nghiệm thu kiến thức nhé!",
    "speaker2": "Tụi em nhớ rồi Thầy: kiểm tra lại hết các bài trên Tutor AI v7 kèm file BaiTapCShape.pdf trước khi đóng gói nộp Lab ạ."
  },
  "44": {
    "title": "Tổng Kết Buổi 09 & Cầu Nối Sang Buổi 10 (Cấu Trúc Lặp)",
    "speaker1": "Chốt lại Buổi 09 với 3 khẩu hiệu vàng: Right Tool For The Job (rời rạc dùng switch, khoảng liên tục dùng if–else), Clean Strings Safe Cases (luôn chuẩn hóa chuỗi và có default), và Think Modern C# (switch Expression gọn sạch). Buổi sau — Buổi 10 — ta giải câu hỏi mở cuối slide: làm sao phục vụ 10 khách hàng liên tiếp mà không phải tắt bật app 10 lần với Vòng lặp for, while và do...while!",
    "speaker2": "Cảm ơn Thầy vì bài giảng Buổi 9 rất thực chiến ạ! Tạm biệt Thầy và hẹn gặp lại lớp IT26M ở Buổi 10: Cấu trúc Lặp!"
  }
};

if (typeof window !== 'undefined') {
  window.SLIDE_TRANSCRIPTS_BUOI_09 = SLIDE_TRANSCRIPTS_BUOI_09;
}
