/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Save, ArrowRight, Edit3, Layers, Palette } from 'lucide-react';
import { savePromptAnalysisData } from '../services/designService';
import { User } from '../types';

interface ContentAnalysisPanelProps {
  user: User;
  initialContent: string;
  onProceedToSettings: (promptId: string) => void;
}

export const ContentAnalysisPanel: React.FC<ContentAnalysisPanelProps> = ({ user, initialContent, onProceedToSettings }) => {
  const [originalContent, setOriginalContent] = useState(initialContent || 'Infographic dinh dưỡng buổi sáng: Cung cấp 400 kcal, bao gồm yến mạch, chuối, trứng ốp la và sữa tươi nguyên chất. Giàu protein và chất xơ.');
  const [title, setTitle] = useState('Infographic Dinh Dưỡng Bữa Sáng Lành Mạnh');
  const [category, setCategory] = useState('Sức khỏe & Dinh dưỡng');
  const [keyPoints, setKeyPoints] = useState([
    'Năng lượng chuẩn: 400 kcal mỗi phần',
    'Thành phần: Yến mạch, chuối chín, trứng gà, sữa tươi',
    'Lợi ích: Bổ sung protein, tăng cường cơ bắp và chất xơ tiêu hóa'
  ]);
  const [stats, setStats] = useState(['400 kcal', '25g Protein', '8g Chất xơ']);
  const [suggestedLayout, setSuggestedLayout] = useState('Bố cục dọc 3 tầng (9:16) với icon thực phẩm trực quan');
  const [style, setStyle] = useState('Hiện đại, tươi sáng, tối giản');
  const [colorPalette, setColorPalette] = useState(['#E85D75', '#F4A261', '#16A34A', '#FFFFFF']);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveContent = async () => {
    setSaving(true);
    setSavedSuccess(false);
    try {
      const analyzed = {
        title,
        category,
        key_points: keyPoints,
        stats,
        suggested_layout: suggestedLayout,
        prompt_text: `Infographic about ${title}, key points: ${keyPoints.join(', ')}, stats: ${stats.join(', ')}`
      };

      const result = await savePromptAnalysisData(
        user.user_id,
        'proj_1',
        'tmpl_1',
        originalContent,
        analyzed,
        style,
        colorPalette,
        '9:16'
      );

      setSavedSuccess(true);
      setTimeout(() => {
        onProceedToSettings(result.prompt_id);
      }, 1000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#30252B]">Phân tích Nội dung & Cấu trúc</h2>
          <p className="text-sm text-[#8A7B83] mt-1">Kiểm tra, chỉnh sửa thông tin do AI phân tích trước khi tiến hành thiết lập tạo ảnh.</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0F3] text-[#E85D75] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Đã phân tích chuẩn xác</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Original User Input */}
        <div className="bg-white rounded-[16px] border border-[#F1DDE2] p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#30252B]">
            <Edit3 className="w-4 h-4 text-[#E85D75]" />
            <span>Nội dung gốc người dùng cung cấp</span>
          </div>
          <textarea
            rows={8}
            value={originalContent}
            onChange={(e) => setOriginalContent(e.target.value)}
            className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] p-4 text-xs text-[#30252B] focus:outline-none focus:ring-2 focus:ring-[#E85D75] resize-none"
          />
          <p className="text-[11px] text-[#8A7B83]">
            Hệ thống tôn trọng tuyệt đối số liệu gốc, không tự bịa thông tin dinh dưỡng.
          </p>
        </div>

        {/* Right Column: AI Proposed Analysis */}
        <div className="bg-white rounded-[16px] border border-[#F1DDE2] p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#30252B]">
            <Sparkles className="w-4 h-4 text-[#E85D75]" />
            <span>Tiêu đề & Chủ đề đề xuất</span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-[#8A7B83] mb-1 uppercase">Tiêu đề đề xuất</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[10px] px-3 py-2 text-xs font-bold text-[#30252B] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#8A7B83] mb-1 uppercase">Chủ đề chính</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[10px] px-3 py-2 text-xs text-[#30252B] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis Section */}
      <div className="bg-white rounded-[16px] border border-[#F1DDE2] p-6 space-y-6 shadow-xs">
        <h3 className="text-sm font-bold text-[#30252B] pb-3 border-b border-[#F1DDE2]">
          Các ý chính, số liệu & bố cục đề xuất
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#8A7B83] uppercase">Các ý quan trọng</span>
            <ul className="space-y-2">
              {keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#30252B] bg-[#FFF7F8] p-2.5 rounded-[10px] border border-[#F1DDE2]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#8A7B83] uppercase">Số liệu trích xuất</span>
            <div className="flex flex-wrap gap-2">
              {stats.map((st, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-[#FFF0F3] text-[#E85D75] text-xs font-bold border border-[#F1DDE2]">
                  {st}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#8A7B83] uppercase">Gợi ý bố cục & phong cách</span>
            <div className="bg-[#FFF7F8] p-3 rounded-[10px] border border-[#F1DDE2] space-y-2 text-xs text-[#30252B]">
              <div><strong>Bố cục:</strong> {suggestedLayout}</div>
              <div><strong>Phong cách:</strong> {style}</div>
              <div className="flex items-center gap-1.5 pt-1">
                <Palette className="w-3.5 h-3.5 text-[#E85D75]" />
                <div className="flex gap-1">
                  {colorPalette.map((c, idx) => (
                    <span key={idx} className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {savedSuccess && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Đã lưu nội dung phân tích vào Firestore thành công! Đang chuyển sang thiết lập thiết kế...</span>
          </div>
        )}

        <div className="pt-4 border-t border-[#F1DDE2] flex items-center justify-end gap-3">
          <button
            onClick={handleSaveContent}
            disabled={saving}
            className="flex items-center gap-2 bg-[#30252B] hover:bg-[#40353B] disabled:opacity-50 text-white font-semibold px-5 py-3 rounded-[12px] text-xs transition-all shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Đang lưu nội dung...' : 'Lưu nội dung'}</span>
          </button>
          <button
            onClick={() => onProceedToSettings('prompt_demo_1')}
            className="flex items-center gap-2 bg-[#E85D75] hover:bg-[#d44d63] text-white font-semibold px-6 py-3 rounded-[12px] text-xs transition-all shadow-md shadow-[#E85D75]/25"
          >
            <span>Chuyển sang thiết lập thiết kế</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
