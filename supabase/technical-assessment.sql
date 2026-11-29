alter table public.praxisforge_credential_reviews drop constraint praxisforge_credential_reviews_track_check;
alter table public.praxisforge_credential_reviews add constraint praxisforge_credential_reviews_track_check check(track in ('it','cyber','software','analytics','ops','finance','comms','research','technical'));
create table if not exists public.praxisforge_technical_attempts (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(), expires_at timestamptz not null default now()+interval '30 minutes',
 question_order jsonb not null, submitted_at timestamptz, score integer check(score between 0 and 100)
);
alter table public.praxisforge_technical_attempts enable row level security;
revoke all on public.praxisforge_technical_attempts from public,anon,authenticated;
grant select,insert,update on public.praxisforge_technical_attempts to service_role;
create index if not exists praxisforge_technical_attempts_user_idx on public.praxisforge_technical_attempts(user_id,created_at desc);
alter policy "learner reads own credential status" on public.praxisforge_credential_reviews using ((select auth.uid())=user_id and not coalesce((auth.jwt()->>'is_anonymous')::boolean,false));
