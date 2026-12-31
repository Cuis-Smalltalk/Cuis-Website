---
title: Open a project that already uses Cuis
description: "Open a cloned project with the version of Cuis and the packages it needs."
---

You need [cuisenv](https://github.com/Cuis-Smalltalk/cuisenv). If you don't have it, [install it]({{ "/documentation/get-started/" | relative_url }}).

1. Check that the project has a `.cuis-version`. If it doesn't, see [Add Cuis to an existing project]({{ "/documentation/how-to-guides/add-cuis-to-an-existing-project" | relative_url }}).

2. Look in its README for the packages it takes from other repositories, and [download them]({{ "/documentation/how-to-guides/use-a-package" | relative_url }}#a-package-from-another-repository).

3. In the project folder, open Cuis with its package loaded. The first time, it downloads the version of Cuis the project uses.

   ```console
   cuis -r MyPackage
   ```
