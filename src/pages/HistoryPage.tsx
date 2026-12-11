/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageSquare } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#30252B]">Lịch sử trò chuyện</h2>
        <p className="text-sm text-[#8A7B83] mt-1">Xem lại các phiên làm việc và yêu cầu phân tích trước đây với trợ lý AI.</p>
      </div>

      <div className="bg-white rounded-[16px] border border-[#F1DDE2] p-12 text-center space-y-3">
        <MessageSquare className="w-12 h-12 text-[#E85D75] mx-auto opacity-60" />
        <h3 className="text-base font-bold text-[#30252B]">Lịch sử hội thoại đang được cập nhật</h3>
        <p className="text-xs text-[#8A7B83] max-w-md mx-auto">
          Tính năng lưu trữ chi tiết từng phiên hỏi đáp và chỉnh sửa thiết kế qua chat sẽ ra mắt ở phiên bản tiếp theo.
        </p>
        <div className="inline-block px-3.5 py-1.5 rounded-full bg-[#FFF0F3] text-[#E85D75] text-xs font-semibold">
          Sắp có
        </div>
      </div>
    </div>
  );
};
