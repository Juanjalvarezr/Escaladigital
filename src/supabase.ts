import { createClient } from '@supabase/supabase-js'

const configuredSupabaseUrl = process.env.REACT_APP_SUPABASE_URL
const configuredSupabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY
export const isSupabaseConfigured = Boolean(configuredSupabaseUrl && configuredSupabaseAnonKey)
const supabaseUrl = configuredSupabaseUrl || 'https://example.supabase.co'
const supabaseAnonKey = configuredSupabaseAnonKey || 'demo-anon-key'

if (!isSupabaseConfigured) {
  console.warn('Supabase env variables not configured. Add REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY to your .env file.')
}


export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    lock: async (_name, _acquireTimeout, fn) => {
      return await fn();
    }
  }
})


// Types for our database
export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          industry?: string
          profile_json: Record<string, any>
          profile_version: number
          plan_key?: string
          seat_limit?: number
          subscription_status?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          industry?: string | null
          profile_json?: Record<string, any>
          profile_version?: number
          plan_key?: string
          seat_limit?: number
          subscription_status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          industry?: string | null
          profile_json?: Record<string, any>
          profile_version?: number
          plan_key?: string
          seat_limit?: number
          subscription_status?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          id: string
          email?: string
          display_name?: string
          company?: string
          industry?: string
          interests?: string[]
          default_company_id?: string
          created_at: string
          last_login: string
        }
        Insert: {
          id?: string
          email?: string
          display_name?: string
          company?: string
          industry?: string
          interests?: string[]
          default_company_id?: string
          created_at?: string
          last_login?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string
          company?: string
          industry?: string
          interests?: string[]
          default_company_id?: string
          created_at?: string
          last_login?: string
        }
        Relationships: []
      }
      company_members: {
        Row: {
          id: string
          company_id: string
          user_id: string
          role: 'owner' | 'admin' | 'member'
          areas: string[]
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          user_id: string
          role: 'owner' | 'admin' | 'member'
          areas?: string[]
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          user_id?: string
          role?: 'owner' | 'admin' | 'member'
          areas?: string[]
          created_at?: string
        }
        Relationships: []
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          module_id: string
          status: 'not_started' | 'in_progress' | 'completed'
          completion_percentage: number
          quiz_score?: number
          lessons_completed: string[]
          action_response?: string | null
          last_accessed: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          module_id: string
          status?: 'not_started' | 'in_progress' | 'completed'
          completion_percentage?: number
          quiz_score?: number
          lessons_completed?: string[]
          action_response?: string | null
          last_accessed?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          module_id?: string
          status?: 'not_started' | 'in_progress' | 'completed'
          completion_percentage?: number
          quiz_score?: number
          lessons_completed?: string[]
          action_response?: string | null
          last_accessed?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_lessons: {
        Row: {
          id: string
          user_id: string
          lesson_id: string
          module_id: string
          title: string
          content: string
          summary: string
          key_points: string[]
          order: number
          duration: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          lesson_id: string
          module_id: string
          title: string
          content: string
          summary: string
          key_points?: string[]
          order: number
          duration: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          lesson_id?: string
          module_id?: string
          title?: string
          content?: string
          summary?: string
          key_points?: string[]
          order?: number
          duration?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_quizzes: {
        Row: {
          id: string
          user_id: string
          module_id: string
          title?: string
          description?: string
          questions: any[]
          passing_score?: number
          time_limit?: number
          attempts_allowed?: number
          user_answers: number[]
          score: number
          passed: boolean
          completed_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          module_id: string
          title?: string
          description?: string
          questions?: any[]
          passing_score?: number
          time_limit?: number
          attempts_allowed?: number
          user_answers?: number[]
          score?: number
          passed?: boolean
          completed_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          module_id?: string
          title?: string
          description?: string
          questions?: any[]
          passing_score?: number
          time_limit?: number
          attempts_allowed?: number
          user_answers?: number[]
          score?: number
          passed?: boolean
          completed_at?: string
          created_at?: string
        }
        Relationships: []
      }
      user_diagnostics: {
        Row: {
          id: string
          user_id: string
          business_type: string
          main_challenge: string
          business_description: string
          executive_summary?: string | null
          generation_source?: string
          scalability_roadmap: any[]
          recommended_modules: string[]
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          business_type?: string
          main_challenge?: string
          business_description?: string | null
          executive_summary?: string | null
          generation_source?: string
          scalability_roadmap?: any[]
          recommended_modules?: string[]
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          business_type?: string
          main_challenge?: string
          business_description?: string | null
          executive_summary?: string | null
          generation_source?: string
          scalability_roadmap?: any[]
          recommended_modules?: string[]
          created_at?: string
        }
        Relationships: []
      }
      saved_lessons: {
        Row: {
          id: string
          user_id: string
          lesson_id: string
          saved_at: string
        }
        Insert: {
          id?: string
          user_id: string
          lesson_id: string
          saved_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          lesson_id: string
          saved_at?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          id: string
          company_id: string
          user_id?: string
          session_id?: string
          event_name: string
          event_properties: Record<string, any>
          page_path?: string
          referrer?: string
          user_agent?: string
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          user_id?: string | null
          session_id?: string | null
          event_name: string
          event_properties?: Record<string, any>
          page_path?: string | null
          referrer?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          user_id?: string | null
          session_id?: string | null
          event_name?: string
          event_properties?: Record<string, any>
          page_path?: string | null
          referrer?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Relationships: []
      }
      tool_clicks: {
        Row: {
          id: string
          company_id: string
          user_id?: string
          tool_key: string
          tool_url?: string
          source_type?: string
          source_id?: string
          metadata: Record<string, any>
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          user_id?: string | null
          tool_key: string
          tool_url?: string | null
          source_type?: string | null
          source_id?: string | null
          metadata?: Record<string, any>
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          user_id?: string | null
          tool_key?: string
          tool_url?: string | null
          source_type?: string | null
          source_id?: string | null
          metadata?: Record<string, any>
          created_at?: string
        }
        Relationships: []
      }
      company_profiles: {
        Row: {
          company_id: string
          legal_name: string | null
          industry: string | null
          company_size: string | null
          country_code: string | null
          city: string | null
          website: string | null
          business_model: string | null
          description: string | null
          primary_challenge: string | null
          goals: any[]
          profile_version: number
          created_at: string
          updated_at: string
        }
        Insert: {
          company_id: string
          legal_name?: string | null
          industry?: string | null
          company_size?: string | null
          country_code?: string | null
          city?: string | null
          website?: string | null
          business_model?: string | null
          description?: string | null
          primary_challenge?: string | null
          goals?: any[]
          profile_version?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          legal_name?: string | null
          industry?: string | null
          company_size?: string | null
          country_code?: string | null
          city?: string | null
          website?: string | null
          business_model?: string | null
          description?: string | null
          primary_challenge?: string | null
          goals?: any[]
          profile_version?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      learning_events: {
        Row: {
          id: string
          company_id: string
          user_id: string | null
          event_type: string
          module_key: string | null
          lesson_key: string | null
          quiz_key: string | null
          session_id: string | null
          event_properties: Record<string, any>
          occurred_at: string
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          user_id?: string | null
          event_type: string
          module_key?: string | null
          lesson_key?: string | null
          quiz_key?: string | null
          session_id?: string | null
          event_properties?: Record<string, any>
          occurred_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          user_id?: string | null
          event_type?: string
          module_key?: string | null
          lesson_key?: string | null
          quiz_key?: string | null
          session_id?: string | null
          event_properties?: Record<string, any>
          occurred_at?: string
          created_at?: string
        }
        Relationships: []
      }
      business_processes: {
        Row: {
          id: string
          company_id: string
          process_key: string
          name: string
          area_key: string | null
          description: string | null
          owner_user_id: string | null
          status: 'draft' | 'active' | 'paused' | 'archived'
          metadata: Record<string, any>
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          process_key: string
          name: string
          area_key?: string | null
          description?: string | null
          owner_user_id?: string | null
          status?: 'draft' | 'active' | 'paused' | 'archived'
          metadata?: Record<string, any>
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          process_key?: string
          name?: string
          area_key?: string | null
          description?: string | null
          owner_user_id?: string | null
          status?: 'draft' | 'active' | 'paused' | 'archived'
          metadata?: Record<string, any>
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      // Tablas con esquema no versionado en este archivo: se tipan de forma
      // permisiva para conservar el chequeo de nombres sin frenar el código.
      profiles: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      user_settings: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      user_ai_content: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      process_academy_plans: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      ai_knowledge_repository: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      platform_admins: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      module_feedback: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      learning_content: {
        Row: Record<string, any>
        Insert: Record<string, any>
        Update: Record<string, any>
        Relationships: []
      }
      business_actions: {
        Row: {
          id: string
          company_id: string
          process_id: string | null
          owner_user_id: string | null
          horizon_days: 30 | 60 | 90
          action_key: string
          title: string
          description: string | null
          status: 'planned' | 'in_progress' | 'done' | 'cancelled'
          due_on: string | null
          completed_at: string | null
          sort_order: number
          metadata: Record<string, any>
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          process_id?: string | null
          owner_user_id?: string | null
          horizon_days: 30 | 60 | 90
          action_key: string
          title: string
          description?: string | null
          status?: 'planned' | 'in_progress' | 'done' | 'cancelled'
          due_on?: string | null
          completed_at?: string | null
          sort_order?: number
          metadata?: Record<string, any>
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          process_id?: string | null
          owner_user_id?: string | null
          horizon_days?: 30 | 60 | 90
          action_key?: string
          title?: string
          description?: string | null
          status?: 'planned' | 'in_progress' | 'done' | 'cancelled'
          due_on?: string | null
          completed_at?: string | null
          sort_order?: number
          metadata?: Record<string, any>
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_platform_feedback: {
        Args: Record<string, never>
        Returns: {
          id: string
          user_id: string
          module: string
          checked: any
          created_at: string
        }[]
      }
      claim_company_invitation: { Args: Record<string, unknown>; Returns: any }
      list_company_members: { Args: Record<string, unknown>; Returns: any }
      list_company_invitations: { Args: Record<string, unknown>; Returns: any }
      get_company_team_metrics: { Args: Record<string, unknown>; Returns: any }
      get_company_member_progress: { Args: Record<string, unknown>; Returns: any }
      get_company_weekly_leaderboard: { Args: Record<string, unknown>; Returns: any }
      remove_company_member: { Args: Record<string, unknown>; Returns: any }
      update_company_member_role: { Args: Record<string, unknown>; Returns: any }
      revoke_company_invitation: { Args: Record<string, unknown>; Returns: any }
      create_company_invitation: { Args: Record<string, unknown>; Returns: any }
      match_ai_knowledge_topics: {
        Args: { query_embedding: number[]; match_count?: number; area_filter?: string | null }
        Returns: { topic: Record<string, any>; similarity: number }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}
