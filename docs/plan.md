# Tài liệu Thiết kế Kỹ thuật (plan.md)
## Dự án: Cổng thông tin & Trợ lý Du lịch Thông minh Phú Yên

---

## 1. Tech Stack & Lý do lựa chọn

| Lớp | Công nghệ | Lý do chọn |
|---|---|---|
| Frontend Framework | **React 19 + TypeScript** | Kiểm soát chặt kiểu dữ liệu di sản/lịch trình, component mô-đun hóa rõ ràng. |
| Build Tool | **Vite 8** | Khởi chạy và biên dịch nhanh, hỗ trợ copy tài sản ảnh tĩnh ổn định. |
| Styling | **Tailwind CSS v4** | Hệ token màu & typography nhất quán, gọn nhẹ, hỗ trợ `@media print` cho in lịch trình. |
| Iconography | **Lucide React** | Biểu tượng nét mảnh nhất quán, chỉ dùng làm affordance tương tác. |
| Bản đồ | **SVG Schematic Map nội bộ** | Không phụ thuộc API key bên ngoài, tải tức thì, chính xác 5 cụm địa lý Phú Yên. |
| Kiểm thử | **Node Test Runner (`node:test`) + `tsx`** | Không phình dependency, chạy trực tiếp file TypeScript trong < 1 giây. |

---

## 2. Cấu trúc thư mục

```text
/
├── docs/
│   ├── spec.md              # Đặc tả yêu cầu đã chốt
│   ├── plan.md              # Thiết kế kiến trúc kỹ thuật
│   ├── qa-checklist.md      # Bảng rà soát đối chiếu Spec ↔ Plan
│   └── tasks.md             # Phân rã công việc & báo cáo kiểm tra chéo
├── src/
│   ├── assets/images/       # 6 ảnh chất lượng cao tạo riêng cho địa danh biểu tượng
│   ├── types/
│   │   └── phuyen.ts        # Schema & enum toàn hệ thống
│   ├── data/                # Tách biệt hoàn toàn dữ liệu nội dung Phú Yên
│   │   ├── clusters.ts      # 5 cụm địa lý + ma trận khoảng cách/thời gian 5x5
│   │   ├── knowledge.ts     # Niên biểu 1578–2023, 11 bài chuyên khảo, 8 sản phẩm OCOP
│   │   ├── destinations.ts  # 19 địa danh chuẩn mực kèm thông số tham quan & chi phí
│   │   └── sampleItineraries.ts # 3 lịch trình mẫu nạp nhanh
│   ├── services/            # Logic nghiệp vụ thuần (pure functions, dễ test)
│   │   ├── destinationService.ts
│   │   ├── travelEngine.ts
│   │   └── __tests__/
│   │       └── travelEngine.test.ts
│   ├── components/
│   │   ├── MediaFrame.tsx
│   │   ├── Header.tsx
│   │   ├── OverviewSection.tsx
│   │   ├── KnowledgeHub.tsx
│   │   ├── DestinationExplorer.tsx
│   │   ├── RegionalMapView.tsx
│   │   ├── ItineraryPlanner.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
```

---

## 3. Thiết kế Schema dữ liệu chính (`src/types/phuyen.ts`)

1. **`KnowledgeArticle`**: `id`, `slug`, `category` (`history` | `heritage` | `geography` | `economy`), `title`, `subtitle`, `period`, `readingMinutes`, `lead`, `paragraphs[]`, `pullQuote`, `marginNotes[]`, `citations[]`, `relatedDestinationIds[]`, `image?`, `plateCode`, `plateMotif`.
2. **`TimelineMilestone`**: `year`, `title`, `summary`, `significance`, `articleId?`.
3. **`OcopProduct`**: `id`, `name`, `locality`, `clusterId`, `category`, `ocopRating`, `highlight`, `seasonOrCraft`.
4. **`ClusterInfo`**: `id`, `name`, `shortName`, `adminUnit`, `direction`, `summary`, `distanceFromTuyHoaKm`, `driveMinutesFromTuyHoa`, `signatureAttractions[]`, `mapPoint { x, y }`.
5. **`Destination`**: `id`, `name`, `clusterId`, `categoryLabel`, `designation` (vd: *Danh thắng quốc gia đặc biệt*), `interests[]`, `summary`, `description`, `highlights[]`, `openingHours`, `recommendedDurationHours`, `bestSessions[]` (`sang` | `chieu` | `toi`), `bestMonths`, `ticketFeeVnd`, `estimatedSpendVnd { tiet-kiem, tieu-chuan, cao-cap }`, `localTip`, `coordinates`, `image?`, `imageAlt`, `plateMotif`, `isIconic`, `coastalSensitive?`.
6. **`RouteDistance`**: Ma trận đối xứng `(fromCluster, toCluster) -> { distanceKm, durationMinutes, corridor }`.
7. **`ItineraryResult`**: `ok`, `errors[]`, `warnings[]`, `days[]`, `summary { totalDays, totalStops, totalDistanceKm, totalTransitMinutes, estimatedCostVnd, lodgingAndFoodVnd, activityAndTicketVnd, budgetDeltaVnd }`.

---

## 4. Luồng dữ liệu & Hợp đồng hàm nội bộ (API nội bộ)

Thay vì REST backend tốn độ trễ cho dữ liệu tĩnh, toàn bộ truy vấn chạy đồng bộ qua lớp `services/`:
- `normalizeVietnamese(text: string): string`
- `filterDestinations(destinations, criteria): Destination[]`
- `getClusterRoute(from: ClusterId, to: ClusterId): RouteDistance`
- `checkSessionTransitConflict(fromDest: Destination, toDest: Destination): TransitCheck`
- `validateItineraryRequest(req: ItineraryRequest): ValidationError[]`
- `generateItinerary(req: ItineraryRequest): ItineraryResult`
- `validateCustomDaySchedule(stops: ItineraryStop[]): ItineraryWarning[]`
- `exportItineraryToMarkdown(result: ItineraryResult, req: ItineraryRequest): string`

---

## 5. Rủi ro kỹ thuật & Biện pháp giảm thiểu

| Rủi ro | Mức độ | Biện pháp xử lý |
|---|---|---|
| Ảnh địa danh dung lượng lớn gây chậm hiển thị | Trung bình | Dùng `loading="lazy"` cho ảnh ngoài hero, `aspect-*` cố định chống CLS, tối đa 6 ảnh JPEG tối ưu + SVG nhẹ cho thẻ phụ. |
| Lỗi tải ảnh gây khung vỡ | Cao | Component `MediaFrame` bắt `onError` và chuyển ngay sang bản khắc SVG địa danh. |
| Lịch trình bị lặp điểm hoặc nhảy xa bất hợp lý | Cao | Thuật toán gán **cụm trọng tâm theo từng ngày** (`dayClusterPlan`), ghi nhận `visitedIds` (Set), và kiểm tra ngưỡng `> 45 km / > 60 phút` trong 1 buổi. |
| Sai lệch dữ liệu lịch sử/địa danh | Cao | Tách dữ liệu vào `src/data/` kèm unit test khẳng định sự tồn tại và chính xác các mốc 1578, 1611, Lương Văn Chánh, Bài Chòi 2017, Đàn đá Tuy An. |
