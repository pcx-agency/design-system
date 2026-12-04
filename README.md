# design-system

This repository belongs to PCX and follows the team rules at https://github.com/pcx-agency/dev-kit

## After cloning

Run these two commands inside the repository, then start a new session:

```
claude plugin marketplace add pcx-agency/dev-kit --scope project
claude plugin install pcx@pcx-agency --scope project
```

## Checks

Every pull request runs the `checks` workflow: the project checks when there is a `package.json`, then the PCX checks for stray files, the role stamp and the writing rules.
