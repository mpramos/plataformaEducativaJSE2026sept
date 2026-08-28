# Repository Guidelines

## Project Structure & Module Organization

This repository is currently an empty project scaffold. As implementation begins, keep production code under `src/`, automated tests under `tests/`, and static resources under `assets/`. Group files by feature or domain rather than by file type when practical; for example, `src/courses/` should contain the course-related model, service, and controller code. Keep configuration files at the repository root and place developer documentation in `docs/`.

Do not commit generated output, dependency caches, IDE metadata, or secrets. Add these paths to `.gitignore` when the corresponding tools are introduced.

## Build, Test, and Development Commands

No build system or runtime has been configured yet. The first change that adds one must also document its canonical commands here and in the main `README.md`. Prefer a small, consistent command surface, such as:

- `npm run dev` — start the local development server.
- `npm test` — run the complete automated test suite.
- `npm run build` — create a production build.
- `npm run lint` — check formatting and static-analysis rules.

These are examples, not currently available commands. Avoid introducing competing scripts that perform the same task.

## Coding Style & Naming Conventions

Use the formatter and linter selected by the project once a language is established, and commit their configuration. Until then, use spaces rather than tabs, UTF-8 files, and a final newline. Choose descriptive English names: `PascalCase` for classes and components, `camelCase` for functions and variables, and `kebab-case` for directories and non-code assets. Keep functions focused and document decisions or constraints instead of restating code.

## Testing Guidelines

Every feature or bug fix should include tests once the test framework is added. Mirror source organization in `tests/`, and name tests after observable behavior, such as `course-service.test.*`. Cover successful paths, validation failures, and regressions. Run the full suite before opening a pull request.

## Commit & Pull Request Guidelines

There is no existing commit history from which to infer conventions. Use concise, imperative commit subjects, optionally following Conventional Commits (for example, `feat: add course enrollment`). Keep commits narrowly scoped.

Pull requests should explain the problem and solution, list verification performed, and link relevant issues. Include screenshots for UI changes and clearly call out configuration changes, migrations, or follow-up work. Request review only after checks pass and documentation is current.
