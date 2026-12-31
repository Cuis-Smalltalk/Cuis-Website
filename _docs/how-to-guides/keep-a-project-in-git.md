---
title: Keep a project in Git
description: "What to commit, the everyday steps, and how to get GitHub to recognize your code."
---

{% include toc.html %}

## What to commit

[cuisenv](https://github.com/Cuis-Smalltalk/cuisenv) keeps the version of Cuis that a project uses in its `.cuis-version`. If yours doesn't have one, see [Add Cuis to an existing project]({{ "/documentation/how-to-guides/add-cuis-to-an-existing-project" | relative_url }}).

Commit `.cuis-version` and your package. Git already leaves out Cuis and the packages you download with `cuisenv clone`.

Cuis also writes files of its own in the project: a [log of your changes]({{ "/documentation/how-to-guides/code-recovery" | relative_url }}), a log of errors and your preferences. And each time you save a package, it keeps the previous file next to it. Add them to your `.gitignore`:

```text
UserChanges/
Logs/
UserPrefs.txt
*.pck.*.st
```
{: data-file=".gitignore"}

`.cuis-version` doesn't include the packages you [downloaded from other repositories]({{ "/documentation/how-to-guides/use-a-package" | relative_url }}#a-package-from-another-repository). List their `cuisenv clone` commands in the README of your project.

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#lightbulb" | relative_url | cache_bust }}"></use></svg>

The recommendation is to use a GitHub repository with a name beginning with `Cuis-Smalltalk-`, so it will be easy for anybody to find it.

</div>

## Working on it every day

What follows is the suggested procedure for using Git/GitHub to host external packages, and store their version history. Usually do this every day.

1. Set up Git repositories for your packages (if not already done).
2. Download the external packages they need from their Git repositories, with `cuisenv clone` (if not already done).
3. Open Cuis with your package loaded, as in `cuis -r MyPackage`. It starts with a standard (i.e. fresh) Cuis image. **Never save the image.** If you don't use cuisenv, open Cuis and [install your packages]({{ "/documentation/how-to-guides/install-code-from-a-file" | relative_url }}) from their Git repositories.
4. Develop. Modify and/or create packages.
5. Save own packages (to Git repositories). It is good to save them from time to time, to reduce the risk of losing code.
6. Git add / commit / push as appropriate.
7. Save changes that are not part of any package. These are automatically captured in numbered [ChangeSets]({{ "/documentation/how-to-guides/contribute-a-change-to-cuis" | relative_url }}), separated from changes to packages.
8. Exit the image. Usually without saving.

To run your tests on every push, see [Run your tests on GitHub Actions]({{ "/documentation/how-to-guides/run-your-tests-on-github-actions" | relative_url }}).

## Letting GitHub recognize your code as Smalltalk

GitHub uses the `.st` extension for both Smalltalk and StringTemplate, and guesses the language of each file from its contents. Sometimes it guesses wrong, and your repository shows up as StringTemplate.

This matters because only code recognized as Smalltalk gets proper syntax highlighting.

To set the language yourself, add a `.gitattributes` file at the root of your repository with this line:

```text
*.st linguist-language=Smalltalk
```
{: data-file=".gitattributes"}
