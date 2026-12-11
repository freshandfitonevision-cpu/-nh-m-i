/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const AdminPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#30252B]">Khu vực Quản trị (Admin)</h2>
        <p className="text-sm text-[#8A7B83] mt-1">Quản lý tài khoản người dùng, mẫu thiết kế hệ thống và thống kê sử dụng.</p>
      </div>

      <div className="bg-white rounded-[16px] border border-[#F1DDE2] p-12 text-center space-y-3">
        <ShieldAlert className="w-12 h-12 text-[#E85D75] mx-auto opacity-60" />
        <h3 className="text-base font-bold text-[#30252B]">Bảng điều khiển quản trị đang phát triển</h3>
        <p className="text-xs text-[#8A7B83] max-w-md mx-auto">
          Tính năng quản lý phân quyền Admin, thống kê chi phí API và kiểm duyệt mẫu thiết kế sẽ có mặt ở vòng tiếp theo.
        </p>
        <div className="inline-block px-3.5 py-1.5 rounded-full bg-[#FFF0F3] text-[#E85D75] text-xs font-semibold">
          Sắp có
        </div>
      </div>
    </div>
  );
};
