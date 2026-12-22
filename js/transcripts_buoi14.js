const SLIDE_TRANSCRIPTS_BUOI_14 = {
  "1": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 1 về BUỔI 14: CHƯƠNG 5 — XỬLÝ CHUỖI (STRING,, thầy lưu ý trọng tâm: STRINGBUILDER) & NGOẠI LỆTRY-CATCH Khoa Công nghệThông tin — Đại học Đông Á (IT26M) Kỹthuật Lập trình C# (.NET 8) — 135 phút"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành BUỔI 14: CHƯƠNG 5 — XỬLÝ CHUỖI (STRING, trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "2": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 2 về Mục tiêu Buổi 14 (CLO 14.1 – 14.4), thầy lưu ý trọng tâm: CLO 14.1: Hiểu bản chất bất biến (Immutable) của string và phân biệt với char[]. CLO 14.2: Thành thạo các phương thức của char và string (Split, Trim, Replace, Substring). CLO 14.3: Dùng StringBuilder đểtối ưu hiệu năng"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Mục tiêu Buổi 14 (CLO 14.1 – 14.4) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "3": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 3 về Lộtrình 135 phút (3 Tiết), thầy lưu ý trọng tâm: Tiết 1 (00’–45’): Bản chất string, so sánh với char[], phương thức cốt lõi. Tiết 2 (45’–90’): Hiệu năng StringBuilder & Xửlý ngoại lệtry-catch-finally. Tiết 3 (90’–135’): Case Study Chuẩn hóa HọTên, Sinh Email & Mini-Lab"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Lộtrình 135 phút (3 Tiết) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "4": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 4 về Ký tựchar (Unicode UTF-16) & Lớp tiện ích Char, thầy lưu ý trọng tâm: Kiểu char chiếm 2 bytes (16-bit), biểu diễn ký tựđơn trong nháy đơn: char c = ’A’; Các hàm kiểm tra tĩnh: char.IsLetter(c), char.IsDigit(c), char.IsWhiteSpace(c). Chuyển đổi hoa/thường: char.ToUpper(c), char.ToLower(c)."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ký tựchar (Unicode UTF-16) & Lớp tiện ích Char trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "5": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 5 về Phân biệt Mảng char[] và Chuỗi string (CLO4 #2), thầy lưu ý trọng tâm: char[] là mảng ký tựcó thểsửa đổi tại chỗ(Mutable): arr[0] = ’X’; string là đối tượng tham chiếu BẤT BIẾN (Immutable): đọc được s[0] nhưng KHÔNG gán s[0] = ’X’!"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Phân biệt Mảng char[] và Chuỗi string (CLO4 #2) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "6": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 6 về Tính Bất biến (Immutability) của string trên Heap, thầy lưu ý trọng tâm: Mỗi phép nối s = s + ”a”; KHÔNG sửa vùng nhớcũ mà tạo một string MỚI hoàn toàn trên Heap. Chuỗi cũ trởthành rác chờGarbage Collector thu hồi."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Tính Bất biến (Immutability) của string trên Heap trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "7": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 7 về Indexer s[i] & Thuộc tính s.Length (Fig. 16.2), thầy lưu ý trọng tâm: s.Length trảvềsốlượng ký tựtrong chuỗi. Truy cập ký tựthứi bằng s[i] (từ0 đến s.Length - 1). Vượt quá s.Length - 1 sẽném IndexOutOfRangeException."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Indexer s[i] & Thuộc tính s.Length (Fig. 16.2) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "8": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 8 về So sánh chuỗi: ==, Equals & Compare (Fig. 16.3–16.4), thầy lưu ý trọng tâm: Toán tử== trong C# so sánh GIÁ TRỊnội dung của 2 chuỗi (khác Java!). So sánh không phân biệt hoa/thường: s1.Equals(s2, StringComparison.OrdinalIgnoreCase). s1.CompareTo(s2) trảvề< 0, 0, hoặc > 0 theo thứtựtừđiển."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành So sánh chuỗi: ==, Equals & Compare (Fig. 16.3–16.4) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "9": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 9 về Kiểm tra tiền tố, hậu tố& chuỗi con, thầy lưu ý trọng tâm: s.StartsWith(”IT26”): kiểm tra chuỗi bắt đầu bằng tiền tố. s.EndsWith(”@donga.edu.vn”): kiểm tra đuôi email chuẩn. s.Contains(”C#”): trảvềbool xem chuỗi có chứa từkhóa hay không."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Kiểm tra tiền tố, hậu tố& chuỗi con trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "10": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 10 về Tìm kiếm & Cắt chuỗi: IndexOf & Substring (Fig. 16.5–16.6), thầy lưu ý trọng tâm: s.IndexOf(’a’) / s.LastIndexOf(’a’): trảvềvịtrí đầu/cuối, không thấy trảvề-1. s.Substring(startIndex): cắt từvịtrí startIndex đến hết chuỗi. s.Substring(startIndex, length): cắt đúng length ký tự."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Tìm kiếm & Cắt chuỗi: IndexOf & Substring (Fig. 16.5–16.6) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "11": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 11 về Làm sạch & Biến đổi: Trim, ToUpper, ToLower, Replace, thầy lưu ý trọng tâm: s.Trim() / TrimStart() / TrimEnd(): cắt khoảng trắng thừa hai đầu. s.ToUpper() / s.ToLower(): chuyển toàn bộthành chữHOA hoặc thường. s.Replace(” ”, ” ”): thay thếchuỗi con cũ bằng chuỗi mới."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Làm sạch & Biến đổi: Trim, ToUpper, ToLower, Replace trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "12": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 12 về Tách & Ghép chuỗi: Split và string.Join, thầy lưu ý trọng tâm: string[] words = s.Split(’ ’, StringSplitOptions.RemoveEmptyEntries); Giúp tách câu thành mảng các từsạch sẽ, bỏqua khoảng trắng kép. string.Join(” - ”, words): ghép mảng thành một chuỗi duy nhất."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Tách & Ghép chuỗi: Split và string.Join trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "13": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 13 về Kiểm tra chuỗi rỗng an toàn: IsNullOrEmpty vs IsNullOrWhiteSpace, thầy lưu ý trọng tâm: string.IsNullOrEmpty(s): đúng khi s == null hoặc s == ””. string.IsNullOrWhiteSpace(s): đúng cảkhi s chỉchứa dấu cách ” ” (nên ưu tiên!). Tránh gọi s.Length khi s đang là null (gây NullReferenceException)."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Kiểm tra chuỗi rỗng an toàn: IsNullOrEmpty vs IsNullOrWhiteSpace trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "14": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 14 về Checkpoint 1: Đếm nguyên âm & Tách từ, thầy lưu ý trọng tâm: Duyệt foreach (char c in s.ToLower()), kiểm tra ”aeiou”.Contains(c). Dùng Split với StringSplitOptions.RemoveEmptyEntries đểđếm chính xác sốtừ. Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Checkpoint 1: Đếm nguyên âm & Tách từ trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "15": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 15 về Tổng kết Tiết 1: Làm chủstring & char, thầy lưu ý trọng tâm: Luôn nhớstring là bất biến (Immutable), khác với mảng char[] (Mutable). Ưu tiên OrdinalIgnoreCase và IsNullOrWhiteSpace khi xửlý dữliệu người dùng. Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Tổng kết Tiết 1: Làm chủstring & char trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "16": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 16 về MởTiết 2: Vấn đềhiệu năng khi nối chuỗi trong vòng lặp, thầy lưu ý trọng tâm: Nếu nối 50.000 lần bằng s += ”a”, chương trình tạo ra 50.000 bản sao trên Heap. Độphức tạp thời gian tăng lên O(n^2) -> chậm và tốn bộnhớnghiêm trọng! Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành MởTiết 2: Vấn đềhiệu năng khi nối chuỗi trong vòng lặp trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "17": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 17 về Giải pháp tối ưu: Lớp StringBuilder (System.Text), thầy lưu ý trọng tâm: StringBuilder quản lý vùng đệm ký tựcó thểthay đổi trực tiếp (Mutable buffer). Nối 100.000 lần chỉmất < 5ms (nhanh hơn hàng trăm lần so với string +). Cuối cùng gọi sb.ToString() đểlấy kết quảstring hoàn chỉnh."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Giải pháp tối ưu: Lớp StringBuilder (System.Text) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "18": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 18 về Các phương thức cốt lõi của StringBuilder (Fig. 16.9–16.14), thầy lưu ý trọng tâm: sb.Append(val) & sb.AppendLine(val): nối thêm vào cuối. sb.Insert(index, val): chèn vào vịtrí bất kỳ. sb.Remove(start, length) & sb.Replace(old, new)."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Các phương thức cốt lõi của StringBuilder (Fig. 16.9–16.14) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "19": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 19 về Capacity vs Length trong StringBuilder, thầy lưu ý trọng tâm: Length: sốký tựthực tếđang chứa. Capacity: kích thước vùng đệm đã cấp phát (mặc định 16, tựnhân đôi khi đầy). Có thểkhởi tạo trước new StringBuilder(1024) nếu biết ước lượng kích thước."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Capacity vs Length trong StringBuilder trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "20": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 20 về 3 Loại lỗi trong lập trình (Đềcương CLO5 #2), thầy lưu ý trọng tâm: 1. Lỗi cú pháp (Syntax Error): trình biên dịch báo đỏngay (thiếu ;, sai tên biến). 2. Lỗi thực thi (Runtime Error / Exception): chia 0, vượt biên mảng, sai định dạng. 3. Lỗi logic (Logic Error): chạy không crash nhưng ra"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành 3 Loại lỗi trong lập trình (Đềcương CLO5 #2) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "21": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 21 về Cơ chếxửlý Ngoại lệ: try – catch – finally (Ch. 13), thầy lưu ý trọng tâm: try ... : đặt khối lệnh có nguy cơ phát sinh lỗi. catch (ExceptionType ex) ... : bắt và xửlý lỗi êm đẹp, không crash app. finally ... : LUÔN LUÔN chạy dù có lỗi hay không (dùng đểdọn dẹp tài nguyên)."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Cơ chếxửlý Ngoại lệ: try – catch – finally (Ch. 13) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "22": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 22 về Các lớp Exception phổbiến trong .NET 8, thầy lưu ý trọng tâm: FormatException: nhập chữkhi dùng int.Parse(). DivideByZeroException: phép chia sốnguyên cho 0. IndexOutOfRangeException: truy cập ngoài biên mảng/chuỗi."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Các lớp Exception phổbiến trong .NET 8 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "23": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 23 về Thứtựbắt nhiều khối catch (Cụthể-> Tổng quát), thầy lưu ý trọng tâm: Luôn đặt catch lớp con cụthể(FormatException, DivideByZeroException) lên TRƯỚC. Đặt catch (Exception ex) tổng quát ởCUỐI CÙNG đểhứng các lỗi còn lại. Đặt Exception cha lên trước sẽgây lỗi biên dịch!"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Thứtựbắt nhiều khối catch (Cụthể-> Tổng quát) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "24": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 24 về Toán tửchống Null hiện đại: ?. và ??, thầy lưu ý trọng tâm: Null-conditional (?.): int? len = s?.Length; (nếu s null thì trảvềnull, không crash). Null-coalescing (??): string name = input ?? ”Khách”; (giá trịmặc định nếu null). Giúp code gọn gàng hơn nhiều so với lồng nhiều câu l"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Toán tửchống Null hiện đại: ?. và ?? trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "25": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 25 về Checkpoint 2: Sắp xếp thứtựcatch & phòng thủnull, thầy lưu ý trọng tâm: Thứtựđúng: FormatException -> ArgumentNullException -> Exception. Luôn kiểm tra string.IsNullOrWhiteSpace(s) trước khi xửlý chuỗi. Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Checkpoint 2: Sắp xếp thứtựcatch & phòng thủnull trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "26": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 26 về Tổng kết Tiết 2: StringBuilder & Ngoại lệ, thầy lưu ý trọng tâm: Dùng StringBuilder khi ghép chuỗi trong vòng lặp. Dùng try-catch-finally + TryParse đểbảo vệchương trình ởmôi trường thực tế. Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Tổng kết Tiết 2: StringBuilder & Ngoại lệ trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "27": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 27 về MởTiết 3: Case Study Chuẩn hóa Dữliệu Doanh nghiệp, thầy lưu ý trọng tâm: Dữliệu thực tếtừngười dùng thường lộn xộn: ” nGUYỄN văn AN ”. Mục tiêu: Chuẩn hóa thành ”Nguyễn Văn An” và sinh email an.nv@donga.edu.vn. Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành MởTiết 3: Case Study Chuẩn hóa Dữliệu Doanh nghiệp trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "28": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 28 về Thuật toán Chuẩn hóa HọTên Tiếng Việt, thầy lưu ý trọng tâm: Bước 1: Trim().ToLower() rồi Split(’ ’, RemoveEmptyEntries). Bước 2: Với mỗi từ, viết hoa ký tựđầu char.ToUpper(word[0]) + word.Substring(1). Bước 3: Ghép lại bằng StringBuilder hoặc string.Join(” ”, words)."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Thuật toán Chuẩn hóa HọTên Tiếng Việt trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "29": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 29 về Thuật toán Tạo Email Tựđộng ĐH Đông Á, thầy lưu ý trọng tâm: Tách họtên đã chuẩn hóa thành mảng các từ. Lấy tên (từcuối cùng) + chữcái đầu của họvà tên đệm. Loại bỏdấu tiếng Việt và nối đuôi @donga.edu.vn."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Thuật toán Tạo Email Tựđộng ĐH Đông Á trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "30": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 30 về Mini-Lab tại lớp 1: Kiểm tra Mật khẩu Mạnh (Password Validator), thầy lưu ý trọng tâm: Yêu cầu dài >= 8 ký tự, không chứa khoảng trắng. Phải có ít nhất: 1 chữHOA, 1 chữthường, 1 chữsốvà 1 ký tựđặc biệt. Dùng foreach (char c in pass) kết hợp char.IsUpper, IsLower, IsDigit."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Mini-Lab tại lớp 1: Kiểm tra Mật khẩu Mạnh (Password Validator) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "31": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 31 về Mini-Lab tại lớp 2: Kiểm tra Chuỗi đối xứng (Palindrome), thầy lưu ý trọng tâm: Ví dụ: ”radar”, ”madam”, ”abba” -> đối xứng. Dùng 2 con trỏleft = 0, right = s.Length - 1 tiến vào giữa. Bọc try-catch đểxửlý nếu chuỗi đầu vào là null hoặc rỗng."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Mini-Lab tại lớp 2: Kiểm tra Chuỗi đối xứng (Palindrome) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "32": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 32 về 4 Bẫy kinh điển khi làm việc với Chuỗi & Ngoại lệ, thầy lưu ý trọng tâm: 1. Gọi s.Trim() hoặc s.ToUpper() nhưng quên gán lại: s = s.Trim(); 2. Quên StringSplitOptions.RemoveEmptyEntries khi có nhiều dấu cách liên tiếp. 3. Bắt catch (Exception) rỗng không thông báo gì (nuốt lỗi)."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành 4 Bẫy kinh điển khi làm việc với Chuỗi & Ngoại lệ trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "33": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 33 về Bài tập vềnhà chuẩn CLO4 + CLO5 (3 Bài), thầy lưu ý trọng tâm: Bài 1: Đếm sốlần xuất hiện của từng ký tựtrong chuỗi. Bài 2: Viết hàm nén chuỗi cơ bản (”aaabbc” -> ”a3b2c1”) bằng StringBuilder. Bài 3: Viết máy tính cầm tay an toàn bắt FormatException và DivideByZeroException."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Bài tập vềnhà chuẩn CLO4 + CLO5 (3 Bài) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "34": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 34 về Tổng kết Buổi 14 & Cầu nối sang Buổi 15 (Lab 03), thầy lưu ý trọng tâm: Đã nắm vững string (Immutable), StringBuilder (Mutable) và try-catch-finally. Buổi 15 (Lab 03): Tổng hợp Mảng 1D/2D + Chuỗi + Ngoại lệtrên bài toán thực tế. Khoa CNTT — ĐH Đông Á"
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Tổng kết Buổi 14 & Cầu nối sang Buổi 15 (Lab 03) trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "35": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 35 về Ghi chú thực hành Chuỗi & Ngoại lệ#34, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#34 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "36": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 36 về Ghi chú thực hành Chuỗi & Ngoại lệ#35, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#35 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "37": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 37 về Ghi chú thực hành Chuỗi & Ngoại lệ#36, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#36 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "38": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 38 về Ghi chú thực hành Chuỗi & Ngoại lệ#37, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#37 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "39": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 39 về Ghi chú thực hành Chuỗi & Ngoại lệ#38, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#38 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "40": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 40 về Ghi chú thực hành Chuỗi & Ngoại lệ#39, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#39 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "41": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 41 về Ghi chú thực hành Chuỗi & Ngoại lệ#40, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#40 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "42": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 42 về Ghi chú thực hành Chuỗi & Ngoại lệ#41, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#41 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "43": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 43 về Ghi chú thực hành Chuỗi & Ngoại lệ#42, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#42 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "44": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 44 về Ghi chú thực hành Chuỗi & Ngoại lệ#43, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#43 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ],
  "45": [
    {
      "speaker": "thay",
      "text": "Chào các em, ở Slide 45 về Ghi chú thực hành Chuỗi & Ngoại lệ#44, thầy lưu ý trọng tâm: Luôn gán lại kết quảsau khi gọi Trim(), Replace(), ToUpper(). Ưu tiên StringBuilder trong vòng lặp nối chuỗi. Đặt khối catch cụthểtrước catch (Exception) tổng quát."
    },
    {
      "speaker": "tro",
      "text": "Dạ thầy, vậy khi thực hành Ghi chú thực hành Chuỗi & Ngoại lệ#44 trong C# (.NET 8) mình cần chú ý kiểm tra dữ liệu và bắt lỗi hợp lệ đúng không ạ?"
    }
  ]
};
