import { createClient } from "@supabase/supabase-js";
type Json=string|number|boolean|null|{[key:string]:Json}|Json[];
type Database={public:{Tables:Record<string,never>;Views:Record<string,never>;Enums:Record<string,never>;CompositeTypes:Record<string,never>;Functions:{place_cod_order:{Args:{p_email:string;p_phone:string;p_shipping_address:Json;p_items:Json;p_idempotency_key:string;p_coupon_code:string|null;p_notes:string|null};Returns:string}}}};
let admin:ReturnType<typeof createClient<Database>>|null=null;
export function getAdminClient(){if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.SUPABASE_SECRET_KEY)throw new Error("Supabase server configuration is missing");if(!admin)admin=createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false}});return admin;}
