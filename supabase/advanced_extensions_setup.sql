-- 1. Vault: Store User API Key securely
-- This function allows an authenticated user to save their OpenAI key into the vault.
CREATE OR REPLACE FUNCTION set_user_openai_key(api_key TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID;
  v_secret_name TEXT;
  v_existing_secret_id UUID;
BEGIN
  -- Get the current authenticated user
  v_user_id := auth.uid();
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  v_secret_name := 'openai_key_' || v_user_id;

  -- Check if secret already exists
  SELECT id INTO v_existing_secret_id FROM vault.secrets WHERE name = v_secret_name;

  IF v_existing_secret_id IS NOT NULL THEN
    -- Update existing secret (Vault doesn't have an update_secret function in all versions, deleting and recreating is safest)
    -- Actually, recent Supabase vault uses `vault.secrets` view for metadata.
    -- We can use vault.create_secret and it will create a new one, so we should delete the old one first.
    DELETE FROM vault.secrets WHERE name = v_secret_name;
  END IF;

  -- Insert new secret
  PERFORM vault.create_secret(api_key, v_secret_name, 'OpenAI Key for user ' || v_user_id);
END;
$$;


-- 2. PGMQ: Create the Queue
-- Initialize the message queue for background AI processing
SELECT pgmq.create('ai_processing_queue');


-- 3. PG_CRON & PG_NET: Automated Fetching
-- Note: Replace 'https://your-production-domain.com' with your actual deployed URL, 
-- or use an ngrok URL for local testing!
-- This schedules a task to run every night at midnight to hit your Next.js API route.
SELECT cron.schedule(
  'trigger_daily_job_fetch',
  '0 0 * * *', -- Every day at midnight
  $$
    SELECT net.http_post(
      url:='https://your-production-domain.com/api/jobs/fetch-daily',
      headers:='{"Content-Type": "application/json"}'::jsonb
    );
  $$
);

-- 4. PGMQ Wrappers
-- Create wrapper functions in the public schema to allow enqueueing/dequeueing jobs
CREATE OR REPLACE FUNCTION enqueue_ai_job(p_raw_id UUID, p_description TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM pgmq.send('ai_processing_queue', jsonb_build_object('raw_data_id', p_raw_id, 'description', p_description));
END;
$$;

CREATE OR REPLACE FUNCTION dequeue_ai_job()
RETURNS TABLE(msg_id bigint, message jsonb)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY SELECT m.msg_id, m.message FROM pgmq.read('ai_processing_queue', 30, 1) m;
END;
$$;

CREATE OR REPLACE FUNCTION delete_ai_job(p_msg_id bigint)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM pgmq.delete('ai_processing_queue', p_msg_id);
END;
$$;
