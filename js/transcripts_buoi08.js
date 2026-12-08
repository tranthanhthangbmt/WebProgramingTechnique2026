// Auto-generated slide transcripts for Buoi 08 (45 slides)
const SLIDE_TRANSCRIPTS_BUOI_08 = {
  "1": {
    "title": "Trang bìa Buổi 08: Chương 4 (Phần 1) — Lưu Đồ, Mã Giả & Rẽ Nhánh If–Else",
    "speaker1": "Chào các bạn lớp IT26M! Tuần trước chúng ta đã làm chủ hàm static, tham số ref/out, Generic và Đệ quy. Hôm nay ta bước sang Chương 4 của Đề cương: Lưu đồ Thuật toán, Mã giả, Khối lệnh và Cấu trúc rẽ nhánh If–Else.",
    "speaker2": "Dạ chào Thầy! Sau khi viết được hàm rồi thì buổi này mình sẽ học cách biểu diễn luồng đi của thuật toán trước khi code và cách rẽ nhánh điều kiện đúng chuẩn ạ?"
  },
  "2": {
    "title": "Bài toán Mở đầu: Bản Vẽ Kiến Trúc vs Lao Vào Xây Nhà Ngay",
    "speaker1": "Đúng vậy! Hãy tưởng tượng thợ xây mà không có bản vẽ kiến trúc thì xây xong tầng 2 mới phát hiện quên cầu thang — phải đập đi xây lại. Lập trình viên thiếu tư duy thuật toán trước khi mở Visual Studio cũng y hệt: sửa bug này lại đẻ ra 3 bug mới.",
    "speaker2": "Em từng bị y chang luôn Thầy: cứ gõ if lồng nhau tới lúc bí quá không biết sai ở nhánh nào! Vậy thiết kế trước bằng bản vẽ giúp giảm bug như thế nào ạ?"
  },
  "3": {
    "title": "Mục tiêu Bài học & 4 Chuẩn Đầu Ra Buổi 08 (CLOs 8.1 – 8.4)",
    "speaker1": "Buổi 08 bám sát Đề cương Mục 4.1 đến 4.4 và Deitel Chương 5 với 4 chuẩn đầu ra: CLO 8.1 thiết kế Lưu đồ và Mã giả; CLO 8.2 kiểm soát Khối lệnh {}, bool và Short-Circuit; CLO 8.3 làm chủ if, if..else, Guard Clauses và tránh bẫy Dangling-Else; CLO 8.4 vận dụng giải Thuế lũy tiến, Tam giác và Kiểm tra ngày hợp lệ.",
    "speaker2": "Dạ Thầy ơi, em thấy ngân hàng đề thi CLO3 cuối kỳ cũng chiếm điểm khá lớn ở phần vẽ Lưu đồ và viết Mã giả đúng không ạ?"
  },
  "4": {
    "title": "Tiến trình Giảng dạy 3 Tiết Tích Hợp (135 Phút)",
    "speaker1": "Chính xác! Ta chia làm 3 tiết rõ ràng: Tiết 1 học Thuật toán, Lưu đồ chuẩn ISO và Mã giả; Tiết 2 chinh phục Khối lệnh, biểu thức logic Short-Circuit, chuỗi rẽ nhánh If–Else và 4 bẫy tử huyệt; Tiết 3 làm Case Study Thuế lũy tiến, Tam giác, Kiểm thử biên và Mini-Lab Kiểm tra ngày hợp lệ.",
    "speaker2": "Lộ trình từ tư duy giấy trắng đến code chạy thật trên .NET 8 rất mạch lạc ạ!"
  },
  "5": {
    "title": "Mục 4.1: Khái niệm Thuật toán & 5 Đặc trưng Bắt buộc",
    "speaker1": "Theo Deitel Mục 5.2, Thuật toán (Algorithm) là một dãy hữu hạn các thao tác được xác định rõ ràng để giải quyết bài toán. Muốn được công nhận là thuật toán chuẩn, nó bắt buộc có 5 đặc trưng: Đầu vào (Input), Đầu ra (Output), Tính xác định (Definiteness), Tính hữu hạn (Finiteness) và Tính hiệu quả (Effectiveness).",
    "speaker2": "Nếu thiếu tính hữu hạn — chẳng hạn vòng lặp không có điều kiện dừng — thì chương trình treo vĩnh viễn và không được coi là thuật toán đúng không Thầy?"
  },
  "6": {
    "title": "Lưu Đồ Thuật Toán (Flowchart) & 5 Ký Hiệu Chuẩn",
    "speaker1": "Chuẩn luôn! Để vẽ Lưu đồ (Flowchart) đạt trọn điểm CLO3, các bạn phải dùng đúng 5 ký hiệu: Hình bầu dục (Oval) cho Start/End; Hình bình hành cho Input/Output; Hình chữ nhật cho Xử lý/Gán (Process); Hình thoi (Diamond) cho Rẽ nhánh điều kiện Đúng/Sai; và Mũi tên định hướng luồng điều khiển.",
    "speaker2": "Em hay nhầm đem hình chữ nhật đi hỏi điều kiện thay vì hình thoi! Ghi nhớ: hình thoi luôn phải có chữ Điều kiện và hai nhánh Đúng/Sai rẽ ra rõ ràng ạ."
  },
  "7": {
    "title": "UML Activity Diagrams trong Giáo Trình Deitel (Ch. 5)",
    "speaker1": "Trong sách Visual C# How to Program, Deitel dùng ký hiệu UML Activity Diagram tương đương Flowchart: chấm tròn đen đặc là Initial Node (Bắt đầu), chấm tròn có viền là Final Node (Kết thúc), hình chữ nhật bo góc là Action State và hình thoi trắng rỗng là Decision kèm điều kiện bảo vệ trong ngoặc vuông [grade >= 60].",
    "speaker2": "Nhờ đối chiếu hai bảng ký hiệu này mà lúc đọc hình trong sách Deitel Fig. 5.2, 5.3, 5.4 tụi em hiểu ngay không bị bỡ ngỡ giữa hai hệ ký hiệu ạ."
  },
  "8": {
    "title": "Ví dụ Flowchart 1: Kiểm Tra Số Chẵn / Lẻ (CLO3 #2)",
    "speaker1": "Hãy xem câu hỏi thi 2 điểm CLO3: Kiểm tra một số nguyên n là Chẵn hay Lẻ. Ta bắt đầu bằng Oval, dùng Hình bình hành nhập n, đưa vào Hình thoi hỏi 'n % 2 == 0?'. Nếu Đúng đi ra nhánh in Chẵn, nếu Sai đi nhánh in Lẻ, rồi cả hai nhánh gom chung về Oval Kết thúc.",
    "speaker2": "Cả hai nhánh đều quy tụ về một điểm kết thúc duy nhất, nhìn luồng đi rõ từ trên xuống dưới theo 1 hướng chứ không cắt chéo nhau ạ!"
  },
  "9": {
    "title": "Ví dụ Flowchart 2: Đánh Giá Điểm Đạt / Chưa Đạt (CLO3 #4)",
    "speaker1": "Tiếp tục với bài toán xếp loại Đạt khi điểm trung bình >= 5 và Chưa đạt khi < 5. Đặc biệt lưu ý: một hệ thống chuẩn cần kiểm tra biên hợp lệ trước (0 <= dtb <= 10) trước khi xét đạt hay rớt, giúp chặn dữ liệu rác ngay từ cổng vào.",
    "speaker2": "Vậy trong Flowchart, mỗi hình thoi chỉ kiểm tra một phép so sánh rõ ràng và gắn nhãn Đúng/Sai trên hai mũi tên ra để người chấm nhìn là hiểu ngay."
  },
  "10": {
    "title": "Mục 4.2: Mã Giả (Pseudocode) & Quy Ước Viết Chuẩn Mực",
    "speaker1": "Theo Deitel Fig. 5.1, Mã giả (Pseudocode) dùng ngôn ngữ tự nhiên kết hợp cấu trúc lập trình chuẩn như BAT DAU / KET THUC, NHAP / IN RA, NEU ... THI ... NGUOC LAI ... KET THUC NEU. Mã giả KHÔNG viết dấu chấm phẩy hay khai báo kiểu biến C# rườm rà mà tập trung hoàn toàn vào logic thuật toán.",
    "speaker2": "Em hiểu rồi! Nếu mình bê nguyên Console.ReadLine hay int.TryParse vào bài thi Mã giả là sai bản chất ngôn ngữ trung gian đúng không Thầy?"
  },
  "11": {
    "title": "Ví dụ Mã Giả: Tìm Số Lớn Nhất Trong 3 Số a, b, c (CLO3 #3)",
    "speaker1": "Chính xác! Để tìm Max của 3 số a, b, c thật gọn theo kỹ thuật Lính canh: ta gán tạm max <- a, sau đó hỏi NEU b > max THI max <- b, rồi hỏi độc lập NEU c > max THI max <- c. Chỉ tốn 2 phép so sánh rời thay vì lồng if/else rối rắm cả 6 trường hợp!",
    "speaker2": "Cách đặt biến lính canh max <- a rồi cập nhật tuần tự dễ mở rộng sang 4 hay 100 số mà logic không hề phức tạp thêm chút nào!"
  },
  "12": {
    "title": "Kỹ Thuật Làm Mịn Từ Trên Xuống (Top-Down, Stepwise Refinement)",
    "speaker1": "Deitel Mục 5.8 nhấn mạnh phương pháp Stepwise Refinement: bước đầu ta viết câu tổng quát 'Nhập điểm, xử lý, in kết quả', sau đó tinh chế dần từng bước thô thành các lệnh cụ thể hơn (như tính thuế theo từng bậc) cho đến khi có thể ánh xạ 1-1 sang hàm C#.",
    "speaker2": "Phương pháp này cực kỳ hợp với tư duy tách hàm Boss–Worker ở Buổi 6 và Buổi 7: việc nào phức tạp thì chia nhỏ ra từng bước ạ."
  },
  "13": {
    "title": "So Sánh Flowchart vs Pseudocode & 3 Cấu Trúc Điều Khiển",
    "speaker1": "Năm 1966, định lý Bohm–Jacopini chứng minh MỌI thuật toán trên đời đều biểu diễn được chỉ bằng 3 cấu trúc cơ bản: Tuần tự (Sequence), Rẽ nhánh (Selection) và Lặp (Iteration) — không cần câu lệnh goto. Lưu đồ trực quan cho người mới và bài nhỏ; Mã giả nhanh gọn để viết thuật toán dài.",
    "speaker2": "Nghĩa là chỉ cần nắm vững 3 khối Tuần tự, Rẽ nhánh (Buổi 8–9) và Vòng lặp (Buổi 10) là đủ giải quyết mọi bài toán lập trình cơ bản ạ!"
  },
  "14": {
    "title": "Phòng Tránh Lỗi Vẽ Lưu Đồ & Checkpoint Tiết 1",
    "speaker1": "Nhắc nhẹ 4 lỗi hay mất điểm thi CLO3: dùng hình chữ nhật cho rẽ nhánh; quên ghi nhãn Đúng/Sai trên mũi tên hình thoi; quên dấu mũi tên chỉ hướng; hoặc vẽ nhánh bị cụt không nối về Kết thúc. Bây giờ cả lớp có 10 phút làm Checkpoint Tiết 1 vẽ lại Lưu đồ kiểm tra năm nhuận nhé!",
    "speaker2": "Dạ tụi em rõ 4 lỗi đó rồi ạ! Để em thử phác thảo nhanh lưu đồ năm nhuận với hai nhánh chia hết cho 400 hoặc chia hết cho 4 nhưng không chia hết cho 100."
  },
  "15": {
    "title": "Tổng Kết Tiết 1 & Cầu Nối Sang Tiết 2",
    "speaker1": "Tuyệt vời! Chốt Tiết 1 với 3 ý chính: Thuật toán có 5 đặc trưng, Lưu đồ chuẩn 5 ký hiệu, và Mã giả độc lập ngôn ngữ lập trình. Sang Tiết 2, ta sẽ mở Visual Studio để chuyển hóa những bản vẽ này thành Câu lệnh rẽ nhánh C# thật chuẩn xác.",
    "speaker2": "Em đã sẵn sàng bước vào phần code C# và săn tìm 4 cái bẫy tử huyệt của If–Else rồi ạ!"
  },
  "16": {
    "title": "Mục 4.3: Câu Lệnh Đơn, Câu Lệnh Rỗng & Khối Lệnh {}",
    "speaker1": "Bước vào C#, một câu lệnh kết thúc bằng ; gọi là Câu lệnh đơn (Simple Statement). Một cặp ngoặc nhọn { ... } gom nhiều lệnh thành Khối lệnh (Block) để compiler coi như 1 đơn vị. Còn dấu ; đứng trơ trọi gọi là Câu lệnh rỗng (Empty Statement) — kẻ thù âm thầm của rất nhiều sinh viên!",
    "speaker2": "Ủa Thầy ơi, có khi nào người ta cố tình dùng câu lệnh rỗng không, hay hễ đặt nhầm ; ngay sau if là bug chắc chắn luôn ạ?"
  },
  "17": {
    "title": "Sự Khác Biệt Chí Mạng Giữa Có {} Và Không Có {}",
    "speaker1": "Hãy nhìn ví dụ trên slide: if (diem >= 5) chỉ bọc dòng liền sau nếu bạn KHÔNG viết {}. Dòng thứ hai dù thụt lề thẳng tắp nhưng VẪN chạy vô điều kiện! Lời khuyên vàng: luôn dùng {} cho mọi if/else ngay cả khi chỉ có 1 lệnh.",
    "speaker2": "Thì ra C# bỏ qua khoảng trắng và thụt lề! Chỉ có dấu ngoặc nhọn {} mới quyết định đâu là phạm vi thật sự của nhánh if."
  },
  "18": {
    "title": "Kiểu bool, Toán Tử So Sánh – Logic & Cơ Chế Đoản Mạch",
    "speaker1": "Điều kiện trong if(...) của C# BẮT BUỘC trả về kiểu bool (true/false), khác với C/C++ không cho dùng số nguyên 1 hay 0. Đặc biệt với toán tử && và || có cơ chế Đoản mạch (Short-Circuit): ở biểu thức A && B, nếu A đã false thì B không thèm chạy; nhờ đó b != 0 && a / b > 2 an toàn tuyệt đối khỏi DivideByZeroException!",
    "speaker2": "Quá hay ạ! Nếu đảo ngược a / b > 2 && b != 0 thì C# chia cho 0 trước khi kiểm tra b != 0 và văng lỗi sập chương trình ngay."
  },
  "19": {
    "title": "Mục 4.4 (1/4): Cấu Trúc Rẽ Nhánh Đơn if (Single-Selection – Fig. 5.3)",
    "speaker1": "Cấu trúc đơn if (condition) { body } dùng khi chỉ cần xử lý trường hợp thỏa điều kiện (ví dụ học sinh >= 60 điểm thì in Passed, ngược lại không làm gì). Trên UML Activity Fig. 5.3, một nhánh đi qua Action State và nhánh còn lại đi thẳng xuống điểm hợp nhất.",
    "speaker2": "Đơn giản và sạch sẽ ạ! Khi nào không có việc gì cần làm ở nhánh sai thì chỉ dùng if đơn là đủ."
  },
  "20": {
    "title": "Mục 4.4 (2/4): Cấu Trúc Rẽ Nhánh Đôi if...else (Double-Selection – Fig. 5.4)",
    "speaker1": "Khi bài toán bắt buộc chọn đúng 1 trong 2 hành động loại trừ nhau — chẳng hạn Đạt (>= 60) thì in Passed, Ngược lại in Failed — ta dùng if...else. Không bao giờ hai nhánh này chạy cùng lúc trong một lần thực thi.",
    "speaker2": "So với việc viết 2 câu if rời if (d >= 60) và if (d < 60), dùng if...else vừa đỡ lặp kiểm tra điều kiện vừa bảo đảm loại trừ nhau tuyệt đối ạ."
  },
  "21": {
    "title": "Phối Hợp Khối Tuần Tự (Fig. 5.2) & Rẽ Nhánh If–Else",
    "speaker1": "Trong Deitel có hai nguyên lý ghép khối kinh điển: Stacking (xếp nối tiếp các khối lệnh từ trên xuống như Fig. 5.2) và Nesting (lồng một khối chọn lọc vào bên trong nhánh khác). Nhờ vậy chương trình phức tạp vẫn giữ được một điểm vào và một điểm ra gọn ghẽ.",
    "speaker2": "Em thấy cấu trúc chương trình giờ giống các mảnh Lego: nối tiếp nhau hoặc lồng bên trong nhau nhưng khối nào cũng khép kín."
  },
  "22": {
    "title": "Mục 4.4 (3/4): Cấu Trúc if...else if...else Bậc Thang (Deitel 5.6.1)",
    "speaker1": "Khi có từ 3 mức phân loại loại trừ nhau trở lên như phân loại học lực Giỏi (>= 8.5), Khá (>= 7.0), Trung bình (>= 5.5), Yếu (>= 4.0) và Kém, ta dùng bậc thang if...else if...else. Khi một bậc đúng, toàn bộ phần else còn lại phía dưới được bỏ qua ngay lập tức.",
    "speaker2": "Vậy nên thứ tự đặt ngưỡng từ cao xuống thấp (hay từ thấp lên cao) phải thật thống nhất, nếu xếp ngược là nhánh dưới bị che mất luôn đúng không Thầy?"
  },
  "23": {
    "title": "Mục 4.4 (4/4): Câu Lệnh if Lồng Nhau (Nested if)",
    "speaker1": "Nested if xảy ra khi đặt một câu lệnh if bên trong nhánh của if hoặc else khác, ví dụ xét học bổng Đại học Đông Á: đầu tiên kiểm tra GPA >= 3.6, thỏa xong mới kiểm tra tiếp điểm rèn luyện >= 90 và không vi phạm kỷ luật. Tuy nhiên lồng quá 3 cấp rất khó đọc!",
    "speaker2": "Code lồng 4-5 lớp nhìn giống hình mũi nhọn đâm sang phải luôn Thầy — em hay gọi vui là code hình tháp nghiêng ạ."
  },
  "24": {
    "title": "Kỹ Thuật Clean Code: Làm Phẳng Nested if Bằng Guard Clauses",
    "speaker1": "Để trị 'Hadouken Code' lồng sâu, lập trình viên chuyên nghiệp dùng Guard Clauses (Mệnh đề bảo vệ / Return sớm): kiểm tra lỗi hoặc điều kiện thất bại ngay đầu hàm bằng if (gpa < 3.6) return ...; để thoát sớm, giúp phần logic chính phía dưới nằm thẳng hàng hoàn toàn với độ lồng = 1!",
    "speaker2": "Áp dụng Guard Clause nhìn code sáng hẳn ra luôn! Đọc từ trên xuống thấy các điều kiện chặn biên rất rõ ràng rồi mới tới xử lý chính."
  },
  "25": {
    "title": "Toán Tử Điều Kiện 3 Ngôi (?:) — Deitel Mục 5.6.4",
    "speaker1": "C# có một toán tử 3 ngôi duy nhất: condition ? valueIfTrue : valueIfFalse. Dùng nó rất gọn khi gán một giá trị hoặc chọn chuỗi ngắn ngay trong biểu thức như grade >= 60 ? \"Passed\" : \"Failed\". Tuyệt đối tránh lồng 2–3 toán tử ?: vào nhau gây rối mắt.",
    "speaker2": "Dạ! Khi nào gán biến đơn giản theo điều kiện Đúng/Sai thì dùng ?:, còn khi mỗi nhánh làm nhiều thao tác thì dùng if...else đầy đủ cho dễ bảo trì ạ."
  },
  "26": {
    "title": "Bẫy Tử Huyệt #1: Lỗi Dangling-Else (Deitel Mục 5.6.2)",
    "speaker1": "Đây là bẫy kinh điển: nếu viết 2 if không ngoặc nhọn đi kèm 1 else ở dưới, compiler C# LUÔN ghép else với câu if GẦN NHẤT bên trong bất chấp bạn thụt lề else thẳng hàng với if bên ngoài! Cách triệt tiêu 100% bẫy Dangling-Else là luôn bọc {} rõ ràng cho cả if ngoài và if trong.",
    "speaker2": "Giờ em mới hiểu vì sao bài trước Thầy nhấn mạnh đừng bao giờ bỏ {} kể cả khi nhánh chỉ có 1 dòng lệnh!"
  },
  "27": {
    "title": "Bẫy Tử Huyệt #2: Dấu Chấm Phẩy ; Sau if(...) & Nhầm = Với ==",
    "speaker1": "Bẫy A: viết if (input == pin); có dấu ; phía sau làm khối lệnh { Mở két! } tách hẳn khỏi if và luôn thực thi dù nhập sai PIN! Bẫy B: viết if (x = 5) thay vì == trong C# bị compiler báo CS0029 vì int không ép sang bool; trừ trường hợp boolean if (isAdmin = true) thì lại lọt bẫy gán luôn giá trị true cực nguy hiểm!",
    "speaker2": "Mẹo viết if (isAdmin) thay vì so sánh == true vừa gọn hơn mà vừa tránh hẳn tai nạn gõ nhầm = ạ!"
  },
  "28": {
    "title": "Bẫy Tử Huyệt #3: Sai Thứ Tự Điều Kiện & Bẫy Số Thực double",
    "speaker1": "Bẫy thứ nhất: xếp if (diem >= 5) đứng trước else if (diem >= 8.5) khiến điểm 9.2 lọt thẳng vào 'Trung bình' vì gặp điều kiện đầu đúng là dừng ngay. Bẫy thứ hai: so sánh số thực như 0.1 + 0.2 == 0.3 sẽ trả về FALSE trong chuẩn IEEE-754! Phải dùng sai số EPSILON: Math.Abs(a - b) < 1e-9.",
    "speaker2": "Ồ, 0.1 + 0.2 khác 0.3 trên kiểu double! Nhớ dùng Math.Abs(a - b) < 1e-9 hoặc dùng kiểu decimal cho tiền tệ ạ."
  },
  "29": {
    "title": "Bẫy #4 (Rút Gọn bool) & Ánh Xạ 1–1 Mã Giả Sang C# (CLO3 #5)",
    "speaker1": "Nếu hàm trả về bool chỉ viết if (cond) return true; else return false; là quá dài dòng — hãy rút gọn thành return cond;! Ngoài ra, khi chuyển Mã giả sang C#, cứ 1 khối NEU/THI/NGUOC LAI tương ứng trực tiếp 1 khối if/else kèm TryParse chặn dữ liệu hỏng.",
    "speaker2": "Đặt tên biến bool như isLeapYear rồi return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0); trông cực kỳ chuyên nghiệp ạ!"
  },
  "30": {
    "title": "Checkpoint Tiết 2 (8 Phút): Truy Tìm & Sửa 3 Bẫy Bug If–Else",
    "speaker1": "Cả lớp quan sát đoạn code CheckSpeed trên slide đang gài sẵn 3 lỗi ngầm: dấu chấm phẩy sau if, bậc thang đặt ngược 60 trước 100, và thiếu dấu {} bọc nhóm hành động phạt. Các bạn tự gạch chân 3 lỗi và viết lại bản chuẩn trước khi xem đáp án ở cuối buổi nhé.",
    "speaker2": "Em tìm thấy dấu ; ở ngay dòng if (speed < 0); rồi ạ, cộng thêm nhánh >= 60 đứng trước >= 100 nên xe chạy 120 km/h vẫn chỉ bị cảnh báo nhẹ!"
  },
  "31": {
    "title": "Tiết 3 – Case Study 1: Hệ Thống Tính Thuế Thu Nhập Cá Nhân Lũy Tiến",
    "speaker1": "Sang Tiết 3 thực chiến: thiết kế hàm tính thuế thu nhập cá nhân 4 bậc lũy tiến: 0–10tr (5%), 10–18tr (10%), 18–32tr (15%) và trên 32tr (20%). Nhớ nguyên tắc lũy tiến từng phần: thu nhập 25 triệu KHÔNG nhân tất cả 25 triệu với 15%, mà chia từng khúc nhân theo đúng bậc thuế!",
    "speaker2": "Chính xác ạ! Khoản 10 triệu đầu chịu 5%, 8 triệu kế tiếp chịu 10%, và 7 triệu phần vượt trên 18 triệu mới chịu 15%."
  },
  "32": {
    "title": "Case Study 1 – Bước 1: Vẽ Lưu Đồ Thuật Toán Thuế Lũy Tiến",
    "speaker1": "Theo quy trình 3 bước, trước hết ta vẽ Lưu đồ: nhận biến income, kiểm tra income < 0 thì báo lỗi dừng ngay; tiếp theo rẽ nhánh tuần tự qua 4 mốc <= 10, <= 18, <= 32, và > 32, mỗi nhánh áp công thức tổng lũy tiến các bậc trước cộng phần vượt.",
    "speaker2": "Việc vẽ xong sơ đồ khối giúp mình kiểm chứng ngay xem mọi khoảng [0, 10], (10, 18], (18, 32], (32, +∞) đã phủ kín không bị sót số nào."
  },
  "33": {
    "title": "Case Study 1 – Bước 2: Chuyển Sang Mã Giả (Pseudocode)",
    "speaker1": "Từ lưu đồ, ta viết Mã giả HAM CalculateTax(income) dùng cấu trúc NEU ... THI ... NGUOC LAI NEU ..., tính thành tiền từng khúc rõ ràng. Đặc biệt ở bước này dễ kiểm tra bằng tay với mốc 10 triệu, 18 triệu và 25 triệu trước khi chạm vào bàn phím.",
    "speaker2": "Viết công thức tích lũy ở mỗi bậc ra Mã giả giúp tránh sai dấu cộng hoặc nhầm ngưỡng nhân hệ số thuế ạ."
  },
  "34": {
    "title": "Case Study 1 – Bước 3: Ánh Xạ Code C# Dùng Kiểu decimal Chính Xác",
    "speaker1": "Trong C#, mọi phép tính liên quan đến tiền tệ và thuế BẮT BUỘC dùng kiểu decimal (hậu tố m như 0.05m, 10_000_000m) thay cho double để triệt tiêu sai số thập phân. Ta dùng Guard Clause chặn income < 0 rồi áp bậc thang if...else if...else cực kỳ sáng sủa.",
    "speaker2": "Dùng dấu gạch dưới phân tách hàng nghìn như 10_000_000m nhìn số tiền dễ đọc hẳn và không sợ gõ thiếu số 0 Thầy ơi!"
  },
  "35": {
    "title": "Kỹ Thuật Kiểm Thử Biên (Boundary Value Testing) Cho Rẽ Nhánh",
    "speaker1": "Kiểm thử phần mềm dạy rằng lỗi hay nấp ngay tại đường ranh giới dấu < với <=! Với bài toán phân bậc, ta BẮT BUỘC test 3 lớp giá trị quanh biên: Biên dưới (9_999_999, 10_000_000, 10_000_001), tương tự quanh mốc 18tr, 32tr, cộng thêm biên âm (-1) và biên 0.",
    "speaker2": "Test đúng tại điểm biên giúp phát hiện ngay lỗi gõ nhầm >= thành > làm rớt trường hợp bằng đúng ngưỡng ạ!"
  },
  "36": {
    "title": "Case Study 2: Kiểm Tra 3 Cạnh Tam Giác & Phân Loại (Thứ Tự Điều Kiện)",
    "speaker1": "Ở Case Study 2, cho 3 số thực a, b, c: bước 1 kiểm tra dương và bất đẳng thức tam giác a + b > c && a + c > b && b + c > a. Bước 2 phân loại PHẢI xét Đều trước (ba cạnh bằng nhau), rồi mới xét Vuông cân, Cân hoặc Vuông, cuối cùng mới là Tam giác thường — vì Tam giác đều cũng thỏa tính chất Cân!",
    "speaker2": "Nếu xét Tam giác cân trước Tam giác đều thì (5, 5, 5) sẽ bị phân loại sai thành Tam giác cân ngay lập tức ạ!"
  },
  "37": {
    "title": "Case Study 2: Hàm ClassifyTriangle (double + EPSILON)",
    "speaker1": "Vì 3 cạnh tam giác là kiểu double, các bạn không thể kiểm tra a == b hay a*a + b*b == c*c trực tiếp với tam giác vuông cân cạnh thực như (1, 1, Math.Sqrt(2))! Ta viết helper bool AlmostEqual(double x, double y) => Math.Abs(x - y) < 1e-6; để kiểm tra vuông và cân chính xác.",
    "speaker2": "Quá chuẩn! Áp dụng kiểm tra Pytago cả 3 hoán vị cùng sai số EPSILON giúp xử lý được luôn bộ (1, 1, Sqrt(2)) mà == thường bó tay."
  },
  "38": {
    "title": "Mini-Lab Tại Lớp (20 Phút): Hệ Thống Kiểm Tra Ngày Hợp Lệ (IsValidDate)",
    "speaker1": "Bây giờ là Mini-Lab 20 phút: viết chương trình kiểm tra bộ 3 số (day, month, year) có lập thành ngày dương lịch hợp lệ hay không. Yêu cầu vẽ Flowchart tổng quát hoặc viết Mã giả trước, sau đó hiện thực theo mô hình Boss–Worker gồm 3 hàm static: IsLeapYear, GetDaysInMonth và IsValidDate.",
    "speaker2": "Bài này tổng hợp đủ hết kiến thức từ Buổi 6–7 (tách hàm static, out/TryParse) với Buổi 8 (Guard Clauses, rẽ nhánh logic phức hợp năm nhuận) ạ!"
  },
  "39": {
    "title": "Mini-Lab: Kiến Trúc Boss–Worker & Hàm GetDaysInMonth",
    "speaker1": "Kiến trúc tách 3 tầng: Main() chỉ làm Boss đọc input bằng int.TryParse và in kết quả; IsValidDate(d, m, y) làm Worker điều phối kiểm tra year >= 1, month trong [1..12], gọi GetDaysInMonth(m, y) để biết tháng đó tối đa 28, 29, 30 hay 31 ngày; trong đó tháng 2 gọi IsLeapYear(y).",
    "speaker2": "Tách hàm như vậy giúp mỗi hàm chưa tới 10 dòng, đặt tên hàm tiếng Anh tự giải thích mục đích luôn ạ."
  },
  "40": {
    "title": "Mini-Lab: Bảng 7 Test Cases Kiểm Thử Bắt Buộc (Edge Cases)",
    "speaker1": "Khi chạy chương trình Mini-Lab, các bạn kiểm thử đủ 7 bộ test: 29/02/2024 (hợp lệ - chia hết cho 4), 29/02/2023 (không hợp lệ - năm thường), 29/02/1900 (không hợp lệ - chia hết 100 nhưng không chia hết 400!), 29/02/2000 (hợp lệ - chia hết 400), 31/04/2026 (tháng 4 chỉ 30 ngày), 15/13/2026 (sai tháng) và 00/05/2026.",
    "speaker2": "Bốn ca năm nhuận 2024, 2023, 1900 và 2000 chính là phép thử vàng để bắt lỗi công thức year % 4 == 0 đơn thuần ạ!"
  },
  "41": {
    "title": "Mini-Lab: Lời Giải Mẫu (P1) — IsLeapYear & GetDaysInMonth",
    "speaker1": "Hãy đối chiếu code mẫu trên slide: IsLeapYear(int year) trả về biểu thức bool rút gọn; GetDaysInMonth dùng if (month == 2) return IsLeapYear(year) ? 29 : 28; kế đến nhóm tháng 30 ngày (4, 6, 9, 11) và trả về 31 cho các tháng còn lại. Ngắn gọn, dễ hiểu chỉ trong 8 dòng!",
    "speaker2": "Dùng thêm toán tử 3 ngôi ? 29 : 28 ngay trong câu return tháng 2 khiến code sạch bóng không cần biến phụ luôn Thầy!"
  },
  "42": {
    "title": "Mini-Lab: Lời Giải Mẫu (P2) — IsValidDate (Guard Clauses) & Main()",
    "speaker1": "Trong IsValidDate(d, m, y), ta dùng 3 Guard Clauses phẳng từ trên xuống: chặn year < 1 trả false; chặn month < 1 || month > 12 trả false; chặn day < 1 trả false; cuối cùng chỉ cần return day <= GetDaysInMonth(month, year);. Hoàn toàn không có một câu if lồng nhau nào!",
    "speaker2": "Và ở Main(), mình dùng !int.TryParse để chặn chữ cái hay ký tự lạ trước khi truyền vào IsValidDate luôn ạ."
  },
  "43": {
    "title": "Ngân Hàng Đề Thi (CLO3 — 20% Điểm & CLO2/CLO5)",
    "speaker1": "Cuối buổi, các bạn nhớ rà soát lại 5 câu hỏi Ngân hàng CLO3 bắt buộc trên slide: quy ước 5 ký hiệu Lưu đồ, vẽ Lưu đồ Chẵn/Lẻ, viết Mã giả Max 3 số, Lưu đồ Xếp loại Đạt/Rớt và chuyển đổi đoạn Mã giả phân loại sang code C#. Đây là nguồn ra đề thi cuối kỳ trực tiếp.",
    "speaker2": "Dạ tụi em đã lưu đủ 5 mẫu câu hỏi kèm lời giải chuẩn trong tài liệu Lab và tab Bài tập trên web rồi ạ!"
  },
  "44": {
    "title": "Bài Tập Về Nhà & Checklist Tự Đánh Giá 4 CLOs Buổi 08",
    "speaker1": "Về nhà các bạn hoàn thành 3 bài tập trong tài liệu Thực hành: Tính tiền giữ xe bậc thang theo giờ, Đánh giá điểm tín dụng vay vốn (Guard Clauses + Nested if), và Capstone DecisionStudioApp tích hợp 4 công cụ Buổi 08 vào một Console Menu có TryParse an toàn.",
    "speaker2": "Em sẽ tải file Word/PDF Lab 20 trang trên mục Tài liệu về luyện từng bài từ 1 sao đến 3 sao ạ."
  },
  "45": {
    "title": "Tổng Kết Buổi 08 & Cầu Nối Sang Buổi 09 (Switch–Case)",
    "speaker1": "Chốt lại Buổi 08 với khẩu hiệu 'Think Before You Code': luôn vẽ bản nháp trước khi code, ưu tiên {} và Guard Clauses, cẩn trọng với ; sau if và sai số double. Tuần tới (Buổi 09), khi gặp menu 5–10 lựa chọn cố định thay cho bậc thang if..else if dài dằng dặc, ta sẽ học cấu trúc Switch–Case và Pattern Matching hiện đại của C#!",
    "speaker2": "Cảm ơn Thầy vì buổi học cực kỳ thực tế và nhiều bẫy hay! Hẹn gặp lại Thầy vào Buổi 09 ạ."
  }
};

if (typeof window !== 'undefined') {
  window.SLIDE_TRANSCRIPTS_BUOI_08 = SLIDE_TRANSCRIPTS_BUOI_08;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SLIDE_TRANSCRIPTS_BUOI_08 };
}
