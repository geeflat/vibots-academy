# Vi-Bots Programming Academy — local interface prototype
December 30, 2026

## Open locally
Extract the ZIP into your desktop Curriculum folder and double-click `index.html`. No server, account, internet connection, or install is needed to view pages. Links to external documentation require internet access. Student progress is saved locally in the browser where storage is supported; progress is only a preview, not a competency or safety certification.

## Three separate layers
- `theme.css`: shared appearance (colors, typography, spacing, responsive layout). Change the CSS variables at the top to update the entire academy.
- `content.js`: structured data for objectives, lesson ordering, lesson prose, examples, glossary, references, screenshot filenames and troubleshooting. IDs remain stable when titles or order change. This is editable data, not page logic.
- `app.js`: common template and behavior (navigation, glossary, local progress, optional troubleshooting, image rendering).
- `index.html`: page shell shared by all lessons.
- `assets/`: official Vi-Bots brand files and actual screenshots.

This proof of concept uses plain HTML/CSS/JavaScript so it can be hosted later on GitHub Pages without a backend or build tools. Per-lesson files and a manifest can replace the single content file when the curriculum grows. The student-facing roadmap is intentionally separate from the competency dependency network; the preview has only selected objectives.

## Branding
The current 5167 text treatment is provisional; it is not an official logo. Save the actual team logo as `assets/logo.png` and it will replace the temporary 5167 mark automatically. Add official team photos only where helpful, rather than decorative imagery on every page.

## Real screenshot capture list
Use the approved, clearly identified WPILib season; capture each interface using the actual training laptop. PNG files should be at a readable resolution. Crop unrelated windows, accounts, tokens, personal/school identifiers and network details.

| File in assets/ | Capture |
|---|---|
| 01-start-menu.png | Windows Start menu showing assigned WPILib VS Code |
| 02-vscode-open.png | VS Code immediately after opening |
| 03-wpilib-commands.png | WPILib commands in command palette |
| 04-create-command.png | WPILib: Create a new project command |
| 05-template.png | Project template/language selector |
| 06-project-settings.png | Name, folder, team number, desktop support settings |
| 07-open-project.png | Created FirstMotor project open in Explorer |
| 08-build-result.png | Successful WPILib build output |
| 09-source-control.png | Source Control before initialization |
| 10-initialize-repository.png | Source Control after initialization |
| 11-review-changes.png | Changed files before staging |
| 12-first-commit.png | Initial working commit |
| 13-publish-github.png | Publish dialog with account details removed |
| 14-robot-java.png | Robot.java and Explorer |

The pages show a labeled placeholder when an actual asset is missing. No simulated or invented screenshots.

## Validation / next work
This is a page design prototype, not a completed Getting Started objective. The project setup and Git workflow were checked against 2026 WPILib project creation documentation and VS Code source-control quickstart. The first motor pages are illustrative and haven't been built on a physical rig. 2027 Systemcore creation/deployment, Driver Station, connecting, safety onboarding, simulation, and later motor initialization/run tasks still require validated lessons. Follow matching hardware/season profiles, mentor approvals and school's account rules. Avoid treating the draft progress count as completion of the full objectives.
