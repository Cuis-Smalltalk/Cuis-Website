---
title: Register your package
description: "List your package on the Packages page of this site."
---

The [Packages]({{ "/packages" | relative_url }}) page lists the GitHub repositories with the topic `cuis-smalltalk-package`. So you only need to add the topic to your repository to register it. Not on GitHub yet? See [Keep a project in Git]({{ "/documentation/how-to-guides/keep-a-project-in-git" | relative_url }}).

1. On the page of your repository on GitHub, click the gear next to **About**.

   <figure><img src="{{ "/assets/imgs/docs/packages/steps-to-register/step01.png" | relative_url }}" alt="The gear next to About, on the page of a repository on GitHub, marked with a 1" width="481"></figure>

2. In **Edit repository details**:

   1. Write a **Description**. It's what people will read on the card of your package.
   2. In **Topics**, add `cuis-smalltalk-package`.
   3. Click <kbd>Save changes</kbd>.

   <figure><img src="{{ "/assets/imgs/docs/packages/steps-to-register/step02.png" | relative_url }}" alt="The Edit repository details dialog, with Description, Topics and Save changes marked with 1, 2 and 3" width="652"></figure>

Your package will appear with the name of its repository, without `Cuis-Smalltalk-` or `Cuis-` at the start: `Cuis-Smalltalk-Regex` appears as Regex.

Repositories with the same package name, ignoring case, are one package, with a single card that lists them all: `Cuis-Smalltalk-Regex` and `regex` both show up as Regex. That's how a fork appears next to its original, since it keeps the same name.

Want to take your package off the list? Just remove the topic.

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#info" | relative_url | cache_bust }}"></use></svg>

The list is updated every hour, and each time the site is updated.

</div>
