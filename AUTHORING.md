# Editing Vi-Bots Academy lessons

## Find and edit a lesson

The source of truth is the Markdown in `lessons/<OBJECTIVE>/`. Open the folder in VS Code, choose the lesson and edit the text. The first few lines identify the lesson. The rest is ordinary Markdown organized with headings.

Example:

```text
lessons/
  GS/
    GS-03.a.md
    GS-03.a-01.png
  MM/
    MM-07.a.md
    MM-07.a-01.png
  MC/
    MC-01.md
    MC-01-01.png
    MC-02.md
```

One objective folder, no individual lesson subfolders. The letter suffixes on existing lesson codes are intentional. The stable lower-case ID in front matter is what the website uses for progress and deep links; **do not change an existing ID** simply to rename or reorder a lesson.

## View your edits

The repository includes the generated content.js so the website opens without any installation. Only authors need Python 3.10 or newer. No third-party packages are required.

1. Edit and save the Markdown in VS Code.
2. From the repository root in a terminal on Windows, run `build.cmd` or `py -3 tools/build.py`. On macOS/Linux, run `python3 tools/build.py`.
3. Open or refresh index.html in the browser.
4. Check that the intended change appears. Commit both the edited sources and regenerated content.js (and any new screenshots).
5. Push to the approved GitHub repository.

To validate without writing, use `build.cmd --check` on Windows or `python3 tools/build.py --check` elsewhere. A stale generated file is an error, as are unknown recap IDs, invalid prerequisites, missing non-pending screenshot files, and malformed required markup. You can edit Markdown directly on GitHub, but the page will not show the edits until an author rebuilds and commits content.js.

## Standard lesson structure

Copy LESSON_TEMPLATE.md into the objective folder. Change the ID, label, objective and title. Register the ID in the objective's ordered `lessons` array in curriculum.json. Add a new objective there if required; provide its direct prerequisites and optional recommended next objective. Keep all lesson IDs unique. Add/update glossary entries in curriculum.json.

Required headings: **What you'll learn**, **Why we're learning this**, **Tools you'll use**, **Steps in this lesson**, **Ready to move on?**. Use the exact headings in the template. Optional headings: **Remember from previous lessons**, **Get an error?**, **Further reading**. The page renderer adds numbering, navigation, progress, expandable explanations and completion controls.

The front matter is a simple YAML-compatible, one-key-per-line format. Use quoted strings or plain strings and JSON-style arrays/objects (as shown in the template). A lesson's maintenance flags belong here. To show Git reminders, use `gitReminder: ["before", "after"]`. The title is set by the single Markdown H1 below front matter.

## Supported Markdown

This is a deliberately small, structured Markdown format, not an arbitrary webpage editor. Use short paragraphs separated by blank lines, flat unordered lists (- one item per line), inline **bold**, inline code, safe HTTP(S) links and links to lesson IDs. The existing `[[boolean]]`-style glossary marker opens its definition and links back to the introduction. Place the same marker in the step that originally teaches the term (or set the glossary entry’s section field to its exact step title) so the glossary can jump directly to that explanation, including when it is on the current page. The build checks both the glossary source step and each marker. Use `###` headings under Steps in this lesson. For numbered actions within a step use `1. ...`, `2. ...` with one action per line. Use flat bullets for independent facts, options and observations; keep introductory paragraphs and bullets before a numbered action list or code/image block. Tools and completion use one bullet per line. Recap and further reading use one Markdown link per bullet. Leave optional headings out if they are not needed. Other Markdown constructs such as tables, raw HTML, nested lists, or custom heading levels aren't supported by the page renderer; use the template sections instead.

### Screenshots

Place new screenshots beside the associated Markdown file. Use `MC-01-01.png`, `MC-01-02.png` etc. Link them using standard Markdown image syntax, with the caption as alt text:

```md
![Driver Station USB Order with the gamepad selected.](MC-01-01.png)
```

For an image illustrating a numbered action, indent its image line by three spaces underneath that action. Reuse an existing screenshot using a relative link rather than copying it, e.g. `../GS/GS-03.c-04.png`. Clicking any rendered image opens its full-size original. Keep source pixels unmodified; optional overlay callouts can be configured immediately after an image with an HTML comment (also indented for numbered actions):

```md
<!-- annotations: [{"x": 10, "y": 20, "w": 30, "h": 15, "label": "Select this", "text": "Explanation"}] -->
```

Coordinates are percentages of the screenshot dimensions. Every number or letter already visible as a callout on an externally sourced screenshot must have a matching explanation in the lesson (use Elements explained below the image). Do not invent captures. If a screenshot is still pending, add its canonical path to image-inventory.json with `pending: true`; when supplied, put it at that path and set pending to false. Mentors may drop new original captures in assets/ and push them with their original filenames. During lesson development, identify the capture, move it to the appropriate objective folder, update its Markdown reference and image-inventory.json, then rebuild. Unassigned or alternate original captures stay in assets/ until needed.

### Code

In student-facing explanations, use inline code (Markdown backticks) for actual Java identifiers, keywords, operators, expressions and literal values such as `a`, `motor`, `true`, `false` and `a && (b || c)`. Match the spelling and case in Java. Ordinary concepts, hardware names and physical controller button labels remain normal prose. Code-part labels are already rendered in monospace.

A code metadata comment immediately precedes a fenced Java block. Specify the filename/location, 1-based inclusive line ranges to highlight, and optional explanation. Use `"copy": false` for illustrative or hardware-specific code; `"copy": "highlighted"` automatically derives the copyable excerpt from highlighted lines (no duplicate code to keep in sync); omit copy or set it true to copy the whole example. If the code changes, review its highlight ranges and file label.

```md
<!-- code: {"file": "Robot.java · fields", "copy": "highlighted", "highlights": [{"from": 2, "to": 2}]} -->
```

Use the `#### Code explained` subsection for individual code-part explanations, `#### Elements explained` for non-code parts, and `#### Hints` for expandable hints. Under each of those headings, use bullets in the format `- **Label** — Explanation`. Give each common error its own `###` heading under Get an error?. A standalone Markdown image may follow its explanation. For more than one code example or standalone screenshot, create another step.

## Pedagogy and validation

Assume a student knows only material already taught in the prerequisite path. Start with an observable goal, demonstrate the minimum working code, explain why, offer a meaningful change and finish with a clear completion criterion. Link back to earlier concepts and appropriate documentation. A lesson can involve substantial hands-on work while introducing little or nothing new; combine previously learned skills to reach a new practical goal. Avoid adding unfamiliar concepts merely to fill a lesson. Mark library/hardware compatibility and test status in front matter. A successful website build is not proof that the Java examples compile or that the physical robot is safe; validate with the designated WPILib and vendor libraries, simulation where applicable, and mentor-supervised rigs.

Favor short, scannable sections: separate concept explanations from actions. Prefer numbered lists for actions, checks and preparation, even if some actions could technically be performed in any order. Use bullets for independent facts, choices, observations and comparisons. If a student must leave the screen to perform an action, place that action on its own line. Avoid burying safety, prerequisites, file locations or deployment limits in long paragraphs. Keep the necessary safety checks visible at every hardware test. Teach the current approved workflow (historical methods belong in maintenance notes or references, not the beginner instructions).

When instructing a beginner to build or deploy with the robot disabled, explicitly say to leave Driver Station in Disabled (do not press Enable). Distinguish build-only intermediate examples from code approved for deployment. Use a consistent sign convention for forward joystick input and distinct example numbers for deadband and output limit; neither number is a universally safe default. Check each new concept against the actual prerequisite path, not just whether it appears elsewhere in the curriculum.

The build also checks that explicit recap links and glossary markers point to material already introduced in the current lesson, an earlier lesson of the same objective, or a direct/transitive prerequisite objective. Optional forward references or optional debugging practice may use ordinary inline links instead; label them as optional. The check cannot detect unfamiliar Java concepts that are not marked or linked, so authors must still audit each lesson. Keep stable lesson IDs when relocating first explanations or changing dependencies.

### Beginner wording and example status

- Explain what a code token **is**, then what it does. A variable identifier is the name of a variable or field, not the object/value itself; a method identifier is the name of a method; a class name identifies a type. For example, `announced` is the name of a Boolean field used as a flag, not simply “a flag.”
- Use inline code for identifiers, keywords, literal values, Java expressions, filenames when referring to code, and verbatim build/compiler messages (e.g. `';' expected`, `BUILD FAILED`). Use backticks in error headings as well; ordinary symptoms remain prose.
- Give each example an explicit status before its code. For a read-only comparison, use **Illustration only — do not add the following code to your project.** Set the code block copy option to false, label its header “Illustration only — do not add to Robot.java,” and name the working code that should remain. For an intermediate build exercise, use **Build only — do not deploy or enable the robot.** For runnable hardware instructions, explicitly state the approved deployment and test procedure.
- Name the exact code, method, field, example or step that the student must keep, add, replace or remove. Avoid ambiguous instructions such as “read that example,” “remove this,” or “don't run the previous version.” Don't use a pronoun where multiple code blocks, values, or actions could be its referent.

### Optional cumulative reference

For the final lesson of an objective, an optional `## Reference checkpoint` section renders as a closed-by-default accordion before completion criteria. Use explanatory prose and one Java code block with metadata `"copy": false`. Show the pieces assembled in that objective, not a replacement for the student's project. Explicitly identify omitted initialization/imports, existing code and mentor-approved settings that must be kept. Use a reference to compare the result, not an extra required exercise.

### Teach enough code for FRC

The academy teaches students to understand, adapt and safely test real FRC robot programs, including code templates and shared existing repositories. It is not a general-purpose Java bootcamp. Teach foundational Java concepts when they unblock a useful robot goal; put deeper language or framework details in optional hints, references or future lessons when appropriate.

Use two complementary lesson patterns:

- **Build → Explain → Experiment:** introduce a small new concept by adding it to familiar working code.
- **Observe → Deconstruct → Experiment:** for a more complex combination of familiar concepts or vendor/API boilerplate, provide the complete working example with precise placement and required safety checks, observe the approved behavior, explain the functional sections, then offer goal-oriented changes. Intermediate or illustrative examples must not be deployed. Do not expect students to independently reinvent library configuration or established robot code. Give students agency to modify behavior with meaningful, mentor-approved experiments; preserve all safety and validity guards.

### First-year core and archived subjects

Curriculum > subjects > lessons. First-year subjects emphasize reading, adapting and safely testing templates. Preserve detailed or deferred lessons in archive/<subject>/XX-<original-filename>.md, retaining the source ID, front matter and original text, with the archived curriculum metadata for restoration. Archives are not included in the lesson compiler or student navigation. Retain original assets and record original paths; do not link archived IDs as prerequisites of active lessons. Use the same ID when restoring an archived lesson to the appropriate active subject if feasible. Archived progress IDs are retained in browser storage but excluded from active progress.

## First-year section organization and shared training project

Curriculum > year > section > subject (the existing objective ID in the runtime schema) > lesson. The sections array in curriculum.json assigns each active subject to its section and declares manually placed nodes for the local progression map. Links between nodes use direct prerequisite IDs within that section; cross-section prerequisites still govern eligibility but are not drawn across the collapsed section boxes. Planned Section 3 labels are informational, not active lessons. Optional AM is outside the first-year completion total. Keep stable lesson IDs if moving lessons or renumbering filenames; archive superseded source with XX- filenames.

Section 1 is student-built TimedRobot motor/controller/tank work. Section 2 starts with a personal copy of a separate mentor-maintained GitHub template, then electrical integration, read-only Elastic, distance and encoder feedback. The student's remote must belong to their own approved account. No merges to the master are required. Section 3 transitions to command-based work. Do not teach students to construct the dashboard in the first-year core.

The consolidated examples/training/Robot.java and README are draft source and telemetry contract, not a released Gradle project. Validate on the real legacy roboRIO boards first. Do not replace existing approved examples or training/competition repositories with an unverified draft. Retain the original detailed lessons and read-only fallback examples.

Navigation revision: use a collapsible section/subject/lesson list in the existing sidebar, not a large in-page graph. Section membership and optional status come from curriculum.json; the stored node positions are retained for possible future dependency visualization but are not rendered. Optional subjects (BG, DBG and AM) remain available, with normal prerequisites and saved completion, but do not count against core first-year progress. The required GS and TP lessons still teach Git commit/push/pull.
