/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  user_id: string;
  full_name: string;
  email: string;
  avatar_url: string;
  role: 'admin' | 'user' | 'designer';
  status: 'active' | 'inactive' | 'suspended';
  created_at: any;
  updated_at: any;
  last_login_at: any;
}

export interface DesignProject {
  project_id: string;
  user_id: string;
  project_name: string;
  category: string;
  description: string;
  status: 'draft' | 'completed' | 'archived';
  cover_image_url: string;
  created_at: any;
  updated_at: any;
}

export interface DesignTemplate {
  template_id: string;
  template_name: string;
  template_type: string;
  category: string;
  description: string;
  preview_url: string;
  default_prompt: string;
  default_colors: string[];
  default_font: string;
  default_ratio: string;
  is_active: boolean;
  created_at: any;
}

export interface DesignConversation {
  conversation_id: string;
  user_id: string;
  project_id: string;
  title: string;
  created_at: any;
  updated_at: any;
}

export interface DesignMessage {
  message_id: string;
  conversation_id: string;
  user_id: string;
  sender_type: 'user' | 'ai' | 'system';
  message_type: 'text' | 'image' | 'analysis';
  content: string;
  image_url: string;
  created_at: any;
}

export interface DesignPrompt {
  prompt_id: string;
  user_id: string;
  project_id: string;
  template_id: string;
  original_content: string;
  analyzed_content: Record<string, any>;
  prompt_text: string;
  style: string;
  color_palette: string[];
  font_family: string;
  aspect_ratio: string;
  created_at: any;
}

export interface GeneratedImage {
  image_id: string;
  user_id: string;
  project_id: string;
  prompt_id: string;
  image_url: string;
  thumbnail_url: string;
  image_width: number;
  image_height: number;
  aspect_ratio: string;
  model_name: string;
  provider: string;
  is_favorite: boolean;
  version: number;
  status: 'success' | 'failed' | 'processing';
  created_at: any;
}

export interface GenerationJob {
  job_id: string;
  user_id: string;
  prompt_id: string;
  model_name: string;
  provider: string;
  provider_request_id: string;
  request_payload: Record<string, any>;
  response_data: Record<string, any>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error_code: string;
  error_message: string;
  retry_count: number;
  started_at: any;
  completed_at: any;
  created_at: any;
}

export interface UsageLog {
  usage_id: string;
  user_id: string;
  job_id: string;
  service_name: string;
  model_name: string;
  input_tokens: number;
  output_tokens: number;
  image_count: number;
  estimated_cost: number;
  currency: string;
  usage_status: string;
  created_at: any;
}

export interface SystemSetting {
  setting_id: string;
  app_name: string;
  default_model: string;
  default_language: string;
  max_images_per_request: number;
  maintenance_mode: boolean;
  updated_by: string;
  updated_at: any;
}
