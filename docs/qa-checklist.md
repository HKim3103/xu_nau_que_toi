# Bảng kiểm QA đối chiếu Spec ↔ Plan (qa-checklist.md)

| STT | Hạng mục kiểm tra | Nguồn yêu cầu | Trạng thái | Giải pháp tương ứng trong `plan.md` |
|---|---|---|---|---|
| 1 | Dữ liệu lịch sử chuẩn xác (1578, Lương Văn Chánh, 1611, 1832, 1964–1965, 1975, 1989) | AC-01, Constitution #3 | [x] | `src/data/knowledge.ts` + test kiểm chứng mốc lịch sử |
| 2 | Dữ liệu di sản vật thể & phi vật thể (Bài Chòi UNESCO 2017, Đàn đá Tuy An, Tháp Nhạn, Nhà thờ Mằng Lăng) | AC-01, Trụ cột 1 | [x] | 4 chuyên mục bài viết + ghi chú lề & dẫn chiếu |
| 3 | Địa lý – tự nhiên & Kinh tế – Du lịch (OCOP, làng nghề) | Trụ cột 1 | [x] | Bài viết địa lý/kinh tế + bảng 8 sản phẩm OCOP & làng nghề |
| 4 | Đủ 5 cụm du lịch (Tuy Hòa, Tuy An, Sông Cầu, Đông Hòa, Tây Nguyên giáp ranh) | AC-02, Trụ cột 2 | [x] | `src/data/clusters.ts` + 19 địa danh phủ đều 5 cụm |
| 5 | Tìm kiếm tiếng Việt có dấu & không dấu | AC-03 | [x] | `normalizeVietnamese()` trong `destinationService.ts` |
| 6 | Validate `days` = 0, âm, > 7, thập phân, NaN | EC-01 | [x] | `validateItineraryRequest()` trả lỗi `INVALID_DAYS` |
| 7 | Validate `interests` rỗng | EC-02 | [x] | Trả lỗi `EMPTY_INTERESTS` kèm thông báo dễ hiểu |
| 8 | Validate ngân sách âm / NaN | EC-03 | [x] | Trả lỗi `INVALID_BUDGET` |
| 9 | Cảnh báo ngân sách thấp hơn ước tính | EC-04 | [x] | Cảnh báo `BUDGET_TIGHT` hiển thị mức chênh lệch VND |
| 10 | Phát hiện xung đột di chuyển quá xa trong 1 buổi (> 45 km hoặc > 60 phút) | EC-05 | [x] | Ma trận `CLUSTER_ROUTES` + `checkSessionTransitConflict()` |
| 11 | Cảnh báo mùa mưa (tháng 9–12) khi chọn biển đảo | EC-06 | [x] | Cảnh báo `SEASONAL_WEATHER` gắn trực tiếp vào kết quả |
| 12 | Bổ sung minh bạch khi không đủ điểm khớp 100% sở thích (không trùng lặp) | EC-07 | [x] | Cảnh báo `PARTIAL_MATCH` + `Set<string>` chống trùng |
| 13 | Trạng thái trống khi lọc địa danh không ra kết quả | EC-08 | [x] | Empty state rõ ràng + nút *Đặt lại bộ lọc* |
| 14 | Xử lý thiếu ảnh / lỗi tải ảnh | EC-09 | [x] | `MediaFrame` fallback sang SVG archival plate |
| 15 | An toàn & bảo mật (không `dangerouslySetInnerHTML`, không API key client) | Baseline Security | [x] | Render JSX thuần, dữ liệu tĩnh cục bộ |
| 16 | Khả năng truy cập (tương phản WCAG AA, `focus-visible`, không dùng màu đơn lẻ báo trạng thái) | UI Quality | [x] | Mọi cảnh báo/lỗi đi kèm biểu tượng + nhãn văn bản rõ |
| 17 | Hỗ trợ tùy chỉnh lịch trình + xuất/in | US-06 | [x] | Thêm/xóa điểm dừng từng ngày + Copy Markdown + `window.print()` |

**Kết luận QA:** 17/17 tiêu chí đã đạt `[x]`. Sẵn sàng chuyển sang phân rã `tasks.md` và khóa bộ kiểm thử.
