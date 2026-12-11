begin;

-- Stable quiz identities, immutable content versions, attempts, answers,
-- authoritative result storage, and append-only correction proposals.
-- Attempt creation/submission workflows remain blocked by D5-D10.

create table public.quizzes (
    quiz_id uuid primary key default gen_random_uuid(),
    quiz_key text not null unique,
    slug text not null unique,
    course_id uuid not null,
    title text not null,
    description text not null,
    topic text not null,
    difficulty text not null,
    estimated_minutes integer not null,
    availability text not null,
    publication_state text not null default 'draft',
    current_quiz_version_id uuid,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint quizzes_course_fk
        foreign key (course_id)
        references public.courses (course_id)
        on update restrict
        on delete restrict,
    constraint quizzes_course_identity_unique
        unique (course_id, quiz_id),
    constraint quizzes_difficulty_valid
        check (difficulty in ('beginner', 'intermediate', 'advanced')),
    constraint quizzes_minutes_positive
        check (estimated_minutes > 0),
    constraint quizzes_availability_valid
        check (availability in ('available', 'locked', 'coming-soon')),
    constraint quizzes_publication_state_valid
        check (publication_state in ('draft', 'published', 'archived'))
);

create index quizzes_course_catalog_idx
    on public.quizzes (course_id, availability, slug);

create trigger quizzes_touch_updated_at
before update on public.quizzes
for each row
execute function public.learnit_touch_updated_at();

create table public.quiz_versions (
    quiz_version_id uuid primary key default gen_random_uuid(),
    quiz_id uuid not null,
    version_number integer not null,
    created_by_account_subject_id uuid,
    created_at timestamptz not null default now(),

    constraint quiz_versions_quiz_fk
        foreign key (quiz_id)
        references public.quizzes (quiz_id)
        on update restrict
        on delete restrict,
    constraint quiz_versions_quiz_version_unique
        unique (quiz_id, quiz_version_id),
    constraint quiz_versions_number_unique
        unique (quiz_id, version_number),
    constraint quiz_versions_number_positive
        check (version_number > 0),
    constraint quiz_versions_creator_fk
        foreign key (created_by_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict
);

create index quiz_versions_creator_idx
    on public.quiz_versions (created_by_account_subject_id, created_at)
    where created_by_account_subject_id is not null;

alter table public.quizzes
    add constraint quizzes_current_version_fk
    foreign key (quiz_id, current_quiz_version_id)
    references public.quiz_versions (quiz_id, quiz_version_id)
    on update restrict
    on delete restrict;

create index quizzes_current_version_idx
    on public.quizzes (quiz_id, current_quiz_version_id)
    where current_quiz_version_id is not null;

create table public.quiz_version_events (
    quiz_version_event_id uuid primary key default gen_random_uuid(),
    quiz_id uuid not null,
    quiz_version_id uuid not null,
    event_type text not null,
    actor_account_subject_id uuid,
    occurred_at timestamptz not null default now(),
    details jsonb not null default '{}'::jsonb,

    constraint quiz_version_events_version_fk
        foreign key (quiz_id, quiz_version_id)
        references public.quiz_versions (quiz_id, quiz_version_id)
        on update restrict
        on delete restrict,
    constraint quiz_version_events_actor_fk
        foreign key (actor_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint quiz_version_events_type_valid
        check (event_type in (
            'draft_created',
            'published',
            'superseded',
            'archived',
            'invalidated'
        )),
    constraint quiz_version_events_details_object
        check (jsonb_typeof(details) = 'object')
);

create index quiz_version_events_version_time_idx
    on public.quiz_version_events (quiz_id, quiz_version_id, occurred_at);

create index quiz_version_events_actor_time_idx
    on public.quiz_version_events (actor_account_subject_id, occurred_at)
    where actor_account_subject_id is not null;

create table public.quiz_questions (
    quiz_question_id uuid primary key default gen_random_uuid(),
    quiz_version_id uuid not null,
    question_key text not null,
    position integer not null,
    prompt text not null,
    explanation text not null,
    created_at timestamptz not null default now(),

    constraint quiz_questions_version_fk
        foreign key (quiz_version_id)
        references public.quiz_versions (quiz_version_id)
        on update restrict
        on delete restrict,
    constraint quiz_questions_version_question_unique
        unique (quiz_version_id, quiz_question_id),
    constraint quiz_questions_key_unique
        unique (quiz_version_id, question_key),
    constraint quiz_questions_position_unique
        unique (quiz_version_id, position),
    constraint quiz_questions_position_positive
        check (position > 0)
);

create table public.quiz_choices (
    quiz_choice_id uuid primary key default gen_random_uuid(),
    quiz_version_id uuid not null,
    quiz_question_id uuid not null,
    choice_key text not null,
    choice_text text not null,
    position integer not null,

    constraint quiz_choices_question_fk
        foreign key (quiz_version_id, quiz_question_id)
        references public.quiz_questions (quiz_version_id, quiz_question_id)
        on update restrict
        on delete restrict,
    constraint quiz_choices_version_question_choice_unique
        unique (quiz_version_id, quiz_question_id, quiz_choice_id),
    constraint quiz_choices_key_unique
        unique (quiz_question_id, choice_key),
    constraint quiz_choices_text_unique
        unique (quiz_question_id, choice_text),
    constraint quiz_choices_position_unique
        unique (quiz_question_id, position),
    constraint quiz_choices_position_positive
        check (position > 0),
    constraint quiz_choices_text_nonempty
        check (char_length(btrim(choice_text)) > 0)
);

create index quiz_choices_version_question_idx
    on public.quiz_choices (quiz_version_id, quiz_question_id);

create table public.quiz_answer_keys (
    quiz_question_id uuid primary key,
    quiz_version_id uuid not null,
    correct_quiz_choice_id uuid not null,

    constraint quiz_answer_keys_question_fk
        foreign key (quiz_version_id, quiz_question_id)
        references public.quiz_questions (quiz_version_id, quiz_question_id)
        on update restrict
        on delete restrict,
    constraint quiz_answer_keys_choice_fk
        foreign key (
            quiz_version_id,
            quiz_question_id,
            correct_quiz_choice_id
        )
        references public.quiz_choices (
            quiz_version_id,
            quiz_question_id,
            quiz_choice_id
        )
        on update restrict
        on delete restrict
);

create index quiz_answer_keys_choice_fk_idx
    on public.quiz_answer_keys (
        quiz_version_id,
        quiz_question_id,
        correct_quiz_choice_id
    );

create table public.quiz_attempts (
    quiz_attempt_id uuid primary key default gen_random_uuid(),
    account_subject_id uuid not null,
    quiz_id uuid not null,
    quiz_version_id uuid not null,
    attempt_number smallint not null,
    idempotency_key text not null,
    attempt_state text not null default 'active',
    started_at timestamptz not null default now(),
    time_limit_seconds integer,
    expires_at timestamptz,
    resume_until timestamptz,
    submitted_at timestamptz,
    expired_at timestamptz,
    created_at timestamptz not null default now(),

    constraint quiz_attempts_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint quiz_attempts_quiz_version_fk
        foreign key (quiz_id, quiz_version_id)
        references public.quiz_versions (quiz_id, quiz_version_id)
        on update restrict
        on delete restrict,
    constraint quiz_attempts_identity_version_unique
        unique (quiz_attempt_id, quiz_version_id),
    constraint quiz_attempts_number_valid
        check (attempt_number > 0),
    constraint quiz_attempts_idempotency_unique
        unique (account_subject_id, quiz_id, idempotency_key),
    constraint quiz_attempts_number_unique
        unique (account_subject_id, quiz_id, attempt_number),
    constraint quiz_attempts_idempotency_nonempty
        check (char_length(btrim(idempotency_key)) between 1 and 200),
    constraint quiz_attempts_state_valid
        check (attempt_state in ('active', 'submitted', 'expired')),
    constraint quiz_attempts_time_limit_positive
        check (time_limit_seconds is null or time_limit_seconds > 0),
    constraint quiz_attempts_submitted_timestamp
        check (attempt_state <> 'submitted' or submitted_at is not null),
    constraint quiz_attempts_expired_timestamp
        check (attempt_state <> 'expired' or expired_at is not null)
);

create index quiz_attempts_account_quiz_state_idx
    on public.quiz_attempts (account_subject_id, quiz_id, attempt_state);

create index quiz_attempts_quiz_version_idx
    on public.quiz_attempts (quiz_id, quiz_version_id);

create table public.quiz_attempt_answers (
    quiz_attempt_answer_id uuid primary key default gen_random_uuid(),
    quiz_attempt_id uuid not null,
    quiz_version_id uuid not null,
    quiz_question_id uuid not null,
    quiz_choice_id uuid not null,
    saved_at timestamptz not null default now(),

    constraint quiz_attempt_answers_attempt_fk
        foreign key (quiz_attempt_id, quiz_version_id)
        references public.quiz_attempts (quiz_attempt_id, quiz_version_id)
        on update restrict
        on delete restrict,
    constraint quiz_attempt_answers_question_fk
        foreign key (quiz_version_id, quiz_question_id)
        references public.quiz_questions (quiz_version_id, quiz_question_id)
        on update restrict
        on delete restrict,
    constraint quiz_attempt_answers_choice_fk
        foreign key (quiz_version_id, quiz_question_id, quiz_choice_id)
        references public.quiz_choices (
            quiz_version_id,
            quiz_question_id,
            quiz_choice_id
        )
        on update restrict
        on delete restrict,
    constraint quiz_attempt_answers_one_per_question
        unique (quiz_attempt_id, quiz_question_id)
);

create index quiz_attempt_answers_attempt_version_idx
    on public.quiz_attempt_answers (quiz_attempt_id, quiz_version_id);

create index quiz_attempt_answers_version_question_idx
    on public.quiz_attempt_answers (quiz_version_id, quiz_question_id);

create index quiz_attempt_answers_version_question_choice_idx
    on public.quiz_attempt_answers (
        quiz_version_id,
        quiz_question_id,
        quiz_choice_id
    );

create table public.quiz_results (
    quiz_result_id uuid primary key default gen_random_uuid(),
    quiz_attempt_id uuid not null,
    quiz_version_id uuid not null,
    score numeric(8, 2) not null,
    maximum_score numeric(8, 2) not null,
    result_snapshot jsonb not null,
    finalized_at timestamptz not null default now(),

    constraint quiz_results_attempt_unique
        unique (quiz_attempt_id),
    constraint quiz_results_attempt_fk
        foreign key (quiz_attempt_id, quiz_version_id)
        references public.quiz_attempts (quiz_attempt_id, quiz_version_id)
        on update restrict
        on delete restrict,
    constraint quiz_results_score_range
        check (
            score >= 0
            and maximum_score > 0
            and score <= maximum_score
        ),
    constraint quiz_results_snapshot_object
        check (jsonb_typeof(result_snapshot) = 'object')
);

create index quiz_results_attempt_version_idx
    on public.quiz_results (quiz_attempt_id, quiz_version_id);

create index quiz_results_version_idx
    on public.quiz_results (quiz_version_id, finalized_at desc);

create table public.quiz_result_corrections (
    quiz_result_correction_id uuid primary key default gen_random_uuid(),
    quiz_result_id uuid not null,
    requested_by_account_subject_id uuid not null,
    request_id text not null,
    correction_payload jsonb not null,
    reason text not null,
    created_at timestamptz not null default now(),

    constraint quiz_result_corrections_result_fk
        foreign key (quiz_result_id)
        references public.quiz_results (quiz_result_id)
        on update restrict
        on delete restrict,
    constraint quiz_result_corrections_actor_fk
        foreign key (requested_by_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint quiz_result_corrections_request_unique
        unique (requested_by_account_subject_id, request_id),
    constraint quiz_result_corrections_payload_object
        check (jsonb_typeof(correction_payload) = 'object')
);

create index quiz_result_corrections_result_time_idx
    on public.quiz_result_corrections (quiz_result_id, created_at);

create index quiz_result_corrections_actor_time_idx
    on public.quiz_result_corrections (
        requested_by_account_subject_id,
        created_at
    );

create or replace function public.learnit_reject_quiz_history_mutation()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
begin
    raise exception 'Quiz content and historical results are append-only'
        using errcode = '55000';
end;
$$;

create or replace function public.learnit_guard_quiz_answer()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
declare
    v_attempt_state text;
begin
    if tg_op = 'DELETE' then
        raise exception 'Saved quiz answers cannot be deleted'
            using errcode = '55000';
    end if;

    select a.attempt_state
    into v_attempt_state
    from public.quiz_attempts as a
    where a.quiz_attempt_id = new.quiz_attempt_id
    for update;

    if v_attempt_state is distinct from 'active' then
        raise exception 'Answers can only be saved to an active attempt'
            using errcode = '55000';
    end if;

    if tg_op = 'UPDATE'
       and (
           old.quiz_attempt_id <> new.quiz_attempt_id
           or old.quiz_version_id <> new.quiz_version_id
           or old.quiz_question_id <> new.quiz_question_id
       ) then
        raise exception 'Answer identity cannot be changed'
            using errcode = '55000';
    end if;

    return new;
end;
$$;

create or replace function public.learnit_guard_quiz_result()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
declare
    v_attempt_state text;
begin
    select a.attempt_state
    into v_attempt_state
    from public.quiz_attempts as a
    where a.quiz_attempt_id = new.quiz_attempt_id
    for update;

    if v_attempt_state not in ('submitted', 'expired') then
        raise exception 'A result requires a terminal quiz attempt'
            using errcode = '55000';
    end if;

    return new;
end;
$$;

create trigger quiz_questions_append_only
before update or delete on public.quiz_questions
for each row
execute function public.learnit_reject_quiz_history_mutation();

create trigger quiz_versions_append_only
before update or delete on public.quiz_versions
for each row
execute function public.learnit_reject_quiz_history_mutation();

create trigger quiz_choices_append_only
before update or delete on public.quiz_choices
for each row
execute function public.learnit_reject_quiz_history_mutation();

create trigger quiz_answer_keys_append_only
before update or delete on public.quiz_answer_keys
for each row
execute function public.learnit_reject_quiz_history_mutation();

create trigger quiz_attempt_answers_guard
before insert or update or delete on public.quiz_attempt_answers
for each row
execute function public.learnit_guard_quiz_answer();

create trigger quiz_results_append_only
before update or delete on public.quiz_results
for each row
execute function public.learnit_reject_quiz_history_mutation();

create trigger quiz_results_terminal_attempt
before insert on public.quiz_results
for each row
execute function public.learnit_guard_quiz_result();

create trigger quiz_result_corrections_append_only
before update or delete on public.quiz_result_corrections
for each row
execute function public.learnit_reject_quiz_history_mutation();

create trigger quiz_version_events_append_only
before update or delete on public.quiz_version_events
for each row
execute function public.learnit_reject_quiz_history_mutation();

alter table public.quizzes enable row level security;
alter table public.quiz_versions enable row level security;
alter table public.quiz_version_events enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_choices enable row level security;
alter table public.quiz_answer_keys enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.quiz_attempt_answers enable row level security;
alter table public.quiz_results enable row level security;
alter table public.quiz_result_corrections enable row level security;

create policy quizzes_public_catalog_read
on public.quizzes
for select to anon, authenticated
using (publication_state = 'published');

create policy quiz_attempts_select_own
on public.quiz_attempts
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

create policy quiz_attempt_answers_select_own
on public.quiz_attempt_answers
for select to authenticated
using (
    exists (
        select 1
        from public.quiz_attempts a
        where a.quiz_attempt_id = quiz_attempt_answers.quiz_attempt_id
          and a.account_subject_id =
              (select public.current_account_subject_id())
    )
);

create policy quiz_results_select_own
on public.quiz_results
for select to authenticated
using (
    exists (
        select 1
        from public.quiz_attempts a
        where a.quiz_attempt_id = quiz_results.quiz_attempt_id
          and a.account_subject_id =
              (select public.current_account_subject_id())
    )
);

create policy quiz_result_corrections_select_own
on public.quiz_result_corrections
for select to authenticated
using (
    exists (
        select 1
        from public.quiz_results r
        join public.quiz_attempts a
          on a.quiz_attempt_id = r.quiz_attempt_id
        where r.quiz_result_id = quiz_result_corrections.quiz_result_id
          and a.account_subject_id =
              (select public.current_account_subject_id())
    )
);

revoke all on table
    public.quizzes,
    public.quiz_versions,
    public.quiz_version_events,
    public.quiz_questions,
    public.quiz_choices,
    public.quiz_answer_keys,
    public.quiz_attempts,
    public.quiz_attempt_answers,
    public.quiz_results,
    public.quiz_result_corrections
from public, anon, authenticated, service_role;

grant select on table public.quizzes to anon, authenticated;
grant select on table
    public.quiz_attempts,
    public.quiz_attempt_answers,
    public.quiz_results,
    public.quiz_result_corrections
to authenticated;

grant select, insert, update on table public.quizzes to service_role;
grant select, insert on table
    public.quiz_versions
to service_role;
grant select, insert on table
    public.quiz_version_events,
    public.quiz_questions,
    public.quiz_choices,
    public.quiz_answer_keys,
    public.quiz_results,
    public.quiz_result_corrections
to service_role;
grant select, insert, update on table
    public.quiz_attempts,
    public.quiz_attempt_answers
to service_role;

revoke all on function public.learnit_reject_quiz_history_mutation()
    from public, anon, authenticated, service_role;
revoke all on function public.learnit_guard_quiz_answer()
    from public, anon, authenticated, service_role;
revoke all on function public.learnit_guard_quiz_result()
    from public, anon, authenticated, service_role;

commit;
