---
title: Use a package
description: "Load the packages that come with Cuis, and download the ones that don't."
---

{% include toc.html %}

The Cuis base image includes only kernel functionality, very basic libraries, and development tools. Everything else comes in Packages that you load when you need them.

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#lightbulb" | relative_url | cache_bust }}"></use></svg>

Don't forget to check the [Packages]({{ "/packages" | relative_url }}) section when searching for useful packages for Cuis!

</div>

A package is loaded with `Feature require:` and its name, which is the name of its `.pck.st` file.

## A package that comes with Cuis

You can load the packages in the `Packages` folder like this:

```smalltalk
Feature require: 'Sound'.
Feature require: 'WebClient'.
Feature require: 'JSON'.
```

## A package from another repository

A package from another repo needs to be in your project first.

You need [cuisenv](https://github.com/Cuis-Smalltalk/cuisenv) and a project with its own Cuis. If yours doesn't have one, see [Add Cuis to an existing project]({{ "/documentation/how-to-guides/add-cuis-to-an-existing-project" | relative_url }}). You can also do it [without cuisenv](#without-cuisenv).

In the project folder, download the package's repository:

```console
cuisenv clone Cuis-Smalltalk-Regex
```

The name alone is for the repositories of the Cuis Smalltalk organization. For another GitHub account, add its user, as in `user/MyPackage`. For anywhere else, use the whole address, as in `https://example.com/MyPackage.git`.

Then load it by name:

```smalltalk
Feature require: 'Regex-Core'.
```

`Feature require:` also loads the packages that a package requires. If they live in other repositories, download those too.

You can also install a `.pck.st` file from any folder with the FileList. See [Install code from a file]({{ "/documentation/how-to-guides/install-code-from-a-file" | relative_url }}).

### Without cuisenv

From the folder that contains your Cuis folder, clone the repo of the package, or download it as a ZIP and unzip it there:

```console
git clone https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Regex
```

Both folders end up side by side:

```tree
MyProject/
├── Cuis-Smalltalk-Dev/
└── Cuis-Smalltalk-Regex/
    └── Regex-Core.pck.st
```

And you load it by name, as above. If the packages it requires live in other repos, clone those too.

The [directory structure of Cuis]({{ "/documentation/reference/directory-structure" | relative_url }}#directoryentry-projectbasedirectory) describes the folders where `Feature require:` looks for packages.

<div class="note" markdown="1">
<svg class="icon"><use href="{{ "/assets/icons.svg#lightbulb" | relative_url | cache_bust }}"></use></svg>

Want the official packages at hand? Run `clonePackageRepos.sh` from your Cuis folder: it clones the package repos of the Cuis Smalltalk organization next to it.

</div>

## Requiring it from your package

At <kbd>World</kbd> / <kbd>Open</kbd> / <kbd>Installed Packages</kbd>, select your package, click on <kbd>add requirement</kbd> and choose the one it needs. Then save your package. See [Package files]({{ "/documentation/reference/package-files" | relative_url }}) for the versions it accepts.

Did you write a package others could use? See [Register your package]({{ "/documentation/how-to-guides/register-your-package" | relative_url }}).
