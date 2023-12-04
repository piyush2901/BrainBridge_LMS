import {createClient} from "@supabase/supabase-js";

export const supabaseUrl = "https://iipyiakecawlcsdqnqqw.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlpcHlpYWtlY2F3bGNzZHFucXF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTYyMDQ5OTYsImV4cCI6MjAxMTc4MDk5Nn0.RN_LKVQCQFW16WKVPJslWoD0STQhgYC9c9SdocQ2Ysk";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
