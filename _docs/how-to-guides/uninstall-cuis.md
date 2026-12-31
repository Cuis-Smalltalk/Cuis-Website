---
title: Uninstall Cuis
description: "Remove Cuis from your computer, and keep your work."
---

Cuis doesn't touch anything else on your system.

## If you installed it with Homebrew or Chocolatey

Uninstall cuisenv. Your projects stay where they are, each with its Cuis.

On macOS and Linux:

```console
brew uninstall cuisenv
```

On Windows, in a terminal as administrator:

```console
choco uninstall cuisenv
```

To remove Cuis from a project too, save your work in packages and delete its `.cuis` folder.

## If you cloned it or downloaded the Zip

Delete the Cuis folder. That's all.

Your work stays in the [`-UserFiles` folder]({{ "/documentation/reference/directory-structure" | relative_url }}#directoryentry-userbasedirectory) next to it.
