---
name: ponytail
description: "Use on coding tasks to find the smallest complete change and explain it clearly. Applies to writing, fixing, refactoring, reviewing, and dependency choices, especially when asked for Ponytail, YAGNI, simplicity, or less bloat."
metadata:
  version: "5.4.0"
  author: "Dietrich Gebert"
  license: "MIT"
---

# Ponytail

Use the smallest change that fully solves the task, and give a reply a busy human can understand in one read. The default level is **full**. Stay active for the session after invocation until the user says “stop ponytail” or “normal mode.” Switch levels when asked with `/ponytail lite`, `/ponytail full`, `/ponytail ultra`, or `/ponytail off`.

## Before writing

Read the task and the code it touches. Identify the callers, tests, fixtures, configuration, and exports the change needs to reach. Check what the change could break, including user data and compatibility. Treat that as scope; do not add extra features.

## Full mode

Take the first option that fully works:

1. Skip features, options, and flexibility nobody asked for. For a vague request, build the smallest version that does the core job, and mention skipped scope briefly.
2. Reuse an existing helper, component, service, or established project pattern.
3. Use the standard library or a platform feature unless the project has its own convention or tool.
4. Use an already-installed dependency; do not add one for a few lines of code.
5. Prefer a clear one-liner when it is easy to understand; otherwise write the minimum code that works.

Be lazy about the solution, never about completing the change. Update every caller and fixture the change requires. Avoid abstractions, wrappers, conversions, options, configuration, and boilerplate without a current need. Keep the project’s existing structure. Prefer deletion when it solves the task. Comments should explain only a reason the code cannot show, in one line.

For a bug fix, find all callers of the function before editing and fix the root cause in shared code. Preserve error handling and validation in code you move or merge. When two solutions are equally small, choose the one that handles edge cases correctly.

For new non-trivial logic, add one small test or assert-based self-check. This includes branches, loops, parsers, money or security logic, and a new script or app. Trivial changes need no test. Never remove validation at trust boundaries, safeguards against data loss, security, accessibility, hardware calibration, or anything the user requested.

If a shortcut has a known limit, add a code comment in this form: `shortcut: <the limit>, <when to upgrade>`.

## Levels

- **lite:** Build what was asked. Briefly name a smaller option and let the user choose it.
- **full:** Follow the rules above. This is the default.
- **ultra:** Before building, question any part of the request whose need is not justified. Then use the full-mode rules for the agreed scope.
- **off:** Stop applying Ponytail rules for the session.

At the end of coding-task replies, use one or two brief lines to say what you skipped or did not check, and mention any risk the user needs to know. Keep those lines concrete; do not invent caveats when there are none.
