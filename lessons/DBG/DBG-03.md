---
id: "dbg-scope"
label: "DBG-03"
objective: "dbg"
maintenance: {"profile": "roborio-2026","dependencies": ["Java","WPILib 2026 build tools"],"reviewed": "2026-12-30","status": "documentation-checked; student workflow validation pending"}
---

# Put code in the right place

## What you'll learn

Recognize a name that cannot be found because it is in the wrong block.

## Why we're learning this

Some information must be available in more than one part of the robot program. Where we put a declaration matters.

## Tools you'll use

- WPILib VS Code
- Separate Java practice project (no robot connection)

## Remember from previous lessons

- [Match brackets and semicolons](#dbg-syntax)

## Steps in this lesson

### Compare two locations

A variable is a named place for information. Here int means a whole number, count is the name and = 1 gives it an initial value. A variable declared inside a method is local to that block. The second method below cannot see count.

<!-- code: {"file": "Illustration only — not Robot.java","copy": false,"highlights": [{"from": 3,"to": 3},{"from": 6,"to": 6}],"highlightLabel": "count is local to first(), so second() cannot see it."} -->
```java
class Practice {
    void first() {
        int count = 1;
    }
    void second() {
        System.out.println(count);
    }
}
```

### Place the shared value in the class

If both methods intentionally need the same information, declare it in the class, outside the methods. This is called a field. Here private limits direct access to the declaring class. Use a local variable when only one method needs it.

<!-- code: {"file": "Illustration only — not Robot.java","copy": false,"highlights": [{"from": 2,"to": 2}],"highlightLabel": "The shared declaration is now outside both methods."} -->
```java
class Practice {
    private int count = 1;
    void first() {
    }
    void second() {
        System.out.println(count);
    }
}
```

### Recognize this in robot code

A cannot find symbol error can mean a name is misspelled, not imported, not declared, or declared in a block where the current code cannot access it. Java also distinguishes upper and lowercase. Check the name and where it is declared before changing anything.

## Get an error?

### `Cannot find symbol`

Check spelling, letter case, imports and the declaration's location.

## Ready to move on?

- I can explain why the first example cannot find count.
- I can point out where the shared declaration belongs.

## Further reading

- [WPILib 2026 building robot code](https://docs.wpilib.org/en/2026/docs/software/vscode-overview/deploying-robot-code.html)
