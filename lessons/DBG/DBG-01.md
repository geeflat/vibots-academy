---
id: "dbg-read"
label: "DBG-01"
objective: "dbg"
maintenance: {"profile": "roborio-2026","dependencies": ["Java","WPILib 2026 build tools"],"reviewed": "2026-12-30","status": "documentation-checked; student workflow validation pending"}
---

# Read your first build error

## What you'll learn

Recognize a useful error message and identify where to look.

## Why we're learning this

A failed build is a clue. Reading it saves time compared with changing code at random.

## Tools you'll use

- WPILib VS Code
- Separate Java practice project (no robot connection)

## Remember from previous lessons

- [Open and build your project](#gs-open-project)

## Steps in this lesson

### Start from a working project

Use a separate Java practice project, not the competition code. Build on the laptop only; do not deploy. First build the unchanged Java template and confirm `BUILD SUCCESSFUL`.

### Introduce one small error

Open `Robot.java`. Find a non-comment line beginning with `import` and ending in a semicolon. Remove just that semicolon and save. An import makes a class from another package easier to refer to; the semicolon ends the instruction.

### Read the first useful error

Run Build Robot Code. In the terminal, look above `BUILD FAILED` for a filename, line number and explanation. VS Code may underline the problem and show it in Problems. An error such as `';' expected` may point at or just after the missing character. Restore the semicolon, save and build again.

## Get an error?

### There are many errors

Start with the earliest relevant error in your code. One missing character can cause several follow-on messages.

## Ready to move on?

- I intentionally produced a build error in a separate project.
- I found its location, repaired it and built successfully.

## Further reading

- [WPILib 2026 building robot code](https://docs.wpilib.org/en/2026/docs/software/vscode-overview/deploying-robot-code.html)
