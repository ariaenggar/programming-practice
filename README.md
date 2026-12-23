# Programming Practice

A single repository tracking programming challenges, data structures, and algorithms across multiple platforms and languages.

Organized **Language-first** so each language keeps its own clean toolchain, linter, and test runner (`go.mod`, `package.json`, `pytest`, etc.) without config conflicts.

## Repository Structure

```text
programming-practice/
├── README.md
├── _templates/
│   └── problem-readme.md        # Boilerplate notes for new problems
├── go/
│   ├── go.mod
│   └── leetcode/
│       └── 0001_two_sum/
│           ├── README.md
│           ├── solution.go
│           └── solution_test.go
├── javascript/
│   ├── package.json
│   ├── utils/                   # Shared helpers (e.g., custom assertion utilities)
│   └── leetcode/
│       └── 0001-two-sum/
│           ├── README.md
│           ├── solution.js
│           └── solution.test.js
└── python/
    ├── pyproject.toml
    └── leetcode/
        └── 0001_two_sum/
            ├── README.md
            ├── solution.py
            └── test_solution.py
