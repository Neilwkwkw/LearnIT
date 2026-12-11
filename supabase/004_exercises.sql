begin;

-- Exercise catalog, immutable exercise versions, grading snapshots,
-- submissions, and reviews. Submission/review mutations remain server-only.

create table public.exercises (
    exercise_id uuid primary key default gen_random_uuid(),
    exercise_key text not null unique,
    slug text not null unique,
    course_id uuid not null,
    title text not null,
    description text not null,
    topic text not null,
    difficulty text not null,
    estimated_minutes integer not null,
    availability text not null,
    publication_state text not null default 'draft',
    current_version_id uuid,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint exercises_course_fk
        foreign key (course_id)
        references public.courses (course_id)
        on update restrict
        on delete restrict,
    constraint exercises_course_id_unique
        unique (course_id, exercise_id),
    constraint exercises_difficulty_valid
        check (difficulty in ('beginner', 'intermediate', 'advanced')),
    constraint exercises_minutes_positive
        check (estimated_minutes > 0),
    constraint exercises_availability_valid
        check (availability in ('available', 'locked', 'coming-soon')),
    constraint exercises_publication_state_valid
        check (publication_state in ('draft', 'published', 'archived'))
);

create index exercises_course_catalog_idx
    on public.exercises (course_id, availability, slug);

create trigger exercises_touch_updated_at
before update on public.exercises
for each row
execute function public.learnit_touch_updated_at();

create table public.exercise_versions (
    exercise_version_id uuid primary key default gen_random_uuid(),
    exercise_id uuid not null,
    version_number integer not null,
    exercise_type text not null,
    objective text not null,
    instructions text not null,
    reference text,
    code_snippet text,
    choices jsonb,
    created_at timestamptz not null default now(),

    constraint exercise_versions_exercise_fk
        foreign key (exercise_id)
        references public.exercises (exercise_id)
        on update restrict
        on delete restrict,
    constraint exercise_versions_exercise_version_unique
        unique (exercise_id, exercise_version_id),
    constraint exercise_versions_number_unique
        unique (exercise_id, version_number),
    constraint exercise_versions_number_positive
        check (version_number > 0),
    constraint exercise_versions_type_valid
        check (exercise_type in (
            'code-reading',
            'predict-output',
            'find-error',
            'knowledge-check',
            'code-response'
        )),
    constraint exercise_versions_choices_array
        check (choices is null or jsonb_typeof(choices) = 'array')
);

create index exercise_versions_exercise_idx
    on public.exercise_versions (exercise_id, version_number desc);

create or replace function public.learnit_string_array_is_valid(p_value jsonb)
returns boolean
language plpgsql
immutable
strict
set search_path = pg_catalog
as $$
declare
    v_item jsonb;
begin
    if jsonb_typeof(p_value) is distinct from 'array' then
        return false;
    end if;

    for v_item in
        select entry.value
        from jsonb_array_elements(p_value) as entry(value)
    loop
        if jsonb_typeof(v_item) is distinct from 'string' then
            return false;
        end if;
    end loop;

    return true;
end;
$$;

create or replace function public.learnit_validate_exercise_version()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
begin
    if new.choices is not null
       and not public.learnit_string_array_is_valid(new.choices) then
        raise exception 'Exercise choices must be a JSON array of strings'
            using errcode = '23514';
    end if;

    return new;
end;
$$;

create trigger exercise_versions_validate
before insert on public.exercise_versions
for each row
execute function public.learnit_validate_exercise_version();

alter table public.exercises
    add constraint exercises_current_version_fk
    foreign key (exercise_id, current_version_id)
    references public.exercise_versions (exercise_id, exercise_version_id)
    on update restrict
    on delete restrict;

create index exercises_current_version_idx
    on public.exercises (exercise_id, current_version_id)
    where current_version_id is not null;

create table public.exercise_grading_snapshots (
    exercise_grading_snapshot_id uuid primary key default gen_random_uuid(),
    exercise_id uuid not null,
    exercise_version_id uuid not null,
    rubric_key text not null,
    rubric_version integer not null,
    criteria_snapshot jsonb not null default '[]'::jsonb,
    answer_key_snapshot jsonb,
    scoring_rules_snapshot jsonb not null default '{}'::jsonb,
    maximum_score numeric(8, 2),
    review_metadata jsonb not null default '{}'::jsonb,
    snapshot_schema_version integer not null default 1,
    created_at timestamptz not null default now(),

    constraint exercise_grading_snapshots_version_fk
        foreign key (exercise_id, exercise_version_id)
        references public.exercise_versions (exercise_id, exercise_version_id)
        on update restrict
        on delete restrict,
    constraint exercise_grading_snapshots_version_unique
        unique (exercise_id, exercise_version_id),
    constraint exercise_grading_snapshots_identity_unique
        unique (exercise_id, exercise_grading_snapshot_id),
    constraint exercise_grading_snapshots_identity_version_unique
        unique (
            exercise_id,
            exercise_version_id,
            exercise_grading_snapshot_id
        ),
    constraint exercise_grading_snapshots_rubric_version_positive
        check (rubric_version > 0),
    constraint exercise_grading_snapshots_criteria_json
        check (jsonb_typeof(criteria_snapshot) in ('array', 'object')),
    constraint exercise_grading_snapshots_rules_object
        check (jsonb_typeof(scoring_rules_snapshot) = 'object'),
    constraint exercise_grading_snapshots_review_object
        check (jsonb_typeof(review_metadata) = 'object'),
    constraint exercise_grading_snapshots_maximum_nonnegative
        check (maximum_score is null or maximum_score >= 0),
    constraint exercise_grading_snapshots_schema_version_positive
        check (snapshot_schema_version > 0)
);

create table public.exercise_submissions (
    exercise_submission_id uuid primary key default gen_random_uuid(),
    account_subject_id uuid not null,
    exercise_id uuid not null,
    exercise_version_id uuid not null,
    exercise_grading_snapshot_id uuid not null,
    request_id text not null,
    response_text text not null,
    submitted_at timestamptz not null default now(),

    constraint exercise_submissions_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint exercise_submissions_version_fk
        foreign key (exercise_id, exercise_version_id)
        references public.exercise_versions (exercise_id, exercise_version_id)
        on update restrict
        on delete restrict,
    constraint exercise_submissions_snapshot_fk
        foreign key (
            exercise_id,
            exercise_version_id,
            exercise_grading_snapshot_id
        )
        references public.exercise_grading_snapshots (
            exercise_id,
            exercise_version_id,
            exercise_grading_snapshot_id
        )
        on update restrict
        on delete restrict,
    constraint exercise_submissions_request_unique
        unique (account_subject_id, exercise_id, request_id),
    constraint exercise_submissions_idempotency_nonempty
        check (char_length(btrim(request_id)) between 1 and 200)
);

create index exercise_submissions_account_time_idx
    on public.exercise_submissions (account_subject_id, submitted_at desc);

create index exercise_submissions_exercise_idx
    on public.exercise_submissions (exercise_id, submitted_at desc);

create index exercise_submissions_version_idx
    on public.exercise_submissions (exercise_id, exercise_version_id);

create index exercise_submissions_snapshot_idx
    on public.exercise_submissions (
        exercise_id,
        exercise_version_id,
        exercise_grading_snapshot_id
    );

create table public.exercise_reviews (
    exercise_review_id uuid primary key default gen_random_uuid(),
    exercise_submission_id uuid not null,
    review_number integer not null,
    reviewer_account_subject_id uuid,
    review_state text not null,
    score numeric(8, 2),
    maximum_score numeric(8, 2),
    feedback text,
    reviewed_at timestamptz not null default now(),

    constraint exercise_reviews_submission_number_unique
        unique (exercise_submission_id, review_number),
    constraint exercise_reviews_submission_fk
        foreign key (exercise_submission_id)
        references public.exercise_submissions (exercise_submission_id)
        on update restrict
        on delete restrict,
    constraint exercise_reviews_reviewer_fk
        foreign key (reviewer_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint exercise_reviews_state_valid
        check (review_state in ('reviewed', 'returned')),
    constraint exercise_reviews_number_positive
        check (review_number > 0),
    constraint exercise_reviews_score_consistency
        check (
            (score is null and maximum_score is null)
            or
            (
                score is not null
                and maximum_score is not null
                and score >= 0
                and maximum_score >= score
            )
        )
);

create index exercise_reviews_reviewer_time_idx
    on public.exercise_reviews (reviewer_account_subject_id, reviewed_at desc);

create index exercise_reviews_submission_time_idx
    on public.exercise_reviews (exercise_submission_id, reviewed_at desc);

create or replace function public.learnit_reject_history_mutation()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
begin
    raise exception 'Historical records are append-only'
        using errcode = '55000';
end;
$$;

create trigger exercise_versions_append_only
before update or delete on public.exercise_versions
for each row
execute function public.learnit_reject_history_mutation();

create trigger exercise_grading_snapshots_append_only
before update or delete on public.exercise_grading_snapshots
for each row
execute function public.learnit_reject_history_mutation();

create trigger exercise_submissions_append_only
before update or delete on public.exercise_submissions
for each row
execute function public.learnit_reject_history_mutation();

create trigger exercise_reviews_append_only
before update or delete on public.exercise_reviews
for each row
execute function public.learnit_reject_history_mutation();

alter table public.exercises enable row level security;
alter table public.exercise_versions enable row level security;
alter table public.exercise_grading_snapshots enable row level security;
alter table public.exercise_submissions enable row level security;
alter table public.exercise_reviews enable row level security;

create policy exercises_public_catalog_read
on public.exercises
for select to anon, authenticated
using (publication_state = 'published');

create policy exercise_submissions_select_own
on public.exercise_submissions
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

create policy exercise_reviews_select_own
on public.exercise_reviews
for select to authenticated
using (
    exists (
        select 1
        from public.exercise_submissions s
        where s.exercise_submission_id = exercise_reviews.exercise_submission_id
          and s.account_subject_id =
              (select public.current_account_subject_id())
    )
);

revoke all on table
    public.exercises,
    public.exercise_versions,
    public.exercise_grading_snapshots,
    public.exercise_submissions,
    public.exercise_reviews
from public, anon, authenticated, service_role;

grant select on table public.exercises to anon, authenticated;
grant select on table
    public.exercise_submissions,
    public.exercise_reviews
to authenticated;

grant select, insert, update on table public.exercises to service_role;
grant select, insert on table
    public.exercise_versions,
    public.exercise_grading_snapshots,
    public.exercise_submissions,
    public.exercise_reviews
to service_role;

revoke all on function public.learnit_reject_history_mutation()
    from public, anon, authenticated, service_role;
revoke all on function public.learnit_string_array_is_valid(jsonb)
    from public, anon, authenticated, service_role;
revoke all on function public.learnit_validate_exercise_version()
    from public, anon, authenticated, service_role;

commit;
