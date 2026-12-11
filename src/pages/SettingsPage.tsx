/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#30252B]">Cài đặt ứng dụng</h2>
        <p className="text-sm text-[#8A7B83] mt-1">Cấu hình thông tin tài khoản, mô hình Gemini AI và tùy chọn giao diện.</p>
      </div>

      <div className="bg-white rounded-[16px] border border-[#F1DDE2] p-8 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#F1DDE2]">
          <SettingsIcon className="w-5 h-5 text-[#E85D75]" />
          <div>
            <h3 className="text-sm font-bold text-[#30252B]">Tùy chọn hệ thống</h3>
            <p className="text-xs text-[#8A7B83]">Cấu hình mặc định cho các phiên tạo ảnh</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#30252B]">Mô hình AI mặc định</label>
            <input
              type="text"
              readOnly
              value="gemini-3.1-flash-lite-image"
              className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] p-3 text-xs text-[#30252B] font-mono"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#30252B]">Ngôn ngữ giao diện</label>
            <input
              type="text"
              readOnly
              value="Tiếng Việt (Có dấu)"
              className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] p-3 text-xs text-[#30252B]"
            />
          </div>
        </div>

        <div className="p-4 rounded-[12px] bg-[#FFF0F3] border border-[#F1DDE2] text-xs text-[#E85D75] flex items-center justify-between">
          <span>API Key được bảo mật an toàn tại phần Secrets của ứng dụng.</span>
          <span className="font-bold">Đã kết nối</span>
        </div>
      </div>
    </div>
  );
};
