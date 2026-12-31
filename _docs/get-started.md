---
permalink: /documentation/get-started/
title: Get started
description: "Install Cuis and open it for the first time."
---

Already running Cuis? Skip to [Tutorials]({{ "/documentation/tutorials/" | relative_url }}).
{: .skip}

<div class="setup" markdown="1">

<div class="choices" hidden>
  <div class="choice-group">
    <span id="choice-os">I’m on</span>
    <div class="choice" role="group" aria-labelledby="choice-os">
      <button type="button" data-set="os" value="mac">macOS</button>
      <button type="button" data-set="os" value="linux">Linux</button>
      <button type="button" data-set="os" value="windows">Windows</button>
    </div>
  </div>
  <div class="choice-group">
    <span id="choice-method">and I’ll use</span>
    <div class="choice" role="group" aria-labelledby="choice-method">
      <button type="button" data-set="method" data-os="mac linux" value="cuisenv">Homebrew</button>
      <button type="button" data-set="method" data-os="windows" value="cuisenv">Chocolatey</button>
      <button type="button" data-set="method" value="git">Git</button>
      <button type="button" data-set="method" value="zip">Zip</button>
    </div>
  </div>
</div>

1. {: data-os="mac linux" data-method="cuisenv"} Install [cuisenv](https://github.com/Cuis-Smalltalk/cuisenv) with [Homebrew](https://brew.sh):

   ```console
   brew install cuis-smalltalk/tap/cuisenv
   ```

1. {: data-os="windows" data-method="cuisenv"} Open a terminal as administrator, and install [cuisenv](https://github.com/Cuis-Smalltalk/cuisenv) with [Chocolatey](https://chocolatey.org/install):

   ```console
   choco install cuisenv
   ```

1. {: data-method="cuisenv"} Open a terminal in the folder where you keep your projects, and create one with its own Cuis:

   ```console
   cuisenv init my-app
   cd my-app
   ```

1. {: data-method="cuisenv"} Open Cuis:

   ```console
   cuis
   ```

1. {: data-method="git"} Clone Cuis:

   ```console
   git clone --depth 1 https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev.git
   ```

   You only get the latest commit. To get the full history, run `git fetch --unshallow` in the Cuis folder.

1. {: data-os="mac" data-method="git"} Open Cuis:

   ```console
   cd Cuis-Smalltalk-Dev
   ./RunCuisOnMac.sh
   ```

   You can also double click `RunCuisOnFinder.command`.

1. {: data-os="linux" data-method="git"} Open Cuis:

   ```console
   cd Cuis-Smalltalk-Dev
   ./RunCuisOnLinux.sh
   ```

1. {: data-method="zip"} [Download](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/archive/refs/heads/master.zip) Cuis and unzip it.

1. {: data-os="mac" data-method="zip"} Open a terminal on the Cuis folder and run this, so macOS lets you open it:

   ```console
   ./unquarantine.sh
   ```

1. {: data-os="mac" data-method="zip"} Double click `RunCuisOnFinder.command`.

1. {: data-os="linux" data-method="zip"} Open a terminal on the Cuis folder and run:

   ```console
   ./RunCuisOnLinux.sh
   ```

1. {: data-os="windows" data-method="git zip"} In the Cuis folder, double click `RunCuisOnWindows.bat`.

</div>
<script src="{{ "/assets/get-started.js" | relative_url | cache_bust }}"></script>

You are running the [rolling release]({{ "/documentation/explanation/why-the-rolling-release" | relative_url }}) of Cuis.

## Find your way around

- Take the [Quick UI Tour](https://github.com/DrCuis/Tutorials/tree/main/100-Quick-Tour).
- Open the Terse Guide, a handy guide and reference, from <kbd>World Menu</kbd> > <kbd>Help</kbd> > <kbd>Terse Guide to Cuis</kbd>.
