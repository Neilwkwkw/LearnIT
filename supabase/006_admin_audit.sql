begin;

-- Administrative activity and sensitive-read audit records.
-- D11 governs privileged actors; D17 governs sensitive-read scope and failure
-- behavior. No client read or write access is granted here.

create table public.admin_activity_events (
    admin_activity_event_id uuid primary key default gen_random_uuid(),
    actor_account_subject_id uuid not null,
    event_category text not null,
    action text not null,
    target_type text not null,
    target_id text,
    target_label text not null,
    details text not null default '',
    occurred_at timestamptz not null default now(),

    constraint admin_activity_actor_fk
        foreign key (actor_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint admin_activity_category_valid
        check (event_category in (
            'course',
            'lesson',
            'exercise',
            'quiz',
            'student',
            'access'
        )),
    constraint admin_activity_action_nonempty
        check (char_length(btrim(action)) > 0),
    constraint admin_activity_target_label_nonempty
        check (char_length(btrim(target_label)) > 0)
);

create index admin_activity_time_idx
    on public.admin_activity_events (occurred_at desc);

create index admin_activity_actor_time_idx
    on public.admin_activity_events (
        actor_account_subject_id,
        occurred_at desc
    );

create index admin_activity_category_time_idx
    on public.admin_activity_events (event_category, occurred_at desc);

create trigger admin_activity_append_only
before update or delete on public.admin_activity_events
for each row
execute function public.learnit_reject_history_mutation();

create table public.sensitive_admin_read_audits (
    sensitive_admin_read_audit_id uuid primary key default gen_random_uuid(),
    actor_account_subject_id uuid not null,
    resource_type text not null,
    resource_id text,
    read_action text not null,
    read_result text not null,
    correlation_id text,
    occurred_at timestamptz not null default now(),

    constraint sensitive_admin_read_actor_fk
        foreign key (actor_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint sensitive_admin_read_result_valid
        check (read_result in ('allowed', 'denied', 'failed'))
);

create index sensitive_admin_read_actor_time_idx
    on public.sensitive_admin_read_audits (
        actor_account_subject_id,
        occurred_at desc
    );

create index sensitive_admin_read_resource_time_idx
    on public.sensitive_admin_read_audits (
        resource_type,
        resource_id,
        occurred_at desc
    );

create trigger sensitive_admin_reads_append_only
before update or delete on public.sensitive_admin_read_audits
for each row
execute function public.learnit_reject_history_mutation();

alter table public.admin_activity_events enable row level security;
alter table public.sensitive_admin_read_audits enable row level security;

revoke all on table
    public.admin_activity_events,
    public.sensitive_admin_read_audits
from public, anon, authenticated, service_role;

grant select, insert on table
    public.admin_activity_events,
    public.sensitive_admin_read_audits
to service_role;

commit;
