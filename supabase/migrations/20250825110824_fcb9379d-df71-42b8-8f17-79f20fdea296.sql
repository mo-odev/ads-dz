-- Fix security issue: Set search_path for functions
ALTER FUNCTION public.update_updated_at_column() SET search_path = '';

-- Also fix the security issue by making the function more explicit
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = '';