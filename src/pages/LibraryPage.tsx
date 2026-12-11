/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, Heart, Search } from 'lucide-react';
import { sampleImages } from '../config/sampleData';

export const LibraryPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#30252B]">Thư viện ảnh cá nhân</h2>
          <p className="text-sm text-[#8A7B83] mt-1">Toàn bộ hình ảnh infographic và poster đã tạo thành công được lưu tự động.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#8A7B83]" />
          <input
            type="text"
            placeholder="Tìm kiếm theo từ khóa..."
            className="w-full bg-white border border-[#F1DDE2] rounded-[12px] pl-10 pr-4 py-2.5 text-xs text-[#30252B] placeholder-[#8A7B83] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleImages.map((img) => (
          <div key={img.image_id} className="bg-white rounded-[16px] border border-[#F1DDE2] overflow-hidden shadow-xs group">
            <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
              <img src={img.image_url} alt="Generated Infographic" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#E85D75] shadow-xs">
                <Heart className={`w-4 h-4 ${img.is_favorite ? 'fill-[#E85D75]' : ''}`} />
              </button>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#30252B]">Tỷ lệ: {img.aspect_ratio}</div>
                <div className="text-[11px] text-[#8A7B83] mt-0.5">Mô hình: {img.model_name}</div>
              </div>
              <a
                href={img.image_url}
                download="infographic.jpg"
                className="flex items-center gap-1.5 bg-[#FFF0F3] hover:bg-[#ffe5ec] text-[#E85D75] px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải xuống</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
