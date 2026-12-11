/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';
import { DesignConversation, DesignMessage, DesignPrompt } from '../types';

export async function fetchConversations(userId: string): Promise<DesignConversation[]> {
  try {
    const q = query(
      collection(db, 'design_conversations'), 
      where('user_id', '==', userId),
      orderBy('updated_at', 'desc')
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      // Return local fallback if empty
      const local = localStorage.getItem(`conversations_${userId}`);
      return local ? JSON.parse(local) : [
        {
          conversation_id: 'conv_default_1',
          user_id: userId,
          project_id: 'proj_1',
          title: 'Infographic Dinh Dưỡng Bữa Sáng',
          created_at: new Date(),
          updated_at: new Date()
        }
      ];
    }
    return snapshot.docs.map(doc => doc.data() as DesignConversation);
  } catch (error) {
    console.warn('Firestore fetchConversations fallback to localStorage:', error);
    const local = localStorage.getItem(`conversations_${userId}`);
    return local ? JSON.parse(local) : [
      {
        conversation_id: 'conv_default_1',
        user_id: userId,
        project_id: 'proj_1',
        title: 'Infographic Dinh Dưỡng Bữa Sáng',
        created_at: new Date(),
        updated_at: new Date()
      }
    ];
  }
}

export async function fetchMessages(conversationId: string): Promise<DesignMessage[]> {
  try {
    const q = query(
      collection(db, 'design_messages'),
      where('conversation_id', '==', conversationId),
      orderBy('created_at', 'asc')
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      const local = localStorage.getItem(`messages_${conversationId}`);
      return local ? JSON.parse(local) : [
        {
          message_id: 'msg_1',
          conversation_id: conversationId,
          user_id: 'user_demo_1',
          sender_type: 'ai',
          message_type: 'text',
          content: 'Xin chào! Hãy nhập nội dung hoặc số liệu cần tạo infographic để tôi phân tích cấu trúc.',
          image_url: '',
          created_at: new Date()
        }
      ];
    }
    return snapshot.docs.map(doc => doc.data() as DesignMessage);
  } catch (error) {
    console.warn('Firestore fetchMessages fallback to localStorage:', error);
    const local = localStorage.getItem(`messages_${conversationId}`);
    return local ? JSON.parse(local) : [
      {
        message_id: 'msg_1',
        conversation_id: conversationId,
        user_id: 'user_demo_1',
        sender_type: 'ai',
        message_type: 'text',
        content: 'Xin chào! Hãy nhập nội dung hoặc số liệu cần tạo infographic để tôi phân tích cấu trúc.',
        image_url: '',
        created_at: new Date()
      }
    ];
  }
}

export async function saveMessageData(
  conversationId: string, 
  userId: string, 
  senderType: 'user' | 'ai' | 'system', 
  messageType: 'text' | 'image' | 'analysis', 
  content: string, 
  imageUrl: string = ''
): Promise<DesignMessage> {
  const newMessage: DesignMessage = {
    message_id: 'msg_' + Math.random().toString(36).substring(2, 9),
    conversation_id: conversationId,
    user_id: userId,
    sender_type: senderType,
    message_type: messageType,
    content,
    image_url: imageUrl,
    created_at: new Date()
  };

  try {
    await setDoc(doc(db, 'design_messages', newMessage.message_id), {
      ...newMessage,
      created_at: serverTimestamp()
    });
  } catch (err) {
    console.warn('Firestore saveMessage fallback to localStorage', err);
  }

  // Update localStorage cache
  try {
    const key = `messages_${conversationId}`;
    const existing = localStorage.getItem(key);
    const list: DesignMessage[] = existing ? JSON.parse(existing) : [];
    list.push(newMessage);
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {}

  return newMessage;
}

export async function savePromptAnalysisData(
  userId: string,
  projectId: string,
  templateId: string,
  originalContent: string,
  analyzedContent: Record<string, any>,
  style: string,
  colorPalette: string[],
  aspectRatio: string
): Promise<DesignPrompt> {
  const newPrompt: DesignPrompt = {
    prompt_id: 'prompt_' + Math.random().toString(36).substring(2, 9),
    user_id: userId,
    project_id: projectId,
    template_id: templateId,
    original_content: originalContent,
    analyzed_content: analyzedContent,
    prompt_text: analyzedContent.prompt_text || 'Infographic design prompt',
    style,
    color_palette: colorPalette,
    font_family: 'Be Vietnam Pro',
    aspect_ratio: aspectRatio,
    created_at: new Date()
  };

  try {
    await setDoc(doc(db, 'design_prompts', newPrompt.prompt_id), {
      ...newPrompt,
      created_at: serverTimestamp()
    });
  } catch (err) {
    console.warn('Firestore savePrompt fallback to localStorage', err);
  }

  try {
    localStorage.setItem(`latest_prompt_${userId}`, JSON.stringify(newPrompt));
  } catch (e) {}

  return newPrompt;
}
