begin;

-- Current enrollment and learning progress only.
-- No transition-history guarantee is made; D16 remains pending.

create table public.account_profiles (
    account_subject_id uuid primary key,
    learning_goal text,
    preferred_course_id uuid,
    learning_level text not null default 'beginner',
    updated_at timestamptz not null default now(),

    constraint account_profiles_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint account_profiles_preferred_course_fk
        foreign key (preferred_course_id)
        references public.courses (course_id)
        on update restrict
        on delete restrict,
    constraint account_profiles_learning_level_valid
        check (learning_level in ('beginner', 'intermediate', 'advanced'))
);

create index account_profiles_preferred_course_idx
    on public.account_profiles (preferred_course_id)
    where preferred_course_id is not null;

create trigger account_profiles_touch_updated_at
before update on public.account_profiles
for each row
execute function public.learnit_touch_updated_at();

create table public.course_enrollments (
    enrollment_id uuid primary key default gen_random_uuid(),
    account_subject_id uuid not null,
    course_id uuid not null,
    enrollment_state text not null default 'active',
    enrolled_at timestamptz not null default now(),
    ended_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint course_enrollments_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint course_enrollments_course_fk
        foreign key (course_id)
        references public.courses (course_id)
        on update restrict
        on delete restrict,
    constraint course_enrollments_account_course_unique
        unique (account_subject_id, course_id),
    constraint course_enrollments_state_valid
        check (enrollment_state in ('active', 'ended')),
    constraint course_enrollments_end_consistency
        check (
            (enrollment_state = 'active' and ended_at is null)
            or
            (enrollment_state = 'ended' and ended_at is not null)
        )
);

create index course_enrollments_course_account_idx
    on public.course_enrollments (course_id, account_subject_id);

create trigger course_enrollments_touch_updated_at
before update on public.course_enrollments
for each row
execute function public.learnit_touch_updated_at();

create table public.course_progress (
    account_subject_id uuid not null,
    course_id uuid not null,
    progress_percent numeric(5, 2) not null default 0,
    updated_at timestamptz not null default now(),

    constraint course_progress_pk
        primary key (account_subject_id, course_id),
    constraint course_progress_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint course_progress_course_fk
        foreign key (course_id)
        references public.courses (course_id)
        on update restrict
        on delete restrict,
    constraint course_progress_range
        check (progress_percent between 0 and 100)
);

create index course_progress_course_account_idx
    on public.course_progress (course_id, account_subject_id);

create trigger course_progress_touch_updated_at
before update on public.course_progress
for each row
execute function public.learnit_touch_updated_at();

create table public.lesson_progress (
    account_subject_id uuid not null,
    course_id uuid not null,
    lesson_id uuid not null,
    progress_percent numeric(5, 2) not null default 0,
    completed_at timestamptz,
    updated_at timestamptz not null default now(),

    constraint lesson_progress_pk
        primary key (account_subject_id, course_id, lesson_id),
    constraint lesson_progress_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint lesson_progress_course_lesson_fk
        foreign key (course_id, lesson_id)
        references public.lessons (course_id, lesson_id)
        on update restrict
        on delete restrict,
    constraint lesson_progress_range
        check (progress_percent between 0 and 100),
    constraint lesson_progress_completion_consistency
        check (completed_at is null or progress_percent = 100)
);

create index lesson_progress_course_lesson_idx
    on public.lesson_progress (course_id, lesson_id);

create trigger lesson_progress_touch_updated_at
before update on public.lesson_progress
for each row
execute function public.learnit_touch_updated_at();

alter table public.account_profiles enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.course_progress enable row level security;
alter table public.lesson_progress enable row level security;

create policy account_profiles_select_own
on public.account_profiles
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

create policy course_enrollments_select_own
on public.course_enrollments
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

create policy course_progress_select_own
on public.course_progress
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

create policy lesson_progress_select_own
on public.lesson_progress
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

revoke all on table
    public.account_profiles,
    public.course_enrollments,
    public.course_progress,
    public.lesson_progress
from public, anon, authenticated, service_role;

grant select on table
    public.account_profiles,
    public.course_enrollments,
    public.course_progress,
    public.lesson_progress
to authenticated;

grant select, insert, update on table
    public.account_profiles,
    public.course_enrollments,
    public.course_progress,
    public.lesson_progress
to service_role;

commit;
