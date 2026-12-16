begin;
create table public.reader_messages (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 slug text references public.blog_posts(slug) on delete cascade,
 name text not null check(length(trim(name)) between 1 and 80),
 message text not null check(length(trim(message)) between 1 and 1500),
 reply_email text,
 approved boolean not null default false,
 check ((slug is not null and reply_email is null) or
 (slug is null and not approved and reply_email is not null and length(reply_email) <= 254 and position('@' in reply_email)>1))
);
alter table public.reader_messages enable row level security;
revoke all on public.reader_messages from anon, authenticated, public;
grant select,insert(name,message,slug,reply_email) on public.reader_messages to anon,authenticated;
grant update(approved),delete on public.reader_messages to authenticated;
create policy submit on public.reader_messages for insert to anon,authenticated with check (
 not approved and (slug is null or exists(select 1 from public.blog_posts p where p.slug=reader_messages.slug and p.status='published'))
);
create policy published on public.reader_messages for select using(approved and slug is not null and exists(select 1 from public.blog_posts p where p.slug=reader_messages.slug and p.status='published'));
create policy moderation on public.reader_messages for all to authenticated using(exists(select 1 from public.blog_admins where user_id=auth.uid())) with check(exists(select 1 from public.blog_admins where user_id=auth.uid()));
create index reader_story_idx on public.reader_messages(slug,approved,created_at desc);
update public.blog_posts set status='draft',updated_at=now() where status='published' and slug in ('from-the-editors-desk','proactive-bar-afam-osigwe','nba-sbl-business-law-conference','nba-agc-2025-enugu-destinations','nba-agc-2026-port-harcourt','beyond-limits-legal-practice','legal-tech-exhibition-marketplace','culture-community-moments','welfare-watch-access-support','politics-public-accountability','yoruba-culture-language-watch','security-abia-raids');
commit;
