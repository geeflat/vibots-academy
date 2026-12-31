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
This is a page design prototype, not a completed Getting Started objective. The project setup and Git workflow were checked against 2026 WPILib project creation documentation and VS Code source-control quickstart. The first motor objective (10 micro-lessons) is now drafted end-to-end for the 2026 legacy roboRIO and Phoenix 6 26.x configuration. The source examples were checked against WPILib and CTRE documentation but have not been compiled with actual vendor/robot libraries or tested on a physical rig. The specific motor ID, output limits, fixture, firmware and compatible library version must be confirmed by the mentor. The separate 2027 Systemcore creation/deployment profile, full safety onboarding, simulation, and later controller/mechanism tasks still require validated lessons. Follow matching hardware/season profiles, mentor approvals and school's account rules. Avoid treating the draft progress count as completion of the full objectives.

## Lesson template and design decisions
Each lesson introduces one main idea. Its ordered `sections` generate a visible, linked “Steps in this lesson” list and numbered section headings. Use action-oriented headings that match the actual learning sequence. A `completion` array contains concrete observable results or things a student can explain; the common renderer displays those criteria in “Ready to move on?” before the completion action. Include conditional completion paths when permissions or hardware access differ. Completion is self-reported, not a mandatory quiz or safety certification. Do not require a student to check each item before moving on. Keep the purpose and required information visible, and provide recaps and glossary links for concepts already taught.

Design review: current light appearance, navigation and lesson pacing accepted for the initial prototype. Dark mode is a future shared-theme option (deferred, not implemented). The header Reset progress button is for mentor/testing use during development; hide or relocate it before student rollout.

### Git workflow habits
Use shared optional lesson reminders via `gitReminder: ["before", "after"]` flags, not a popup on every micro-lesson. Show a before-reminder at the start of a hands-on coding exercise, once Git/GitHub has been introduced; show an after-reminder where students might stop work, encouraging meaningful commits and authorized pushes. Verify project/branch and check worktree changes before pulling from a remote. Local-only work needs only local commits. Do not require a push to mark a lesson complete, do not recommend blind pulls over local changes, and never use reminders on introductory lessons before Git is taught. Add a short GUI-oriented pull/push lesson or recap as the Git curriculum is expanded.

### Instructional screenshots and code emphasis
Screenshots link directly to their original full-size images. The renderer supports optional `annotations` on screenshot objects: each region has percentage-based `x`, `y`, `w`, and `h` coordinates plus a label and short explanation. This preserves the original image pixels and keeps callouts aligned when the image resizes. Captions describe what to look for; annotation text uses numbered, accessible explanations beneath the image. Reference original screenshots by current filename for now. Later, organize approved captures by lesson and step with descriptive, stable filenames; update the content references together and retain originals until migration is verified.

Code examples support optional `highlights` (one-based inclusive `from`/`to` line ranges), an explanatory `highlightLabel`, and `copyText` so a student can copy only new code while the example shows surrounding context. Set `copy:false` for explanatory illustrations that should not be pasted into a robot program. When showing changes, highlight the lines being changed and explain their position in the existing file. Longer explanations are appropriate when introducing a new foundational concept.

### Make a motor move — mentor validation checkpoint
The objective is a complete instructional draft, not a statement that hardware validation has occurred. All existing lesson IDs remain stable; the objective now includes `mm-hardware`, `mm-init`, `mm-output`, `mm-connect`, `mm-deploy`, `mm-test`, and `mm-experiment`. Each motor lesson has a `maintenance` record identifying its software/hardware dependencies, review date and validation status. Recheck only the relevant lessons when WPILib or a vendor API changes; a 2027 Systemcore profile must not reuse unvalidated legacy connection/deployment instructions. Record the exact tested WPILib and Phoenix 6 versions and actual rig limits/ID after bench validation.

Before student use: verify the single-motor fixture, safe testing area, hardware limits, CAN ID, and mentor-controlled physical cutoff. Compile the edited Java project using the actual 2026-compatible Phoenix 6 dependency. Test Disabled, Teleop, disable and neutral behavior with the approved unloaded rig. Output values are examples, not measured speed or a guarantee of safety. Use the learner's assigned ID instead of guessing. Do not run the practice program on a competition robot.

Third batch: six screenshots supplied. The Vendor Dependencies overview (194941), Phoenix 6 installation selection (194922), disconnected Driver Station (194759), and deploy command palette (194704) are incorporated. Keep 194850 as an alternate vendor dependency capture and 194813 (Driver Station USB Order tab) for the future controller lesson. The screenshots do not establish that Phoenix 6 is installed or that a robot is connected.

Remaining screenshot capture requests for Tuesday (save in `assets/` using these provisional filenames, or provide the original captures):
- `mm-driver-station-disabled.png`: connected 2026 Driver Station, Teleoperated selected and visibly disabled; ideally with healthy Communications and Robot Code indicators.
- `mm-deploy-success.png`: terminal/robot console after successful deployment to a training roboRIO.
- `mm-training-rig.png`: clear photo of the actual secured, unpowered motor fixture.
Use mentor-approved captures without credentials, student identities or incidental network information. Until supplied, the UI renders clearly labeled screenshot placeholders rather than fabricated images.

The shared section renderer supports `hints:[{title,text}]` for optional explanations and experiment hints. Challenges specify desired behavior rather than a required number or predetermined sequence of edits.


### Branching navigation prototype
Objectives carry `requires` (direct prerequisite objective IDs) and optional `recommendedNext` metadata in content.js. The sidebar shows active and previously started/completed objectives as collapsible groups, with completion counts; only the current objective expands automatically. Completed groups collapse when moving on and can be reopened for review. On the My Learning page, future/locked objectives are under a collapsed group. New paths become selectable only after their prerequisites are complete. At the end of an objective, students choose among available next objectives instead of automatically entering the next item in the source array. Marking an objective complete requires all its micro-lessons; direct links to locked lessons display prerequisite links. Resume uses browser-local storage and resets with the mentor progress reset. Previously saved completion IDs are preserved.

After Getting Started, the three choices are Make a Motor Move (recommended), Basic Git (BG), and Basic Debugging (DBG). Basic Git and Basic Debugging each have three draft micro-lessons, available without motor hardware or prior motor lessons; after either, recommend the motor objective if unfinished. Basic Git covers reviewing/staging, remote workflows, and recovering earlier text without rewriting history. Basic Debugging uses separate offline practice projects, intentional build errors, brackets and scope, not deployed robot code. Both remain instructional prototypes: practice workflows and screenshot additions need mentor validation. Continue expanding these objectives as the full lesson plan is implemented.


### All Lessons review mode and controller objective
All Lessons is a searchable catalog of every implemented lesson (including lessons not yet unlocked in a student's learning path). Catalog entries open `#review-<lesson-id>` with read-only progression: no lesson is marked complete, the resume target is unchanged, and students can navigate to adjacent lessons and cross-references in review mode. Normal learning still respects objective prerequisites. The sidebar remains focused on the student's learning path.

The Control a Motor with a Controller objective (MC, 10 micro-lessons, requires MM) is drafted for the 2026 legacy roboRIO stack: Driver Station USB slot/input inspection, XboxController import/declaration/initialization, button Boolean readings, if, else, else if, numeric axis readings, comparisons, proportional output and deadband. Intentionally incomplete examples (if without else, proportional output before deadband) are build-only or illustrative; no live test. All physical tests require the secured, unloaded single-motor fixture and mentor-supervised safe procedure. Use verified controller slot, motor CAN ID and approved output limit. The WPILib XboxController, GenericHID, and MathUtil APIs were checked against the 2026 documentation. Actual toolchain compilation and hardware behavior remain unvalidated. The existing disconnected USB Order screenshot (194813) is used for orientation; capture `mc-usb-connected.png` showing the actual gamepad selected and a button/axis input while disabled, with no sensitive details.
