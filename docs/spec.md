# Đặc tả yêu cầu phần mềm (spec.md)
## Dự án: Cổng thông tin & Trợ lý Du lịch Thông minh Phú Yên

**Phiên bản:** 1.0 (Đã chốt nghiệp vụ)  
**Nguyên tắc nền tảng:** Chuẩn xác lịch sử – văn hóa bản địa, tối ưu trải nghiệm đọc và lập kế hoạch, tách biệt dữ liệu và logic, không bịa tính năng ngoài phạm vi.

---

## 1. Mục tiêu & Phạm vi

### 1.1 Mục tiêu
Xây dựng nền tảng web quảng bá hình ảnh, bản sắc và tiềm năng du lịch tỉnh Phú Yên đến du khách trong và ngoài nước thông qua hai trụ cột song hành:
1. **Kho tri thức toàn diện về Phú Yên**: Tư liệu chính thống, có niên đại và dẫn chiếu rõ ràng về Lịch sử, Di sản, Địa lý và Kinh tế – Du lịch.
2. **Công cụ khám phá & Gợi ý du lịch cá nhân hóa**: Tra cứu danh lam thắng cảnh theo cụm địa lý và tự động gợi ý lịch trình khả thi dựa trên số ngày, ngân sách, sở thích, nhịp độ và thời điểm đi.

### 1.2 Trong phạm vi (In-scope)
- Chuyên mục **Tổng quan** giới thiệu bản sắc Phú Yên, số liệu tự nhiên – lịch sử nổi bật và lối vào hai trụ cột.
- **Trụ cột 1 – Kho tri thức**:
  - Dòng thời gian lịch sử tương tác (1578, 1597, 1611, 1629, 1832, 1890, 1964–1965, 1975, 1989, 2011, 2017, 2020, 2023).
  - Bộ bài chuyên khảo phân loại 4 nhóm: *Lịch sử*, *Di sản văn hóa*, *Địa lý – Tự nhiên*, *Kinh tế – Du lịch*.
  - Cửa sổ đọc bài chuyên sâu kèm ghi chú lề, nguồn tham chiếu và liên kết địa danh liên quan.
  - Bảng tra cứu sản phẩm OCOP & làng nghề truyền thống tiêu biểu.
- **Trụ cột 2 – Khám phá & Lịch trình thông minh**:
  - Tra cứu địa danh theo từ khóa (hỗ trợ tiếng Việt có dấu và không dấu), cụm du lịch (*Tuy Hòa, Tuy An, Sông Cầu, Đông Hòa, Tây Nguyên giáp ranh*), nhóm sở thích (*Biển đảo, Văn hóa – lịch sử, Ẩm thực, Nghỉ dưỡng*), và sắp xếp.
  - Danh sách điểm muốn đi (shortlist) có cảnh báo sớm nếu chọn các điểm xa nhau.
  - Bản đồ sơ đồ tương tác 5 cụm du lịch Phú Yên kèm công cụ tra cứu khoảng cách & thời gian di chuyển hai chiều.
  - Công cụ gợi ý lịch trình tự động (rule-based minh bạch) hỗ trợ 1–7 ngày, chọn mức ngân sách hoặc nhập số tiền cụ thể, chọn sở thích, nhịp độ, tháng khởi hành, nạp lịch trình mẫu, thêm/bớt điểm thủ công kèm kiểm tra xung đột di chuyển, sao chép Markdown và in lịch trình.

### 1.3 Ngoài phạm vi (Out-of-scope)
- Đặt vé máy bay, đặt phòng khách sạn, thanh toán trực tuyến.
- Đăng nhập tài khoản người dùng, đánh giá/bình luận mạng xã hội.
- Dữ liệu giao thông thời gian thực hoặc thời tiết live qua API bên thứ ba.
- Chatbot AI tạo sinh tự do.

---

## 2. Chốt 7 câu hỏi làm rõ nghiệp vụ (Ambiguity Resolution)

| # | Điểm cần làm rõ | Quyết định đã chốt |
|---|---|---|
| 1 | Nền tảng triển khai? | **Web SPA** responsive (tối ưu desktop 1440px và mobile), chạy trên React + Vite + TypeScript. |
| 2 | Nguồn lưu trữ dữ liệu? | **Dữ liệu tĩnh có cấu trúc TypeScript/JSON** tách riêng tại `src/data/`, đảm bảo kiểm duyệt chính xác 100% thông tin văn hóa – lịch sử. |
| 3 | Thuật toán gợi ý lịch trình? | **Rule-based tất định** (chấm điểm sở thích + gom cụm địa lý chống chạy zích-zắc + kiểm tra ngân sách/mùa vụ), có thể kiểm thử đơn vị (unit test) chính xác. |
| 4 | Có cần bản đồ tương tác không? | **Có — bản đồ sơ đồ SVG tương tác** nội bộ (không phụ thuộc API key bên ngoài) thể hiện 5 cụm, đường bờ biển, sông Ba, đèo Cù Mông, đèo Cả và bộ tính khoảng cách hai chiều. |
| 5 | Phạm vi số ngày & ngân sách? | Số ngày hợp lệ: **1 đến 7 ngày** (số nguyên). Ngân sách theo 3 hạng (*Tiết kiệm*, *Tiêu chuẩn*, *Cao cấp*) hoặc nhập tổng ngân sách VND tùy chỉnh. |
| 6 | Xử lý hình ảnh khi thiếu hoặc lỗi tải? | Kết hợp **6 ảnh chất lượng cao tạo riêng** cho địa danh biểu tượng và **bản khắc đồ họa SVG chuyên biệt (archival plate)** cho điểm phụ; mọi `<img>` đều có fallback an toàn. |
| 7 | Ngôn ngữ giao diện? | **Tiếng Việt chuẩn mực** là ngôn ngữ chính, giữ đầy đủ thuật ngữ di sản và tên quốc tế (UNESCO, World Travel Awards) khi cần. |

---

## 3. User Stories & Luồng chính (Happy Path)

- **US-01 (Đọc dòng chảy lịch sử):** Là du khách, tôi muốn xem các mốc 1578 (Lương Văn Chánh), 1611 (lập phủ Phú Yên) đến hiện đại để hiểu bối cảnh vùng đất.  
  *Happy path:* Vào mục *Tri thức* → chọn mốc trên thanh niên biểu → đọc tóm tắt và mở bài chuyên khảo liên quan.
- **US-02 (Tra cứu di sản & OCOP):** Là người nghiên cứu/du khách, tôi muốn lọc bài theo 4 chuyên mục và xem bảng OCOP/làng nghề.  
  *Happy path:* Chọn tab *Di sản* hoặc *Kinh tế & OCOP* → nhấn bài viết → đọc trong giao diện 2 cột có ghi chú lề → nhấn liên kết địa danh để mở hồ sơ điểm đến.
- **US-03 (Tìm & lọc địa danh):** Là du khách, tôi muốn tìm "ghenh da dia" (không dấu) hoặc lọc cụm *Tuy An* + sở thích *Biển đảo*.  
  *Happy path:* Vào mục *Địa danh* → nhập từ khóa/chọn bộ lọc → xem danh sách khớp → mở chi tiết (giờ mở cửa, vé, lưu ý bản địa) → thêm vào danh sách muốn đi.
- **US-04 (Tra cứu tuyến đường trên bản đồ):** Là du khách tự lái, tôi muốn biết từ Tuy Hòa đi Gành Đá Đĩa hay từ Sông Cầu đi Mũi Điện mất bao lâu.  
  *Happy path:* Vào mục *Bản đồ* → chọn cụm trên sơ đồ hoặc chọn 2 cụm nguồn/đích → xem quãng đường (km), thời gian ước tính (phút) và đánh giá tính khả thi trong 1 buổi.
- **US-05 (Tạo lịch trình cá nhân hóa):** Là du khách, tôi muốn nhập 3 ngày, ngân sách Tiêu chuẩn, thích Biển đảo & Văn hóa – lịch sử để nhận lịch trình Sáng/Chiều/Tối chi tiết.  
  *Happy path:* Vào *Lịch trình* → chọn tham số (hoặc nạp mẫu) → nhấn *Tạo lịch trình* → xem lịch trình gom cụm hợp lý, tổng chi phí, tổng km, chặng di chuyển giữa từng điểm → sao chép Markdown hoặc in.
- **US-06 (Tùy chỉnh điểm trong lịch trình):** Là du khách, tôi muốn thêm/bớt một điểm dừng vào ngày cụ thể và được cảnh báo nếu điểm đó quá xa.  
  *Happy path:* Trong lịch trình đã tạo → chọn thêm điểm vào một buổi → hệ thống tính lại chi phí, km và hiển thị cảnh báo xung đột nếu vượt ngưỡng di chuyển.

---

## 4. Quy tắc nghiệp vụ & Ngoại lệ (Edge Cases)

| Mã | Trường hợp ngoại lệ / Quy tắc | Hành vi hệ thống bắt buộc |
|---|---|---|
| EC-01 | `days <= 0`, `days > 7`, số thập phân hoặc `NaN` | Từ chối tạo lịch trình, trả về lỗi rõ ràng (`INVALID_DAYS`) kèm hướng dẫn nhập 1–7 ngày. |
| EC-02 | Không chọn sở thích nào (`interests = []`) | Từ chối hoặc yêu cầu chọn ít nhất 1 sở thích (`EMPTY_INTERESTS`). |
| EC-03 | Ngân sách tùy chỉnh `< 0` hoặc `NaN` | Báo lỗi validate (`INVALID_BUDGET`). |
| EC-04 | Ngân sách thấp hơn mức chi phí ước tính của lịch trình | Vẫn trả về lịch trình tiết kiệm nhất có thể kèm cảnh báo `BUDGET_TIGHT` ghi rõ số tiền chênh lệch. |
| EC-05 | Xung đột thời gian di chuyển trong 1 buổi | Nếu hai điểm liên tiếp trong cùng 1 buổi cách nhau **> 45 km hoặc > 60 phút** (vd: Sông Cầu ↔ Đông Hòa ~85 km / 105 phút), trả về cảnh báo `TRANSIT_CONFLICT` kèm gợi ý tách ngày. |
| EC-06 | Đi biển đảo vào mùa mưa (tháng 9 – tháng 12) | Hiển thị cảnh báo `SEASONAL_WEATHER` khuyến nghị ưu tiên di sản, ẩm thực và theo dõi thời tiết biển. |
| EC-07 | Không đủ địa danh khớp 100% sở thích cho chuyến đi dài (5–7 ngày) | Bổ sung các điểm tiêu biểu gần cụm nhất và gắn cảnh báo `PARTIAL_MATCH`, tuyệt đối không trùng lặp điểm đã đi. |
| EC-08 | Bộ lọc địa danh không có kết quả | Hiển thị trạng thái trống rõ ràng kèm nút *Đặt lại bộ lọc*. |
| EC-09 | Ảnh địa danh lỗi tải hoặc chưa có ảnh | Hiển thị bản khắc đồ họa SVG chuẩn xác tên địa danh & cụm địa lý, không hiện khung ảnh vỡ. |

---

## 5. Tiêu chí nghiệm thu (Acceptance Criteria)
1. **AC-01**: Đầy đủ 4 chuyên mục tri thức với dữ liệu chuẩn xác về 1578 (Lương Văn Chánh), 1611 (phủ Phú Yên), Bài Chòi (UNESCO 2017), Đàn đá Tuy An (Bảo vật quốc gia), Gành Đá Đĩa, Mũi Điện, Tháp Nhạn, Tháp Nghinh Phong.
2. **AC-02**: Có tối thiểu 15 địa danh phủ đủ 5 cụm địa lý (*Tuy Hòa, Tuy An, Sông Cầu, Đông Hòa, Tây Nguyên giáp ranh*).
3. **AC-03**: Tìm kiếm địa danh hoạt động chính xác với cả tiếng Việt có dấu và không dấu.
4. **AC-04**: Engine lịch trình vượt qua 100% unit test cho cả Happy Path và toàn bộ Edge Cases EC-01 → EC-07.
5. **AC-05**: Lịch trình tự động không lặp địa danh và không tự ý ghép 2 cụm đối cực (Sông Cầu ↔ Đông Hòa) trong cùng 1 buổi.
6. **AC-06**: Mọi ảnh đều có fallback an toàn, không lỗi console/TypeScript, `npm run lint` và `npm run build` đều xanh.
