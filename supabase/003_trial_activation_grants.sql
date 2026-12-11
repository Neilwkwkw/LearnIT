begin;

-- Durable trial, activation, redemption, grant, and revocation records.
-- Scheduling and revocation workflows remain blocked by D1-D5.

create table public.account_trials (
    trial_id uuid primary key default gen_random_uuid(),
    account_subject_id uuid not null,
    activation_redemption_id uuid,
    redemption_access_type text not null default 'trial',
    started_at timestamptz not null,
    expires_at timestamptz not null,
    created_at timestamptz not null default now(),

    constraint account_trials_account_fk
        foreign key (account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint account_trials_source_type_valid
        check (redemption_access_type = 'trial'),
    constraint account_trials_exact_duration
        check (expires_at - started_at = interval '168 hours')
);

create index account_trials_account_started_idx
    on public.account_trials (account_subject_id, started_at desc);

create index account_trials_expiration_idx
    on public.account_trials (expires_at);

create table public.activation_keys (
    activation_key_id uuid primary key default gen_random_uuid(),
    key_hmac_digest bytea not null,
    access_type text not null,
    key_state text not null default 'issued',
    issued_by_account_subject_id uuid not null,
    issued_at timestamptz not null default now(),
    issued_price_php numeric(8, 2),
    redeem_by timestamptz,

    constraint activation_keys_digest_unique
        unique (key_hmac_digest),
    constraint activation_keys_identity_type_unique
        unique (activation_key_id, access_type),
    constraint activation_keys_issuer_fk
        foreign key (issued_by_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint activation_keys_state_valid
        check (key_state in (
            'issued',
            'redeemed',
            'revoked',
            'expired',
            'cancelled'
        )),
    constraint activation_keys_price_fixed
        check (
            (access_type = 'trial' and issued_price_php is null)
            or
            (
                access_type = 'paid'
                and issued_price_php is not null
                and issued_price_php = 50.00
            )
        ),
    constraint activation_keys_type_valid
        check (access_type in ('trial', 'paid'))
);

create index activation_keys_issuer_idx
    on public.activation_keys (issued_by_account_subject_id, issued_at);

comment on column public.activation_keys.key_hmac_digest is
'HMAC digest only. Plaintext activation keys must never be stored in this database.';

comment on column public.activation_keys.redeem_by is
'NULL means no redemption deadline, as currently approved.';

create table public.activation_redemptions (
    activation_redemption_id uuid primary key default gen_random_uuid(),
    activation_key_id uuid not null,
    access_type text not null,
    redeemed_by_account_subject_id uuid not null,
    request_id text not null,
    redeemed_at timestamptz not null default now(),

    constraint activation_redemptions_key_unique
        unique (activation_key_id),
    constraint activation_redemptions_account_request_unique
        unique (redeemed_by_account_subject_id, request_id),
    constraint activation_redemptions_key_fk
        foreign key (activation_key_id)
        references public.activation_keys (activation_key_id)
        on update restrict
        on delete restrict,
    constraint activation_redemptions_key_type_fk
        foreign key (activation_key_id, access_type)
        references public.activation_keys (activation_key_id, access_type)
        on update restrict
        on delete restrict,
    constraint activation_redemptions_identity_type_unique
        unique (activation_redemption_id, access_type),
    constraint activation_redemptions_account_identity_type_unique
        unique (
            redeemed_by_account_subject_id,
            activation_redemption_id,
            access_type
        ),
    constraint activation_redemptions_account_fk
        foreign key (redeemed_by_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict,
    constraint activation_redemptions_request_id_nonempty
        check (char_length(btrim(request_id)) between 1 and 200)
);

alter table public.account_trials
    add constraint account_trials_redemption_source_fk
    foreign key (
        account_subject_id,
        activation_redemption_id,
        redemption_access_type
    )
    references public.activation_redemptions (
        redeemed_by_account_subject_id,
        activation_redemption_id,
        access_type
    )
    on update restrict
    on delete restrict;

create unique index account_trials_redemption_source_unique
    on public.account_trials (
        account_subject_id,
        activation_redemption_id,
        redemption_access_type
    )
    where activation_redemption_id is not null;

create index activation_redemptions_account_time_idx
    on public.activation_redemptions (
        redeemed_by_account_subject_id,
        redeemed_at desc
    );

create table public.paid_access_grants (
    paid_access_grant_id uuid primary key default gen_random_uuid(),
    account_subject_id uuid not null,
    activation_redemption_id uuid not null,
    redemption_access_type text not null default 'paid',
    starts_at timestamptz not null,
    ends_at timestamptz not null,
    created_at timestamptz not null default now(),

    constraint paid_access_grants_redemption_unique
        unique (activation_redemption_id, redemption_access_type),
    constraint paid_access_grants_redemption_fk
        foreign key (
            account_subject_id,
            activation_redemption_id,
            redemption_access_type
        )
        references public.activation_redemptions (
            redeemed_by_account_subject_id,
            activation_redemption_id,
            access_type
        )
        on update restrict
        on delete restrict,
    constraint paid_access_grants_redemption_type_valid
        check (redemption_access_type = 'paid'),
    constraint paid_access_grants_exact_duration
        check (ends_at - starts_at = interval '720 hours')
);

create index paid_access_grants_account_interval_idx
    on public.paid_access_grants (account_subject_id, starts_at, ends_at);

create table public.activation_key_revocations (
    activation_key_revocation_id uuid primary key default gen_random_uuid(),
    activation_key_id uuid not null,
    revoked_by_account_subject_id uuid not null,
    revoked_at timestamptz not null default now(),
    reason_code text,

    constraint activation_key_revocations_key_unique
        unique (activation_key_id),
    constraint activation_key_revocations_key_fk
        foreign key (activation_key_id)
        references public.activation_keys (activation_key_id)
        on update restrict
        on delete restrict,
    constraint activation_key_revocations_actor_fk
        foreign key (revoked_by_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict
);

create index activation_key_revocations_actor_time_idx
    on public.activation_key_revocations (
        revoked_by_account_subject_id,
        revoked_at desc
    );

create table public.paid_access_grant_revocations (
    paid_access_grant_revocation_id uuid primary key default gen_random_uuid(),
    paid_access_grant_id uuid not null,
    revoked_by_account_subject_id uuid not null,
    revoked_at timestamptz not null default now(),
    reason_code text,

    constraint paid_access_grant_revocations_grant_unique
        unique (paid_access_grant_id),
    constraint paid_access_grant_revocations_grant_fk
        foreign key (paid_access_grant_id)
        references public.paid_access_grants (paid_access_grant_id)
        on update restrict
        on delete restrict,
    constraint paid_access_grant_revocations_actor_fk
        foreign key (revoked_by_account_subject_id)
        references public.accounts (account_subject_id)
        on update restrict
        on delete restrict
);

create index paid_access_grant_revocations_actor_time_idx
    on public.paid_access_grant_revocations (
        revoked_by_account_subject_id,
        revoked_at desc
    );

alter table public.account_trials enable row level security;
alter table public.activation_keys enable row level security;
alter table public.activation_redemptions enable row level security;
alter table public.paid_access_grants enable row level security;
alter table public.activation_key_revocations enable row level security;
alter table public.paid_access_grant_revocations enable row level security;

create policy account_trials_select_own
on public.account_trials
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

create policy activation_redemptions_select_own
on public.activation_redemptions
for select to authenticated
using (
    redeemed_by_account_subject_id =
        (select public.current_account_subject_id())
);

create policy paid_access_grants_select_own
on public.paid_access_grants
for select to authenticated
using (account_subject_id = (select public.current_account_subject_id()));

revoke all on table
    public.account_trials,
    public.activation_keys,
    public.activation_redemptions,
    public.paid_access_grants,
    public.activation_key_revocations,
    public.paid_access_grant_revocations
from public, anon, authenticated, service_role;

grant select on table
    public.account_trials,
    public.activation_redemptions,
    public.paid_access_grants
to authenticated;

grant select, insert on table
    public.account_trials,
    public.activation_redemptions,
    public.paid_access_grants,
    public.activation_key_revocations,
    public.paid_access_grant_revocations
to service_role;

grant select, insert, update on table public.activation_keys
    to service_role;

commit;
