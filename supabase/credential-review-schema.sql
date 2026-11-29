create table public.praxisforge_credential_reviews (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 track text not null check(track in ('it','cyber','software','analytics','ops','finance','comms','research')),
 status text not null default 'pending_review' check(status in ('pending_review','approved','issuing','issued','rejected','revoked','reconcile_required')),
 assessment_version text,
 evidence_digest text,
 approved_at timestamptz,
 provider_credential_id text unique,
 provider_verification_url text,
 created_at timestamptz not null default now(),
 unique(user_id,track),
 check (status not in ('approved','issuing','issued','reconcile_required') or (approved_at is not null and evidence_digest is not null and assessment_version is not null)),
 check (status <> 'issued' or provider_credential_id is not null)
);
alter table public.praxisforge_credential_reviews enable row level security;
revoke all on public.praxisforge_credential_reviews from public,anon,authenticated;
grant select on public.praxisforge_credential_reviews to authenticated;
grant all on public.praxisforge_credential_reviews to service_role;
create policy "learner reads own credential status" on public.praxisforge_credential_reviews for select to authenticated using ((select auth.uid())=user_id);