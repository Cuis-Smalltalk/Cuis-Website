---
title: Add Cuis to an existing project
description: "Give a project its own Cuis with cuisenv, so everyone who works on it uses the same version."
---

You need [cuisenv](https://github.com/Cuis-Smalltalk/cuisenv). If you don't have it, [install it]({{ "/documentation/get-started/" | relative_url }}).

If the project already has a `.cuis-version`, see [Open a project that already uses Cuis]({{ "/documentation/how-to-guides/open-a-project-that-already-uses-cuis" | relative_url }}).

1. In the project folder, add the latest Cuis:

   ```console
   cuisenv use
   ```

   For another version, add a tag, branch or commit of [Cuis-Smalltalk-Dev](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev), as in `cuisenv use BaseForCuis7.10`.

   `cuisenv` writes the version in `.cuis-version`.

2. If your packages require others that don't come with Cuis, [download them]({{ "/documentation/how-to-guides/use-a-package" | relative_url }}#a-package-from-another-repository).

3. Open Cuis with your package loaded. It can be in any folder of the project:

   ```console
   cuis -r MyPackage
   ```

4. Commit `.cuis-version`, and complete your [`.gitignore`]({{ "/documentation/how-to-guides/keep-a-project-in-git" | relative_url }}#what-to-commit).
