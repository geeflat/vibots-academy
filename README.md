# Vi-Bots Programming Academy — local interface prototype
December 30, 2026

## Open locally
Clone this private GitHub repository into your desktop Curriculum folder and double-click `index.html`. No server, account, internet connection, or install is needed to view pages. Links to external documentation require internet access. Student progress is saved locally in the browser where storage is supported; progress is only a preview, not a competency or safety certification.

## Three separate layers
- `theme.css`: shared appearance (colors, typography, spacing, responsive layout). Change the CSS variables at the top to update the entire academy.
- `content.js`: structured data for objectives, lesson ordering, lesson prose, examples, glossary, references, screenshot filenames and troubleshooting. IDs remain stable when titles or order change. This is editable data, not page logic.
- `app.js`: common template and behavior (navigation, glossary, local progress, optional troubleshooting, image rendering).
- `index.html`: page shell shared by all lessons.
- `assets/`: official Vi-Bots brand files and actual screenshots.

This proof of concept uses plain HTML/CSS/JavaScript so it can be hosted later on GitHub Pages without a backend or build tools. Per-lesson files and a manifest can replace the single content file when the curriculum grows. The student-facing roadmap is intentionally separate from the competency dependency network; the preview has only selected objectives.

## Branding
Official 5167 mark from the [team homepage](https://www.team5167.com/) (source: [5167-clean.png](https://www.team5167.com/uploads/2/6/2/0/26200191/editor/5167-clean.png?1738110069)). `assets/logo.svg` is a text container for the original unmodified PNG bytes, bundled locally so no internet connection is needed. The provisional text mark remains a fallback. Add official team photos only where helpful, rather than decorative imagery on every page.

## Real screenshots — 2026 legacy workflow
The 22 original mentor-supplied captures are stored as `assets/Screenshot 2026-12-30 HHMMSS.png`. The selected 19 are referenced directly in `content.js`, with explanatory captions and full-size links; the other three are alternate captures retained for reference. No screenshot pixels were modified. Screens show the 2026 WPILib VS Code legacy roboRIO workflow, not a validated 2027 workflow. The timestamps identify the captures, not dependency versions.

| Lesson | Captures (HHMMSS) |
|---|---|
| Open WPILib VS Code | 111817, 112046, 112132 |
| Create project | 112204, 112227, 112241, 112251, 112454, 112604 |
| Open and build | 112639, 122845, 113612, 112718, 113208 |
| Initialize Git | 113134, 113208; parent-repo troubleshooting 112753 |
| First commit | 113208, 113322, 113336, 113523; unsaved-file troubleshooting 113511 |
| GitHub | 113523, 123124, unnamed.png, 123301 |
| Robot anatomy | 113612, 122750 |

Second batch: 11 files supplied. Five are incorporated into lesson pages (122845, 123124, unnamed.png, 123301, 122750). 122909 and 122929 show a successful simulation task rather than a standalone Build Robot Code run, so keep these for the future simulation lesson. Other alternates are retained. A cleaner terminal close-up of the actual build task would still be useful but the earlier build output is adequate. GitHub screenshots and the editor show mentor identity/account names; appropriate for the private mentor prototype, but review/redact or replace these before broader sharing. No credentials were observed. Use the approved, clearly identified WPILib season and actual training laptop.

## Validation / next work
This is a page design prototype, not a completed Getting Started objective. The project setup and Git workflow were checked against 2026 WPILib project creation documentation and VS Code source-control quickstart. The first motor pages are illustrative and haven't been built on a physical rig. 2027 Systemcore creation/deployment, Driver Station, connecting, safety onboarding, simulation, and later motor initialization/run tasks still require validated lessons. Follow matching hardware/season profiles, mentor approvals and school's account rules. Avoid treating the draft progress count as completion of the full objectives.

## Lesson template and design decisions
Each lesson introduces one main idea. Its ordered `sections` generate a visible, linked “Steps in this lesson” list and numbered section headings. Use action-oriented headings that match the actual learning sequence. A `completion` array contains concrete observable results or things a student can explain; the common renderer displays those criteria in “Ready to move on?” before the completion action. Include conditional completion paths when permissions or hardware access differ. Completion is self-reported, not a mandatory quiz or safety certification. Do not require a student to check each item before moving on. Keep the purpose and required information visible, and provide recaps and glossary links for concepts already taught.

Design review: current light appearance, navigation and lesson pacing accepted for the initial prototype. Dark mode is a future shared-theme option (deferred, not implemented). The header Reset progress button is for mentor/testing use during development; hide or relocate it before student rollout.

### Git workflow habits
Use shared optional lesson reminders via `gitReminder: ["before", "after"]` flags, not a popup on every micro-lesson. Show a before-reminder at the start of a hands-on coding exercise, once Git/GitHub has been introduced; show an after-reminder where students might stop work, encouraging meaningful commits and authorized pushes. Verify project/branch and check worktree changes before pulling from a remote. Local-only work needs only local commits. Do not require a push to mark a lesson complete, do not recommend blind pulls over local changes, and never use reminders on introductory lessons before Git is taught. Add a short GUI-oriented pull/push lesson or recap as the Git curriculum is expanded.

### Instructional screenshots and code emphasis
Screenshots link directly to their original full-size images. The renderer supports optional `annotations` on screenshot objects: each region has percentage-based `x`, `y`, `w`, and `h` coordinates plus a label and short explanation. This preserves the original image pixels and keeps callouts aligned when the image resizes. Captions describe what to look for; annotation text uses numbered, accessible explanations beneath the image. Reference original screenshots by current filename for now. Later, organize approved captures by lesson and step with descriptive, stable filenames; update the content references together and retain originals until migration is verified.

Code examples support optional `highlights` (one-based inclusive `from`/`to` line ranges), an explanatory `highlightLabel`, and `copyText` so a student can copy only new code while the example shows surrounding context. Set `copy:false` for explanatory illustrations that should not be pasted into a robot program. When showing changes, highlight the lines being changed and explain their position in the existing file. Longer explanations are appropriate when introducing a new foundational concept.
