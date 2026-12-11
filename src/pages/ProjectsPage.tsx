/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Plus, FolderKanban, ArrowRight, Trash2 } from 'lucide-react';
import { sampleProjects } from '../config/sampleData';

interface ProjectsPageProps {
  onNavigate: (tab: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#30252B]">Dự án của tôi</h2>
          <p className="text-sm text-[#8A7B83] mt-1">Quản lý toàn bộ các infographic và poster bạn đã tạo hoặc đang thiết kế.</p>
        </div>
        <button
          onClick={() => onNavigate('create')}
          className="flex items-center gap-2 bg-[#E85D75] hover:bg-[#d44d63] text-white font-semibold px-4 py-2.5 rounded-[12px] text-xs transition-all shadow-md shadow-[#E85D75]/20"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo dự án mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleProjects.map((proj) => (
          <div key={proj.project_id} className="bg-white rounded-[16px] border border-[#F1DDE2] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col">
            <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
              <img src={proj.cover_image_url} alt={proj.project_name} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#30252B] text-[11px] font-semibold border border-[#F1DDE2]">
                {proj.category}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#30252B] line-clamp-1">{proj.project_name}</h3>
                <p className="text-xs text-[#8A7B83] line-clamp-2 mt-1">{proj.description}</p>
              </div>
              <div className="pt-3 border-t border-[#F1DDE2] flex items-center justify-between">
                <span className="text-[11px] text-[#8A7B83]">Cập nhật hôm nay</span>
                <button
                  onClick={() => onNavigate('create')}
                  className="flex items-center gap-1 text-xs font-semibold text-[#E85D75] hover:underline"
                >
                  <span>Mở dự án</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
