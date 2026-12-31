---
title: Use another VM
description: "Run Cuis on a newer build of the Open Smalltalk VM, or on one you built yourself."
---

{% include toc.html %}

Cuis runs on the [Open Smalltalk](https://opensmalltalk.org) VM, and comes with its latest release.

## Use a newer build

If you want to use a newer, unreleased build of the OpenSmalltalk VM, you can grab it from [Open Smalltalk Builds](https://github.com/OpenSmalltalk/opensmalltalk-vm/actions). You can replace the included VM in the `CuisVM.app` folder, or you can store it elsewhere and adapt the `RunCuisOnLinux.sh`, `RunCuisOnMac.sh` or `RunCuisOnWindows.bat` scripts.

## Build your own VM

If you are comfortable using Linux tools (`gcc`, `make`, `ld`), you can build the OpenSmalltalk VM yourself.

This may be helpful to obtain a VM for a platform which is supported, but not part of the official release builds. For example, Linux on RiscV64.

The process is basically:

```console
git clone --depth 1 https://github.com/OpenSmalltalk/opensmalltalk-vm
cd opensmalltalk-vm/building/linux64ARMv8  # pick os+cpu
# read HowToBuild to get required libraries
cd squeak.cog.spur/build    # or squeak.stack.spur/build
./mvm
# Answer `y` to "clean?"
```

- `stack`: bytecode interpreter.
- `cog`: JIT compiler (faster).

If you build a 64-bit VM, don't forget to use the 64-bit image: e.g. `Cuis-Smalltalk-Dev/Cuis6.0-5542.image`.

To put together the VMs of several platforms, see [Build the multiplatform VM bundle]({{ "/documentation/how-to-guides/build-the-multiplatform-vm-bundle" | relative_url }}).
