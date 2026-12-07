# Danh sách công việc (tasks.md) & Kiểm tra chéo SDD

## 1. Danh sách Tasks theo thứ tự phụ thuộc

| ID | Tên việc | File tạo/sửa | Mô tả ngắn | Điều kiện hoàn thành | Trạng thái |
|---|---|---|---|---|---|
| T-01 | Thiết lập nền tảng & theme | `metadata.json`, `index.html`, `src/index.css` | Cập nhật tiêu đề, metadata tiếng Việt, nạp font editorial (`Playfair Display`, `Plus Jakarta Sans`, `IBM Plex Mono`), token màu & print CSS. | Font & token màu áp dụng đúng, không lỗi CSS. | [x] |
| T-02 | Tạo tài sản ảnh Phú Yên | `src/assets/images/*.jpg` | Tạo 6 ảnh chuẩn cho Gành Đá Đĩa, Mũi Điện, Tháp Nhạn, Tháp Nghinh Phong, Vịnh Xuân Đài, Đàn đá Tuy An. | 6 file JPEG tồn tại và hiển thị sắc nét. | [x] |
| T-03 | Định nghĩa Schema TypeScript | `src/types/phuyen.ts` | Tạo đầy đủ enum/interface cho tri thức, OCOP, cụm địa lý, địa danh, tuyến đường, lịch trình & cảnh báo. | `tsc --noEmit` không lỗi. | [x] |
| T-04 | Khóa bộ kiểm thử (TDD) | `src/services/__tests__/travelEngine.test.ts` | Viết trước unit test cho tìm kiếm không dấu, lọc địa danh, gợi ý lịch trình 1–7 ngày, toàn bộ EC-01 → EC-07 và kiểm chứng dữ liệu lịch sử. | Bao phủ Happy Path + Edge Cases. | [x] |
| T-05 | Dữ liệu cụm & ma trận khoảng cách | `src/data/clusters.ts` | Khai báo 5 cụm du lịch, tọa độ sơ đồ SVG, ma trận khoảng cách (km) & thời gian (phút) đối xứng 5×5. | Mọi cặp cụm đều trả về khoảng cách hợp lệ. | [x] |
| T-06 | Dữ liệu Kho tri thức & OCOP | `src/data/knowledge.ts` | Soạn niên biểu 1578–2023, 11 bài chuyên khảo 4 chuyên mục, 8 sản phẩm OCOP & làng nghề chuẩn xác. | Pass test kiểm chứng mốc 1578, 1611, Bài Chòi, Đàn đá. | [x] |
| T-07 | Dữ liệu 19 địa danh & 3 lịch trình mẫu | `src/data/destinations.ts`, `src/data/sampleItineraries.ts` | Nhập 19 địa danh phủ đều 5 cụm kèm giờ mở cửa, chi phí 3 mức, lưu ý bản địa, ảnh/plate. | Phủ đủ 5 cụm, mỗi địa danh có `imageAlt` & `plateMotif`. | [x] |
| T-08 | Logic lọc & gợi ý lịch trình | `src/services/destinationService.ts`, `src/services/travelEngine.ts` | Cài đặt chuẩn hóa tiếng Việt, lọc/sắp xếp, thuật toán gom cụm theo ngày, phát hiện xung đột di chuyển, cảnh báo ngân sách/mùa vụ, xuất Markdown. | 100% unit test PASS. | [x] |
| T-09 | Component khung ảnh & Header/Footer | `src/components/MediaFrame.tsx`, `Header.tsx`, `Footer.tsx` | Xây dựng fallback ảnh SVG, thanh điều hướng 3 vùng gọn gàng, footer tinh gọn. | Không có ảnh vỡ, header 1 dòng trên desktop. | [x] |
| T-10 | Giao diện Tổng quan & Kho tri thức | `src/components/OverviewSection.tsx`, `KnowledgeHub.tsx` | Hero Gành Đá Đĩa, dải thông số, niên biểu 1578–2023, bộ lọc 4 chuyên mục, trình đọc bài 2 cột có ghi chú lề, bảng OCOP. | Đọc trọn vẹn bài viết & liên kết sang địa danh. | [x] |
| T-11 | Giao diện Địa danh & Bản đồ cụm | `src/components/DestinationExplorer.tsx`, `RegionalMapView.tsx` | Bộ lọc địa danh, danh sách muốn đi có cảnh báo xa, modal chi tiết dạng danh mục bảo tàng, bản đồ SVG 5 cụm & tính tuyến. | Tìm không dấu, lọc, ghim điểm, tính khoảng cách hoạt động mượt. | [x] |
| T-12 | Giao diện Trợ lý Lịch trình & Tích hợp App | `src/components/ItineraryPlanner.tsx`, `src/App.tsx` | Form cấu hình có validate rõ, nạp lịch trình mẫu, hiển thị từng buổi kèm chặng di chuyển, thêm/xóa điểm trực tiếp, copy Markdown & in. | Chạy trọn luồng từ tra cứu → ghim điểm → tạo & in lịch trình. | [x] |
| T-13 | Kiểm thử, lint, build & rà soát cuối | Toàn dự án | Chạy `tsx --test`, `lint_applet`, `compile_applet`, khởi động dev server. | Toàn bộ test PASS, build sạch không lỗi. | [x] |

---

## 2. Báo cáo kiểm tra chéo (Spec ↔ Plan ↔ Tasks)
- **Task thừa so với Spec:** Không có (đã loại bỏ login, thanh toán, chatbot AI).
- **Yêu cầu bị sót đã bổ sung trong quá trình rà soát:**
  1. Bổ sung `T-04` (khóa bộ kiểm thử trước khi cài đặt `services/` theo đúng quy trình SDD/TDD).
  2. Bổ sung kiểm tra `Tây Nguyên giáp ranh` (Cao nguyên Vân Hòa, Sông Hinh) trong cả `clusters.ts`, `destinations.ts` và `RegionalMapView.tsx`.
  3. Bổ sung tính năng tùy chỉnh thêm/xóa điểm dừng trực tiếp trong `T-12` để du khách kiểm chứng thực tế cảnh báo `TRANSIT_CONFLICT`.
- **Thứ tự phụ thuộc:** Hợp lý (`Types → Tests → Data → Services → Core Components → Feature Views → App → Verify`).
