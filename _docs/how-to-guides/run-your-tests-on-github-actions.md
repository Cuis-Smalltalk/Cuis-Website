---
title: Run your tests on GitHub Actions
description: "Run the tests of your package on every push and pull request."
---

{% include toc.html %}

## Adding the workflow

[setup-cuis](https://github.com/Cuis-Smalltalk/setup-cuis) is a GitHub Action that gives your workflow the `cuis` and [`cuisenv`](https://github.com/Cuis-Smalltalk/cuisenv) commands, with the version of Cuis in your `.cuis-version`. If your project doesn't have one, it uses the latest.

In a workflow, `cuis` runs a script without opening a window. Its exit code is the one the script passes to `Smalltalk quitPrimitive:`, so the step fails when your tests fail.

To run your tests on every push and pull request, add a workflow such as `.github/workflows/tests.yml` to your repository:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: Cuis-Smalltalk/setup-cuis@v1
      - name: Run tests
        run: cuis -s RunTests.st
```
{: data-file=".github/workflows/tests.yml"}

setup-cuis goes after `actions/checkout`, because checkout cleans the workspace where Cuis is installed.

`RunTests.st` is a script in your repository that loads your package, runs its tests and quits with 0 when they pass and 1 when they don't:

```smalltalk
[ | stdout result |
	stdout := StdIOWriteStream stdout.
	[
		Feature require: 'MyPackage'.
		result := (TestSuite forSystemCategoryNamed: 'MyPackage-Tests' using: SystemOrganization) run.
		stdout nextPutAll: result printString; newLine.
		result defects do: [ :test | stdout nextPutAll: test printString; newLine ].
		Smalltalk quitPrimitive: (result hasPassed ifTrue: [ 0 ] ifFalse: [ 1 ]) ]
			on: Error
			do: [ :error |
				stdout nextPutAll: error description; newLine.
				Smalltalk quitPrimitive: 1 ] ] fork
```
{: data-file="RunTests.st"}

If the script ends without calling `Smalltalk quitPrimitive:`, the VM keeps running until the job reaches its `timeout-minutes`.

## Testing with another version of Cuis

To run the tests with a version other than the one in your `.cuis-version`, pass a tag, branch or full commit hash as the `ref`:

```yaml
      - uses: Cuis-Smalltalk/setup-cuis@v1
        with:
          ref: BaseForCuis7.10
```
{: data-file=".github/workflows/tests.yml"}

## Downloading the packages it requires

If your package requires others that you downloaded with `cuisenv clone`, download them in a step before the tests:

```yaml
      - name: Download Regex
        run: cuisenv clone Cuis-Smalltalk-Regex
```
{: data-file=".github/workflows/tests.yml"}
