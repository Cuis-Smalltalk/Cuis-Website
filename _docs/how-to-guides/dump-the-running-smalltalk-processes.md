---
title: Dump the running Smalltalk processes
description: "Get the stack traces of all the processes from the VM."
---

Launch the system in a terminal window (using `cuis` or the `RunCuisOn*` script).

Send `SIGUSR1` to the process (via `kill -USR1 pid`).

The VM will dump the stack traces of all processes to `stdout`.

(Thanks Eliot!)
