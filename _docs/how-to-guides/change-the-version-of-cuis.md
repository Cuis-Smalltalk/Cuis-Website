---
title: Change the version of Cuis
description: "Move a project to a newer Cuis, or to any other version."
---

<div class="note debugger" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#triangle-alert" | relative_url | cache_bust }}"></use></svg>

Changing the version replaces the project's Cuis, including the images you saved. Save your work in packages first.

</div>

In the project folder, run [`cuisenv use`](https://github.com/Cuis-Smalltalk/cuisenv) with the version you want. For the latest one, use `master`:

```console
cuisenv use master
```
