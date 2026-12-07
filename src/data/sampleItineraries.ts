import type { SampleItinerary } from '../types/phuyen';

export const SAMPLE_ITINERARIES: SampleItinerary[] = [
  {
    id: '2n1d-tinh-hoa',
    title: '2N1Đ Tinh hoa Biển & Di sản',
    subtitle: 'Trọn vẹn Gành Đá Đĩa, Mằng Lăng, Đầm Ô Loan, Tháp Nhạn và Tháp Nghinh Phong.',
    durationLabel: '2 ngày · Tiêu chuẩn',
    request: {
      days: 2,
      budgetTier: 'tieu-chuan',
      customBudgetVnd: null,
      interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc'],
      pace: 'can-bang',
      travelMonth: 5,
      pinnedDestinationIds: ['ganh-da-dia', 'thap-nhan', 'thap-nghinh-phong'],
    },
  },
  {
    id: '3n2d-bac-nam',
    title: '3N2Đ Xứ Nẫu trọn vẹn Bắc – Nam',
    subtitle: 'Gom cụm thông minh: Tuy An (Bắc), Đông Hòa – Mũi Điện (Nam) và trung tâm Tuy Hòa.',
    durationLabel: '3 ngày · Tiêu chuẩn',
    request: {
      days: 3,
      budgetTier: 'tieu-chuan',
      customBudgetVnd: null,
      interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc'],
      pace: 'can-bang',
      travelMonth: 4,
      pinnedDestinationIds: ['ganh-da-dia', 'mui-dien-bai-mon', 'vung-ro'],
    },
  },
  {
    id: '4n3d-bien-cao-nguyen',
    title: '4N3Đ Từ Biển Đông lên Cao nguyên',
    subtitle: 'Kết hợp Vịnh Xuân Đài, Tuy An, Mũi Điện và khí hậu dịu mát Cao nguyên Vân Hòa.',
    durationLabel: '4 ngày · Thư thái – Cân bằng',
    request: {
      days: 4,
      budgetTier: 'cao-cap',
      customBudgetVnd: null,
      interests: ['bien-dao', 'nghi-duong', 'van-hoa-lich-su', 'am-thuc'],
      pace: 'can-bang',
      travelMonth: 6,
      pinnedDestinationIds: ['ganh-da-dia', 'mui-dien-bai-mon', 'vinh-xuan-dai', 'cao-nguyen-van-hoa'],
    },
  },
];
