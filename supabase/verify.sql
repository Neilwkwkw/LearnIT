-- Read-only verification report for the LearnIT migrations.
-- Returns one result set. Run after migrations 001-007 have succeeded.

with
expected_tables(table_name) as (
    values
        ('accounts'), ('role_definitions'), ('courses'), ('course_modules'),
        ('lessons'), ('account_profiles'), ('course_enrollments'),
        ('course_progress'), ('lesson_progress'), ('account_trials'),
        ('activation_keys'), ('activation_redemptions'),
        ('paid_access_grants'), ('activation_key_revocations'),
        ('paid_access_grant_revocations'), ('exercises'), ('exercise_versions'),
        ('exercise_grading_snapshots'), ('exercise_submissions'),
        ('exercise_reviews'), ('quizzes'), ('quiz_versions'),
        ('quiz_version_events'), ('quiz_questions'), ('quiz_choices'),
        ('quiz_answer_keys'), ('quiz_attempts'), ('quiz_attempt_answers'),
        ('quiz_results'), ('quiz_result_corrections'), ('admin_activity_events'),
        ('sensitive_admin_read_audits'), ('account_deletion_requests'),
        ('account_deletion_stages')
),
expected_policies(tablename, policyname) as (
    values
        ('accounts', 'accounts_select_own'),
        ('courses', 'courses_public_catalog_read'),
        ('account_profiles', 'account_profiles_select_own'),
        ('course_enrollments', 'course_enrollments_select_own'),
        ('course_progress', 'course_progress_select_own'),
        ('lesson_progress', 'lesson_progress_select_own'),
        ('account_trials', 'account_trials_select_own'),
        ('activation_redemptions', 'activation_redemptions_select_own'),
        ('paid_access_grants', 'paid_access_grants_select_own'),
        ('exercises', 'exercises_public_catalog_read'),
        ('exercise_submissions', 'exercise_submissions_select_own'),
        ('exercise_reviews', 'exercise_reviews_select_own'),
        ('quizzes', 'quizzes_public_catalog_read'),
        ('quiz_attempts', 'quiz_attempts_select_own'),
        ('quiz_attempt_answers', 'quiz_attempt_answers_select_own'),
        ('quiz_results', 'quiz_results_select_own'),
        ('quiz_result_corrections', 'quiz_result_corrections_select_own'),
        ('account_deletion_requests', 'account_deletion_requests_select_own')
),
expected_grants(role_name, table_name, privilege_name) as (
    values
        ('anon', 'courses', 'SELECT'),
        ('anon', 'exercises', 'SELECT'),
        ('anon', 'quizzes', 'SELECT'),
        ('authenticated', 'courses', 'SELECT'),
        ('authenticated', 'account_profiles', 'SELECT'),
        ('authenticated', 'course_enrollments', 'SELECT'),
        ('authenticated', 'course_progress', 'SELECT'),
        ('authenticated', 'lesson_progress', 'SELECT'),
        ('authenticated', 'account_trials', 'SELECT'),
        ('authenticated', 'activation_redemptions', 'SELECT'),
        ('authenticated', 'paid_access_grants', 'SELECT'),
        ('authenticated', 'exercises', 'SELECT'),
        ('authenticated', 'exercise_submissions', 'SELECT'),
        ('authenticated', 'exercise_reviews', 'SELECT'),
        ('authenticated', 'quizzes', 'SELECT'),
        ('authenticated', 'quiz_attempts', 'SELECT'),
        ('authenticated', 'quiz_attempt_answers', 'SELECT'),
        ('authenticated', 'quiz_results', 'SELECT'),
        ('authenticated', 'quiz_result_corrections', 'SELECT'),
        ('authenticated', 'account_deletion_requests', 'SELECT'),
        ('service_role', 'accounts', 'SELECT'),
        ('service_role', 'accounts', 'INSERT'),
        ('service_role', 'accounts', 'UPDATE'),
        ('service_role', 'role_definitions', 'SELECT'),
        ('service_role', 'courses', 'SELECT'),
        ('service_role', 'courses', 'INSERT'),
        ('service_role', 'courses', 'UPDATE'),
        ('service_role', 'course_modules', 'SELECT'),
        ('service_role', 'course_modules', 'INSERT'),
        ('service_role', 'course_modules', 'UPDATE'),
        ('service_role', 'lessons', 'SELECT'),
        ('service_role', 'lessons', 'INSERT'),
        ('service_role', 'lessons', 'UPDATE'),
        ('service_role', 'account_profiles', 'SELECT'),
        ('service_role', 'account_profiles', 'INSERT'),
        ('service_role', 'account_profiles', 'UPDATE'),
        ('service_role', 'course_enrollments', 'SELECT'),
        ('service_role', 'course_enrollments', 'INSERT'),
        ('service_role', 'course_enrollments', 'UPDATE'),
        ('service_role', 'course_progress', 'SELECT'),
        ('service_role', 'course_progress', 'INSERT'),
        ('service_role', 'course_progress', 'UPDATE'),
        ('service_role', 'lesson_progress', 'SELECT'),
        ('service_role', 'lesson_progress', 'INSERT'),
        ('service_role', 'lesson_progress', 'UPDATE'),
        ('service_role', 'account_trials', 'SELECT'),
        ('service_role', 'account_trials', 'INSERT'),
        ('service_role', 'activation_keys', 'SELECT'),
        ('service_role', 'activation_keys', 'INSERT'),
        ('service_role', 'activation_keys', 'UPDATE'),
        ('service_role', 'activation_redemptions', 'SELECT'),
        ('service_role', 'activation_redemptions', 'INSERT'),
        ('service_role', 'paid_access_grants', 'SELECT'),
        ('service_role', 'paid_access_grants', 'INSERT'),
        ('service_role', 'activation_key_revocations', 'SELECT'),
        ('service_role', 'activation_key_revocations', 'INSERT'),
        ('service_role', 'paid_access_grant_revocations', 'SELECT'),
        ('service_role', 'paid_access_grant_revocations', 'INSERT'),
        ('service_role', 'exercises', 'SELECT'),
        ('service_role', 'exercises', 'INSERT'),
        ('service_role', 'exercises', 'UPDATE'),
        ('service_role', 'exercise_versions', 'SELECT'),
        ('service_role', 'exercise_versions', 'INSERT'),
        ('service_role', 'exercise_grading_snapshots', 'SELECT'),
        ('service_role', 'exercise_grading_snapshots', 'INSERT'),
        ('service_role', 'exercise_submissions', 'SELECT'),
        ('service_role', 'exercise_submissions', 'INSERT'),
        ('service_role', 'exercise_reviews', 'SELECT'),
        ('service_role', 'exercise_reviews', 'INSERT'),
        ('service_role', 'quizzes', 'SELECT'),
        ('service_role', 'quizzes', 'INSERT'),
        ('service_role', 'quizzes', 'UPDATE'),
        ('service_role', 'quiz_versions', 'SELECT'),
        ('service_role', 'quiz_versions', 'INSERT'),
        ('service_role', 'quiz_version_events', 'SELECT'),
        ('service_role', 'quiz_version_events', 'INSERT'),
        ('service_role', 'quiz_questions', 'SELECT'),
        ('service_role', 'quiz_questions', 'INSERT'),
        ('service_role', 'quiz_choices', 'SELECT'),
        ('service_role', 'quiz_choices', 'INSERT'),
        ('service_role', 'quiz_answer_keys', 'SELECT'),
        ('service_role', 'quiz_answer_keys', 'INSERT'),
        ('service_role', 'quiz_attempts', 'SELECT'),
        ('service_role', 'quiz_attempts', 'INSERT'),
        ('service_role', 'quiz_attempts', 'UPDATE'),
        ('service_role', 'quiz_attempt_answers', 'SELECT'),
        ('service_role', 'quiz_attempt_answers', 'INSERT'),
        ('service_role', 'quiz_attempt_answers', 'UPDATE'),
        ('service_role', 'quiz_results', 'SELECT'),
        ('service_role', 'quiz_results', 'INSERT'),
        ('service_role', 'quiz_result_corrections', 'SELECT'),
        ('service_role', 'quiz_result_corrections', 'INSERT'),
        ('service_role', 'admin_activity_events', 'SELECT'),
        ('service_role', 'admin_activity_events', 'INSERT'),
        ('service_role', 'sensitive_admin_read_audits', 'SELECT'),
        ('service_role', 'sensitive_admin_read_audits', 'INSERT'),
        ('service_role', 'account_deletion_requests', 'SELECT'),
        ('service_role', 'account_deletion_requests', 'INSERT'),
        ('service_role', 'account_deletion_requests', 'UPDATE'),
        ('service_role', 'account_deletion_stages', 'SELECT'),
        ('service_role', 'account_deletion_stages', 'INSERT'),
        ('service_role', 'account_deletion_stages', 'UPDATE')
),
expected_functions(function_name, arg_signature) as (
    values
        ('current_account_subject_id', ''),
        ('learnit_touch_updated_at', ''),
        ('learnit_sections_are_valid', 'jsonb'),
        ('learnit_prepare_lesson', ''),
        ('learnit_reject_history_mutation', ''),
        ('learnit_string_array_is_valid', 'jsonb'),
        ('learnit_validate_exercise_version', ''),
        ('learnit_reject_quiz_history_mutation', ''),
        ('learnit_guard_quiz_answer', ''),
        ('learnit_guard_quiz_result', '')
),
expected_trigger_names(trigger_name) as (
    values
        ('accounts_touch_updated_at'),
        ('courses_touch_updated_at'),
        ('course_modules_touch_updated_at'),
        ('lessons_prepare_row'),
        ('account_profiles_touch_updated_at'),
        ('course_enrollments_touch_updated_at'),
        ('course_progress_touch_updated_at'),
        ('lesson_progress_touch_updated_at'),
        ('exercises_touch_updated_at'),
        ('exercise_versions_validate'),
        ('exercise_versions_append_only'),
        ('exercise_grading_snapshots_append_only'),
        ('exercise_submissions_append_only'),
        ('exercise_reviews_append_only'),
        ('quizzes_touch_updated_at'),
        ('quiz_questions_append_only'),
        ('quiz_versions_append_only'),
        ('quiz_choices_append_only'),
        ('quiz_answer_keys_append_only'),
        ('quiz_attempt_answers_guard'),
        ('quiz_results_append_only'),
        ('quiz_results_terminal_attempt'),
        ('quiz_result_corrections_append_only'),
        ('quiz_version_events_append_only'),
        ('admin_activity_append_only'),
        ('sensitive_admin_reads_append_only'),
        ('account_deletion_stages_touch_updated_at')
),
expected_roles(role_code, role_label, description) as (
    values
        (
            'owner',
            'Owner',
            'Privileged administrative role; assignment is pending D11 and D12.'
        ),
        (
            'admin',
            'Admin',
            'Privileged administrative role; assignment is pending D11.'
        ),
        (
            'student',
            'Student',
            'Learning role; combination with administrative roles is pending D18.'
        )
),
actual_tables as (
    select e.table_name, c.oid, c.relrowsecurity, c.relforcerowsecurity
    from expected_tables e
    left join pg_class c
      on c.relnamespace = 'public'::regnamespace
     and c.relname = e.table_name
     and c.relkind = 'r'
),
actual_policies as (
    select p.tablename, p.policyname, p.roles, p.cmd, p.qual, p.with_check
    from pg_policies p
    where p.schemaname = 'public'
      and p.tablename in (select table_name from expected_tables)
),
actual_functions as (
    select
        p.oid,
        p.proname,
        pg_get_function_identity_arguments(p.oid) as arg_signature
    from pg_proc p
    where p.pronamespace = 'public'::regnamespace
),
actual_triggers as (
    select
        t.tgname,
        format('%I.%I', n.nspname, c.relname) as table_name,
        t.tgfoid::regprocedure::text as trigger_function
    from pg_trigger t
    join pg_class c on c.oid = t.tgrelid
    join pg_namespace n on n.oid = c.relnamespace
    where not t.tgisinternal
      and n.nspname = 'public'
      and c.relname in (select table_name from expected_tables)
),
section_cases(check_name, input_sections, expected_valid) as (
    values
        ('empty sections accepted', '[]'::jsonb, true),
        (
            'valid text section accepted',
            '[{"type":"text","id":"intro","content":"Hello"}]'::jsonb,
            true
        ),
        (
            'valid code section accepted',
            '[{"type":"code","id":"code","language":"js","code":"x","explanation":"e"}]'::jsonb,
            true
        ),
        (
            'valid example section accepted',
            '[{"type":"example","id":"example","title":"Example","content":"Try it"}]'::jsonb,
            true
        ),
        ('unknown section type rejected', '[{"type":"unknown","id":"x"}]'::jsonb, false),
        (
            'extra section property rejected',
            '[{"type":"tip","id":"x","content":"Hi","extra":true}]'::jsonb,
            false
        ),
        (
            'duplicate section IDs rejected',
            '[{"type":"tip","id":"same","content":"A"},{"type":"note","id":"same","content":"B"}]'::jsonb,
            false
        )
),
report as (
    select
        'table/RLS: ' || t.table_name as check_name,
        case
            when t.oid is null or not t.relrowsecurity then 'FAIL'
            else 'PASS'
        end as status,
        case
            when t.oid is null then 'table missing'
            else 'exists=true; rls=' || t.relrowsecurity::text
                || '; force_rls=' || t.relforcerowsecurity::text
        end as actual_result,
        'table exists and RLS is enabled; FORCE RLS is not required' as expected_result
    from actual_tables t

    union all

    select
        'policy: ' || p.tablename || '.' || p.policyname,
        case when e.policyname is null then 'FAIL' else 'PASS' end,
        'roles=' || p.roles::text || '; command=' || p.cmd
            || '; using=' || coalesce(p.qual, 'NULL')
            || '; check=' || coalesce(p.with_check, 'NULL'),
        case
            when e.policyname is null then 'no unexpected LearnIT policy'
            else 'expected policy exists; compare its expression to migration'
        end
    from actual_policies p
    left join expected_policies e
      on e.tablename = p.tablename
     and e.policyname = p.policyname

    union all

    select
        'policy missing: ' || e.tablename || '.' || e.policyname,
        'FAIL',
        'policy not found',
        'expected policy exists'
    from expected_policies e
    where not exists (
        select 1
        from actual_policies p
        where p.tablename = e.tablename
          and p.policyname = e.policyname
    )

    union all

    select
        'table privileges: ' || r.role_name || '.' || t.table_name,
        case
            when t.oid is null or actual.privileges <> expected.privileges
                then 'FAIL'
            else 'PASS'
        end,
        'effective table privileges='
            || coalesce(array_to_string(actual.privileges, ', '), '(none)'),
        'expected table privileges='
            || coalesce(array_to_string(expected.privileges, ', '), '(none)')
    from (values ('anon'), ('authenticated'), ('service_role')) as r(role_name)
    cross join expected_tables e
    join actual_tables t on t.table_name = e.table_name
    cross join lateral (
        select case
            when t.oid is null then array[]::text[]
            else array(
                select p.privilege_name
                from unnest(
                    array['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE']::text[]
                ) with ordinality as p(privilege_name, ordinal)
                where has_table_privilege(r.role_name, t.oid, p.privilege_name)
                order by p.privilege_name
            )
        end as privileges
    ) actual
    cross join lateral (
        select array(
            select g.privilege_name
            from expected_grants g
            where g.role_name = r.role_name
              and g.table_name = e.table_name
            order by g.privilege_name
        ) as privileges
    ) expected

    union all

    select
        'account column privilege: ' || r.role_name || '.accounts.' || allowed.column_name,
        case
            when has_column_privilege(
                r.role_name,
                'public.accounts',
                allowed.column_name,
                'SELECT'
            ) = c.expected_select then 'PASS'
            else 'FAIL'
        end,
        'SELECT=' || has_column_privilege(
            r.role_name,
            'public.accounts',
            allowed.column_name,
            'SELECT'
        )::text,
        'SELECT=' || c.expected_select::text
    from (values ('anon'), ('authenticated'), ('service_role')) as r(role_name)
    cross join (
        values
            ('account_subject_id', 'authenticated', true),
            ('display_name', 'authenticated', true),
            ('username', 'authenticated', true),
            ('created_at', 'authenticated', true),
            ('updated_at', 'authenticated', true),
            ('auth_user_id', 'authenticated', false)
    ) as allowed(column_name, role_name, expected_select)
    cross join lateral (
        select case
            when r.role_name = allowed.role_name then allowed.expected_select
            when r.role_name = 'service_role' then true
            else false
        end as expected_select
    ) c

    union all

    select
        'function EXECUTE: ' || f.function_name || '('
            || f.arg_signature || '):' || r.role_name,
        case
            when af.oid is null then 'FAIL'
            when has_function_privilege(r.role_name, af.oid, 'EXECUTE')
                 = (f.function_name = 'current_account_subject_id'
                    and r.role_name in ('authenticated', 'service_role'))
                then 'PASS'
            else 'FAIL'
        end,
        case
            when af.oid is null then 'function missing'
            else 'EXECUTE='
                || has_function_privilege(r.role_name, af.oid, 'EXECUTE')::text
        end,
        'EXECUTE=' || (
            f.function_name = 'current_account_subject_id'
            and r.role_name in ('authenticated', 'service_role')
        )::text
    from expected_functions f
    cross join (values ('anon'), ('authenticated'), ('service_role')) as r(role_name)
    left join actual_functions af
      on af.proname = f.function_name
     and af.arg_signature = f.arg_signature

    union all

    select
        'trigger: ' || e.trigger_name,
        case when a.tgname is null then 'FAIL' else 'PASS' end,
        coalesce(
            a.table_name || '; function=' || a.trigger_function,
            'trigger missing'
        ),
        'expected trigger exists'
    from expected_trigger_names e
    left join actual_triggers a on a.tgname = e.trigger_name

    union all

    select
        'unexpected trigger: ' || a.table_name || '.' || a.tgname,
        'FAIL',
        'function=' || a.trigger_function,
        'no unexpected LearnIT trigger'
    from actual_triggers a
    where not exists (
        select 1
        from expected_trigger_names e
        where e.trigger_name = a.tgname
    )

    union all

    select
        'foreign key: ' || conrelid::regclass::text || '.' || conname,
        'PASS',
        pg_get_constraintdef(oid),
        'foreign-key inventory from migrations 001-007'
    from pg_constraint
    where contype = 'f'
      and conrelid in (
          select c.oid
          from pg_class c
          where c.relnamespace = 'public'::regnamespace
            and c.relname in (select table_name from expected_tables)
      )

    union all

    select
        'index: ' || schemaname || '.' || tablename || '.' || indexname,
        'PASS',
        indexdef,
        'index inventory from migrations 001-007'
    from pg_indexes
    where schemaname = 'public'
      and tablename in (select table_name from expected_tables)

    union all

    select
        'constraint: ' || conrelid::regclass::text || '.' || conname,
        'PASS',
        pg_get_constraintdef(oid),
        'primary-key, unique, or check-constraint inventory from migrations 001-007'
    from pg_constraint
    where connamespace = 'public'::regnamespace
      and contype in ('c', 'u', 'p')
      and conrelid in (
          select c.oid
          from pg_class c
          where c.relnamespace = 'public'::regnamespace
            and c.relname in (select table_name from expected_tables)
      )

    union all

    select
        'lesson section validator: ' || s.check_name,
        case
            when public.learnit_sections_are_valid(s.input_sections)
                 = s.expected_valid then 'PASS'
            else 'FAIL'
        end,
        'valid=' || public.learnit_sections_are_valid(s.input_sections)::text,
        'valid=' || s.expected_valid::text
    from section_cases s

    union all

    select
        'role definition: ' || e.role_code,
        case
            when r.role_code is null
              or r.role_label <> e.role_label
              or r.description <> e.description then 'FAIL'
            else 'PASS'
        end,
        coalesce(
            'label=' || r.role_label || '; description=' || r.description,
            'role missing'
        ),
        'label=' || e.role_label || '; description=' || e.description
    from expected_roles e
    left join public.role_definitions r on r.role_code = e.role_code

    union all

    select
        'unexpected role definition: ' || r.role_code,
        'FAIL',
        'label=' || r.role_label || '; description=' || r.description,
        'only owner, admin, and student role definitions'
    from public.role_definitions r
    where not exists (
        select 1 from expected_roles e where e.role_code = r.role_code
    )

    union all

    select
        'deferred structure: public.account_role_memberships',
        case
            when to_regclass('public.account_role_memberships') is null
                then 'EXPECTED_NOT_CREATED'
            else 'FAIL'
        end,
        coalesce(
            to_regclass('public.account_role_memberships')::text,
            'not created'
        ),
        'not created while D11/D18 remain pending'
)
select
    check_name,
    status,
    actual_result,
    expected_result
from report
order by check_name, status, actual_result;
