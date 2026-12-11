/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, Sparkles, Sliders, Image as ImageIcon, Bot, User, CheckCircle2, RefreshCw, Download, Layers } from 'lucide-react';
import { sampleTemplates } from '../config/sampleData';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  analysis?: {
    title: string;
    keyPoints: string[];
    stats: string[];
    suggestedLayout: string;
  };
  imageUrl?: string;
}

export const CreateDesignPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Xin chào! Tôi là trợ lý AI chuyên thiết kế Infographic và Poster. Bạn muốn tạo ấn phẩm về chủ đề gì (ví dụ: dinh dưỡng bữa sáng, lợi ích rau xanh, số liệu tập gym)? Hãy nhập nội dung bên dưới nhé!',
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(sampleTemplates[0].template_id);
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [style, setStyle] = useState('Hiện đại, trực quan');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      sender: 'user',
      text: inputVal,
    };

    setMessages(prev => [...prev, userMsg]);
    const promptText = inputVal;
    setInputVal('');
    setLoading(true);

    // Simulate AI analysis & conversational response
    setTimeout(() => {
      const aiMsg: Message = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'ai',
        text: `Tôi đã phân tích nội dung bạn cung cấp về "${promptText}". Dưới đây là cấu trúc đề xuất để tạo infographic:`,
        analysis: {
          title: `Infographic: ${promptText.slice(0, 40)}`,
          keyPoints: [
            'Phân tích nguồn dinh dưỡng & năng lượng chính',
            'Biểu đồ so sánh lợi ích sức khỏe',
            'Khuyến nghị thực đơn hằng ngày chuẩn khoa học'
          ],
          stats: ['98% hấp thu tốt', '150 kcal / phần', '0% chất béo bão hòa'],
          suggestedLayout: 'Dạng tháp dinh dưỡng dọc (9:16) kết hợp icon minh họa'
        },
        imageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80'
      };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
      {/* Left Chat Area (ChatGPT style) */}
      <div className="lg:col-span-7 bg-white rounded-[16px] border border-[#F1DDE2] shadow-xs flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-[#F1DDE2] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFF0F3] text-[#E85D75] flex items-center justify-center font-bold">
              AI
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#30252B]">Không gian Sáng tạo Infographic</h2>
              <p className="text-[11px] text-[#8A7B83]">Trò chuyện và phân tích nội dung tự động</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FFF0F3] text-[#E85D75]">
            Sẵn sàng
          </span>
        </div>

        {/* Message List */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FFF7F8]/40">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === 'user' ? 'bg-[#30252B] text-white' : 'bg-[#E85D75] text-white'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] rounded-[16px] p-4 text-sm ${
                msg.sender === 'user'
                  ? 'bg-[#30252B] text-white rounded-tr-none'
                  : 'bg-white border border-[#F1DDE2] text-[#30252B] rounded-tl-none shadow-xs'
              }`}>
                <p className="leading-relaxed">{msg.text}</p>

                {/* Analysis Preview Card */}
                {msg.analysis && (
                  <div className="mt-4 pt-4 border-t border-[#F1DDE2] space-y-3">
                    <div className="font-bold text-[#E85D75] text-xs uppercase tracking-wide">
                      Phân tích nội dung AI
                    </div>
                    <div className="text-xs font-bold text-[#30252B]">{msg.analysis.title}</div>
                    <ul className="space-y-1.5 text-xs text-[#8A7B83]">
                      {msg.analysis.keyPoints.map((pt, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.analysis.stats.map((st, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-[#FFF0F3] text-[#E85D75] text-[11px] font-semibold">
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Generated Image Result Preview */}
                {msg.imageUrl && (
                  <div className="mt-4 space-y-3">
                    <div className="rounded-[12px] overflow-hidden border border-[#F1DDE2] bg-slate-100">
                      <img src={msg.imageUrl} alt="Generated Infographic" className="w-full max-h-[300px] object-cover" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#8A7B83]">Phiên bản v1.0 (Chuẩn bị xuất bản)</span>
                      <a
                        href={msg.imageUrl}
                        download="infographic.jpg"
                        className="flex items-center gap-1.5 bg-[#E85D75] text-white px-3 py-1.5 rounded-[10px] text-xs font-semibold hover:bg-[#d44d63] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Tải ảnh</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#E85D75] text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-[#F1DDE2] px-4 py-3 rounded-[16px] text-xs text-[#8A7B83] flex items-center gap-2 shadow-xs">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#E85D75]" />
                <span>AI đang phân tích dữ liệu và thiết kế bố cục...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Box */}
        <form onSubmit={handleSend} className="p-4 border-t border-[#F1DDE2] bg-white flex items-center gap-3">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Nhập nội dung cần tạo infographic (vd: 5 thực phẩm giàu protein cho buổi sáng)..."
            className="flex-1 bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] px-4 py-3 text-sm text-[#30252B] placeholder-[#8A7B83] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          />
          <button
            type="submit"
            disabled={loading || !inputVal.trim()}
            className="bg-[#E85D75] hover:bg-[#d44d63] disabled:opacity-50 text-white p-3 rounded-[12px] transition-all shadow-md shadow-[#E85D75]/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Right Settings & Template Panel */}
      <div className="lg:col-span-5 bg-white rounded-[16px] border border-[#F1DDE2] p-6 shadow-xs flex flex-col justify-between space-y-6 overflow-y-auto">
        <div className="space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-[#F1DDE2]">
            <Sliders className="w-4 h-4 text-[#E85D75]" />
            <h3 className="text-sm font-bold text-[#30252B]">Thiết lập thiết kế</h3>
          </div>

          {/* Template Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#30252B]">Chọn mẫu thiết kế sẵn có</label>
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] p-3 text-xs text-[#30252B] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
            >
              {sampleTemplates.map(t => (
                <option key={t.template_id} value={t.template_id}>{t.template_name}</option>
              ))}
            </select>
          </div>

          {/* Aspect Ratio */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#30252B]">Tỷ lệ khung hình</label>
            <div className="grid grid-cols-4 gap-2">
              {['9:16', '4:5', '1:1', '16:9'].map(ratio => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectRatio(ratio)}
                  className={`py-2 text-xs font-semibold rounded-[10px] border transition-all ${
                    aspectRatio === ratio
                      ? 'bg-[#E85D75] border-[#E85D75] text-white shadow-xs'
                      : 'bg-[#FFF7F8] border-[#F1DDE2] text-[#8A7B83] hover:border-[#E85D75]'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Style */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#30252B]">Phong cách thiết kế</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] p-3 text-xs text-[#30252B] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
            >
              <option>Hiện đại, trực quan</option>
              <option>Tối giản, y khoa</option>
              <option>Sinh động, màu sắc</option>
              <option>Cổ điển, chuyên nghiệp</option>
            </select>
          </div>

          {/* Information box */}
          <div className="p-4 rounded-[12px] bg-[#FFF0F3] border border-[#F1DDE2] space-y-1.5">
            <div className="text-xs font-bold text-[#E85D75]">Quy tắc bảo đảm chính xác</div>
            <p className="text-[11px] text-[#8A7B83] leading-relaxed">
              Hệ thống tách biệt nội dung chữ tiếng Việt chuẩn xác và tạo hình nền minh họa bằng Gemini AI để không bao giờ bị lỗi font chữ.
            </p>
          </div>
        </div>

        <button
          onClick={() => alert('Đã áp dụng cấu hình thiết kế cho phiên bản tiếp theo!')}
          className="w-full bg-[#30252B] hover:bg-[#40353B] text-white font-semibold py-3 rounded-[12px] text-xs transition-all shadow-md"
        >
          Lưu cấu hình thiết kế
        </button>
      </div>
    </div>
  );
};
