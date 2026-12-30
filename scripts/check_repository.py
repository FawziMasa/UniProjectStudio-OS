"""Check the Git index before committing or opening a pull request."""

import os
import subprocess
import sys
import tempfile

# Original LICENSE blob from bbf2077.
MIT_LICENSE = b"3d0baf88ab9812fe4c7378a753d05626e7b4620d"
REQUIRED = ("README.md", "AGENTS.md", "PROJECT_STATUS.md", "ROADMAP.md", "CHANGELOG.md")


def git(*args):
    return subprocess.check_output(["git", *args])


def check():
    errors = []
    if git("ls-files", "--stage", "--", "LICENSE").split()[:2] != [b"100644", MIT_LICENSE]:
        errors.append("Restore the original MIT LICENSE from bbf2077.")
    for name in REQUIRED:
        if not git("ls-files", "--", name) or not git("show", ":" + name).strip():
            errors.append(f"Missing or empty project document: {name}")

    # Read the staged rules, independent of local edits or global exclusions.
    with tempfile.TemporaryDirectory() as directory:
        rules = os.path.join(directory, "rules")
        with open(rules, "wb") as file:
            file.write(git("show", ":.gitignore"))
        blocked = git("ls-files", "-ci", "-z", "--exclude-from=" + rules)
    for path in blocked.split(b"\0"):
        if path:
            errors.append(f"Remove ignored file from the index: {os.fsdecode(path)!r}")
    return errors


if __name__ == "__main__":
    problems = check()
    for problem in problems:
        print(problem, file=sys.stderr)
    if problems:
        sys.exit(1)
    print("Repository checks passed.")
