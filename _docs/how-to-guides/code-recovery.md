---
title: Recover your code
description: "Get back the work of a session from the files where Cuis keeps it."
---

Cuis writes the work of each session to [a file of its own]({{ "/documentation/reference/directory-structure" | relative_url }}#files-where-cuis-keeps-your-code), in the `-UserFiles/UserChanges` folder. If you open Cuis with [cuisenv](https://github.com/Cuis-Smalltalk/cuisenv), that folder is `UserChanges`, in your project.

To recover our code, the <kbd>recent changes</kbd> button in **FileList** (<kbd>all changes</kbd> for the numbered files) will open a **ChangeList** on the selected file. This tool lets you review your work. For this, you can compare the various versions of methods in the file with their in-memory counterpart, filter them according to several criteria, load them as desired, etc.
