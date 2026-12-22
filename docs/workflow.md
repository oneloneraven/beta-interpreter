# Workflow

## Issues

- Every change needs a GitHub issue before work starts. Outstanding work,
  open questions and decisions live in the issues, not in a plan file.
- Scope issues from the real code, not from memory. Write acceptance criteria
  that can be checked against the repo. State what's out of scope and why.
- When later work shows an earlier issue was wrong or too narrow, update that
  issue rather than letting it go stale.

## Branches

Name a branch by what the change does for users, with the issue number:
`<prefix>/<issue>-<short-description>`.

| Prefix | For |
|---|---|
| `feature/` | New behaviour or vocabulary, including workbench features |
| `fix/` | Corrections to existing behaviour or readings |
| `chore/` | Tooling, dependencies and repository configuration that never reach users |
| `ci/` | Workflows and automation |
| `spike/` | Investigations; not merged as-is |
| `docs/` | Repo docs that never reach users |

## Pull requests

- One focused PR per coherent piece of work. Group only small, related changes.
  Vocabulary changes go in separate PRs from workbench code.
- Open as a draft with the release label set at creation
  (`gh pr create --draft --label "release: patch"`), then mark it ready. The
  label check skips drafts, as `check-label (draft)`, and only reports the
  required `check-label` once the PR is ready.
- The PR body says what changed, the judgement calls made and why, and how
  it was verified. It is not a restatement of the diff.
- Merges are squash only. The branch is deleted on merge.
- Claude merges a PR once it meets the [definition of done](definition-of-done.md)
  and every required check passes, including PRs that cut a release. It asks
  first only when it needs Raven's input.

## Git

- Never commit to `main`. Check `git branch --show-current` before the
  first commit. If a commit lands on `main` by mistake, branch from it,
  reset `main` to `origin/main`, and push the branch.
- Never force-push without asking first, every time.
- Update a pushed branch by merging `main` into it, not by rebasing. Stacked
  PRs conflict after a squash merge: merge `main` into the next branch.
- Before resuming work on a branch, `git fetch` and check its PR. If the PR
  has merged, start fresh from `main`
  (`git fetch origin main && git checkout -B <branch> origin/main`); carry
  over any real unmerged commits.
- When resolving conflicts, list every conflicted file
  (`git diff --name-only --diff-filter=U`), check none still has conflict
  markers, and stage files by name, never `git add -A`.
- Commits are signed.

## GitHub API

GitHub's secondary rate limit caps content-generating requests at 80 per
minute and 500 per hour.

- Pace mutations (creating issues, PRs, comments, merges) at least a second
  apart and never in parallel.
- Skip existence checks a create can answer by failing safely.
- On a rate-limit error, stop and report. Never retry into it.

## Ways of working

- Propose before building when there's an open design question. A concrete
  fix with a clear direction goes straight ahead.
- Change only what was asked. Flag wider improvements and wait for an answer.
- Verify before claiming something works. For workbench changes, drive them
  in a browser. For platform behaviour, check it empirically rather than
  trusting docs.
- Report failures, skipped steps and anything unverified plainly.

## Dependencies

- Start each piece of work with `pnpm outdated` and the open Dependabot
  alerts. Bring anything behind up to date in its own PR.
- Default to the latest stable version. A release is only usable three days
  after it's published (`minimumReleaseAge`). A breaking bump gets its own
  issue first, never applied blindly or skipped silently.
- Judge a pre-release version by whether the vendor ships it as their
  current release, not by its suffix.
- New dependencies and vendors are screened first
  (ADR-0002 (in the vault)).
