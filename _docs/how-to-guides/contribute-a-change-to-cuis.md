---
title: Contribute a change to Cuis
description: "Change the Cuis base image, review what you changed, save it as a ChangeSet and send it."
---

{% include toc.html %}

## Making the change

Change the code of Cuis in a **Browser**. What is not in a Package is [automatically captured in a *ChangeSet*]({{ "/documentation/explanation/packages-changesets-and-git" | relative_url }}#the-changesets-of-cuis-core).

## Checking where your code went

Opening a **Change Sorter** will show the CuisCore change set. This is useful, for example, to check that no code that was intended for a Package ends up here by mistake (because of the wrong class or method category). But it is also useful when doing changes to the base system.

**It is best to rename it, replacing *'CuisCore'* with some meaningful name.**

## Saving it to a file

When the changes to the base system are complete, it is a good time to review the CuisCore change set and maybe remove from it changes that we don't want to keep (for example, experiments, halts, etc). Then, just do right click / 'File out, start a new cs'. This saves the *ChangeSet* on disk. It also removes it from the **ChangeSorter** (but it doesn't remove any code). This is good, because the next changes done will end in a new CuisCore change set, and there's no risk of having undesired changes in the old one.

As changes to the base image progress, and several CuisCore *ChangeSets* are saved to disk, these numbered files are created in sequence. They will be ready to be loaded back in proper order in a fresh Cuis image, or to be sent to Cuis maintainers for integration in the update stream and in next releases of Cuis.

## Sending it

[Contributing to Cuis]({{ "/community" | relative_url }}#contributing-to-cuis) explains how to send it to the mailing list.
