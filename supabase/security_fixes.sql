-- 1. Secure the raw_market_data table
-- This ensures only logged-in users can read or modify the data
ALTER TABLE public.raw_market_data ENABLE ROW LEVEL SECURITY;

-- Drop any overly permissive policies that might exist
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.raw_market_data;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.raw_market_data;
DROP POLICY IF EXISTS "Enable all access" ON public.raw_market_data;
DROP POLICY IF EXISTS "public access" ON public.raw_market_data;

CREATE POLICY "Enable read access for authenticated users" 
ON public.raw_market_data FOR SELECT TO authenticated USING (true);

CREATE POLICY "Enable insert for authenticated users" 
ON public.raw_market_data FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" 
ON public.raw_market_data FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Enable delete for authenticated users" 
ON public.raw_market_data FOR DELETE TO authenticated USING (true);


-- 2. Secure the extracted_trends table
ALTER TABLE public.extracted_trends ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.extracted_trends;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.extracted_trends;
DROP POLICY IF EXISTS "Enable all access" ON public.extracted_trends;
DROP POLICY IF EXISTS "public access" ON public.extracted_trends;

CREATE POLICY "Enable read access for authenticated users" 
ON public.extracted_trends FOR SELECT TO authenticated USING (true);

CREATE POLICY "Enable insert for authenticated users" 
ON public.extracted_trends FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" 
ON public.extracted_trends FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Enable delete for authenticated users" 
ON public.extracted_trends FOR DELETE TO authenticated USING (true);


-- 3. Secure the SECURITY DEFINER functions
-- Prevent anonymous users from calling these functions

-- Fix the linter warning for rls_auto_enable()
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM anon;

-- set_user_openai_key: Only logged-in users can execute
REVOKE EXECUTE ON FUNCTION public.set_user_openai_key(TEXT) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.set_user_openai_key(TEXT) FROM anon;
GRANT EXECUTE ON FUNCTION public.set_user_openai_key(TEXT) TO authenticated;

-- pgmq wrappers: Only the secure backend server (service_role) can execute these
REVOKE EXECUTE ON FUNCTION public.enqueue_ai_job(UUID, TEXT) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.enqueue_ai_job(UUID, TEXT) FROM anon;
REVOKE EXECUTE ON FUNCTION public.enqueue_ai_job(UUID, TEXT) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.enqueue_ai_job(UUID, TEXT) TO service_role;

REVOKE EXECUTE ON FUNCTION public.dequeue_ai_job() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.dequeue_ai_job() FROM anon;
REVOKE EXECUTE ON FUNCTION public.dequeue_ai_job() FROM authenticated;
GRANT EXECUTE ON FUNCTION public.dequeue_ai_job() TO service_role;

REVOKE EXECUTE ON FUNCTION public.delete_ai_job(bigint) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.delete_ai_job(bigint) FROM anon;
REVOKE EXECUTE ON FUNCTION public.delete_ai_job(bigint) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.delete_ai_job(bigint) TO service_role;
