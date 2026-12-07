import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView } from '../types/phuyen';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  savedCount: number;
}

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'knowledge', label: 'Tri thức' },
  { id: 'destinations', label: 'Địa danh' },
  { id: 'map', label: 'Bản đồ' },
];

export function Header({ activeView, onNavigate, savedCount }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFE4EA] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:h-16 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#tong-quan"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('overview');
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#11161D] whitespace-nowrap shrink-0"
        >
          Xứ Nẫu Quê Tôi
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#0F3D5E]'
                    : 'text-[#4B5664] hover:text-[#11161D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[19px] left-0 h-[2px] bg-[#0F3D5E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('planner')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'planner'
                ? 'bg-[#0A2C44] text-white'
                : 'bg-[#0F3D5E] text-white hover:bg-[#0A2C44]'
            }`}
          >
            {savedCount > 0 ? `Tạo lịch trình (${savedCount})` : 'Tạo lịch trình'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#11161D] hover:bg-[#F0F3F6] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DFE4EA] bg-white px-4 py-3 md:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EAF1F6] text-[#0F3D5E]'
                      : 'text-[#4B5664] hover:bg-[#F6F8FA] hover:text-[#11161D]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
