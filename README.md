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
The current 5167 text treatment is provisional; it is not an official logo. Save the actual team logo as `assets/logo.png` and it will replace the temporary 5167 mark automatically. Add official team photos only where helpful, rather than decorative imagery on every page.

## Real screenshots — 2026 legacy workflow
The 22 original mentor-supplied captures are stored as `assets/Screenshot 2026-12-30 HHMMSS.png`. The selected 19 are referenced directly in `content.js`, with explanatory captions and full-size links; the other three are alternate captures retained for reference. No screenshot pixels were modified. Screens show the 2026 WPILib VS Code legacy roboRIO workflow, not a validated 2027 workflow. The timestamps identify the captures, not dependency versions.

| Lesson | Captures (HHMMSS) |
|---|---|
| Open WPILib VS Code | 111817, 112046, 112132 |
| Create project | 112204, 112227, 112241, 112251, 112454, 112604 |
| Open and build | 112639, 113612, 112718, 113208 |
| Initialize Git | 113134, 113208; parent-repo troubleshooting 112753 |
| First commit | 113208, 113322, 113336, 113523; unsaved-file troubleshooting 113511 |
| GitHub | 113523 (publish entry point only) |
| Robot anatomy | 113612 (source tree only) |

Remaining helpful captures: File → Open Folder picker for an existing project; clear close-up of the Terminal's BUILD SUCCESSFUL output; GitHub private publish destination/confirmation (no identifying account details or secrets); editor with Robot.java code and Explorer visible. The actual GitHub publish confirmation is still a labeled placeholder. Capture the official team logo separately. Before broader sharing, review screenshots for incidental account and organization names, school identifiers, tokens and network information. Use the approved, clearly identified WPILib season and actual training laptop.

## Validation / next work
This is a page design prototype, not a completed Getting Started objective. The project setup and Git workflow were checked against 2026 WPILib project creation documentation and VS Code source-control quickstart. The first motor pages are illustrative and haven't been built on a physical rig. 2027 Systemcore creation/deployment, Driver Station, connecting, safety onboarding, simulation, and later motor initialization/run tasks still require validated lessons. Follow matching hardware/season profiles, mentor approvals and school's account rules. Avoid treating the draft progress count as completion of the full objectives.

## Lesson template and design decisions
Each lesson introduces one main idea. Its ordered `sections` generate a visible, linked “Steps in this lesson” list and numbered section headings. Use action-oriented headings that match the actual learning sequence. A `completion` array contains concrete observable results or things a student can explain; the common renderer displays those criteria in “Ready to move on?” before the completion action. Include conditional completion paths when permissions or hardware access differ. Completion is self-reported, not a mandatory quiz or safety certification. Do not require a student to check each item before moving on. Keep the purpose and required information visible, and provide recaps and glossary links for concepts already taught.

Design review: current light appearance, navigation and lesson pacing accepted for the initial prototype. Dark mode is a future shared-theme option (deferred, not implemented).

### Git workflow habits
Use shared optional lesson reminders via `gitReminder: ["before", "after"]` flags, not a popup on every micro-lesson. Show a before-reminder at the start of a hands-on coding exercise, once Git/GitHub has been introduced; show an after-reminder where students might stop work, encouraging meaningful commits and authorized pushes. Verify project/branch and check worktree changes before pulling from a remote. Local-only work needs only local commits. Do not require a push to mark a lesson complete, do not recommend blind pulls over local changes, and never use reminders on introductory lessons before Git is taught. Add a short GUI-oriented pull/push lesson or recap as the Git curriculum is expanded.
