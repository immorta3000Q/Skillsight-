export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      raw_market_data: {
        Row: {
          id: string
          source: string | null
          job_title: string
          raw_description: string
          created_at: string
        }
        Insert: {
          id?: string
          source?: string | null
          job_title: string
          raw_description: string
          created_at?: string
        }
        Update: {
          id?: string
          source?: string | null
          job_title?: string
          raw_description?: string
          created_at?: string
        }
        Relationships: []
      }
      extracted_trends: {
        Row: {
          id: string
          raw_data_id: string | null
          skill_name: string
          demand_weight: number | null
          category: 'Frontend' | 'Backend' | 'DevOps' | 'Design' | null
          created_at: string
        }
        Insert: {
          id?: string
          raw_data_id?: string | null
          skill_name: string
          demand_weight?: number | null
          category?: 'Frontend' | 'Backend' | 'DevOps' | 'Design' | null
          created_at?: string
        }
        Update: {
          id?: string
          raw_data_id?: string | null
          skill_name?: string
          demand_weight?: number | null
          category?: 'Frontend' | 'Backend' | 'DevOps' | 'Design' | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "extracted_trends_raw_data_id_fkey"
            columns: ["raw_data_id"]
            isOneToOne: false
            referencedRelation: "raw_market_data"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      set_user_openai_key: {
        Args: { api_key: string }
        Returns: void
      }
      pgmq_send: {
        Args: { queue_name: string; msg: Json }
        Returns: number
      }
      enqueue_ai_job: {
        Args: { p_raw_id: string; p_description: string }
        Returns: number
      }
      dequeue_ai_job: {
        Args: Record<PropertyKey, never>
        Returns: {
          msg_id: number
          read_ct: number
          enqueued_at: string
          vt: string
          message: { raw_data_id: string; description: string }
        }[]
      }
      delete_ai_job: {
        Args: { p_msg_id: number }
        Returns: void
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
