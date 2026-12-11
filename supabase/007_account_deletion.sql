begin;

-- Idempotent deletion requests and a durable stage ledger.
-- The actual anonymization/retention workflow remains pending D13.

create table public.account_deletion_requests (
    deletion_request_id uuid primary key default gen_random_uuid(),
    account_subject_id uuid not null,
    idempotency_key text not null,
    request_state text not null default 'requested',
    requested_at timestamptz not null default now(),
    processing_started_at timestamptz,
    completed_at timestamptz,
    rejected_at timestamptz,
    rejection_code text,
    last_failure_code text,

    constraint account_deletion_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint account_deletion_account_key_unique
        unique (account_subject_id, idempotency_key),
    constraint account_deletion_key_nonempty
        check (char_length(btrim(idempotency_key)) between 1 and 200),
    constraint account_deletion_state_valid
        check (request_state in (
            'requested',
            'processing',
            'retryable_failure',
            'completed',
            'rejected'
        )),
    constraint account_deletion_completion_time
        check (request_state <> 'completed' or completed_at is not null),
    constraint account_deletion_rejection_time
        check (
            request_state <> 'rejected'
            or (rejected_at is not null and rejection_code is not null)
        )
);

create unique index account_deletion_one_open_request_per_account
    on public.account_deletion_requests (account_subject_id)
    where request_state in ('requested', 'processing', 'retryable_failure');

create index account_deletion_state_time_idx
    on public.account_deletion_requests (request_state, requested_at);

create table public.account_deletion_stages (
    deletion_stage_id uuid primary key default gen_random_uuid(),
    deletion_request_id uuid not null,
    stage_code text not null,
    stage_state text not null default 'pending',
    worker_id text,
    lease_expires_at timestamptz,
    attempt_count integer not null default 0,
    started_at timestamptz,
    completed_at timestamptz,
    failure_code text,
    updated_at timestamptz not null default now(),

    constraint account_deletion_stages_request_fk
        foreign key (deletion_request_id)
        references public.account_deletion_requests (deletion_request_id)
        on update restrict
        on delete restrict,
    constraint account_deletion_stage_unique
        unique (deletion_request_id, stage_code),
    constraint account_deletion_stage_state_valid
        check (stage_state in (
            'pending',
            'in_progress',
            'retryable_failure',
            'failed_permanent',
            'completed'
        )),
    constraint account_deletion_stage_attempts_nonnegative
        check (attempt_count >= 0),
    constraint account_deletion_stage_lease_consistency
        check (
            (
                stage_state = 'in_progress'
                and worker_id is not null
                and lease_expires_at is not null
            )
            or
            (
                stage_state <> 'in_progress'
                and lease_expires_at is null
            )
        ),
    constraint account_deletion_stage_completion_time
        check (stage_state <> 'completed' or completed_at is not null)
);

create index account_deletion_stages_request_state_idx
    on public.account_deletion_stages (deletion_request_id, stage_state);

create index account_deletion_stages_lease_idx
    on public.account_deletion_stages (lease_expires_at)
    where stage_state = 'in_progress';

create trigger account_deletion_stages_touch_updated_at
before update on public.account_deletion_stages
for each row
execute function public.learnit_touch_updated_at();

alter table public.account_deletion_requests enable row level security;
alter table public.account_deletion_stages enable row level security;

create policy account_deletion_requests_select_own
on public.account_deletion_requests
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

revoke all on table
    public.account_deletion_requests,
    public.account_deletion_stages
from public, anon, authenticated, service_role;

grant select on table public.account_deletion_requests
    to authenticated;

grant select, insert, update on table
    public.account_deletion_requests,
    public.account_deletion_stages
to service_role;

commit;
