---
id: "dbg-syntax"
label: "DBG-02"
objective: "dbg"
maintenance: {"profile": "roborio-2026","dependencies": ["Java","WPILib 2026 build tools"],"reviewed": "2026-12-30","status": "documentation-checked; student workflow validation pending"}
---

# Match brackets and semicolons

## What you'll learn

Identify common problems with the structure of Java code.

## Why we're learning this

Java needs to know where instructions and blocks end. One missing bracket can make a whole file appear broken.

## Tools you'll use

- WPILib VS Code
- Separate Java practice project (no robot connection)

## Remember from previous lessons

- [Read your first build error](#dbg-read)

## Steps in this lesson

### Look at a complete block

Curly brackets surround a block of code. Here the outer brackets enclose a class (a named container for related code and data), and the inner brackets enclose a method (a named block of code). A semicolon ends the print instruction.

<!-- code: {"file": "Illustration only — not Robot.java","copy": false,"highlights": [{"from": 2,"to": 4}],"highlightLabel": "The method is inside the class."} -->
```java
class Practice {
    void sayHello() {
        System.out.println("Hello");
    }
}
```

### Find the unmatched bracket

In your separate practice project, click beside a curly bracket in Robot.java and inspect its matching bracket in the editor. Remove only the last closing curly bracket of Robot.java, save and build. Find the first relevant error. Restore the bracket and rebuild; do not deploy.

### Check the surrounding code

When you see an illegal start of expression or a similar syntax error, inspect the line before it and the surrounding bracket pairs. Indentation helps you see which blocks are inside others, but Java uses the brackets, not indentation, to determine the structure.

## Get an error?

### The underline is on the next line

Check the previous line and surrounding brackets. The compiler might notice the missing symbol later.

## Ready to move on?

- I can locate matching curly brackets.
- I repaired a missing closing bracket and rebuilt.

## Further reading

- [WPILib 2026 building robot code](https://docs.wpilib.org/en/2026/docs/software/vscode-overview/deploying-robot-code.html)
