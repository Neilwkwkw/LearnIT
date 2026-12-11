begin;

-- LearnIT foundation migration.
--
-- Role assignment, Auth provisioning, entitlement rules, and learning-content
-- access remain unavailable until the relevant owner decisions are resolved.

-- ------------------------------------------------------------
-- Account identity
-- ------------------------------------------------------------

create table public.accounts (
    account_subject_id uuid primary key default gen_random_uuid(),
    auth_user_id uuid not null,
    display_name text,
    username text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint accounts_auth_user_id_unique
        unique (auth_user_id),
    constraint accounts_auth_user_fk
        foreign key (auth_user_id)
        references auth.users (id)
        on update restrict
        on delete restrict,
    constraint accounts_display_name_length
        check (
            display_name is null
            or char_length(btrim(display_name)) between 1 and 100
        ),
    constraint accounts_username_format
        check (
            username is null
            or (
                char_length(username) between 3 and 30
                and username ~ '^[A-Za-z0-9_.-]+$'
            )
        )
);

comment on table public.accounts is
'LearnIT account identity linked to Supabase Auth. Account provisioning workflow is pending D14.';

comment on column public.accounts.account_subject_id is
'Canonical LearnIT account subject. Never accept this value as authenticated identity from a client.';

comment on column public.accounts.auth_user_id is
'Supabase Auth user ID. Account rows are not directly readable or writable by browser roles.';

create unique index accounts_username_lower_unique
    on public.accounts (lower(username))
    where username is not null;

create or replace function public.learnit_touch_updated_at()
returns trigger
language plpgsql
set search_path = pg_catalog
as $$
begin
    new.updated_at := now();
    return new;
end;
$$;

create trigger accounts_touch_updated_at
before update on public.accounts
for each row
execute function public.learnit_touch_updated_at();

create or replace function public.current_account_subject_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
    select a.account_subject_id
    from public.accounts as a
    where a.auth_user_id = auth.uid()
    limit 1
$$;

comment on function public.current_account_subject_id() is
'Returns only the authenticated caller account subject; it accepts no client-supplied identity.';

alter table public.accounts enable row level security;

create policy accounts_select_own
on public.accounts
for select
to authenticated
using (auth_user_id = (select auth.uid()));

-- No client-facing account mutation policy is created.
-- Account provisioning remains unavailable until D14 is resolved and
-- trusted server-side provisioning is implemented.

-- ------------------------------------------------------------
-- Role catalog only
-- ------------------------------------------------------------

create table public.role_definitions (
    role_code text primary key,
    role_label text not null,
    description text not null,
    constraint role_definitions_known_roles
        check (role_code in ('owner', 'admin', 'student'))
);

insert into public.role_definitions (role_code, role_label, description)
values
    ('owner', 'Owner', 'Privileged administrative role; assignment is pending D11 and D12.'),
    ('admin', 'Admin', 'Privileged administrative role; assignment is pending D11.'),
    ('student', 'Student', 'Learning role; combination with administrative roles is pending D18.')
on conflict (role_code) do nothing;

comment on table public.role_definitions is
'Role vocabulary only. No account-role memberships or assignment policies are created in this migration.';

alter table public.role_definitions enable row level security;

-- No client grants or policies are created for role definitions.
-- D11 and D18 must be resolved before role assignment is implemented.

-- ------------------------------------------------------------
-- Course catalog metadata
-- ------------------------------------------------------------

create table public.courses (
    course_id uuid primary key default gen_random_uuid(),
    slug text not null,
    title text not null,
    description text not null,
    outcome text,
    category text not null,
    language text not null,
    difficulty text not null,
    availability text not null default 'coming-soon',
    marketing_status text,
    introduction text not null default '',
    objectives jsonb not null default '[]'::jsonb,
    catalog_lesson_count integer,
    estimated_hours numeric(6, 2),
    estimated_duration text,
    recommended_order integer not null default 0,
    publication_state text not null default 'draft',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint courses_slug_unique unique (slug),
    constraint courses_slug_format
        check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    constraint courses_category_valid
        check (category in (
            'web-development',
            'programming',
            'database',
            'development-tools'
        )),
    constraint courses_difficulty_valid
        check (difficulty in ('beginner', 'intermediate', 'advanced')),
    constraint courses_availability_valid
        check (availability in ('trial', 'paid', 'coming-soon', 'locked')),
    constraint courses_marketing_status_valid
        check (
            marketing_status is null
            or marketing_status in ('prototype', 'planned')
        ),
    constraint courses_objectives_array
        check (jsonb_typeof(objectives) = 'array'),
    constraint courses_catalog_lesson_count_nonnegative
        check (catalog_lesson_count is null or catalog_lesson_count >= 0),
    constraint courses_estimated_hours_positive
        check (estimated_hours is null or estimated_hours > 0),
    constraint courses_recommended_order_nonnegative
        check (recommended_order >= 0),
    constraint courses_publication_state_valid
        check (publication_state in ('draft', 'published'))
);

comment on column public.courses.catalog_lesson_count is
'Catalog display value. It is curated independently and is not constrained to equal stored lesson rows.';

comment on table public.courses is
'Public-safe course catalog metadata. Availability is a display label only; access enforcement is pending D5.';

comment on column public.courses.marketing_status is
'Landing-page status label; it does not grant or restrict learning access.';

create index courses_public_catalog_idx
    on public.courses (recommended_order, slug)
    where publication_state = 'published';

create index courses_category_published_idx
    on public.courses (category, recommended_order, slug)
    where publication_state = 'published';

create trigger courses_touch_updated_at
before update on public.courses
for each row
execute function public.learnit_touch_updated_at();

alter table public.courses enable row level security;

create policy courses_public_catalog_read
on public.courses
for select
to anon, authenticated
using (publication_state = 'published');

-- All columns in courses are catalog metadata. Row-level security restricts
-- browser reads to published rows. No client mutation grants are created.
revoke all on table public.courses
    from public, anon, authenticated, service_role;

grant select on table public.courses
    to anon, authenticated;

-- ------------------------------------------------------------
-- Course modules
-- ------------------------------------------------------------

create table public.course_modules (
    module_id uuid primary key default gen_random_uuid(),
    course_id uuid not null,
    module_key text not null,
    title text not null,
    description text not null,
    position integer not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint course_modules_course_fk
        foreign key (course_id)
        references public.courses (course_id)
        on update restrict
        on delete restrict,
    constraint course_modules_course_module_unique
        unique (course_id, module_id),
    constraint course_modules_key_unique
        unique (course_id, module_key),
    constraint course_modules_position_unique
        unique (course_id, position),
    constraint course_modules_key_nonempty
        check (char_length(btrim(module_key)) > 0),
    constraint course_modules_position_positive
        check (position > 0)
);

create trigger course_modules_touch_updated_at
before update on public.course_modules
for each row
execute function public.learnit_touch_updated_at();

alter table public.course_modules enable row level security;

-- Course modules remain inaccessible to browser roles pending D5.

-- ------------------------------------------------------------
-- Lesson section validation
-- ------------------------------------------------------------

create or replace function public.learnit_sections_are_valid(p_sections jsonb)
returns boolean
language plpgsql
immutable
strict
set search_path = pg_catalog
as $$
declare
    v_section jsonb;
    v_section_type text;
    v_section_id text;
    v_allowed_keys text[];
    v_key text;
    v_seen_ids text[] := array[]::text[];
begin
    if jsonb_typeof(p_sections) is distinct from 'array' then
        return false;
    end if;

    -- An empty LessonSection[] is valid in the existing TypeScript model.
    for v_section in
        select entry.value
        from jsonb_array_elements(p_sections) as entry(value)
    loop
        if jsonb_typeof(v_section) is distinct from 'object' then
            return false;
        end if;

        if jsonb_typeof(v_section -> 'type') is distinct from 'string'
           or jsonb_typeof(v_section -> 'id') is distinct from 'string' then
            return false;
        end if;

        v_section_type := v_section ->> 'type';
        v_section_id := v_section ->> 'id';

        case v_section_type
            when 'text' then
                v_allowed_keys := array['type', 'id', 'title', 'content'];
                if jsonb_typeof(v_section -> 'content') is distinct from 'string' then
                    return false;
                end if;
            when 'note' then
                v_allowed_keys := array['type', 'id', 'title', 'content'];
                if jsonb_typeof(v_section -> 'content') is distinct from 'string' then
                    return false;
                end if;
            when 'tip' then
                v_allowed_keys := array['type', 'id', 'title', 'content'];
                if jsonb_typeof(v_section -> 'content') is distinct from 'string' then
                    return false;
                end if;
            when 'code' then
                v_allowed_keys := array[
                    'type', 'id', 'title', 'language', 'code', 'explanation'
                ];
                if jsonb_typeof(v_section -> 'language') is distinct from 'string'
                   or jsonb_typeof(v_section -> 'code') is distinct from 'string' then
                    return false;
                end if;
                if v_section ? 'explanation'
                   and jsonb_typeof(v_section -> 'explanation') is distinct from 'string' then
                    return false;
                end if;
            when 'example' then
                v_allowed_keys := array['type', 'id', 'title', 'content'];
                if jsonb_typeof(v_section -> 'title') is distinct from 'string'
                   or jsonb_typeof(v_section -> 'content') is distinct from 'string' then
                    return false;
                end if;
            else
                return false;
        end case;

        if v_section ? 'title'
           and jsonb_typeof(v_section -> 'title') is distinct from 'string' then
            return false;
        end if;

        for v_key in
            select object_key
            from jsonb_object_keys(v_section) as keys(object_key)
        loop
            if not (v_key = any(v_allowed_keys)) then
                return false;
            end if;
        end loop;

        -- Section ids are used as DOM id attributes by LessonContent and are
        -- generated uniquely within each lesson in the existing mock data.
        if v_section_id = any(v_seen_ids) then
            return false;
        end if;
        v_seen_ids := array_append(v_seen_ids, v_section_id);
    end loop;

    return true;
end;
$$;

create or replace function public.learnit_prepare_lesson()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
begin
    if not public.learnit_sections_are_valid(new.sections) then
        raise exception 'Lesson sections do not match the LearnIT LessonSection shape'
            using errcode = '23514';
    end if;

    new.updated_at := now();
    return new;
end;
$$;

-- ------------------------------------------------------------
-- Lessons
-- ------------------------------------------------------------

create table public.lessons (
    lesson_id uuid primary key default gen_random_uuid(),
    course_id uuid not null,
    module_id uuid not null,
    lesson_key text not null,
    slug text not null,
    title text not null,
    description text not null,
    position integer not null,
    availability text not null default 'available',
    sections jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint lessons_course_module_fk
        foreign key (course_id, module_id)
        references public.course_modules (course_id, module_id)
        on update restrict
        on delete restrict,
    constraint lessons_course_lesson_unique
        unique (course_id, lesson_id),
    constraint lessons_slug_unique
        unique (course_id, slug),
    constraint lessons_key_unique
        unique (course_id, lesson_key),
    constraint lessons_module_position_unique
        unique (course_id, module_id, position),
    constraint lessons_key_nonempty
        check (char_length(btrim(lesson_key)) > 0),
    constraint lessons_availability_valid
        check (availability in ('available', 'coming-soon', 'unavailable')),
    constraint lessons_sections_array
        check (jsonb_typeof(sections) = 'array'),
    constraint lessons_position_positive
        check (position > 0)
);

create index lessons_module_slug_idx
    on public.lessons (module_id, slug);

create trigger lessons_prepare_row
before insert or update on public.lessons
for each row
execute function public.learnit_prepare_lesson();

comment on column public.lessons.lesson_key is
'Stable source/model key corresponding to the existing CourseLesson id.';

alter table public.lessons enable row level security;

-- Lesson content remains inaccessible to browser roles pending D5.

-- ------------------------------------------------------------
-- Grants and revokes
-- ------------------------------------------------------------

revoke all on table public.accounts
    from public, anon, authenticated, service_role;
revoke all on table public.role_definitions
    from public, anon, authenticated, service_role;
revoke all on table public.course_modules
    from public, anon, authenticated, service_role;
revoke all on table public.lessons
    from public, anon, authenticated, service_role;

grant select (
    account_subject_id,
    display_name,
    username,
    created_at,
    updated_at
)
on table public.accounts
to authenticated;

grant select, insert, update on table public.accounts
    to service_role;

grant select on table public.role_definitions
    to service_role;

grant execute on function public.current_account_subject_id()
    to authenticated, service_role;

grant select, insert, update on table
    public.courses,
    public.course_modules,
    public.lessons
to service_role;

-- Trigger functions are invoked through their triggers; service_role is not
-- granted direct EXECUTE permission on them or the section validator.
revoke all on function public.learnit_touch_updated_at()
    from public, anon, authenticated, service_role;
revoke all on function public.learnit_sections_are_valid(jsonb)
    from public, anon, authenticated, service_role;
revoke all on function public.learnit_prepare_lesson()
    from public, anon, authenticated, service_role;
revoke all on function public.current_account_subject_id()
    from public, anon, service_role;
grant execute on function public.current_account_subject_id()
    to authenticated, service_role;

commit;
