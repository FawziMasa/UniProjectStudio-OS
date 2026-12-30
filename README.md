# UniProjectStudio OS

Phase 1 is in preparation. See the [project status](PROJECT_STATUS.md) for verified work and the [roadmap](ROADMAP.md) for dependencies.

## Check a contribution

Use Git and Python 3.10+ from the repository root. The checks use the Python standard library. Stage only the intended files, review the staged diff, then run the following commands.

```sh
git diff --cached --check
python3 -m unittest discover -s tests -v
python3 scripts/check_repository.py
```

The script checks the staged MIT license, required documents and files matching the staged `.gitignore`. The tests use temporary repositories. Filename rules cannot detect secrets inside allowed files. Review the content before pushing to this public repository.

See [agent instructions](AGENTS.md), [change history](CHANGELOG.md) and the [MIT license](LICENSE).
