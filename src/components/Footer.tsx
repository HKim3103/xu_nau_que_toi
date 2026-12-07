import { DESTINATIONS } from '../data/destinations';
import type { AppView } from '../types/phuyen';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (view: AppView) => {
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-[#DFE4EA] bg-[#F6F8FA]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-xl font-semibold text-[#11161D]">
              Xứ Nẫu Quê Tôi
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4B5664]">
              Cổng thông tin &amp; Trợ lý Du lịch Thông minh quảng bá lịch sử hơn 400 năm
              (1611), di sản văn hóa và vẻ đẹp duyên hải Nam Trung Bộ đến du khách trong
              và ngoài nước.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#11161D]">
              Chuyên mục chính
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#4B5664]">
              <li>
                <button
                  type="button"
                  onClick={() => go('overview')}
                  className="hover:text-[#0F3D5E] transition-colors cursor-pointer"
                >
                  Tổng quan Phú Yên
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('knowledge')}
                  className="hover:text-[#0F3D5E] transition-colors cursor-pointer"
                >
                  Kho tri thức &amp; OCOP
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('destinations')}
                  className="hover:text-[#0F3D5E] transition-colors cursor-pointer"
                >
                  Tra cứu {DESTINATIONS.length} địa danh
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('map')}
                  className="hover:text-[#0F3D5E] transition-colors cursor-pointer"
                >
                  Bản đồ 9 ĐVHC &amp; 5 cụm tuyến
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('planner')}
                  className="hover:text-[#0F3D5E] transition-colors cursor-pointer"
                >
                  Gợi ý lịch trình
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#11161D]">
              Nguồn đối chiếu tư liệu
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5664]">
              Địa chí Phú Yên · Hồ sơ Di sản UNESCO (Bài Chòi 2017) · Cục Di sản Văn hóa
              Việt Nam · Bảo tàng tỉnh Phú Yên.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#DFE4EA] pt-6 text-xs text-[#667281] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Xứ Nẫu Quê Tôi — Cổng thông tin &amp; Trợ lý Du lịch Phú Yên.</p>
          <p className="font-mono tabular-nums">
            13.09° N, 109.32° E · Duyên hải Nam Trung Bộ
          </p>
        </div>
      </div>
    </footer>
  );
}
