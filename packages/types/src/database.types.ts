
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "addresses": {
                  Row: {
                    "city": string,"created_at": string,"id": string,"is_default": boolean,"kind": Database["public"]['Enums']["address_kind"],"label": string | null,"lat": number | null,"line1": string,"line2": string | null,"lng": number | null,"owner_id": string,"postal_code": string | null,"region": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "city": string,"created_at"?: string,"id"?: string,"is_default"?: boolean,"kind": Database["public"]['Enums']["address_kind"],"label"?: string | null,"lat"?: number | null,"line1": string,"line2"?: string | null,"lng"?: number | null,"owner_id": string,"postal_code"?: string | null,"region"?: string | null
                  }
                  Update: {
                    "city"?: string,"created_at"?: string,"id"?: string,"is_default"?: boolean,"kind"?: Database["public"]['Enums']["address_kind"],"label"?: string | null,"lat"?: number | null,"line1"?: string,"line2"?: string | null,"lng"?: number | null,"owner_id"?: string,"postal_code"?: string | null,"region"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "addresses_owner_id_fkey"
      columns: ["owner_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"audit_log": {
                  Row: {
                    "action": string,"actor_id": string | null,"created_at": string,"entity": string,"entity_id": string | null,"id": string,"meta": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor_id"?: string | null,"created_at"?: string,"entity": string,"entity_id"?: string | null,"id"?: string,"meta"?: NonNullable<Json>
                  }
                  Update: {
                    "action"?: string,"actor_id"?: string | null,"created_at"?: string,"entity"?: string,"entity_id"?: string | null,"id"?: string,"meta"?: NonNullable<Json>
                  }
                  Relationships: [
                    {
      foreignKeyName: "audit_log_actor_id_fkey"
      columns: ["actor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"cod_handoffs": {
                  Row: {
                    "amount_cents": number,"code_hash": string,"confirmed_by_cook_at": string | null,"confirmed_by_customer_at": string | null,"created_at": string,"expires_at": string,"id": string,"order_id": string,"status": Database["public"]['Enums']["cod_status"]
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_cents": number,"code_hash": string,"confirmed_by_cook_at"?: string | null,"confirmed_by_customer_at"?: string | null,"created_at"?: string,"expires_at": string,"id"?: string,"order_id": string,"status"?: Database["public"]['Enums']["cod_status"]
                  }
                  Update: {
                    "amount_cents"?: number,"code_hash"?: string,"confirmed_by_cook_at"?: string | null,"confirmed_by_customer_at"?: string | null,"created_at"?: string,"expires_at"?: string,"id"?: string,"order_id"?: string,"status"?: Database["public"]['Enums']["cod_status"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "cod_handoffs_order_id_fkey"
      columns: ["order_id"]
isOneToOne: true
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"kitchens": {
                  Row: {
                    "approved_at": string | null,"approx_area": string | null,"approx_lat": number | null,"approx_lng": number | null,"availability": Database["public"]['Enums']["kitchen_availability"],"bio": string | null,"cod_enabled": boolean,"cod_paused": boolean,"created_at": string,"cuisine": string | null,"id": string,"name": string,"owner_id": string,"slug": string,"updated_at": string,"verification_status": Database["public"]['Enums']["verification_status"]
                  }
                  ComputedFields: never
                  Insert: {
                    "approved_at"?: string | null,"approx_area"?: string | null,"approx_lat"?: number | null,"approx_lng"?: number | null,"availability"?: Database["public"]['Enums']["kitchen_availability"],"bio"?: string | null,"cod_enabled"?: boolean,"cod_paused"?: boolean,"created_at"?: string,"cuisine"?: string | null,"id"?: string,"name": string,"owner_id": string,"slug": string,"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["verification_status"]
                  }
                  Update: {
                    "approved_at"?: string | null,"approx_area"?: string | null,"approx_lat"?: number | null,"approx_lng"?: number | null,"availability"?: Database["public"]['Enums']["kitchen_availability"],"bio"?: string | null,"cod_enabled"?: boolean,"cod_paused"?: boolean,"created_at"?: string,"cuisine"?: string | null,"id"?: string,"name"?: string,"owner_id"?: string,"slug"?: string,"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["verification_status"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "kitchens_owner_id_fkey"
      columns: ["owner_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"ledger_entries": {
                  Row: {
                    "amount_cents": number,"created_at": string,"id": string,"kind": Database["public"]['Enums']["ledger_kind"],"kitchen_id": string,"memo": string | null,"order_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_cents": number,"created_at"?: string,"id"?: string,"kind": Database["public"]['Enums']["ledger_kind"],"kitchen_id": string,"memo"?: string | null,"order_id"?: string | null
                  }
                  Update: {
                    "amount_cents"?: number,"created_at"?: string,"id"?: string,"kind"?: Database["public"]['Enums']["ledger_kind"],"kitchen_id"?: string,"memo"?: string | null,"order_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "ledger_entries_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: false
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ledger_entries_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"meals": {
                  Row: {
                    "created_at": string,"description": string | null,"id": string,"image_path": string | null,"kcal": number | null,"kitchen_id": string,"name": string,"price_cents": number,"serves": number,"status": Database["public"]['Enums']["meal_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"image_path"?: string | null,"kcal"?: number | null,"kitchen_id": string,"name": string,"price_cents": number,"serves"?: number,"status"?: Database["public"]['Enums']["meal_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"image_path"?: string | null,"kcal"?: number | null,"kitchen_id"?: string,"name"?: string,"price_cents"?: number,"serves"?: number,"status"?: Database["public"]['Enums']["meal_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "meals_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: false
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    }
                  ]
                },"notifications": {
                  Row: {
                    "body": string | null,"created_at": string,"id": string,"kind": string,"read_at": string | null,"title": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string | null,"created_at"?: string,"id"?: string,"kind": string,"read_at"?: string | null,"title": string,"user_id": string
                  }
                  Update: {
                    "body"?: string | null,"created_at"?: string,"id"?: string,"kind"?: string,"read_at"?: string | null,"title"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "notifications_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"order_items": {
                  Row: {
                    "created_at": string,"id": string,"kitchen_id": string,"meal_id": string,"name_snapshot": string,"order_id": string,"qty": number,"unit_price_cents": number
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"kitchen_id": string,"meal_id": string,"name_snapshot": string,"order_id": string,"qty": number,"unit_price_cents": number
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"kitchen_id"?: string,"meal_id"?: string,"name_snapshot"?: string,"order_id"?: string,"qty"?: number,"unit_price_cents"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "order_items_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: false
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "order_items_meal_id_fkey"
      columns: ["meal_id"]
isOneToOne: false
      referencedRelation: "meals"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "order_items_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"orders": {
                  Row: {
                    "created_at": string,"customer_id": string,"fulfillment": Database["public"]['Enums']["fulfillment"],"id": string,"idempotency_key": string,"kitchen_id": string,"method": Database["public"]['Enums']["payment_method"],"pay_status": Database["public"]['Enums']["payment_status"],"service_fee_cents": number,"status": Database["public"]['Enums']["order_status"],"subtotal_cents": number,"tip_cents": number,"total_cents": number,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"customer_id": string,"fulfillment"?: Database["public"]['Enums']["fulfillment"],"id"?: string,"idempotency_key": string,"kitchen_id": string,"method": Database["public"]['Enums']["payment_method"],"pay_status"?: Database["public"]['Enums']["payment_status"],"service_fee_cents"?: number,"status"?: Database["public"]['Enums']["order_status"],"subtotal_cents": number,"tip_cents"?: number,"total_cents": number,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"customer_id"?: string,"fulfillment"?: Database["public"]['Enums']["fulfillment"],"id"?: string,"idempotency_key"?: string,"kitchen_id"?: string,"method"?: Database["public"]['Enums']["payment_method"],"pay_status"?: Database["public"]['Enums']["payment_status"],"service_fee_cents"?: number,"status"?: Database["public"]['Enums']["order_status"],"subtotal_cents"?: number,"tip_cents"?: number,"total_cents"?: number,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "orders_customer_id_fkey"
      columns: ["customer_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "orders_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: false
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    }
                  ]
                },"payment_intents": {
                  Row: {
                    "amount_cents": number,"created_at": string,"id": string,"order_id": string,"status": string,"stripe_payment_intent_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_cents": number,"created_at"?: string,"id"?: string,"order_id": string,"status": string,"stripe_payment_intent_id": string
                  }
                  Update: {
                    "amount_cents"?: number,"created_at"?: string,"id"?: string,"order_id"?: string,"status"?: string,"stripe_payment_intent_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "payment_intents_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"payouts": {
                  Row: {
                    "amount_cents": number,"created_at": string,"id": string,"kitchen_id": string,"status": Database["public"]['Enums']["payout_status"],"stripe_transfer_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "amount_cents": number,"created_at"?: string,"id"?: string,"kitchen_id": string,"status"?: Database["public"]['Enums']["payout_status"],"stripe_transfer_id"?: string | null
                  }
                  Update: {
                    "amount_cents"?: number,"created_at"?: string,"id"?: string,"kitchen_id"?: string,"status"?: Database["public"]['Enums']["payout_status"],"stripe_transfer_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "payouts_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: false
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "avatar_url": string | null,"created_at": string,"display_name": string,"first_name": string | null,"id": string,"role": Database["public"]['Enums']["user_role"],"updated_at": string,"verification_status": Database["public"]['Enums']["verification_status"]
                  }
                  ComputedFields: never
                  Insert: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name": string,"first_name"?: string | null,"id": string,"role"?: Database["public"]['Enums']["user_role"],"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["verification_status"]
                  }
                  Update: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name"?: string,"first_name"?: string | null,"id"?: string,"role"?: Database["public"]['Enums']["user_role"],"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["verification_status"]
                  }
                  Relationships: [
                    
                  ]
                },"reviews": {
                  Row: {
                    "author_id": string,"body": string | null,"created_at": string,"id": string,"kitchen_id": string,"order_id": string,"rating": number
                  }
                  ComputedFields: never
                  Insert: {
                    "author_id": string,"body"?: string | null,"created_at"?: string,"id"?: string,"kitchen_id": string,"order_id": string,"rating": number
                  }
                  Update: {
                    "author_id"?: string,"body"?: string | null,"created_at"?: string,"id"?: string,"kitchen_id"?: string,"order_id"?: string,"rating"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "reviews_author_id_fkey"
      columns: ["author_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "reviews_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: false
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "reviews_order_id_fkey"
      columns: ["order_id"]
isOneToOne: true
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"stripe_accounts": {
                  Row: {
                    "charges_enabled": boolean,"created_at": string,"id": string,"kitchen_id": string,"payouts_enabled": boolean,"stripe_account_id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "charges_enabled"?: boolean,"created_at"?: string,"id"?: string,"kitchen_id": string,"payouts_enabled"?: boolean,"stripe_account_id": string,"updated_at"?: string
                  }
                  Update: {
                    "charges_enabled"?: boolean,"created_at"?: string,"id"?: string,"kitchen_id"?: string,"payouts_enabled"?: boolean,"stripe_account_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "stripe_accounts_kitchen_id_fkey"
      columns: ["kitchen_id"]
isOneToOne: true
      referencedRelation: "kitchens"
      referencedColumns: ["id"]
    }
                  ]
                },"verifications": {
                  Row: {
                    "created_at": string,"id": string,"kind": Database["public"]['Enums']["verification_kind"],"provider_ref": string | null,"reviewed_at": string | null,"reviewed_by": string | null,"status": Database["public"]['Enums']["verification_status"],"subject_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"kind": Database["public"]['Enums']["verification_kind"],"provider_ref"?: string | null,"reviewed_at"?: string | null,"reviewed_by"?: string | null,"status"?: Database["public"]['Enums']["verification_status"],"subject_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"kind"?: Database["public"]['Enums']["verification_kind"],"provider_ref"?: string | null,"reviewed_at"?: string | null,"reviewed_by"?: string | null,"status"?: Database["public"]['Enums']["verification_status"],"subject_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "verifications_reviewed_by_fkey"
      columns: ["reviewed_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "verifications_subject_id_fkey"
      columns: ["subject_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "advance_order_status":
{ Args: { "p_order": string,"p_to": Database["public"]['Enums']["order_status"] }; Returns: {
              "created_at": string,
"customer_id": string,
"fulfillment": Database["public"]['Enums']["fulfillment"],
"id": string,
"idempotency_key": string,
"kitchen_id": string,
"method": Database["public"]['Enums']["payment_method"],
"pay_status": Database["public"]['Enums']["payment_status"],
"service_fee_cents": number,
"status": Database["public"]['Enums']["order_status"],
"subtotal_cents": number,
"tip_cents": number,
"total_cents": number,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "orders"
        isOneToOne: true
        isSetofReturn: false
      } },
"approve_kitchen":
{ Args: { "p_kitchen": string }; Returns: undefined
                           },
"decline_order":
{ Args: { "p_order": string }; Returns: {
              "created_at": string,
"customer_id": string,
"fulfillment": Database["public"]['Enums']["fulfillment"],
"id": string,
"idempotency_key": string,
"kitchen_id": string,
"method": Database["public"]['Enums']["payment_method"],
"pay_status": Database["public"]['Enums']["payment_status"],
"service_fee_cents": number,
"status": Database["public"]['Enums']["order_status"],
"subtotal_cents": number,
"tip_cents": number,
"total_cents": number,
"updated_at": string
            }
                          SetofOptions: {
        from: "*"
        to: "orders"
        isOneToOne: true
        isSetofReturn: false
      } },
"is_kitchen_orderable":
{ Args: { "kid": string }; Returns: boolean
                           },
"is_kitchen_owner":
{ Args: { "kid": string }; Returns: boolean
                           },
"kitchen_balance_cents":
{ Args: { "kid": string }; Returns: number
                           },
"kitchen_earnings_summary":
{ Args: { "p_kitchen": string }; Returns: Json
                           },
"request_prepper_application":
{ Args: { "p_approx_area"?: string,"p_cuisine"?: string,"p_kitchen_name": string }; Returns: string
                           }
          }
          Enums: {
            "address_kind": "customer_delivery"|"kitchen_pickup","cod_status": "issued"|"confirmed"|"expired"|"cancelled","fulfillment": "pickup"|"delivery","kitchen_availability": "open"|"paused","ledger_kind": "sale"|"tip"|"fee"|"refund"|"payout"|"cod_liability"|"adjustment","meal_status": "live"|"paused"|"sold_out","order_status": "pending"|"confirmed"|"preparing"|"ready"|"completed"|"cancelled","payment_method": "card"|"cod","payment_status": "unpaid"|"authorized"|"paid"|"refunded"|"failed","payout_status": "pending"|"paid"|"failed","user_role": "customer"|"prepper"|"admin","verification_kind": "id"|"kyc"|"kitchen","verification_status": "unverified"|"pending"|"verified"|"rejected"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "address_kind": ["customer_delivery", "kitchen_pickup"],"cod_status": ["issued", "confirmed", "expired", "cancelled"],"fulfillment": ["pickup", "delivery"],"kitchen_availability": ["open", "paused"],"ledger_kind": ["sale", "tip", "fee", "refund", "payout", "cod_liability", "adjustment"],"meal_status": ["live", "paused", "sold_out"],"order_status": ["pending", "confirmed", "preparing", "ready", "completed", "cancelled"],"payment_method": ["card", "cod"],"payment_status": ["unpaid", "authorized", "paid", "refunded", "failed"],"payout_status": ["pending", "paid", "failed"],"user_role": ["customer", "prepper", "admin"],"verification_kind": ["id", "kyc", "kitchen"],"verification_status": ["unverified", "pending", "verified", "rejected"]
          }
        }
} as const
