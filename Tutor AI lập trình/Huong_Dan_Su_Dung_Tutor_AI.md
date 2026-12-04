# HƯỚNG DẪN SỬ DỤNG SƠ BỘ: TUTOR AI LẬP TRÌNH C# (.NET 8)

> **Liên kết truy cập trực tiếp Tutor AI (Google Gemini):**  
> 👉 **[Mở Tutor AI C# (.NET 8) trên Google Gemini](https://share.gemini.google/AUPvYknU0TZ4)**  
> *(Lưu ý: Vui lòng đăng nhập tài khoản Google/Gmail cá nhân trước khi mở để sử dụng đầy đủ tính năng **Canvas** gõ code).*  
> **Phiên thực hành mẫu đầy đủ:** [ExampleUse1.md](./ExampleUse1.md) • **Mục lục 72 mã bài tập (Buổi 01–07):** [00_MucLuc_Va_Mau_MoRong_CSDL_Tutor.pdf](../csdlTutor/00_MucLuc_Va_Mau_MoRong_CSDL_Tutor.pdf)

---

## 1. Tutor AI C# làm được gì cho bạn?

Tutor AI được thiết lập theo phương pháp **rèn tư duy chủ động — không giải hộ bài**. Hệ thống tích hợp sẵn **72 bài tập có mã số (`B1-01` → `B7-16`)** từ Buổi 01 đến Buổi 07 cùng **3 cấp độ hướng dẫn**:

- 🟢 **Dễ (Ghi nhớ nhanh):** Tự động hiển thị **`📖 HỘP LÝ THUYẾT CƠ BẢN`** ngay trong khi làm bài, kèm ví dụ mini khác đề bài và gợi ý điền khuyết `____`.
- 🟡 **Trung bình (Socratic):** Đặt câu hỏi gợi mở từng bước; chỉ mở Hộp Lý Thuyết khi bạn gõ `"cần ôn lại"` hoặc bị kẹt.
- 🔴 **Khó (Tự chủ 100%):** Không gợi ý cú pháp hay lý thuyết — chỉ động viên và thử thách bạn bằng các **Test Case biên hiểm hóc**.

---

## 2. Quy trình 4 bước thực hành cho người mới (theo phiên mẫu `ExampleUse1.md`)

### Bước 1 — Mở link Tutor AI & Khởi động Canvas gõ code
1. Mở link **[https://share.gemini.google/AUPvYknU0TZ4](https://share.gemini.google/AUPvYknU0TZ4)**.
2. Gửi tin nhắn chọn buổi học (ví dụ: **`"tôi muốn làm bài buổi 6, mở canvas để tôi gõ code"`** — hoặc ở bản `v2.0` chỉ cần gửi lời chào là Canvas đã tự mở sẵn để gõ luôn).
3. Cửa sổ bên trái bật chế độ **Xem trước** hiển thị không gian **VS Code Dark (`Program.cs`)** gồm:
   - Nút **`Đề bài`** (góc trên trái) để bật/tắt bảng yêu cầu và Test Case chuẩn.
   - Danh sách chọn bài (`B6-01 — Hàm Static Đầu Tiên...`).
   - Nút chỉnh cỡ chữ **`A-` / `A+`**, nút **`Đặt lại mẫu`** và con trỏ đặt sẵn tại dòng `// TODO:`.

![Bước 1: Giao diện Canvas C# Workspace khi mở bài B6-01](./pic1.PNG)

---

### Bước 2 — Gõ code trên Canvas & Bấm nút xanh `Sao chép code gửi Tutor`
1. Gõ trực tiếp phần code C# của bạn vào trình soạn thảo `Program.cs` (hỗ trợ nhấn phím `Tab` để thụt 4 dấu cách và tự động đánh số dòng).
2. **Không cần đợi làm xong cả bài mới hỏi** — chỉ cần viết xong 1 hàm hoặc gặp đoạn vướng mắc là bạn có thể nhờ Tutor AI xem giúp.
3. Nhấn nút màu xanh dương **`Sao chép code gửi Tutor`** ở góc trên bên phải (khoanh đỏ trong hình) để sao chép toàn bộ code hiện tại.

![Bước 2: Bấm nút Sao chép code gửi Tutor góc trên phải](./pic2.PNG)

---

### Bước 3 — Dán code vào ô `Hỏi Gemini` kèm câu hỏi kiểm tra
1. Chuyển sang khung chat **`Hỏi Gemini`**.
2. Gõ một câu hỏi ngắn ở đầu (ví dụ: **`tôi làm đến đây đã được chưa?`** — gạch chân đỏ trong hình).
3. Nhấn **`Ctrl + V`** (hoặc chuột phải → *Dán*) để dán đoạn code vừa sao chép từ Canvas rồi nhấn **Enter** gửi đi.

![Bước 3: Dán code vào ô Hỏi Gemini kèm câu hỏi kiểm tra](./pic3.PNG)

---

### Bước 4 — Đọc `📖 HỘP LÝ THUYẾT CƠ BẢN`, tự sửa trên Canvas & lặp lại
Quan sát cách Tutor AI phản hồi như trong hình minh họa (và toàn văn tại [ExampleUse1.md](./ExampleUse1.md)):
1. **Ghi nhận điểm đúng:** Khen phần bạn đã viết chuẩn (vd: tách `static void PrintHeader` ra ngoài `Main()` tránh lỗi `CS0120`).
2. **Hiển thị `📖 HỘP LÝ THUYẾT CƠ BẢN`:** Nhắc cú pháp hàm `static`, quy tắc `void` / tham số, kèm ví dụ mini khác hoàn toàn đề bài và cảnh báo lỗi compiler (`CS7036`, `CS0120`).
3. **Chỉ rõ thiếu sót & đưa mẫu điền khuyết `____`:** Để bạn tự quay lại Canvas sửa lỗi và bổ sung các hàm còn thiếu, sau đó lặp lại **Bước 2 → Bước 3**.
4. **Mở khóa Lời giải Tham khảo:** Khi bạn tự vượt qua hết các Test Case (thường + biên), Tutor mới mở lời giải chuẩn `.NET 8` để bạn đối chiếu Clean Code.

![Bước 4: Nhận Hộp Lý Thuyết Cơ Bản, phân tích lỗi và gợi ý từng bước](./pic4.PNG)

---

## 3. Bảng câu lệnh nhanh hay dùng

| Tình huống | Câu lệnh gợi ý gõ vào khung Chat |
| :--- | :--- |
| Mở danh sách & Canvas một buổi | `tôi muốn làm bài buổi 6, mở canvas để tôi gõ code` |
| Mở thẳng bài + cấp độ | `mở canvas bài B7-01 ở cấp độ Dễ cho mình` |
| Nhờ Tutor kiểm tra bài đang làm | `tôi làm đến đây đã được chưa?` *(kèm code Ctrl+V)* |
| Quên cú pháp giữa chừng | `cần ôn lại` |
| Đổi sang chế độ thử thách hơn | `cho mình chuyển sang cấp độ Khó` |
| Bị kẹt hoàn toàn ở cấp Khó | `mình bị kẹt hoàn toàn, cho mình xin hạ xuống Trung bình` |
