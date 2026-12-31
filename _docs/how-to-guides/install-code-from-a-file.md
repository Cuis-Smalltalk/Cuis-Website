---
title: Install code from a file
description: "Use the FileList to install a package, a ChangeSet, or only some of their changes."
---

{% include toc.html %}

## Installing a package

To install packages *(.pck.st files)* in Cuis, use the **FileList**, navigate to the appropriate directory (any folder on disk, or in a GitHub repository, etc.), select the package file and click on <kbd>install package</kbd>.

To load a package by its name instead, see [Use a package]({{ "/documentation/how-to-guides/use-a-package" | relative_url }}).

## Installing a ChangeSet

<div class="note debugger" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#triangle-alert" | relative_url | cache_bust }}"></use></svg>

Usually any ChangeSets should be installed before doing changes to the image. The reason is that an installed ChangeSet could overwrite changes done by you, or packages you have installed. If this is the case, the affected packages would appear as dirty, and your change set would include any installed changes (that don't belong in a package). Be careful when saving packages or change sets if this was the case!

</div>

In the **FileList**, select the ChangeSet file *(.cs.st)* and click on <kbd>install</kbd>.

<kbd>install</kbd> loads all the code in the file into a separate, new *ChangeSet* object (viewable in the **ChangeSorter** tool). This is appropriate for loading Cuis updates, or other code that we are not authoring, as it doesn't add new items (class or method definitions) to the current ChangeSet used to record the changes we make to Cuis.

## Cherry picking individual changes from ChangeSet or Package files

Additionally, you can study a Package (.pck.st) or ChangeSet (.cs) file without installing it. To do this, use the **FileList**, navigate to the appropriate directory, select the file and click on <kbd>pck contents</kbd> for a Package, or <kbd>all changes</kbd> for a ChangeSet. You will get a **ChangeList** tool with the contents of the file. You can select each change, to see the code, and compare it with what is currently loaded in the system (if that is the case). You can also apply various filters on the list. See the right-click menu.

Once you have one or more changes selected, you can do right-click / 'File In selections'. Changes that belong in a package that is already there will be captured by that package, which will now be dirty. Code that doesn't belong in a loaded package will be included in the current *ChangeSet*, together with code you save in a **Browser**. A new *Package* or *ChangeSet* will *not* be created.

This is especially useful when reviewing code, or when we are combining code from more than one source into a single *ChangeSet* or *Package*.
