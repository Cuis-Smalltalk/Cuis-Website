---
title: Packages, ChangeSets and Git
description: "Where your code goes, where changes to Cuis go, and why version control is left to Git."
---

{% include toc.html %}

## Packages and ChangeSets

Cuis includes tools and procedures for managing Smalltalk code. Central to this is the management of Packages and Package Files (.pck), and ChangeSets and ChangeSet files (.cs.st).

Code that is not part of the Cuis Core image itself, like applications, frameworks and libraries, should be stored in *Packages*. See [Package files]({{ "/documentation/reference/package-files" | relative_url }}) and [Install code from a file]({{ "/documentation/how-to-guides/install-code-from-a-file" | relative_url }}).

Cuis saves each package to its own file. Handling Packages like this, Cuis behaves as a sort of document editor (like, for example, a regular text editor) whose documents are *Package* files *(.pck.st)*.

New code that is meant as patches, fixes or additions, that could eventually become part of Cuis itself, is not part of any *Package*, and is therefore automatically stored in *ChangeSets*. See [Contribute a change to Cuis]({{ "/documentation/how-to-guides/contribute-a-change-to-cuis" | relative_url }}).

The way *ChangeSets* are created and managed in Cuis is different from Squeak. This was done to make ChangeSets a good way to manage changes to the base Cuis Core image, while keeping code in Packages out of the way, so they don't get mixed together.

## The ChangeSets of Cuis Core

What is not in a Package belongs (at least temporarily) to the Cuis Core image. Such code is automatically captured in a *ChangeSet*.

The ChangeSet for Core changes is created automatically and named like *"1243-CuisCore-JuanVuletich-2012Apr03-22h50m"*. The number at the beginning is the next number for the Cuis update stream, and is provided only as a suggestion. The "CuisCore" part is to reveal that the code belongs in the base image and not in some package. Then we have author name and date / time of creation.

These *ChangeSets* are created automatically. There is no longer a way to manually create them, or make them "current" or "active". These *ChangeSets* will not capture any code that belongs in a Package.

Now, we can do changes both to the base system and to a number of packages, all in the same session, without having to be careful about selecting the proper change set before saving a method: **The code is automatically added to the proper *Package* or *ChangeSet*, simply following the class or method category.** Gone are the days of messed up change sets and lost code!

## Versions are left to Git

Cuis doesn't do version control by itself: it doesn't keep previous versions of Packages, ancestries, etc. If versioning of Packages is desired, the best is to use an external versioning file repository, such as Git or Mercurial. This is not unlike using Git or GitHub with a file-based development environment such as Eclipse or a text editor. Like Cuis, these tools don't do version handling themselves, they just load and save files, and let Git do its magic.

The Cuis project is hosted on [GitHub](https://github.com), as most projects related to Cuis.

The guiding principle is to *not duplicate concepts and behavior*. We use GitHub to host, version, diff and merge external packages (.pck files), i.e. code that is maintained independently and outside Cuis.

Package files need to be simple text files. Cuis code files are uncompressed, encoded in UTF-8, and use the LF (ASCII 10) newline convention. This means they are Git friendly: Git/GitHub can diff versions, merge branches, and browse them with syntax highlighting.

To version your project, see [Keep a project in Git]({{ "/documentation/how-to-guides/keep-a-project-in-git" | relative_url }}).
