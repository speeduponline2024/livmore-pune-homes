CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), request_id uuid NOT NULL UNIQUE, created_at timestamptz NOT NULL DEFAULT now(),
 first_name text NOT NULL, last_name text NOT NULL, phone text NOT NULL, email text, persona text NOT NULL, timeline text NOT NULL, requirements text,
 project text, service text, source text, utm jsonb NOT NULL DEFAULT '{}'::jsonb, timezone text,
 privacy_version text NOT NULL, privacy_accepted_at timestamptz NOT NULL DEFAULT now(), advertising_choice jsonb NOT NULL DEFAULT '{}'::jsonb
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.contact_rate_limits (key text PRIMARY KEY, window_start timestamptz NOT NULL DEFAULT now(), attempts integer NOT NULL DEFAULT 1);
GRANT ALL ON public.contact_rate_limits TO service_role;
ALTER TABLE public.contact_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.contact_allow_request(p_key text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
 INSERT INTO public.contact_rate_limits(key) VALUES(p_key)
 ON CONFLICT(key) DO UPDATE SET attempts = CASE WHEN contact_rate_limits.window_start < now() - interval '1 hour' THEN 1 ELSE contact_rate_limits.attempts + 1 END,
 window_start = CASE WHEN contact_rate_limits.window_start < now() - interval '1 hour' THEN now() ELSE contact_rate_limits.window_start END RETURNING attempts INTO n;
 RETURN n <= 10;
END $$;
REVOKE ALL ON FUNCTION public.contact_allow_request(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.contact_allow_request(text) TO service_role;
CREATE TABLE public.visitor_consents (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), visitor_id uuid NOT NULL, recorded_at timestamptz NOT NULL DEFAULT now(), version text NOT NULL, advertising boolean NOT NULL, analytics boolean NOT NULL, region text NOT NULL, gpc boolean NOT NULL DEFAULT false);
GRANT ALL ON public.visitor_consents TO service_role;
ALTER TABLE public.visitor_consents ENABLE ROW LEVEL SECURITY;