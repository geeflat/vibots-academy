# Vi-Bots Programming Academy — local interface prototype
December 31, 2026

## Open locally
Clone this private GitHub repository into your desktop Curriculum folder and double-click `index.html`. No server, account, internet connection, or install is needed to view pages. Links to external documentation require internet access. Student progress is saved locally in the browser where storage is supported; progress is only a preview, not a competency or safety certification.

## Source organization and editing

- `lessons/GS/`, `lessons/MM/`, `lessons/BG/`, `lessons/DBG/`, `lessons/MC/`, `lessons/TD/`, `lessons/AM/`, `lessons/BD/`, `lessons/RS/`, `lessons/RD/`: one folder per implemented objective. Each Markdown lesson and its screenshots live together. For example, `lessons/MC/MC-01.md` uses `MC-01-01.png` and `MC-01-02.png`. Preserve existing lesson labels and IDs, including GS-03.a / MM-07.a etc. A shared screenshot belongs to its first lesson and other lessons use relative links.
- `curriculum.json`: shared objective order, direct prerequisites, recommended paths, glossary and Git reminders.
- `image-inventory.json`: migration map from original screenshot names to their new canonical paths and a record of pending captures.
- `content.js`: **generated** static data. Do not edit by hand. It is committed so students can still open `index.html` directly after cloning or pulling.
- `app.js`: common template and behavior. `theme.css`: shared appearance. `index.html`: page shell.
- `assets/`: team branding and unassigned/alternate captures awaiting a lesson.
- `tools/build.py`: dependency-free Markdown-to-static-data compiler and validator.
- `LESSON_TEMPLATE.md` and `AUTHORING.md`: template and mentor editing guide.

To edit locally, open the appropriate Markdown file in VS Code, save, then run `py -3 tools/build.py` (Windows) or `python3 tools/build.py`. Python 3.10+ is needed for authoring only; no packages, server, or Python installation is needed for students to use the generated site. `build.cmd` is a Windows convenience launcher. Run the same build with `--check` to check for stale generated data, missing images, invalid lesson IDs or prerequisite references, and malformed markup. Commit both the changed source files and the regenerated content.js. View changes by refreshing index.html. Edits on GitHub to Markdown alone require a rebuild before the student-facing pages change.

## Branding
Official 5167 mark from the [team homepage](https://www.team5167.com/) (source: [5167-clean.png](https://www.team5167.com/uploads/2/6/2/0/26200191/editor/5167-clean.png?1738110069)). `assets/logo.svg` is a text container for the original unmodified PNG bytes, bundled locally so no internet connection is needed. The provisional text mark remains a fallback. Add official team photos only where helpful, rather than decorative imagery on every page.

## Real screenshots — 2026 legacy workflow
The original 29 team-supplied screenshots were migrated, without changing their bytes, into the corresponding objective folders. Original capture names are recorded in image-inventory.json and preserved in Git history; unused alternates remain in assets/. Screens show the 2026 WPILib VS Code legacy roboRIO workflow, not a validated 2027 workflow. Historic capture timestamps in the table below identify sources, not dependency versions.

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

### Screenshot sourcing policy
Use the best clear, accurate example from the official documentation or our own verified training environment. Prefer the 2026 roboRIO workflow for all current training lessons; create or update separate 2027 hardware-profile sections only once the team has that hardware and validated workflow. The 2026 documentation may carry older illustrative screenshots: record the visible version, label differences, and prefer a newer actual capture where the workflow or UI differs materially. Never portray an example team number, simulation or vendor demo as our hardware.

External images are stored locally (unchanged) so lessons remain usable offline. Credit the creator and link the original documentation in the lesson; record direct source, license, visible software version, profile, review date and modification status in image-inventory.json. WPILib 2026 documentation is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); check third-party exceptions. CTRE documentation is [CC BY-NC-ND 4.0](https://github.com/CrossTheRoadElec/Phoenix6-Documentation/blob/stable/license.txt); use its images unmodified for this nonprofit educational curriculum and reassess terms if the project scope changes. Do not crop or annotate CTRE images; describe the relevant region in adjacent text. Keep originals and existing lessons when they better match our workflow.

## Validation / next work
This is a page design prototype, not a completed Getting Started objective. The project setup and Git workflow were checked against 2026 WPILib project creation documentation and VS Code source-control quickstart. The first motor objective (10 micro-lessons) is now drafted end-to-end for the 2026 legacy roboRIO and Phoenix 6 26.x configuration. The source examples were checked against WPILib and CTRE documentation but have not been compiled with actual vendor/robot libraries or tested on a physical rig. The specific motor ID, output limits, fixture, firmware and compatible library version must be confirmed by the mentor. The separate 2027 Systemcore creation/deployment profile, full safety onboarding, simulation, and later controller/mechanism tasks still require validated lessons. Follow matching hardware/season profiles, mentor approvals and school's account rules. Avoid treating the draft progress count as completion of the full objectives.

## Lesson template and design decisions
Each lesson introduces one main idea. Its numbered `###` steps generate a visible, linked “Steps in this lesson” list and numbered section headings. Use action-oriented headings that match the actual learning sequence. The `## Ready to move on?` list contains concrete observable results or things a student can explain; the common renderer displays those criteria in “Ready to move on?” before the completion action. Include conditional completion paths when permissions or hardware access differ. Completion is self-reported, not a mandatory quiz or safety certification. Do not require a student to check each item before moving on. Keep the purpose and required information visible, and provide recaps and glossary links for concepts already taught.

Design review: current light appearance, navigation and lesson pacing accepted for the initial prototype. Dark mode is a future shared-theme option (deferred, not implemented). The header Reset progress button is for mentor/testing use during development; hide or relocate it before student rollout.

### Git workflow habits
Use shared optional lesson reminders via `gitReminder: ["before", "after"]` flags, not a popup on every micro-lesson. Show a before-reminder at the start of a hands-on coding exercise, once Git/GitHub has been introduced; show an after-reminder where students might stop work, encouraging meaningful commits and authorized pushes. Verify project/branch and check worktree changes before pulling from a remote. Local-only work needs only local commits. Do not require a push to mark a lesson complete, do not recommend blind pulls over local changes, and never use reminders on introductory lessons before Git is taught. Add a short GUI-oriented pull/push lesson or recap as the Git curriculum is expanded.

### Instructional screenshots and code emphasis
Screenshots link directly to their original full-size images. The renderer supports optional `annotations` on screenshot objects: each region has percentage-based `x`, `y`, `w`, and `h` coordinates plus a label and short explanation. This preserves the original image pixels and keeps callouts aligned when the image resizes. Captions describe what to look for; annotation text uses numbered, accessible explanations beneath the image. Use the canonical objective-relative screenshot filename, such as MC-01-01.png. Preserve the original image bytes and record the source in image-inventory.json when appropriate.

Code examples support optional `highlights` (one-based inclusive `from`/`to` line ranges), an explanatory `highlightLabel`, and `copyText` so a student can copy only new code while the example shows surrounding context. Set `copy:false` for explanatory illustrations that should not be pasted into a robot program. When showing changes, highlight the lines being changed and explain their position in the existing file. Longer explanations are appropriate when introducing a new foundational concept.

### Make a motor move — mentor validation checkpoint
The objective is a complete instructional draft, not a statement that hardware validation has occurred. All existing lesson IDs remain stable; the objective now includes `mm-hardware`, `mm-init`, `mm-output`, `mm-connect`, `mm-deploy`, `mm-test`, and `mm-experiment`. Each motor lesson has a `maintenance` record identifying its software/hardware dependencies, review date and validation status. Recheck only the relevant lessons when WPILib or a vendor API changes; a 2027 Systemcore profile must not reuse unvalidated legacy connection/deployment instructions. Record the exact tested WPILib and Phoenix 6 versions and actual rig limits/ID after bench validation.

Before student use: verify the single-motor fixture, safe testing area, hardware limits, CAN ID, and mentor-controlled physical cutoff. Compile the edited Java project using the actual 2026-compatible Phoenix 6 dependency. Test Disabled, Teleop, disable and neutral behavior with the approved unloaded rig. Output values are examples, not measured speed or a guarantee of safety. Use the learner's assigned ID instead of guessing. Do not run the practice program on a competition robot.

Third batch: six screenshots supplied. The Vendor Dependencies overview (194941), Phoenix 6 installation selection (194922), disconnected Driver Station (194759), and deploy command palette (194704) are incorporated. Keep 194850 as an alternate vendor dependency capture; 194813 (Driver Station USB Order tab) is now used in MC-01. The screenshots do not establish that Phoenix 6 is installed or that a robot is connected.

Remaining essential screenshot/photo capture requests for Tuesday (save under the canonical paths or drop originals into assets/):
- `lessons/MM/MM-07.a-01.png`: clear photo of the actual secured, unpowered motor fixture.
- `lessons/TD/TD-01-01.png`: clear photo of the actual secured tank chassis.

Official screenshots now illustrate the other software steps. A modern team-specific connected Driver Station and deployment capture would be optional refinements; actual bench validation is still necessary.
Use mentor-approved captures without credentials, student identities or incidental network information. Until supplied, the UI renders clearly labeled screenshot placeholders rather than fabricated images.

Add optional explanations and experiment hints under a lesson step's `#### Hints` heading. Challenges specify desired behavior rather than a required number or predetermined sequence of edits.


### Branching navigation prototype
Objectives carry `requires` (direct prerequisite objective IDs) and optional `recommendedNext` metadata in curriculum.json. The sidebar shows active and previously started/completed objectives as collapsible groups, with completion counts; only the current objective expands automatically. Completed groups collapse when moving on and can be reopened for review. On the My Learning page, future/locked objectives are under a collapsed group. New paths become selectable only after their prerequisites are complete. At the end of an objective, students choose among available next objectives instead of automatically entering the next item in the source array. Marking an objective complete requires all its micro-lessons; direct links to locked lessons display prerequisite links. Resume uses browser-local storage and resets with the mentor progress reset. Previously saved completion IDs are preserved.

After Getting Started, the three choices are Make a Motor Move (recommended), Basic Git (BG), and Basic Debugging (DBG). Basic Git and Basic Debugging each have three draft micro-lessons, available without motor hardware or prior motor lessons; after either, recommend the motor objective if unfinished. Basic Git covers reviewing/staging, remote workflows, and recovering earlier text without rewriting history. Basic Debugging uses separate offline practice projects, intentional build errors, brackets and scope, not deployed robot code. Both remain instructional prototypes: practice workflows and screenshot additions need mentor validation. Continue expanding these objectives as the full lesson plan is implemented.


### All Lessons review mode and controller objective
All Lessons is a searchable catalog of every implemented lesson (including lessons not yet unlocked in a student's learning path). Catalog entries open `#review-<lesson-id>` with read-only progression: no lesson is marked complete, the resume target is unchanged, and students can navigate to adjacent lessons and cross-references in review mode. Normal learning still respects objective prerequisites. The sidebar remains focused on the student's learning path.

The Control a Motor with a Controller objective (MC, 10 micro-lessons, requires MM) is drafted for the 2026 legacy roboRIO stack: Driver Station USB slot/input inspection, XboxController import/declaration/initialization, button Boolean readings, if, else, else if, numeric axis readings, comparisons, proportional output and deadband. Intentionally incomplete examples (if without else, proportional output before deadband) are build-only or illustrative; no live test. All physical tests require the secured, unloaded single-motor fixture and mentor-supervised safe procedure. Use verified controller slot, motor CAN ID and approved output limit. The WPILib XboxController, GenericHID, and MathUtil APIs were checked against the 2026 documentation. Actual toolchain compilation and hardware behavior remain unvalidated. The existing disconnected USB Order screenshot (194813) is used for orientation; the official WPILib screenshot shows an example gamepad in slot 0. Students verify their own slot and live input.



### Organize your code (OC)

Four micro-lessons build on the saved MC-10 single-motor program: local variables vs. persistent fields and state, named constants and naming conventions, void helpers with parameters, and helpers that return calculated values. The final exercise refactors the existing manual deadband and scaling without altering the approved settings, connection guard or Teleop exit neutral request. Intermediate changes are build-only; the field exercise can be traced or observed with Driver Station Disabled. Actual Java compilation and physical test remain pending. All previous lesson IDs remain intact.

Dependencies: MC unlocks OC and BD independently. OC unlocks TD and AM. RS requires both OC and BD. RD still requires TD and RS. Recommendation: MC → OC → TD. Optional dashboard practice remains accessible right after MC; neither AM nor TD is required for sensors. The site build checks prerequisite reachability for explicit recap and glossary references.

### Drive a Tank Robot (TD)
Seven micro-lessons now cover independent left/right Talon FX objects, mentor-verified inversion, independent tank steering, manual arcade mixing, normalization, response shaping and reusable helper methods. Use a separate TankDrive practice project and verified one-Talon-FX-per-side chassis (or a mentor-adapted compatible setup). Do not assume the existing tank chassis has that exact hardware. Motor inversion is introduced through Phoenix 6's MotorOutputConfigs.Inverted in Java during initialization. The student reads existing settings, changes only inversion, applies and checks for failure under mentor supervision; Tuner X configuration is deferred. WPILib's DifferentialDrive helper is referenced after teaching the arithmetic, not mixed into the same motor-output code. Output ceilings are mentor-approved examples, not universal safe power levels. The unnormalized arcade example is deliberately build-only; use supported wheels-clear-of-floor testing and a separately authorized floor test only if conditions permit. All code remains actual-toolchain/hardware validation pending.

New capture needed: a photo of the actual secured tank chassis with front and sides identifiable (TD-01-01.png). The former official CTRE inversion screenshot is retained for a future Tuner X lesson, not shown in TD-02. Drop original captures into assets/; assign their canonical paths and update image-inventory.json when incorporating them. Students can open generated index.html after git pull as before.

Development check (2026-12-31): Markdown build and all 40 lesson review/progression renders passed. The arithmetic and conditional logic from the TD snippets was translated into an isolated JavaScript test harness, checking a grid of 40,401 joystick inputs for normalized output bounds and equivalence before/after the helper-method refactor, plus button, center, and disconnected cases. This is not a Java compiler or WPILib simulation test; actual Java build, configured chassis and mentor-supervised hardware testing remain pending.

Controller lesson review: MC-03 teaches Boolean expressions and NOT/AND/OR without requiring a redundant variable or code change. MC-04 uses the method return value directly in the condition. MC-07 separates removal of button logic from reading a joystick double; MC-08 reviews comparisons using concrete Boolean examples. MC-10 includes a visible optional WPILib MathUtil deadband illustration after the manual design. The top of each lesson includes adjacent navigation, which does not mark a lesson complete; the existing completion button handles progress. Explanation labels and descriptions wrap or stack on smaller screens.

Tank-drive review: TD-01 reinforces multi-part Boolean conditions. TD-02 uses Phoenix 6 26.x code-based inversion with read/apply status checks; no student Tuner X changes. MM-04 introduces basic Java data types; OC introduces scope, state, constants, naming conventions and helper methods. TD-06 and TD-07 reinforce those concepts in two-axis driving. Glossary links jump to the original explanation (including when it is on the current page). Actual toolchain/hardware validation remains pending.

Instructional review: short paragraphs and flat Markdown bullets render as distinct semantic elements. Tank-drive and earlier controller hardware tests separate safety checks from ordered actions. All Lessons uses collapsible objective groups; search opens matching groups, and clearing it restores the previous manual expansion state. TD-01 revisits stopMotor() versus a zero output request and AND evaluation; TD-02 teaches the current code-based inversion workflow without legacy-method or Tuner X detours.

### Automation and sensor branches

- AM (11 lessons): print-only Java sequencing/loops, persistent fields and flags, WPILib timing, bounded button-triggered movement, cancellation, repetition and helper methods. Requires OC (which requires MC), not TD.
- BD (3 core lessons): connect Elastic and interpret Boolean/numeric telemetry using the supplied read-only example. Requires MC.
- RS (3 core lessons): read the REV 2m sensor, interpret distance/validity, and change a diagnostic threshold. Requires BD, OC and EI. The original full validity guard is retained in the supplied DistancePractice example; it is not taught line by line in the core route.
- EI (5 core lessons): legacy power and signal hardware, mentor-supervised de-energized practice wiring, CAN/I2C, device identification and verified device configuration with Phoenix Tuner X, code verification. Requires MM.
- EF (3 core lessons): Talon FX position and velocity feedback, status, direction, gearing and units; requires BD, OC and EI. All training templates are read-only and actual compilation/hardware validation is pending.
- Earlier BD/RS/RD materials (including full publisher, validation, hysteresis and distance-assisted drive exercises) are preserved in archive/ with XX- filenames. RD is inactive until the advanced sensor route is rebuilt. AM remains an available optional subject.

All are draft lessons for the 2026 legacy roboRIO environment. The site build checks links and structure, not hardware correctness or compilation of Java excerpts. Verify installed Phoenix 6/WPILib versions, real hardware, actual limits, sensor freshness/health behavior and safe cancellation before student use. The 2027 port is a separate compatibility review; the REV 2026.0.0 SDK native library is for roboRIO (linuxathena), not confirmed on Systemcore. School IT/mentors: stage the [REV 2026 SDK ZIP](https://github.com/REVrobotics/2m-Distance-Sensor/releases/tag/v2026.0.0) and install the offline vendor library and Maven files before students receive laptops, following the [official installation instructions](https://github.com/REVrobotics/2m-Distance-Sensor/tree/v2026.0.0).

Additional real capture requests (do not fabricate):
- `lessons/AM/AM-06-01.png`: disabled/simulation console showing the timer example’s one-time message.
- `lessons/BD/BD-01-01.png`: connected Elastic configuration on the training network (no personal information).
- `lessons/BD/BD-02-01.png`: read-only Boolean widget showing the actual button state.
- `lessons/RS/RS-02-01.png`: stationary approved REV 2m Distance Sensor and test target with a known distance.
- `lessons/RS/RS-03-01.png`: Elastic distance and validity widgets from the tested sensor.

OC review: explicit scope/placement illustrations, a runtime field-vs-local trace, preservation of approved settings, argument/parameter and nested-call traces, and a collapsed, non-copyable cumulative reference in OC-04. TD-07 reuses a named deadband constant. No objective dependencies or lesson IDs changed.

Practical learning pattern: TD-02, AM-07 and RS-03 now follow Observe → Deconstruct → Experiment using complete working examples, functional explanations and approved adjustment exercises. Foundational concepts still use Build → Explain → Experiment. No prerequisite or lesson-ID changes; original motor and sensor guard logic retained.

First-year Stage 2 follows TD → EI → BD → RS → EF as a recommendation, not a universal gate. EI, BD and EF may be taken independently as prerequisites allow. Templates in examples/stage2/ are Robot.java sources for newly created projects, not complete Gradle projects.

## First-year training program revision

The current plan supersedes the earlier Stage 2 recommendation above:

- Section 1 — Programming fundamentals: Getting Started, Basic Git, Basic Debugging, Make a Motor Move, Controller Motor Control, Organize Your Code, Drive a Tank Robot.
- Section 2 — Practical robot programming: personal copy of the mentor training project (TP), Electrical Integration (EI, six lessons), Basic Dashboard, Respond to Sensors, Encoder Feedback.
- Section 3 — Competition robot programming (planned): command-based programming, position and velocity/PID, swerve configuration, odometry and PathPlanner.
- Optional deeper practice: AM remains accessible, but outside the first-year published-lesson completion total. Advanced archived lessons remain available for later development.

The recommended transition is TD → TP → EI → BD → RS / EF. Students create and clone their own GitHub template copy, edit their own remote, and commit/push/pull without merging into the team master. Read-only fallback sources remain in examples/stage2. The unified draft source and telemetry contract are in examples/training; the eventual full mentor-approved project and Elastic layout will be published separately. No invented template URL or dashboard export is used.

### Physical trainer and mentor preparation checklist

- Inventory spare legacy roboRIOs, radios, power distribution, batteries, breakers, Talon FX-equipped motors, suitable wiring and sensor hardware; discuss the plan with the coach before purchasing. Use two supported bench boards rather than three; allocate one controller per active board if available, or a mentor-managed shared configuration otherwise.
- Board A: secured motor-movement rig with visible electrical components and accessible, labeled connections. Doubles as the electrical integration board. Include appropriate guarding, protection, insulation and disconnect access. Photograph the board and create an accurate simplified diagram showing the real power and data paths, connectors and CAN termination.
- Board B: guarded angular pointer/position rig, with visible reference marks and appropriate mechanical limits. Coordinate CAD/build on the shaft interface, bolt/washer load, retention and clearance; verify the assembly with mentor before operation. Use integrated Talon FX rotor feedback where fitted. Do not assume the installed feedback is absolute mechanism position.
- Use the existing tank and swerve chassis for drivetrain training; no need to build additional mobile robots. Inspect actual hardware and confirm motor count, controller IDs, inversion and feedback ratios.
- Prepare the full WPILib 2026 TimedRobot training template, approved vendor libraries and separate hardware profiles for the boards and tank. Build and bench-test before release. Mentor supplies the approved code and configuration, not a student guessing wiring or IDs.
- Build and export one read-only Elastic layout for the Training topics documented in examples/training/README.md; collect actual screenshots. Update EI-01-01 with board photo, EI-05-01 with Tuner X identification and add the real board diagram once built. No third dedicated electrical trainer required.
- Test each exercise on the legacy hardware and retain the existing 2027 compatibility review requirement. No physical hardware testing or Elastic layout validation has been performed for this revision.

Navigation update: the top-of-page progression graph has been removed in favor of the compact section and subject list in the sidebar. The current section and subject open automatically; other subjects are collapsed. Basic Git and Basic Debugging are optional reinforcement (the required GS/TP workflow already covers core Git), as is the existing deeper automation subject. Optional lesson completions are retained but do not affect required first-year completion. The prerequisite graph itself is unchanged.
