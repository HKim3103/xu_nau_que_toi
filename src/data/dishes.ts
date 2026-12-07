import type { ClusterId, SpecialtyDish } from '../types/phuyen';

export const SPECIALTY_DISHES: SpecialtyDish[] = [
  // ======================== CỤM TUY HÒA (TP. Tuy Hòa · Phú Hòa · Tây Hòa) ========================
  {
    id: 'lau-ga-la-e',
    name: 'Lẩu gà lá é Phú Yên',
    clusterId: 'tuy-hoa',
    locality: 'TP. Tuy Hòa · H. Phú Hòa · H. Đồng Xuân',
    description:
      'Món đặc sản trứ danh bắt nguồn từ xứ Nẫu: gà ta thả vườn chắc thịt nấu cùng măng chua/măng tươi, ớt xiêm xanh giã dập và lá é trắng thơm vị sả chanh dịu nhẹ.',
    priceRange: '220.000 – 350.000 đ / nồi 2–4 người',
    bestTime: 'Buổi trưa hoặc chiều tối',
    signatureNote: 'Chấm muối ớt xiêm xanh rang giã cùng lá é tươi; ăn kèm bún tươi.',
  },
  {
    id: 'mat-ca-ngu-dai-duong',
    name: 'Mắt cá ngừ đại dương tiềm thuốc bắc',
    clusterId: 'tuy-hoa',
    locality: 'Phường 6 & Phố Lê Thánh Tôn, TP. Tuy Hòa',
    description:
      'Mắt cá ngừ đại dương làm sạch chưng cách thủy trong thố đất cùng táo tàu, kỷ tử, sả, gừng, tiêu xanh giữ trọn vị béo bùi không hề tanh.',
    priceRange: '55.000 – 85.000 đ / thố',
    bestTime: 'Buổi tối',
    signatureNote: 'Nên gọi kèm cá ngừ ăn sống mù tạt cải xanh (sashimi Tuy Hòa) và bao tử cá ngừ.',
  },
  {
    id: 'banh-canh-he',
    name: 'Bánh canh hẹ chả cá Phú Yên',
    clusterId: 'tuy-hoa',
    locality: 'Đường Nguyễn Công Trứ & Chợ Tuy Hòa',
    description:
      'Tô bánh canh sợi bột gạo mềm dai phủ ngập lá hẹ xanh cắt nhuyễn, chả cá thu/cá mối chiên giòn và trứng cút trong nước dùng cá ngọt thanh.',
    priceRange: '25.000 – 45.000 đ / tô',
    bestTime: 'Buổi sáng hoặc chiều tối',
    signatureNote: 'Món ăn sáng – ăn xế đặc trưng không thể bỏ qua của người Tuy Hòa.',
  },
  {
    id: 'com-ga-tuy-hoa',
    name: 'Cơm gà Phú Yên & Bánh bèo chén Phú Hòa',
    clusterId: 'tuy-hoa',
    locality: 'TP. Tuy Hòa & Huyện Phú Hòa',
    description:
      'Gạo tẻ nấu bằng nước luộc gà có màu vàng nghệ tự nhiên, ăn cùng gà xé, đồ chua hành tím muối và chén mắm ớt tỏi sánh đặc; chiều ghé Phú Hòa ăn bánh bèo chén nóng phủ chà bông, bánh xèo giòn.',
    priceRange: '35.000 – 65.000 đ / phần',
    bestTime: 'Trưa hoặc tối',
    signatureNote: 'Đặc sản hành tím ngâm chua ngọt là điểm nhận diện riêng của cơm gà Tuy Hòa.',
  },
  {
    id: 'banh-uot-thit-nuong-tay-hoa',
    name: 'Bánh ướt thịt nướng & Mì Quảng Tây Hòa',
    clusterId: 'tuy-hoa',
    locality: 'Thị trấn Phú Thứ – Hòa Thịnh, H. Tây Hòa',
    description:
      'Bánh ướt tráng mỏng phết dầu hẹ cuốn thịt heo nướng than hoa thơm lừng, rau sống đồng quê và nước mắm đậu phộng đậm vị.',
    priceRange: '30.000 – 55.000 đ / phần',
    bestTime: 'Buổi sáng hoặc trưa',
    signatureNote: 'Đậm hương vị ẩm thực nông thôn đồng bằng bờ Nam sông Đà Rằng.',
  },

  // ======================== CỤM TUY AN (H. Tuy An · H. Đồng Xuân) ========================
  {
    id: 'so-huyet-o-loan',
    name: 'Sò huyết Đầm Ô Loan & Hàu nướng mỡ hành',
    clusterId: 'tuy-an',
    locality: 'Cầu An Hải – Đầm Ô Loan, H. Tuy An',
    description:
      'Sò huyết tự nhiên đáy bùn cát nước lợ Ô Loan con mập, ruột đỏ au, vị ngọt đậm; nướng tái vừa chín tới chấm muối tiêu chanh hoặc rang me.',
    priceRange: '120.000 – 220.000 đ / đĩa',
    bestTime: 'Buổi trưa hoặc chiều hoàng hôn',
    signatureNote: 'Thưởng thức trực tiếp trên các nhà hàng bè nổi ven cầu An Hải.',
  },
  {
    id: 'banh-hoi-long-heo-hoa-da',
    name: 'Bánh hỏi lòng heo & Bánh tráng Hòa Đa',
    clusterId: 'tuy-an',
    locality: 'Xã An Mỹ (Hòa Đa), H. Tuy An',
    description:
      'Bánh hỏi sợi mảnh thoa dầu hẹ ăn cùng lòng heo luộc nóng, thịt ba chỉ, rau sống, bánh tráng Hòa Đa dẻo mịn và chén cháo loãng ấm bụng.',
    priceRange: '40.000 – 75.000 đ / phần',
    bestTime: 'Buổi sáng hoặc trưa',
    signatureNote: 'Nằm ngay trên trục QL1A thuận tiện ghé khi đi Gành Đá Đĩa – Nhà thờ Mằng Lăng.',
  },
  {
    id: 'ca-nien-ga-la-hai-dong-xuan',
    name: 'Cá niên sông Kỳ Lộ & Gà nướng lá é La Hai',
    clusterId: 'tuy-an',
    locality: 'Thị trấn La Hai – Triêm Đức, H. Đồng Xuân',
    description:
      'Cá niên đánh bắt tại vùng nước xiết thượng nguồn sông Kỳ Lộ nướng than ăn cả xương giòn ngọt, kết hợp gà đồi nướng hoặc nấu lá é vùng Đồng Xuân.',
    priceRange: '150.000 – 280.000 đ / phần',
    bestTime: 'Buổi trưa',
    signatureNote: 'Đặc sản miền trung du Đồng Xuân bên dòng Kỳ Lộ.',
  },

  // ======================== CỤM SÔNG CẦU (TX. Sông Cầu) ========================
  {
    id: 'tom-hum-vinh-xuan-dai',
    name: 'Tôm hùm Vịnh Xuân Đài & Ghẹ xanh Sông Cầu',
    clusterId: 'song-cau',
    locality: 'Phường Xuân Đài – Vịnh Xuân Đài, TX. Sông Cầu',
    description:
      'Tôm hùm xanh, tôm hùm bông nuôi lồng trên làn nước sạch Vịnh Xuân Đài, hấp bia hoặc nướng bơ tỏi giữ vị thịt chắc ngọt tự nhiên.',
    priceRange: '350.000 – 950.000 đ / người (tùy loại)',
    bestTime: 'Buổi trưa hoặc chiều',
    signatureNote: 'Có thể chọn hải sản tươi sống trực tiếp trên bè nổi giữa vịnh.',
  },
  {
    id: 'goi-sua-cha-ram-song-cau',
    name: 'Gỏi sứa Đầm Cù Mông & Bánh ít lá gai Sông Cầu',
    clusterId: 'song-cau',
    locality: 'Gành Đỏ – TX. Sông Cầu',
    description:
      'Sứa biển giòn sần sật trộn xoài xanh, rau thơm, đậu phộng rang, bánh tráng nướng và nước mắm nhĩ Gành Đỏ; tráng miệng bánh ít lá gai dẻo thơm.',
    priceRange: '60.000 – 120.000 đ / phần',
    bestTime: 'Buổi trưa hoặc chiều',
    signatureNote: 'Đừng quên mua thêm nước mắm truyền thống Gành Đỏ làm quà.',
  },

  // ======================== CỤM ĐÔNG HÒA (TX. Đông Hòa) ========================
  {
    id: 'lau-ca-bop-vung-ro',
    name: 'Lẩu cá bớp & Hải sản nhà bè Vũng Rô',
    clusterId: 'dong-hoa',
    locality: 'Vịnh Vũng Rô, TX. Đông Hòa',
    description:
      'Cá bớp biển cắt khoanh dày nấu lẩu măng chua/lá giang nóng hổi trên nhà bè lặng sóng, kèm mực lá hấp gừng, ốc nón và nhum nướng mỡ hành.',
    priceRange: '180.000 – 350.000 đ / người',
    bestTime: 'Buổi trưa sau khi tham quan Mũi Điện',
    signatureNote: 'Lý tưởng nghỉ trưa trước khi đi cano ra Hòn Nưa hoặc ngắm đèo Cả.',
  },
  {
    id: 'banh-can-hai-san-dong-hoa',
    name: 'Bánh căn hải sản & Gỏi cá cơm Đông Hòa',
    clusterId: 'dong-hoa',
    locality: 'Hòa Hiệp Trung – Hòa Vinh, TX. Đông Hòa',
    description:
      'Bánh căn đúc khuôn đất giòn rìa nhân mực tươi, tôm đất, trứng cút ăn cùng xoài bằm và nước mắm pha cá nục kho đậm đà.',
    priceRange: '30.000 – 60.000 đ / phần',
    bestTime: 'Sáng muộn hoặc chiều tối',
    signatureNote: 'Đặc sản dân dã ven biển Nam Phú Yên.',
  },

  // ======================== CỤM TÂY NGUYÊN GIÁP RANH (Sơn Hòa · Sông Hinh) ========================
  {
    id: 'bo-mot-nang-son-hoa',
    name: 'Bò một nắng – Muối kiến vàng Sơn Hòa',
    clusterId: 'tay-nguyen-giap-ranh',
    locality: 'Củng Sơn – Cao nguyên Vân Hòa, H. Sơn Hòa',
    description:
      'Thịt thăn bò cỏ chăn thả vùng núi Sơn Hòa ướp sả ớt tỏi phơi một nắng rồi nướng than hồng, xé thớ chấm muối kiến vàng rang chua thanh độc đáo.',
    priceRange: '180.000 – 260.000 đ / phần',
    bestTime: 'Buổi trưa hoặc tối',
    signatureNote: 'Sản phẩm OCOP 4 sao trứ danh của huyện Sơn Hòa.',
  },
  {
    id: 'ga-nuong-lau-la-e-van-hoa',
    name: 'Gà thả vườn Vân Hòa (nướng / lẩu lá é) & Mắm thơm',
    clusterId: 'tay-nguyen-giap-ranh',
    locality: 'Sơn Long – Sơn Định, Cao nguyên Vân Hòa',
    description:
      'Gà đồi chạy bộ thịt săn chắc chế biến lẩu lá é nóng ấm giữa tiết trời cao nguyên mát mẻ hoặc nướng mật ong ăn cùng mắm thơm đặc sản địa phương.',
    priceRange: '220.000 – 320.000 đ / phần 2–4 người',
    bestTime: 'Buổi trưa',
    signatureNote: 'Kết hợp tráng miệng trái đỏ (dâu rừng Vân Hòa) và cà phê đất đỏ.',
  },
  {
    id: 'ca-lang-song-hinh',
    name: 'Cá lăng Sông Hinh nướng nghệ & Cơm lam lá sắn',
    clusterId: 'tay-nguyen-giap-ranh',
    locality: 'Thị trấn Hai Riêng – Hồ Sông Hinh, H. Sông Hinh',
    description:
      'Cá lăng sông tự nhiên ít xương dăm, thịt ngọt dai ướp riềng nghệ nướng than hoặc nấu canh chua lá giang, ăn kèm cơm lam, rau rừng và rượu cần Ê Đê.',
    priceRange: '180.000 – 300.000 đ / người',
    bestTime: 'Buổi trưa',
    signatureNote: 'Trải nghiệm ẩm thực giao thoa Phú Yên – Tây Nguyên tại Sông Hinh.',
  },
];

export function getDishesForCluster(clusterId: ClusterId): SpecialtyDish[] {
  return SPECIALTY_DISHES.filter((d) => d.clusterId === clusterId);
}
