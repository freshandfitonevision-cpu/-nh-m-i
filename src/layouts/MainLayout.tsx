/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  Sparkles, 
  FolderKanban, 
  Image as ImageIcon, 
  Layers, 
  MessageSquare, 
  Settings, 
  ShieldAlert, 
  LogOut, 
  Menu, 
  X,
  User as UserIcon
} from 'lucide-react';
import { User } from '../types';

interface MainLayoutProps {
  user: User | null;
  currentTab: string;
  onNavigate: (tab: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ user, currentTab, onNavigate, onLogout, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    { id: 'create', label: 'Không gian sáng tạo', icon: Sparkles },
    { id: 'projects', label: 'Dự án của tôi', icon: FolderKanban },
    { id: 'library', label: 'Thư viện ảnh', icon: ImageIcon },
    { id: 'templates', label: 'Mẫu thiết kế', icon: Layers },
    { id: 'history', label: 'Lịch sử trò chuyện', icon: MessageSquare },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
    { id: 'admin', label: 'Quản trị', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen bg-[#FFF7F8] flex text-[#30252B] font-sans">
      {/* Sidebar Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#F1DDE2] flex flex-col transition-transform duration-300 lg:translate-x-0 ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Brand Logo */}
        <div className="p-6 border-b border-[#F1DDE2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E85D75] to-[#F4A261] flex items-center justify-center shadow-md shadow-[#E85D75]/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-[#30252B] tracking-tight">AI Infographic</h1>
              <p className="text-[10px] text-[#8A7B83] font-medium">DESIGNER STUDIO</p>
            </div>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-[#8A7B83]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* New Design Button */}
        <div className="p-4">
          <button
            onClick={() => {
              onNavigate('create');
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#E85D75] hover:bg-[#d44d63] text-white font-semibold py-3 px-4 rounded-[12px] text-xs transition-all shadow-md shadow-[#E85D75]/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Tạo thiết kế mới</span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-[12px] text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#30252B] text-white shadow-md'
                    : 'text-[#8A7B83] hover:text-[#30252B] hover:bg-[#FFF0F3]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#8A7B83]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-[#F1DDE2] bg-[#FFF7F8]/50 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={user.full_name} className="w-9 h-9 rounded-full object-cover shrink-0 border border-[#F1DDE2]" />
            ) : (
              <div className="w-9 h-9 rounded-full bg-[#E85D75]/10 text-[#E85D75] flex items-center justify-center font-bold shrink-0">
                <UserIcon className="w-4 h-4" />
              </div>
            )}
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#30252B] truncate">{user?.full_name || 'Nhà sáng tạo'}</div>
              <div className="text-[10px] text-[#8A7B83] truncate">{user?.email || 'user@aiinfographic.vn'}</div>
            </div>
          </div>
          <button
            onClick={onLogout}
            title="Đăng xuất"
            className="p-2 text-[#8A7B83] hover:text-[#E85D75] transition-colors rounded-[10px] hover:bg-[#FFF0F3]"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Wrapper */}
      <div className="flex-1 flex flex-col lg:pl-64">
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#F1DDE2] px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#30252B] rounded-[10px] hover:bg-[#FFF0F3]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-sm font-extrabold text-[#30252B] uppercase tracking-wider">
              {menuItems.find(i => i.id === currentTab)?.label || 'Bảng điều khiển'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#8A7B83] hidden md:inline">
              Xin chào, <strong className="text-[#30252B]">{user?.full_name || 'Nhà sáng tạo'}</strong>
            </span>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 bg-[#FFF0F3] hover:bg-[#ffe5ec] text-[#E85D75] font-semibold px-3.5 py-2 rounded-[10px] text-xs transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
