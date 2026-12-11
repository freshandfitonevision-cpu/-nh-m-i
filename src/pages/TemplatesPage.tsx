/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { sampleTemplates } from '../config/sampleData';
import { ArrowRight, Layers } from 'lucide-react';

interface TemplatesPageProps {
  onNavigate: (tab: string) => void;
}

export const TemplatesPage: React.FC<TemplatesPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#30252B]">Mẫu thiết kế tiêu chuẩn</h2>
        <p className="text-sm text-[#8A7B83] mt-1">Chọn mẫu có sẵn để bắt đầu tạo infographic hoặc poster ngay lập tức.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sampleTemplates.map((tmpl) => (
          <div
            key={tmpl.template_id}
            onClick={() => onNavigate('create')}
            className="bg-white rounded-[16px] border border-[#F1DDE2] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
              <img src={tmpl.preview_url} alt={tmpl.template_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#30252B] text-[11px] font-semibold border border-[#F1DDE2]">
                {tmpl.category}
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
              <div>
                <h3 className="text-sm font-bold text-[#30252B] group-hover:text-[#E85D75] transition-colors line-clamp-1">{tmpl.template_name}</h3>
                <p className="text-xs text-[#8A7B83] line-clamp-2 mt-1">{tmpl.description}</p>
              </div>
              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#E85D75]">
                <span>Sử dụng mẫu</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
