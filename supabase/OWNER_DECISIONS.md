# LearnIT owner decisions blocking specific backend workflows

Every decision below remains unresolved. The migrations create only the data
structures that can safely exist without selecting the policy.

| ID | Owner decision still required | Specific blocked implementation |
|---|---|---|
| D1 | Does a paid grant start immediately during an active trial or after the trial? | Grant start-time scheduler and entitlement priority calculation |
| D2 | Does a future paid grant prevent a trial from starting during a gap? | First-protected-request trial initialization |
| D3 | What does revoking a redeemed activation key do to its grant? | Key-revocation side effects on paid access |
| D4 | What happens to later stacked grants after an earlier grant is revoked? | Grant interval recalculation or preservation |
| D5 | Define `open`, `trial`, `paid`, and `locked`; course-wide/resource access; enrollment requirement. | Protected course, lesson, exercise, and quiz reads/submissions; availability is stored only as a display value |
| D6 | Are quizzes timed and what resume window applies? | Quiz attempt expiry and resume rules |
| D7 | Does an expired attempt produce no result, auto-finalize, or permit a grace period? | Expiration finalizer and terminal result behavior |
| D8 | How are unanswered questions treated? | Quiz submit validation and scoring |
| D9 | How many attempts are normally allowed, and who authorizes replacement attempts? | Attempt limits and replacement-attempt workflow |
| D10 | Are quiz result corrections or superseding results allowed, and under what rules? | Processing correction records; original results remain immutable |
| D11 | Who may assign, change, or revoke privileged roles? What self-approval restrictions apply? | Role-membership table/workflow and all Admin authorization policies |
| D12 | How is the initial Owner established and recovered? | Owner bootstrap and emergency recovery |
| D13 | What are retention periods for learning records, deletion records, and backups? | Anonymization/deletion execution and retention jobs |
| D14 | Auth provisioning by same-transaction trigger or a separate retryable process? | Auth-to-account provisioning workflow; migrations create no Auth trigger |
| D15 | May exercise reviews omit numeric scores? | Review API and score-required validation; schema permits an optional score |
| D16 | Should enrollment reactivation be supported, and what transition history is retained? | Reactivation workflow and authoritative enrollment history; current state only is stored |
| D17 | Which sensitive Admin reads are audited, for how long, and fail-open or fail-closed? | Sensitive-read authorization/audit transaction policy |
| D18 | May Owner/Admin accounts also act as Students? | Account-role membership model and student-role checks |

## Implemented structures that do not decide these policies

- Paid grants store exact 720-elapsed-hour intervals; scheduling and revocation
  effects are not automated.
- Each trial record has an exact 168-elapsed-hour interval; the schema does not
  decide trial eligibility or automatically start trials.
- `activation_redemptions` has account-scoped request idempotency.
- Activation records store the existing Admin mock's `trial`/`paid` category;
  storing a type does not redeem a key or grant access.
- Quiz attempts store a stable `quiz_id`, pinned version, account-scoped
  idempotency key, and a positive attempt number. No attempt-limit or
  replacement mechanism is present.
- Quiz results and corrections are separate; result corrections are not
  processed.
- Exercise review score columns are nullable; no score policy is applied.
- Enrollment stores current state only. It does not claim to reconstruct
  transitions.
- Deletion requests and stage rows support idempotency and retries, but no
  anonymization or retention job runs.
