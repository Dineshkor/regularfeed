export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      admins: {
        Row: {
          created_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          blurb: string;
          id: string;
          name: string;
          name_hi: string | null;
          slug: string;
          sort_order: number;
        };
        Insert: {
          blurb?: string;
          id?: string;
          name: string;
          name_hi?: string | null;
          slug: string;
          sort_order?: number;
        };
        Update: {
          blurb?: string;
          id?: string;
          name?: string;
          name_hi?: string | null;
          slug?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      menu_categories: {
        Row: {
          id: string;
          name: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          name: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      menu_items: {
        Row: {
          category_id: string;
          description: string | null;
          id: string;
          image: string | null;
          is_available: boolean;
          is_veg: boolean;
          name: string;
          price_inr: number;
          sort_order: number;
        };
        Insert: {
          category_id: string;
          description?: string | null;
          id?: string;
          image?: string | null;
          is_available?: boolean;
          is_veg?: boolean;
          name: string;
          price_inr: number;
          sort_order?: number;
        };
        Update: {
          category_id?: string;
          description?: string | null;
          id?: string;
          image?: string | null;
          is_available?: boolean;
          is_veg?: boolean;
          name?: string;
          price_inr?: number;
          sort_order?: number;
        };
        Relationships: [
          {
            foreignKeyName: "menu_items_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "menu_categories";
            referencedColumns: ["id"];
          },
        ];
      };
      messages: {
        Row: {
          created_at: string;
          id: string;
          message: string;
          name: string;
          phone: string;
        };
        Insert: {
          created_at?: string;
          id?: string;
          message: string;
          name: string;
          phone: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          message?: string;
          name?: string;
          phone?: string;
        };
        Relationships: [];
      };
      orders: {
        Row: {
          address: string;
          created_at: string;
          customer_name: string;
          email: string | null;
          id: string;
          items: Json;
          note: string | null;
          order_code: string;
          phone: string;
          pincode: string;
          shipping_fee: number;
          status: Database["public"]["Enums"]["order_status"];
          subtotal: number;
          total: number;
          updated_at: string;
        };
        Insert: {
          address: string;
          created_at?: string;
          customer_name: string;
          email?: string | null;
          id?: string;
          items: Json;
          note?: string | null;
          order_code: string;
          phone: string;
          pincode: string;
          shipping_fee: number;
          status?: Database["public"]["Enums"]["order_status"];
          subtotal: number;
          total: number;
          updated_at?: string;
        };
        Update: {
          address?: string;
          created_at?: string;
          customer_name?: string;
          email?: string | null;
          id?: string;
          items?: Json;
          note?: string | null;
          order_code?: string;
          phone?: string;
          pincode?: string;
          shipping_fee?: number;
          status?: Database["public"]["Enums"]["order_status"];
          subtotal?: number;
          total?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      product_variants: {
        Row: {
          id: string;
          label: string;
          price_inr: number;
          product_id: string;
          sort_order: number;
          stock_status: Database["public"]["Enums"]["stock_status"];
        };
        Insert: {
          id?: string;
          label: string;
          price_inr: number;
          product_id: string;
          sort_order?: number;
          stock_status?: Database["public"]["Enums"]["stock_status"];
        };
        Update: {
          id?: string;
          label?: string;
          price_inr?: number;
          product_id?: string;
          sort_order?: number;
          stock_status?: Database["public"]["Enums"]["stock_status"];
        };
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      products: {
        Row: {
          best_seller_rank: number | null;
          category_id: string;
          created_at: string;
          description: string;
          id: string;
          images: string[];
          is_active: boolean;
          is_seasonal: boolean;
          name: string;
          name_hi: string | null;
          origin: string | null;
          season_note: string | null;
          shelf_life: string | null;
          slug: string;
          sort_order: number;
          storage_tips: string | null;
          trending_rank: number | null;
          updated_at: string;
        };
        Insert: {
          best_seller_rank?: number | null;
          category_id: string;
          created_at?: string;
          description?: string;
          id?: string;
          images?: string[];
          is_active?: boolean;
          is_seasonal?: boolean;
          name: string;
          name_hi?: string | null;
          origin?: string | null;
          season_note?: string | null;
          shelf_life?: string | null;
          slug: string;
          sort_order?: number;
          storage_tips?: string | null;
          trending_rank?: number | null;
          updated_at?: string;
        };
        Update: {
          best_seller_rank?: number | null;
          category_id?: string;
          created_at?: string;
          description?: string;
          id?: string;
          images?: string[];
          is_active?: boolean;
          is_seasonal?: boolean;
          name?: string;
          name_hi?: string | null;
          origin?: string | null;
          season_note?: string | null;
          shelf_life?: string | null;
          slug?: string;
          sort_order?: number;
          storage_tips?: string | null;
          trending_rank?: number | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      site_settings: {
        Row: {
          is_public: boolean;
          key: string;
          updated_at: string;
          value: string;
        };
        Insert: {
          is_public?: boolean;
          key: string;
          updated_at?: string;
          value?: string;
        };
        Update: {
          is_public?: boolean;
          key?: string;
          updated_at?: string;
          value?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      order_status:
        | "new"
        | "payment_pending"
        | "paid"
        | "packed"
        | "shipped"
        | "delivered"
        | "cancelled";
      stock_status: "in_stock" | "low" | "out_of_stock" | "coming_soon";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type StockStatus = Database["public"]["Enums"]["stock_status"];
export type OrderStatus = Database["public"]["Enums"]["order_status"];
export type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
