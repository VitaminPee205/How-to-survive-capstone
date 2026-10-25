-- Supabase grants ALL on new public tables to anon/authenticated by default.
-- RLS does not protect TRUNCATE and the Data API needs only these privileges,
-- so drop the defaults and re-grant the minimum.

revoke all on public.profiles from anon, authenticated;
revoke all on public.bookmarks from anon, authenticated;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.bookmarks to authenticated;
