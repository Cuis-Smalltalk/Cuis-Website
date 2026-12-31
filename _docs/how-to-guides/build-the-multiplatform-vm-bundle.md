---
title: Build the multiplatform VM bundle
description: "Bundle the VMs of every platform into the CuisVM.app that comes with Cuis."
---

{% include toc.html %}

## Create a Mac Unified VM

This procedure builds a Mac VM that includes both the Apple Silicon and Intel binaries and runs natively on both flavors of Mac hardware. This Mac Unified VM is the base of the MultiPlatform Cuis VM Bundle.

1. Build or download Mac VM builds from <https://github.com/OpenSmalltalk/opensmalltalk-vm/actions> or from <https://github.com/OpenSmalltalk/opensmalltalk-vm/releases>. Use `squeak.cog.spur_macos64x64.dmg` and `squeak.cog.spur_macos64ARMv8.dmg`.
2. Create folder `CuisVMBundle`. `cd` to it.
3. Create a folder named after the date of the VM builds, like `2026-04-20` (yes, you're likely to repeat all this in the future). `cd` to it.
4. Add [`unify.sh`](https://github.com/Cuis-Smalltalk/Cuis-Smalltalk-Dev/blob/master/unify.sh) there.
5. Create subfolder `ARM`, containing ARM `Squeak.app` (Mount dmg. Drag `Squeak.app` to `ARM` folder).
6. Create subfolder `Intel`, containing Intel `Squeak.app` (Mount dmg. Drag `Squeak.app` to `Intel` folder).
7. Create folder `Unified`.
8. Run `./unify.sh`.

   If you get a message such as "You have not agreed to the Xcode and Apple SDKs license..." you may need to `sudo xcodebuild -license`, then "agree" or whatever Apple comes up with next.

Done. `Unified/Squeak.app` is our Unified VM. Its `Contents` folder is about 7.2 MB.

(Thanks Cristián Pérez for this recipe)

## Build the `CuisVM.app` bundle

This procedure bundles together the VMs for various platforms (MacOSx64, MacOSARM, Win64x64, Win64ARM, LinuxX64, LinuxARM64). The result is the VM we include with Cuis. It was tested on all these platforms.

1. Follow [Create a Mac Unified VM](#create-a-mac-unified-vm). Download `squeak.cog.spur_linux64ARMv8.tar.gz`, `squeak.cog.spur_linux64x64.tar.gz`, `squeak.cog.spur_win64ARMv8.zip`, `squeak.cog.spur_win64x64.zip`.
2. Create subfolder `Multiplatform`.
3. Copy Mac unified VM there. Rename it as `CuisVM.app`. Show package contents.
4. Inside `CuisVM.app/Contents` create folders `Windows-x86_64`, `Windows-arm64`, `Linux-x86_64` and `Linux-arm64`.
5. Fill them with the contents of the zip files for the VM for each platform.
6. In each of the Windows folders, do: `chmod +x *`

The result is a multiplatform `CuisVM.app`. Its `Contents` folder is about 32.5 MB.
