/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Layers, Plus, RefreshCw, AlertCircle, FileText, Image as ImageIcon } from 'lucide-react';
import { getTemplates, getUserProjects, createProject } from '../services/firebase';
import { DesignTemplate, DesignProject, User } from '../types';

interface HomePageProps {
  user: User | null;
  onNavigate: (tab: string, initialPrompt?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ user, onNavigate }) => {
  const [templates, setTemplates] = useState<DesignTemplate[]>([]);
  const [projects, setProjects] = useState<DesignProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [promptInput, setPromptInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Infographic');

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setErrorMsg(null);
        const [fetchedTemplates, fetchedProjects] = await Promise.all([
          getTemplates(),
          user ? getUserProjects(user.user_id) : Promise.resolve([])
        ]);
        setTemplates(fetchedTemplates);
        setProjects(fetchedProjects);
      } catch (err: any) {
        setErrorMsg('Không thể tải dữ liệu từ hệ thống. Đang hiển thị dữ liệu mẫu.');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [user]);

  const handleAnalyzeAndCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    if (user) {
      try {
        await createProject(user.user_id, promptInput, selectedCategory, 'Dự án tạo từ trang chủ');
      } catch (e) {
        console.error(e);
      }
    }
    onNavigate('create', promptInput);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#E85D75]/15 via-[#F4A261]/15 to-[#A78BFA]/15 p-8 md:p-12 border border-[#F1DDE2] shadow-sm">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#F1DDE2] text-[#E85D75] text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Xin chào, {user?.full_name || 'Nhà sáng tạo'}! Chúc bạn một ngày làm việc hiệu quả.</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#30252B] tracking-tight leading-tight">
            Biến ý tưởng thành Infographic và Poster chuyên nghiệp.
          </h1>

          <p className="text-[#8A7B83] text-sm md:text-base leading-relaxed">
            Nhập nội dung bất kỳ hoặc chọn nhanh danh mục để bắt đầu phân tích và thiết kế với AI.
          </p>

          {/* Large Input Box with Quick Actions */}
          <form onSubmit={handleAnalyzeAndCreate} className="pt-4 space-y-4">
            <div className="bg-white p-3 rounded-2xl border border-[#F1DDE2] shadow-md flex flex-col md:flex-row items-center gap-3">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Bạn muốn tạo hình ảnh gì hôm nay? (vd: 5 thực phẩm giàu dinh dưỡng buổi sáng)..."
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-[#30252B] placeholder-[#8A7B83] focus:outline-none w-full"
              />
              <button
                type="submit"
                disabled={!promptInput.trim()}
                className="w-full md:w-auto bg-[#E85D75] hover:bg-[#d44d63] disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl text-xs transition-all shadow-md shadow-[#E85D75]/25 flex items-center justify-center gap-2 shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                <span>Phân tích nội dung</span>
              </button>
            </div>

            {/* Quick Selection Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#8A7B83]">Danh mục nhanh:</span>
              {['Infographic', 'Poster', 'Bảng so sánh', 'Quảng cáo'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#30252B] border-[#30252B] text-white shadow-xs'
                      : 'bg-white border-[#F1DDE2] text-[#8A7B83] hover:border-[#E85D75]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </form>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Featured Templates */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#30252B]">Mẫu thiết kế nổi bật</h2>
          <button
            onClick={() => onNavigate('templates')}
            className="text-xs font-semibold text-[#E85D75] hover:underline flex items-center gap-1"
          >
            <span>Xem tất cả</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 flex justify-center">
            <RefreshCw className="w-6 h-6 animate-spin text-[#E85D75]" />
          </div>
        ) : templates.length === 0 ? (
          <div className="p-8 bg-white rounded-2xl border border-[#F1DDE2] text-center text-[#8A7B83] text-xs">
            Chưa có mẫu thiết kế nào.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.slice(0, 4).map((tmpl) => (
              <div
                key={tmpl.template_id}
                onClick={() => onNavigate('create')}
                className="bg-white rounded-[16px] border border-[#F1DDE2] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                  <img
                    src={tmpl.preview_url}
                    alt={tmpl.template_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#30252B] text-[11px] font-semibold border border-[#F1DDE2]">
                    {tmpl.category}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#30252B] group-hover:text-[#E85D75] transition-colors line-clamp-1">
                      {tmpl.template_name}
                    </h3>
                    <p className="text-xs text-[#8A7B83] line-clamp-2 mt-1">
                      {tmpl.description}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#E85D75]">
                    <span>Sử dụng mẫu</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Projects */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#30252B]">Dự án gần đây của bạn</h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-xs font-semibold text-[#E85D75] hover:underline flex items-center gap-1"
          >
            <span>Quản lý dự án</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#F1DDE2] p-12 text-center space-y-3">
            <FileText className="w-10 h-10 text-[#8A7B83] mx-auto opacity-60" />
            <h3 className="text-sm font-bold text-[#30252B]">Chưa có dự án nào</h3>
            <p className="text-xs text-[#8A7B83]">Hãy nhập nội dung ở ô phía trên và nhấn Phân tích nội dung để tạo dự án đầu tiên.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.project_id}
                onClick={() => onNavigate('create')}
                className="bg-white p-5 rounded-[16px] border border-[#F1DDE2] shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group"
              >
                <img
                  src={proj.cover_image_url}
                  alt={proj.project_name}
                  className="w-20 h-20 rounded-[12px] object-cover shrink-0 border border-[#F1DDE2]"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FFF0F3] text-[#E85D75]">
                      {proj.category}
                    </span>
                    <span className="text-[11px] text-[#8A7B83]">
                      {proj.status === 'completed' ? 'Đã hoàn thành' : 'Bản nháp'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#30252B] truncate mt-1 group-hover:text-[#E85D75] transition-colors">
                    {proj.project_name}
                  </h3>
                  <p className="text-xs text-[#8A7B83] truncate mt-0.5">
                    {proj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
