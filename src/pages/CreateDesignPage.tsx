/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Send, Sparkles, Plus, MessageSquare, Paperclip, Clock, CheckCircle2, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { fetchConversations, fetchMessages, saveMessageData } from '../services/designService';
import { ContentAnalysisPanel } from './ContentAnalysisPanel';
import { DesignConversation, DesignMessage, User } from '../types';

interface CreateDesignPageProps {
  user: User;
  initialPrompt?: string;
}

export const CreateDesignPage: React.FC<CreateDesignPageProps> = ({ user, initialPrompt }) => {
  const [conversations, setConversations] = useState<DesignConversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string>('conv_default_1');
  const [messages, setMessages] = useState<DesignMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [inputVal, setInputVal] = useState(initialPrompt || '');
  const [selectedDesignType, setSelectedDesignType] = useState('Infographic Dinh Dưỡng');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    async function loadConv() {
      try {
        setLoading(true);
        setErrorMsg(null);
        const convs = await fetchConversations(user.user_id);
        setConversations(convs);
        if (convs.length > 0) {
          const firstId = convs[0].conversation_id;
          setActiveConvId(firstId);
          const msgs = await fetchMessages(firstId);
          setMessages(msgs);
        }
      } catch (err: any) {
        setErrorMsg('Không thể tải lịch sử trò chuyện từ cơ sở dữ liệu.');
      } finally {
        setLoading(false);
      }
    }
    loadConv();
  }, [user]);

  const handleSelectConv = async (convId: string) => {
    setActiveConvId(convId);
    setLoading(true);
    try {
      const msgs = await fetchMessages(convId);
      setMessages(msgs);
    } catch (e) {
      setErrorMsg('Không thể tải tin nhắn của cuộc trò chuyện này.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal;
    setInputVal('');
    setErrorMsg(null);

    try {
      const userMsg = await saveMessageData(activeConvId, user.user_id, 'user', 'text', userText);
      setMessages(prev => [...prev, userMsg]);

      // Simulate AI response for Round 3 (No Gemini API integration yet per rule)
      setTimeout(async () => {
        const aiResponseText = `Đã nhận nội dung: "${userText}". Tôi đã ghi nhận yêu cầu tạo ${selectedDesignType}. Nhấn nút "Phân tích nội dung" phía trên để kiểm tra cấu trúc chi tiết.`;
        const aiMsg = await saveMessageData(activeConvId, user.user_id, 'ai', 'text', aiResponseText);
        setMessages(prev => [...prev, aiMsg]);
      }, 800);
    } catch (err: any) {
      setErrorMsg('Lưu tin nhắn thất bại. Vui lòng thử lại.');
    }
  };

  const handleNewConversation = () => {
    const newConvId = 'conv_' + Math.random().toString(36).substring(2, 9);
    const newConv: DesignConversation = {
      conversation_id: newConvId,
      user_id: user.user_id,
      project_id: 'proj_1',
      title: 'Cuộc trò chuyện mới',
      created_at: new Date(),
      updated_at: new Date()
    };
    setConversations([newConv, ...conversations]);
    setActiveConvId(newConvId);
    setMessages([
      {
        message_id: 'msg_init',
        conversation_id: newConvId,
        user_id: user.user_id,
        sender_type: 'ai',
        message_type: 'text',
        content: 'Xin chào! Hãy nhập nội dung hoặc số liệu cần tạo infographic để bắt đầu.',
        image_url: '',
        created_at: new Date()
      }
    ]);
  };

  if (isAnalyzing) {
    return (
      <ContentAnalysisPanel
        user={user}
        initialContent={messages[messages.length - 1]?.content || 'Nội dung thiết kế'}
        onProceedToSettings={(promptId) => {
          alert(`Đã chuyển sang thiết lập thiết kế với Prompt ID: ${promptId}. (Vòng 3 hoàn tất, tính năng tạo ảnh sẽ có ở Vòng 4).`);
        }}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
      {/* Left Sidebar: Chat History */}
      <div className="hidden lg:flex lg:col-span-3 bg-white rounded-[16px] border border-[#F1DDE2] p-4 flex-col space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8A7B83]">Lịch sử trò chuyện</span>
          <button
            onClick={handleNewConversation}
            className="flex items-center gap-1 bg-[#E85D75] text-white px-3 py-1.5 rounded-[10px] text-xs font-semibold hover:bg-[#d44d63] transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Mới</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5">
          {conversations.map((conv) => {
            const isActive = conv.conversation_id === activeConvId;
            return (
              <button
                key={conv.conversation_id}
                onClick={() => handleSelectConv(conv.conversation_id)}
                className={`w-full text-left px-3.5 py-3 rounded-[12px] text-xs font-semibold transition-all flex items-center gap-2.5 truncate ${
                  isActive
                    ? 'bg-[#30252B] text-white shadow-xs'
                    : 'text-[#30252B] hover:bg-[#FFF0F3]'
                }`}
              >
                <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#E85D75]' : 'text-[#8A7B83]'}`} />
                <span className="truncate">{conv.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main ChatGPT Style Chat Area */}
      <div className="lg:col-span-9 bg-white rounded-[16px] border border-[#F1DDE2] shadow-xs flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-[#F1DDE2] flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFF0F3] text-[#E85D75] flex items-center justify-center font-bold">
              AI
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-[#30252B]">Không gian Sáng tạo Infographic</h2>
                <span className="px-2 py-0.5 rounded-full bg-[#FFF0F3] text-[#E85D75] text-[10px] font-bold">
                  {selectedDesignType}
                </span>
              </div>
              <p className="text-[11px] text-[#8A7B83]">Lưu trữ tự động trên Firestore</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedDesignType}
              onChange={(e) => setSelectedDesignType(e.target.value)}
              className="bg-[#FFF7F8] border border-[#F1DDE2] rounded-[10px] px-3 py-1.5 text-xs font-semibold text-[#30252B] focus:outline-none"
            >
              <option>Infographic Dinh Dưỡng</option>
              <option>Poster Giáo Dục</option>
              <option>Bảng So Sánh</option>
              <option>Quảng Cáo Sản Phẩm</option>
            </select>

            <button
              onClick={() => setIsAnalyzing(true)}
              className="flex items-center gap-1.5 bg-[#E85D75] hover:bg-[#d44d63] text-white px-4 py-2 rounded-[10px] text-xs font-semibold transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Phân tích nội dung</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-500/10 border-b border-red-500/20 text-red-600 text-xs flex items-center justify-between">
            <span>{errorMsg}</span>
            <button onClick={() => setErrorMsg(null)} className="underline">Đóng</button>
          </div>
        )}

        {/* Message List */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FFF7F8]/40">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <RefreshCw className="w-6 h-6 animate-spin text-[#E85D75]" />
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-[#8A7B83] space-y-2">
              <MessageSquare className="w-12 h-12 text-[#E85D75] opacity-50" />
              <p className="text-sm font-bold text-[#30252B]">Chưa có cuộc trò chuyện nào</p>
              <p className="text-xs">Hãy nhập nội dung bên dưới để bắt đầu trao đổi với trợ lý AI.</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.sender_type === 'user';
              return (
                <div key={msg.message_id} className={`flex items-start gap-3.5 ${isUser ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isUser ? 'bg-[#30252B] text-white' : 'bg-[#E85D75] text-white'
                  }`}>
                    {isUser ? 'U' : 'AI'}
                  </div>

                  <div className={`max-w-[80%] rounded-[16px] p-4 text-xs md:text-sm ${
                    isUser
                      ? 'bg-[#30252B] text-white rounded-tr-none'
                      : 'bg-white border border-[#F1DDE2] text-[#30252B] rounded-tl-none shadow-xs'
                  }`}>
                    <p className="leading-relaxed">{msg.content}</p>
                    <div className={`mt-2 flex items-center gap-1 text-[10px] ${isUser ? 'text-white/70 justify-end' : 'text-[#8A7B83]'}`}>
                      <Clock className="w-3 h-3" />
                      <span>{new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>• Đã lưu Firestore</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-[#F1DDE2] bg-white flex items-center gap-3">
          <button
            type="button"
            title="Đính kèm hình ảnh tham chiếu"
            className="p-2.5 text-[#8A7B83] hover:text-[#30252B] hover:bg-[#FFF0F3] rounded-[10px] transition-colors"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Nhập nội dung hoặc số liệu cần tạo infographic..."
            className="flex-1 bg-[#FFF7F8] border border-[#F1DDE2] rounded-[12px] px-4 py-3 text-xs md:text-sm text-[#30252B] placeholder-[#8A7B83] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          />

          <button
            type="submit"
            disabled={!inputVal.trim()}
            className="bg-[#E85D75] hover:bg-[#d44d63] disabled:opacity-50 text-white p-3 rounded-[12px] transition-all shadow-md shadow-[#E85D75]/20 flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
